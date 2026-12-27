# Zippieland — Overnight Engineering & Art-Direction Review

**Branch verified:** `feat/overnight-webxr-vertical-slice`  
**Review scope:** All eight Pass-1 screenshots, current uncommitted Pass-2 changes, player, converter, shared VM, generated exhibit packages, relevant archival source files and clearance ledger.

I also loaded the generated GLBs directly through the installed Three.js `GLTFLoader` and measured their hierarchy, geometry bounds, material sidedness and camera sightlines.

**Read-only throughout. No files changed.** Pass-2 findings are based on live code inspection and in-memory geometry checks. I did not regenerate screenshots or run headset profiling.

## Executive verdict

The strongest feature is already here — the Archaeologist's Split Lens. It makes Zippieland immediately distinguishable from an ordinary retro game collection.

However, I found several foundational defects that explain considerably more of the visual problems than the current lighting and material tuning suggests.

| Priority | Finding | Impact |
|---|---|---|
| **P0** | GLTFLoader sanitizes names, breaking VM-to-mesh binding | Four exhibits lose their authored animation |
| **P0** | Opposite-facing polygons exported as double-sided | Car shimmer, SCUBA deck interference, incorrect Room walls |
| **P0** | Split Lens combines both lighting rigs | Original and Enhanced change appearance when compared |
| **P0** | Custom shader materials lack clipping chunks | Enhanced sky and shafts can cross the divider |
| **P0** | Hub preview centering applies transforms incorrectly | Miniatures orbit outside portals |
| **P0** | Room floor/ceiling winding and multipart PLG parsing | Missing architecture and furniture components |
| **P0** | PRISM columns point underground and change Z at runtime | Broken colonnade |
| **P1** | Underwater calculations happen after output conversion | Crushed timber, unnatural fog and caustics |
| **P1** | Camera presets miss their intended subjects | Tiny roadster, invisible whale, obstructed Room views |

**Fix these before investing heavily in additional shader complexity.** The existing recovered assets should look dramatically better once rendered correctly.

---

# 1. Debug & Visual Bug Audit

## 1.1 Critical — the animation binder is broken

**Files**

- `player/src/visuals/edition-binder.js:345–371`
- `player/src/main.js:489–537`
- `tools/converter/src/exhibit-builder.js:377–470`
- `player/node_modules/three/examples/jsm/loaders/GLTFLoader.js:3838–3840`
- `player/node_modules/three/src/animation/PropertyBinding.js:188–190`

Three.js sanitizes node names during loading. The binder subsequently attempts to match the unsanitized source identifiers.

For example:

| Converter identifier | Loaded Three.js name |
|---|---|
| `CAR.WLD#1` | `CARWLD#1` |
| `SCUBA.WLD#13::mesh` | `SCUBAWLD#13mesh` |
| `SCUBA.WLD>fish.wld@1#13::rep_1` | `SCUBAWLD>fishwld@1#13rep_1` |

I reproduced the lookup failures against the actual GLBs.

| Exhibit | Logical placements | Failed lookups |
|---|---:|---:|
| SCUBA | 164 | **164** |
| Figures | 81 | **81** |
| Car | 49 | **49** |
| Room | 51 | **51** |
| OGRE Gallery | 18 | 0 |

SCUBA additionally contains **51 representation nodes across 15 animated placements**. The binder's `includes('::rep_')` recognizes zero.

This explains several symptoms simultaneously:

- Sail frames, fish, manta rays and seaweed can render superimposed.
- Robot, runner and dragon appear static.
- The highlighted bone-chain message appears without a corresponding visible chain.
- Car ignition starts VM activity without moving the rendered car.
- Room sculptures remain stationary.

The converter already supplies the correct identifiers in glTF extras. Use them.

```js
function indexHierarchy(root, nodeMap, repMap) {
  root.traverse((obj) => {
    const u = obj.userData;
    const id = u?.placementId;
    if (!id) return;

    if (Number.isInteger(u.runtimeOrdinal)) {
      if (obj.parent?.userData?.runtimeOrdinal != null) return;

      if (!repMap.has(id)) repMap.set(id, new Map());
      repMap.get(id).set(u.runtimeOrdinal, obj);
      return;
    }

    if (obj.parent?.userData?.placementId !== id) {
      nodeMap.set(id, obj);
    }
  });
}
```

Longer term, export explicit `nodeRole: 'placement' | 'representation' | 'primitive'` metadata to eliminate hierarchy inference.

**Acceptance gate**

- 164 SCUBA placement bindings per edition.
- 15 SCUBA representation groups, exactly one visible representation each.
- Sail runtime order `1,2,3` resolves to physical blocks `3,2,1`.
- Compare visible mesh matrices and representation visibility against VM values after stepping.
- Original and Enhanced corresponding transforms agree within the spec's 1 mm tolerance.

The existing QA assertion that `sailRep === 2` only proves the VM changed.

## 1.2 Critical — the blue car shimmer is authored front/back geometry rendered incorrectly

**Screenshot:** `08_car_ride.png`

I located the direct cause in the original archive.

`sources/rend386/car/unpacked/CAR/FRNTEND.PLG:56–67` contains pairs of coincident surfaces with opposing winding:

```text
0x2BFF 4 16 17 37 36
0x00FF 4 36 37 17 16
```

The first polygon is the metallic blue exterior. The second is the pale interior.

`REAREND.PLG` explicitly identifies these as outside and inside surfaces. `DOOR.PLG` uses the same convention.

Unfortunately:

- `exhibit-builder.js:180–199` exports PLG materials with `doubleSided: true`.
- `edition-binder.js:150` inherits that sidedness.
- `edition-binder.js:229–249` forces double-sided rendering for Original metallic and patterned materials.

Both colors therefore compete for identical depth pixels.

I confirmed **all 161 loaded Car mesh primitives use `DoubleSide`**.

### Correct fix

1. Preserve both authored polygon records, winding and color words.
2. Export opposite-facing surface pairs with backface culling enabled.
3. Preserve the resulting material side in both edition constructors.
4. Validate known exterior normals using the blue hood and doors.
5. Reserve `DoubleSide` for genuinely single-sheet archival geometry where required.

Do **not** globally reverse PLG winding. The loaded blue hood normal already points upward and its pale counterpart downward.

Do not solve this by moving panels, shrinking the interior, or applying arbitrary polygon offsets. They would compromise registration.

### Three additional depth problems

- `FRNTEND.PLG:61` contains a repeated vertex index. I counted **six zero-area triangles** in Car, including four across the tires and one each in the front and rear panels. Skip zero-area triangles during triangulation, preserving diagnostics.
- `CAR.WLD:101` places the red waiting pad directly on the road at `Y=0`. Use explicit decal draw ordering with localized polygon offset. Preserve its coordinates.
- `main.js:35` uses the same `0.08–1200 m` camera range everywhere. Tighten per-exhibit depth ranges where practical, especially Keyboard and Room. This improves precision but cannot resolve coincident geometry.

### This same bug affects other exhibits

- `SCUBA/PLANKS.PLG` contains reversed copies of the same quad.
- `SCUBA/SHELF.PLG` contains reversed seabed faces.
- `ROOM/WALL2.PLG` contains opposite faces mapped to different materials.

The material cache introduces another subtle failure. `exhibit-builder.js:180,254` reuses material keys without including sidedness. The supposedly single-sided SCUBA inline deck surfaces and Car waiting pad load double-sided because their material keys were already created.

Include sidedness in material identity.

---

## 1.3 Screenshot-by-screenshot audit

### `01_hub.png` — beautiful concept, broken exhibit presentation

**Visible**

- Four nearly empty portals.
- The keyboard is the only obvious miniature.
- Green geometry has escaped the portal area on the right.
- Plaques are unreadable from entry.
- Excessive empty upper space and oversized rings crossing the HUD.
- Square dust particles.

**Pass 2 already addresses** particle masks, hero selection, HUD contrast and camera placement.

**Remaining critical bug:** `festival-hub.js:290–303`.

```js
obj.position.sub(center);
obj.scale.setScalar(scale);
```

The translation is left unscaled. The miniature's geometry shrinks while its center remains displaced in world units.

I calculated the resulting approximate displacement using the current extraction logic:

| Preview | Centering error |
|---|---:|
| SCUBA | 80.38 m |
| Car | 135.45 m |
| Figures | 7.74 m |
| Room | 26.75 m |

Use separate centering, scaling and animation groups.

```js
const spin = new THREE.Group();
const scaleGroup = new THREE.Group();

obj.position.sub(center);
scaleGroup.scale.setScalar(scale);
scaleGroup.add(obj);
spin.add(scaleGroup);

return spin;
```

Further catches:

- Monolith preview clones inner meshes without inheriting their parent transforms at `festival-hub.js:243–255`. All six inner boxes can coincide. Apply their world matrices.
- SCUBA's preview representation filtering also depends on sanitized names. Use `runtimeOrdinal`.
- Room's exterior road extends to X=53.628 m. Exclude it from the miniature.
- Seven portals on the current arc have approximately 3.30 m center spacing against 3.50 m pedestal diameters. Increase radius to approximately 10.5–11 m or narrow the bases.
- `PORTAL_META:16–22` omits Room and OGRE. Both inherit cyan.
- The floor still advertises **1994–1998**. Change to **1992–1998**.
- The credits monument and plaque statistics omit the two new exhibits.
- `festival-hub.js:421–508` blocks hub completion on all seven full-GLB downloads. Stream previews progressively and reuse cached source assets when entering exhibits.

**Art direction:** keep the magenta/cyan/yellow identity. Reduce the overhead visual weight and make the recovered miniature the brightest, most legible element in each portal.

### `02_scuba_original.png` — historically interesting, excessively dark

The ship is recognizable, but very little of the hull, deck and rigging reads clearly.

Pass 2 has increased Original lighting. That introduces a fidelity problem.

`SCUBA.WLD:22` specifies a light at `[150000,50000,40000]`, corresponding to `[150,50,-40]` in canonical space. Pass 2 changes it to `[150,90,60]` at `main.js:173–175`.

Restore source light orientation and implement the period palette lighting rules.

`color-palette.js:34–52,159–209` and `edition-binder.js:201–259` currently approximate historical rendering with Lambert/Phong shading and a VGA approximation.

REND386's own `demo4/DOC/COLORS.DOC` specifies:

- Fixed palette colors.
- Brightness multiplied by incident-light cosine for lit surfaces.
- Cycled shade offsets for metallic surfaces.
- Alternating dot rows for patterned transparency.

Implement an Original-only palette LUT shader using the decoded source words. Preserve source color values, disable ACES tone mapping for these materials and emit through exactly one sRGB conversion.

The current patterned transparency implementation also needs attention. Original PLG geometry lacks UVs, while the alpha mask in `edition-binder.js:240–249` depends on UV sampling. Implement the patterned dots in virtual raster coordinates instead.

**Keep Original flat, graphic and authentically strange.**

### `03_scuba_enhanced.png` — underwater atmosphere works, material treatment needs reconstruction

**Visible**

- Very dark timber.
- Fine repetitive interference across masts.
- Horizontal deck shimmer.
- Large square bubbles.
- Weak light shafts.
- Little separation between ship and seabed.
- Foreground deck has an inconsistent steel-like appearance.

**Important correction concerning the 1000× planks:** `exhibit-builder.js:127–130` already bakes WLD geometry scale into meter-space positions before generating UVs.

A `1000,100,1` plank becomes approximately **100 × 5 m**. The current `0.14` UV projection therefore produces approximately 14 × 0.7 repeats. The problem includes insufficient physical texel density, directional grain, seams, double-sided interference and material multiplication. Applying the 1000× scale again would make matters dramatically worse.

Other causes:

- `edition-binder.js:136–163` multiplies already-dark historical colors by another dark wood albedo.
- Inline deck polygons have no `plgFile`, so they miss the timber classification.
- `classifyPlgMaterial:57–66` classifies rock, coral, road and shelf alike as sand.
- `procedural-pbr.js:114–128` creates six fixed plank divisions inside every wood texture. These are inappropriate for cylindrical masts and barrel staves.
- The current microbubble sprite size is **2.1 m**, even after Pass 2 added a soft circular texture. Reduce it substantially and fade near-camera particles.
- Five coins occupy approximately `Y=-30`, coincident with the seabed. Handle them as a deliberate surface detail with a tightly scoped depth bias.

### `04_scuba_split_lens.png` — the most important visual correctness issue

The Original half becomes considerably brighter and sandier than screenshot 02. The Enhanced half also brightens relative to screenshot 03.

`main.js:137–160` enables both lighting groups simultaneously. Three.js collects the visible lights for the render, so both editions receive both rigs. Scene fog, exposure and background are also shared.

**Recommended architecture**

Keep `renderer.localClippingEnabled = true` during Split Lens rendering.

- Maintain complementary world-space clipping planes.
- Give Original a self-contained historical lighting shader.
- Keep Enhanced lighting isolated through materials or separately rendered scene passes with controlled visibility and a shared depth buffer.
- Render edition-specific background domes.
- Preserve identical simulation state and camera matrices.
- Avoid fullscreen render-target copies.

Pass 2's new Original sky dome is a good addition. It still needs correct tone-mapping behavior and clipping on the Enhanced dome.

The custom shaders in `underwater-fx.js:100–143,158–217` specify clipping properties but omit the actual shader chunks.

Every custom ShaderMaterial used with the lens needs:

```glsl
// Vertex declarations
#include <clipping_planes_pars_vertex>

// Inside vertex main
vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
gl_Position = projectionMatrix * mvPosition;
#include <clipping_planes_vertex>
```

```glsl
// Fragment declarations
#include <clipping_planes_pars_fragment>

// At start of fragment main
#include <clipping_planes_fragment>
```

Also include the appropriate output conversion chunks.

`setGroupClipping()` at `edition-binder.js:270–280` only visits meshes. Extend it to Points, Lines and any diagnostic overlays.

**XR issue:** `updateSplitPlanes:509–517` mixes local camera position and quaternion with world-space unprojection. Use the current XR head-center world transform after rig movement. Compute one shared physical dividing plane for both eyes to maintain stereo coherence.

### `05_monolith_mid_fade.png` — strongest existing Enhanced exhibit

The illuminated floor and glowing slabs already communicate the concept well.

Remaining issues:

- Basalt resembles vertically embossed bark.
- All three glowing slabs have a similar central lighting hotspot.
- The floor reflection pattern competes with the fire.
- The visible inner fire is heavily subdued.
- Six Enhanced point lights become twelve slab lights during split rendering.

`main.js:539–558` preserves the linear facade opacity, which is correct. Keep that simulation.

The `opacity > 0.98` depth-write switch deserves an explicit transition test. Use stable ordering between the opaque fire core and transparent Original facade. For Enhanced, use the cutout approach below.

`exhibit-builder.js:685–718` also warrants an asymmetric texture test. It writes VRML-style UVs directly into glTF. Validate the vertical texture convention and the six different authored texture transforms against the archived image before changing anything.

### `06_keyboard.png` — additional repository screenshot inspected

The existing keyboard is clear and pleasantly restrained.

However:

- `main.js:567–575` depresses and adds glow to **Original** keys. The archived `kbd.wrl` routes TouchSensor events to audio, without authored key movement. Remove invented transforms from both source editions. Keep Enhanced feedback shader-only.
- `main.js:661–681,743–761` conflicts with musical hotkeys. A/W/S/D also walk, E switches edition and H exits to the hub.
- `hud.js:184–202` presents a synthetic fallback waveform when audio is unavailable. Label it as a visualization or draw the actual decoded archival waveform.
- `8988 Hz` represents the effective source sample playback rate at 1.498×, not the musical frequency.
- The thin vertical marks on the central black key warrant a close-up depth test during activation.

The archival file really is **6,000 Hz mono, 9,562 frames**. Preserve it.

### `07_figures.png` — hierarchy diagnostics should be the attraction

The dragon reads as a large green wing because the camera looks almost straight down its longitudinal axis. The head is obscured by the toast. The robot and runner are too small.

- The binder defect explains the missing animation and highlighted skeleton.
- `main.js:489–516` creates fresh sphere geometries, materials and lines every frame after selection. Allocate once and update positions.
- All three flame objects begin coincident in `FIGURES.WLD`. Their authored animation later separates them. Avoid adding three overlapping additive effects before the emission state.
- The laser is parked far outside the exhibit during portions of its animation. Exclude projectile bounds from camera fitting.
- `DRAGON/T2.PLG` contains a two-vertex line primitive. `exhibit-builder.js:135` silently skips it. Preserve source lines and points as appropriate glTF primitive modes.

Pass 2's toast relocation improves the head obstruction. Put the complete hierarchy in the inspector instead of a truncated single-line toast.

### `08_car_ride.png` — fix the experience after fixing the body

The roadster occupies a small fraction of the frame. The sky extends below the road, and the waiting pad interferes with the asphalt.

Pass 2 adds Enhanced grass at `Y=-0.35`. Good staging direction, although its 620 m disc uses the sand normal map with unhelpful UV density.

Two more serious problems:

- The current **Driver Seat** camera is `Y=32 m`. The actual roadster roof reaches only `7.5 m`.
- `main.js:469–474` sets `onboard=1` and `ignit=1`, bypassing the key-selection state machine. `handleRayInteraction()` never handles Car key selection.

I reproduced the VM entering the driving loop while its ignition track continued issuing **Select the Ignition Key to Start**.

Use `vm.setSelected(keyPlacementId, true)` after boarding. Drive the experience from `CAR.WLD:108–163`.

Also test multiple complete laps. My 72-second VM probe showed the pivot rotation reaching approximately 640° while stuck in `curve_a`. The angular range tests need documented cyclic-angle handling.

---

## 1.4 Exhibit #6 — 1992 Demo Room

These are live package findings. No Room screenshot was supplied.

### Missing floors and ceilings

`exhibit-builder.js:216–283` generates single-sided inline polygons.

The emitted Room GLB contains:

| Surfaces | Current normal | Required interior-facing normal |
|---|---|---|
| Floor polygons 1–5 | −Y | +Y |
| Ceiling polygons 6–10 | +Y | −Y |

The occupied room therefore looks at the culled side of both sets.

Correct inline polygon orientation using the authored split-plane semantics and validate from inside. Preserve the original point order in metadata.

### Missing furniture components

`plg-parser.js:129` stops after the first non-`##MULTI` block.

REND386's `PLG.DOC` explicitly supports multiple objects in one file.

I verified:

- `DESK3.PLG` contains `desktop`, `drawres`, `leg`.
- `SHELF.PLG` contains `shelft`, `shelfb1`, `shelfb2`.

Only the first component currently reaches the GLB. The generated desktop floats from Y=0.805 to 0.935 m with its supports missing.

Parse ordinary multipart files as simultaneous components. Reserve mutually exclusive visibility for tagged representation files.

### Metalman transform bug

`wld-parser.js:338–390,719–750` records the FIG instance's `1.3,1.5,1.3` scale. `exhibit-builder.js:377–393` emits the figure root with unit scale, and segment scales do not incorporate the instance scale.

Additionally, `(vertex + shift) * scale` at builder line 129 needs verification against the FIG's origin conventions. Metalman's chest uses a 100-unit cube, scale `3,4,1`, shift `-150,50,-50`. The apparent intended centered X range is obtained by scaling before applying that shift.

Create a Metalman joint-registration fixture before changing the general FIG conversion rule. Apply any confirmed correction identically to both editions.

### Lighting and framing

`main.js:126–162,242–253` has no Room or OGRE environment branch. Both receive Car's default light rig and can inherit the previous exhibit's background, fog and exposure.

`edition-binder.js:63` even classifies the Room's furniture shelves as seabed sand.

Resolve Enhanced materials by exhibit, source surface definition, surface-map slot and PLG role.

## 1.5 Exhibit #7 — OGRE/PRISM Sculpture Garden

**The PRISM colonnade requires immediate correction.**

`exhibit-builder.js:1374–1421`

Measured current GLB bounds for the first column:

```text
X = -10.251 ... -4.749
Y =  -4.600 ...  0.000
Z =  -8.422 ... -3.178
```

The lintel occupies Y=4.525–5.375 m.

The columns are upside down underground, measure approximately **5.5 m in diameter** and have only 3 m center spacing.

Additionally, `rawTransform.pos` is populated with canonical Z=−5.8. The VM then applies handedness conversion again and moves the columns to Z=+5.8.

Correct the newly constructed gallery placement:

- Use a rotation that maps the extruded PLG axis upward.
- Apply a radial scale separately from the longitudinal scale, following the precedent in Chris Hand's `PORTICO.FIG`.
- Target approximately 0.65–0.9 m column diameter and 4.6 m height.
- Keep column bases at Y=0.
- Store consistent raw LH and canonical RH transforms.
- Verify that the VM's initial transform equals the GLB transform.

The sculptures also begin at Y=1.18 while plinth tops reach Y=1.05. The resulting 13 cm hover needs either an intentional NEW levitation effect or corrected gallery mounting shared between editions.

---

## 1.6 Cross-cutting renderer and QA issues

| Location | Finding and action |
|---|---|
| `underwater-fx.js:78–94` | Fog and caustics are injected at `dithering_fragment`, after tone mapping and sRGB conversion. Move them into linear lighting space before `opaque_fragment`. |
| `underwater-fx.js:91,203` | Reversed `smoothstep` edges have undefined GLSL behavior. Use `1.0 - smoothstep(low, high, x)`. |
| `underwater-fx.js:50–54` | `mat3(modelMatrix)` is incorrect for normals under nonuniform transforms. Use inverse-transpose normals, accounting for instancing. |
| `underwater-fx.js:206` | Shaft output premultiplies RGB by alpha while using conventional additive blending, effectively attenuating twice. Use consistent blend factors. |
| `festival-hub.js:325–350` | The custom sky shader needs explicit output color conversion. |
| `main.js:28–29` | Shadow maps are enabled, but the exhibit lights do not cast shadows. Prefer baked contact/irradiance lighting. |
| `main.js:444–450` | One compile call does not establish that every lighting, clipping and material variant is warm. Measure the first rendered frame after toggling. |
| `main.js:786–793` | The CURRENT ride follows an invented sinusoidal camera path. Use the actual six VM carriers and preserve head tracking. |
| `main.js:843–858` | `stepSim(sec)` does not advance `state.simTime`, and the VM/simulators clamp each step to 0.25 seconds. QA's requested 2.2-second steps advance only 0.25 seconds. |
| `xr-rig.js:194–222` | The advertised teleport is actually continuous movement. Use discrete, validated landing locations and genuine snap teleport. |
| `edition-binder.js:527–529` | Disposal only handles the environment texture. Repeated exhibit visits risk accumulating geometries, materials and textures. Track ownership and release the PMREM render target. |
| `hud.js:228–231` | Notices are truncated to three entries and 400 characters. Provide a full verbatim notice viewer. |

The existing `qa_report.json` also records a 404. Pass 2's inline favicon may resolve it. Confirm the failing URL on the next run.

---

# 2. High-Impact Advanced GLSL & Graphics Upgrades

## Rendering contract

Keep these constraints constant:

- Identical source vertices, placements, hierarchy, pivots and authored motion states.
- Enhanced-only material and lighting enhancements.
- Separate, explicitly NEW museum staging and environmental effects.
- Forward rendering with no required scene-color copies.
- Clip-plane-compatible shaders.
- One simulation clock.
- No AI-generated meshes.

For Quest, prioritize the spec's **250–300 draw calls, 400 hard ceiling**, and validate using actual headset traces.

SCUBA currently loads 211 mesh primitives per edition. Correct representation visibility alone reduces that to approximately 174 before frustum culling and effects. Split is already close to the budget.

## 2.1 Virtual SCUBA — the flagship

### A. Museum-grade timber and stone

Implement world-meter triplanar projection for fixed architecture.

```glsl
vec3 w = pow(abs(normalize(Nworld)), vec3(6.0));
w /= max(dot(w, vec3(1.0)), 0.0001);

vec3 p = worldPos / tileMeters;

vec3 albedo =
    texture(uAlbedo, p.zy).rgb * w.x +
    texture(uAlbedo, p.xz).rgb * w.y +
    texture(uAlbedo, p.xy).rgb * w.z;
```

Use signed projection axes and reorient normal-map samples into a common space before blending.

For timber, align the projection frame with the original plank or beam basis. Use local metric coordinates for moving objects so textures remain attached during rotation.

| Material | Starting treatment |
|---|---|
| Deck planks | 2–3 m grain repeat, narrow longitudinal seams, subtle wet edge |
| Mast and beams | Long grain following structural axis |
| Barrel | Cylindrical stave projection, distinct end grain, shader-defined hoop detail |
| Wheel | Radial rim grain with spoke-aligned local coordinates |
| Sails | Off-white woven cloth, restrained edge wear |
| Seabed | Fine sand ripples with low-frequency variation |
| Rocks | Triplanar basalt, mineral patches |
| Coral | Porous roughness and restrained warm chromatic variation |

Avoid multiplying historical dark colors directly into an already-dark modern albedo. Build a normalized hue tint and control luminance independently.

**Performance:** use dominant-axis projection for planar planks and reserve full triplanar sampling for irregular surfaces and close-range hero assets.

### B. Proper Beer–Lambert water

Patch linear `outgoingLight` immediately before `<opaque_fragment>`.

```glsl
float d = length(cameraPosition - vWorldPos);

vec3 T = exp(-uExtinction * d);

float depth = max(0.0, uSurfaceY - vWorldPos.y);
vec3 sunT = exp(-uSunExtinction * depth);

vec3 waterLight =
    outgoingLight + causticIrradiance * sunT;

outgoingLight =
    waterLight * T + waterInscatter * (1.0 - T);
```

Use the current coefficients as an initial calibration point:

```glsl
vec3(0.0085, 0.0038, 0.0022)
```

Tune using the actual 100–200 m viewing distances of the wreck.

The art target is warm, readable timber at close range, shifting into blue-green silhouettes at distance. Maintain dark undersides.

### C. Chromatic Voronoi caustics

Replace the current broad sinusoidal interference with illuminated cell boundaries.

```glsl
float edge = F2 - F1;
float aa = fwidth(edge);
float line = 1.0 - smoothstep(
    0.015, 0.055 + aa, edge
);
```

- Warp the coordinates with two drifting low-frequency fields.
- Offset RGB evaluation slightly along the light projection.
- Gate by upward normal, sun visibility and depth.
- Add to diffuse irradiance before transmittance.
- Use a baked or procedurally generated periodic caustic texture for Quest to avoid multiple 3×3 Voronoi searches per pixel.

The resulting narrow moving bands should reveal plank grain and barrel contours.

### D. Overhead Gerstner surface and Snell's Window

Use the existing Enhanced ocean dome as the visual carrier.

Intersect the view ray analytically with an overhead water plane. Evaluate three directional Gerstner components to derive the apparent water normal.

```glsl
float phase = dot(k * direction, surfaceXZ)
            - sqrt(9.81 * k) * uTime;
```

Use the normal derivatives for reflection and refraction directions.

The underwater critical angle is approximately **48.6° from vertical**.

```glsl
float criticalCos = sqrt(1.0 - 1.0 / (1.333 * 1.333));
float windowMask = smoothstep(
    criticalCos - 0.025,
    criticalCos + 0.025,
    dot(viewToSurface, waveNormal)
);
```

Inside the window, reveal luminous sky and a disturbed sun disc. Outside it, use an analytic darker reflected-ocean gradient.

No screen-space reflection or scene-color refraction is required.

### E. God rays, sway and marine highlights

**Shafts:** retain two or three bounded cones. Use smooth radial density, vertical attenuation, view-angle scattering and subtle animated breakup. Align their direction with the caustic projection.

**Sails and seaweed:** preserve their exact `userep` state transitions. For Enhanced-Lite, use vertex-shader-generated **normal and shading variation**, weighted toward loose edges. Additional positional sway would violate the requested identical-geometry and motion contract.

**Marine life:** apply gentle Fresnel scattering in the existing surface shader.

```glsl
float rim = pow(
    1.0 - max(dot(N, V), 0.0), 3.5
);
```

Use silver-blue for sharks and manta rays, warm gold for coins. Keep the whale's silhouette readable from distance.

**Bubbles:** retain McKenzie's six authored placements and motions. Keep supplemental ambient particles small, sparse, soft and individually depth-tested.

---

## 2.2 Monolith World — make fire appear alive

Preserve the six original nested-box pairs, `fire.jpg`, `stone2.jpg`, texture transforms and individual TimeSensors.

### Inner fire material

Use three-octave animated FBM to distort the original fire texture subtly.

```glsl
vec2 q = vUv;
float n = fbm(q * vec2(3.0, 5.0)
              - vec2(0.0, uTime * 0.65));

q.x += (n - 0.5) * 0.035;
q.y += (n - 0.5) * 0.018;

vec3 archivalFire = texture(uFire, q).rgb;
```

Modulate emission by the authenticated texture luminance. Preserve recognizable photographic features.

### Enhanced basalt dissolve

Drive it exclusively from `MonolithSim.fraction`.

```glsl
float f = clamp(uFraction, 0.0, 1.0);
float field = fbm(vLocalPos.xy * 2.8);
float d = field - mix(-0.08, 1.08, f);

float rim = 1.0 - smoothstep(0.0, 0.055, abs(d));

if (d < 0.0) discard;

outgoingLight +=
    vec3(1.0, 0.19, 0.025) * rim * 3.0;
```

Anchor the field to slab-local coordinates for stereo stability. Keep the Enhanced facade opaque with cutout depth writes while revealing the existing inner box.

Original continues using the exact `opacity = 1 − fraction` relationship and authored intensity route.

Reduce floor normal intensity, broaden the orange light pools and retain cold black negative space around the untriggered slabs.

**Art target:** dormant basalt becomes incandescent along a moving fracture boundary, revealing the original 1998 photographic fire underneath.

---

## 2.3 Synthesizer Keyboard — spectral shockwaves

Use the existing Enhanced stage at `edition-binder.js:438–454`.

Maintain a four-entry ring buffer:

```glsl
uniform vec4 uRipples[4];
// x, z, triggerTime, pitchRatio
```

Update on `KeyboardSim.triggerKey()` with the key's original source position and pitch.

```glsl
for (int i = 0; i < 4; ++i) {
    vec4 r = uRipples[i];
    float age = uTime - r.z;

    if (age >= 0.0 && age < 2.0) {
        float radius = age * 1.25;
        float d = length(stageXZ - r.xy) - radius;

        float wave = exp(-d * d * 950.0)
                   * exp(-age * 2.8);

        float hue = fract(log2(r.w) + 0.55);
        emission += spectralPalette(hue) * wave;
    }
}
```

Use restrained edge emission on the active key. Keep key geometry stationary.

Add a thin frequency-colored line along the stage perimeter that continues the expanding waves. This creates an immediately understandable visual relationship between sound and space.

---

## 2.4 Figures — illuminated kinetic sculpture theatre

### Dragon

Bind the existing `FLAME.PLG` surfaces to an emissive shader using longitudinal coordinates, noise and the VM's emission state.

- White-yellow core.
- Orange/magenta turbulent edge.
- Directional scrolling tied to the flame's local axis.
- No additional projectile geometry.
- Avoid accumulating brightness where parked flame meshes coincide.

### Robot

Apply a coherent laser treatment to `LZRBOLT.PLG`.

- Narrow white core.
- Saturated cyan or ruby emission.
- Fast traveling intensity along its source-local axis.
- Fresnel edge falloff.
- No emission while parked outside the active firing sequence.

### Gallery

Use a cool key light at an oblique angle, magenta dragon rim and a softer warm light on 3DMan.

Add subtle contact shading under the grounded figures using the existing stage material. Keep the geometry's original faceting visible.

The most compelling feature here will be watching the real 1995 skeletal animation while highlighting its original joint hierarchy.

---

## 2.5 Car Ride — stylized California daylight

### Rayleigh/Mie sky

Use a simple analytic sky dome with directional scattering.

```glsl
float mu = dot(viewDir, sunDir);
float rayleigh = 0.75 * (1.0 + mu * mu);

float mie = (1.0 - g * g) /
    pow(1.0 + g * g - 2.0 * g * mu, 1.5);
```

Start with `g ≈ 0.76`. Use a warm horizon, saturated upper sky, restrained solar disc and a matching daylight PMREM.

### Paint

Classify the actual body materials by filename and decoded color word:

- `FRNTEND.PLG`, `REAREND.PLG`, `DOOR.PLG`
- Exterior `0x2BFF`
- Interior `0x00FF`

Give the exterior a cobalt metallic finish with a broad environment highlight and a second narrow dielectric highlight.

The scoping spec §5 excludes the glTF clearcoat extension in v1. Achieve the requested clearcoat appearance with an Enhanced-only analytic Fresnel/specular lobe on the standard material.

Differentiate tires, wheel metal, seat upholstery and windshield. Replace the sand-road classification with an asphalt-specific shader using subtle fine aggregate.

**Preserve the eccentric red blocks and faceted trees.** They are part of the recovered scene's personality.

---

## 2.6 Room & OGRE Gallery — a museum within the museum

### Room

Use the original `ROOM5.WLD:20–123` surface definitions as the material vocabulary.

| Authored material | Enhanced treatment |
|---|---|
| Plaster | Warm ivory lime plaster |
| Brick | Meter-scaled masonry with shallow mortar |
| Wood/teak | Satin timber |
| Glass1/Glass2 | Restrained tint and analytic Fresnel |
| Steel1/Steel2 | Brushed metallic highlights |
| Carpet | Soft woven roughness |
| Grey paint | Quiet matte ceiling |

Use daylight entering through the actual window openings, baked directional occlusion, warm lamp spill and subtly brighter ceiling bounce.

Offer a **Curator Cutaway** as a separate inspection tool. Hide the five identified ceiling polygons only when explicitly requested, retain the original default interior and preserve the Split Lens clip planes.

### OGRE/PRISM

After repairing the colonnade:

- Pale limestone columns with cool shadow sides.
- Dark honed stone plinths.
- Gentle warm grazing light across the flutes.
- Individual sculpture surfaces classified as metal, ceramic or colored archival plastic.
- Quiet floor contact shadows.
- Optional selected-object isolation and exact polygon statistics.

Keep the recovered object colors legible. Avoid covering every object with identical gold metal.

---

## 2.7 Festival Hub — the signature destination

The hub is explicitly NEW, so it can carry the strongest contemporary graphics.

### Sacred-geometry floor shader

Use polar folding with radial symmetric repetition:

```glsl
float r = length(p);
float a = atan(p.y, p.x);

float sector = 6.2831853 / 12.0;
float folded = abs(
    mod(a + sector * 0.5, sector)
    - sector * 0.5
);

vec2 q = r * vec2(cos(folded), sin(folded));
```

Combine signed-distance rings, intersecting triangles, interference curves and slowly rotating nested hexagons.

Use `fwidth()` for antialiasing. Keep the graphics world-anchored, with slow energy pulses moving toward the selected portal.

Preserve the static typography as a separate readable mask.

### Plasma event horizons

Replace the current `opacity: 0.12` portal discs at `festival-hub.js:452–466`.

Use portal-local polar coordinates, two noise layers and a radial vortex:

```glsl
float twist = angle + 2.8 * radius
            - uTime * 0.35;

float plasma = fbm(
    vec2(cos(twist), sin(twist))
    * radius * 4.0
);

float rim = exp(-45.0 * abs(radius - 0.93));
```

Keep the center relatively transparent, concentrate the active plasma near the edge and render the miniature in front of the veil.

### Curated portal hero set

| Portal | Hero miniature | Accent |
|---|---|---|
| SCUBA | Wreck, three masts, one active frame per sail | Aquamarine |
| Monolith | Six correctly positioned inner fire boxes | Amber |
| Keyboard | Tilted full octave | Gold |
| Figures | Robot and dragon in a readable three-quarter composition | Magenta |
| Car | Complete blue roadster | Emerald |
| Room | Interior architectural cutaway with Metalman | Terracotta |
| OGRE | Fluted columns, tiki, ship and gear | Violet |

Use a short title and era beneath each portal. Expand archival details on approach or selection. The current 640×360 plaques contain too much information for their apparent screen size.

---

## 2.8 Recommended camera replacements

These are **NEW curator viewpoints**. Keep authenticated source cameras separately available with their original orientation and zoom semantics.

I tested the proposed SCUBA and Car compositions against the actual loaded geometry at the current 56° FOV and screenshot aspect ratio.

| View | Position | Target |
|---|---|---|
| SCUBA complete wreck | `[8,49,176]` | `[76,32,0]` |
| SCUBA barrel study | `[15,6,5]` | `[19.4,1.5,-1.8]` |
| SCUBA coin study | `[22.7,-29.4,34.4]` | `[22.1,-30,33.5]` |
| Figures three-quarter | `[4.6,3.3,9]` | `[0,2.8,-3]` |
| Car showroom | `[-10,9,169]` | `[4,3,150]` |
| Car ignition close-up | `[2.1,6.4,151.5]` | `[0.45,4.95,150.8]` |
| Room desk | `[2.2,1.6,-7.3]` | `[4.4,0.9,-10]` |
| Room sofa | `[6.45,1.55,-8.25]` | `[7.5,0.65,-11.5]` |

The ignition close-up center ray hits the actual `KEY.PLG`. The proposed Room desk and sofa center rays hit their intended objects.

**Whale:** replace the static target with a live world-space target derived from its animated placement. The loaded initial whale is approximately `[-278,70,-250]`, while the current preset aims at `[120,40,-250]`.

**Historic viewpoint labels:** Monolith's actual archived entry is `[0,1.6,9]`, Keyboard's is `[0.875,1.5,1.5]`, and SCUBA has an authored rotation and zoom. The current manually composed presets should be identified as curator views.

---

# 3. Cool Modern Tech Applied to Old-School 1990s VR

## Wire tonight

| Rank | Feature | Implementation |
|---|---|---|
| 1 | **Polygon Archaeology** | Source-polygon edge overlay with original polygon, vertex and triangulated counts |
| 2 | **Click-to-inspect provenance** | Raycast to placement, PLG, source line, raw color word, resolved material and parent hierarchy |
| 3 | **Freeze Time** | Pause the common simulation and step exactly one 180 Hz tick while switching editions |
| 4 | **VGA CRT Lens** | Optional desktop retro-raster presentation with scanlines, subtle phosphor variation and palette display |
| 5 | **Representation viewer** | Display all authored sail/animal frames individually with physical and runtime ordinals |
| 6 | **Curator bookmarks** | Copyable URLs for exhibit, viewpoint, edition, split ratio and deterministic simulation time |
| 7 | **Source-light inspector** | Show archived light positions, camera frusta, pivots and sensor boxes |

### Polygon Archaeology

Do not rely exclusively on `WireframeGeometry`. That displays converter-generated triangles and therefore introduces diagonal edges absent from the archival polygon.

At conversion time retain:

- Original polygon index.
- Original vertex-index loop.
- Source PLG line number.
- Raw and resolved surface word.
- Triangle-to-source-polygon mapping.
- Representation ordinal.

Render deduplicated original perimeter edges as `LineSegments`. Apply clipping and a small depth bias. Offer an optional occluded-edge X-ray mode.

The telemetry pill could read:

> **BARREL.PLG** · 24 vertices · 20 polygons · 44 triangles · 3.30 m

That is a museum-quality feature grounded directly in the recovered source.

### Provenance inspector

The converter already retains most required information.

One important refinement: `exhibit-builder.js:180–199` caches materials by decoded word and mapping category. Different raw mapped words can share one material, causing the first material's metadata to misidentify later surfaces.

Store exact provenance on primitives or a sidecar indexed by primitive and triangle. Material identity alone is insufficient.

The inspector should also distinguish:

- **Recovered** — source bytes, names, geometry, authored placements and events.
- **Reconstructed** — inferred palette behavior, coordinate conventions and documented repairs.
- **New** — lighting, procedural shaders, curator cameras and museum staging.

### VGA CRT lens

Make this a separate visitor-controlled presentation layer.

- Virtual 320×200 raster.
- Period-correct display aspect handling.
- Nearest-neighbor presentation.
- Mild alternating scanline attenuation.
- Restrained RGB phosphor mask.
- Optional original palette visualization.

Keep it disabled by default in immersive XR. Avoid high-frequency screen-locked effects in the headset.

### The killer feature — Freeze Time + Split Lens + source inspection

Freeze the wreck mid-sail, move the lens across it, click the cloth and reveal:

> `SAIL.PLG`  
> Runtime representation 2 of 3  
> Physical source block 2  
> Triggered by `SCUBA.WLD`  
> Original and Enhanced transforms synchronized

This communicates the entire preservation mission through one interaction. It also doubles as the strongest possible engineering debug tool.

## Post-v1

| Feature | Direction |
|---|---|
| WebGPU compute caustics | Optional high-end implementation with a portable WebGL fallback |
| GPU marine ecosystems | Clearly NEW ambient populations, isolated from recovered simulation |
| Spatial archival sound | HRTF positioning for reviewed archival WAV assets, preserving original playback ratios |
| 1992–1998 Time Machine | Traverse the history of PLG, FIG, WLD, animation scripts and VRML97 |
| VR Curator Workbench | Examine source hierarchy, compare material words, isolate representations and scrub time |
| Photometric reconstruction | Bake per-vertex irradiance, visibility and contact occlusion shared across supported renderers |
| Historical camera theater | Reproduce authored viewpoints, screen proportions and period navigation settings |
| Deterministic replay | Save compact interaction events against the fixed-tick VM |
| Multi-user guided tours | Shared exhibit state, independent head poses and synchronized curator pointers |

---

# 4. New Cleared Levels, Objects, Areas & Sets Roadmap

## Proposed `SPRINT_IMPROVEMENT_PLAN.md`

I did not find an existing file with this name in the workspace. The following is ready to use as its contents. I have left the filesystem untouched.

Priorities are based on the existing `credits/ASSET_LEDGER.md`, machine-readable ledger, scoping specification and files verified under `sources/`.

## Tier A — next additions

| Priority | Archive / asset | Proposed experience | Effort |
|---|---|---|---|
| **A1** | `rend386/rend386_core/demo4/ROOM/HANDSM.FIG` | **The 1992 Virtual Hand** | Low |
| **A2** | `rend386/rend386_core/prism/PORTICO.FIG` | **Portico of Prisms** | Low–medium |
| **A3** | `Siggraph98Course/originals/slabs.wrl` | **1996 Slab World** | Low |
| **A4** | `rend386/wld2vrml/unpacked/SAMPLE/` | **Room Through Time** | Medium |
| **A5** | Additional generic OGRE PLGs | **The Object Cabinet** | Low |
| **A6** | `Siggraph98Course/originals/castle.wrl` | **Fairy-Tale Castle** | Medium |
| **A7** | `rend386/rend386_core/prims/` | **Birth of the Primitive** | Low |
| **A8** | `Siggraph98Course/originals/space2.wrl` | **Orbital Exhibition** | Medium |
| **A9** | Web3D Chapters 8–9 | **The Interaction Laboratory** | Medium |
| **A10** | Web3D Chapters 25–27 | **Dungeon and Sensor Lab** | Medium–high |

### A1. The 1992 Virtual Hand

The archive contains:

- `HANDSM.FIG`
- `PALM.PLG`
- `THUMB.PLG`
- `THTIP.PLG`
- `FINGER1.PLG`
- `FINGER2.PLG`

Dave Stampe's articulated hand is an exceptionally strong historical counterpart to modern Quest hand tracking.

Present the original hierarchy in a neutral inspection space. Add an explicitly NEW experimental interaction that maps tracked hand joints to the historical hierarchy, preserving original pivots and joint limits.

This is potentially the most memorable inexpensive addition in the vault.

### A2. Portico of Prisms

The PRISM archive contains more than the currently used fluted column:

`COL20.PLG`, `FLUTE20.PLG`, `FLUTE22.PLG`, `LINTEL.PLG`, `PODIUM.PLG`, `PENT.PLG`, `TEN.PLG`, `TWELVE.PLG`, `PORTICO.FIG`.

Recover Chris Hand's actual `PORTICO.FIG` as a separate architectural study, beside the NEW sculpture garden.

Before conversion, fix repeated FIG segment names. The source contains multiple `col20` siblings. The existing `${parentPlacementId}.${seg.name}` identifier strategy can collide. Include stable segment ordinals.

### A3. Slab World

`web3d_vrml2sourcebook/Siggraph98Course/originals/slabs.wrl`

Seven boxes demonstrate diffuse color, emission and transparency. The file is dated 1996 and contains a straightforward material study.

This is an excellent companion to Monolith World and a useful regression fixture for Original material fidelity. It requires no complex new geometry pipeline.

### A4. Room Through Time

The WLD2VRML sample includes:

- `SAMPLE.WLD`
- `RDANCE.ANI`
- `SPIN_MM.ANI`
- `BALL.ANI`
- `METALMAN.FIG`

`SAMPLE.WLD` substantially overlaps the June 1992 Room architecture. Avoid presenting it as a completely unrelated recovered world.

Instead, build a comparative experience showing changes in camera declarations, figure aliasing and animation systems.

The supplementary animation files require deliberate support:

- `RDANCE.ANI` uses the `mm` hierarchy.
- `SPIN_MM.ANI` uses recorded frame commands.
- `BALL.ANI` uses `addrep`.

Treat each separately and preserve the original sample's default state.

### A5. The Object Cabinet

Expand the existing OGRE gallery in curated sets using the verified generic objects.

| Set | Existing PLGs |
|---|---|
| Tiki collection | `TIKI_1` through `TIKI_5` |
| Underwater cabinet | `SHARK`, `SHARK2`, `KINGFISH`, `PIRAHNA`, `BUOY` |
| Domestic VR | `CHAIR`, `TABLE`, `LAMP1`, `LAMP2`, `CUP`, `VASE` |
| Games and mechanisms | `DART`, `DARTBRD`, `COG` |
| Classical geometry | `COLUMN`, `COLUMN2`, `HEMI`, `CLAY` |
| Early digital toys | `TEDDY`, `GINGER`, `SMILY` |

Add rotating thematic selections within the existing pavilion to avoid overwhelming the main hub.

SCUBA also has unreferenced `FISH10.PLG`, `FISH4.PLG` and `SPONGE.PLG`. Display them in a **Recovered Objects** study cabinet without inserting them into the original authored world.

### A6–A8. Expand the world-building vocabulary

**Fairy-Tale Castle:** `castle.wrl` is a complete static world assembled from primitive shapes. Its source explicitly describes a castle atop a green hill. Excellent next outdoor destination.

**Birth of the Primitive:** the REND386 primitives archive contains `BOX`, `CONE`, `CYLINDER`, `SPHERE`, `TORUS` and `TRUNCONE` PLGs. Use them to illustrate how early worlds were constructed.

**Orbital Exhibition:** use `space2.wrl` alongside Sourcebook `Figure03_10SpaceStation.wrl` and Chapter 10's colored and animated space-station examples.

### A9–A10. Interaction and destination worlds

After the converter supports recursive Transform trees, shared DEF/USE geometry and interpolators:

- `Figure09_5FourStackingBlocks.wrl`
- `Figure09_9DeskLamp.wrl`
- Chapter 25's torch LOD examples
- Chapter 26's dungeon viewpoints
- Chapter 27's proximity-triggered sliding doors

These exercise precisely the capabilities required for a richer archaeology park.

## Later flagship candidates

The highest-value SIGGRAPH 98 destinations already present are:

| World | Experience | Additional support |
|---|---|---|
| `stairwy.wrl` | Branching floating staircase linking six worlds | Anchor navigation and dependency graph |
| `temple.wrl` | Animated emissive orb, floating rings, vaulted architecture | Interpolators, Inline, lighting |
| `doorway.wrl` | Animated stairs leading to a glowing doorway | ProximitySensor and PositionInterpolator |
| `towers.wrl` | Multi-level repeated architectural tower | Nested transforms and instancing |
| `windmill.wrl` | Animated countryside structure | OrientationInterpolator |
| `subworld.wrl` | Underwater mechanical experience | Script semantics and audio |
| `mount.wrl` | Early procedural terrain | ElevationGrid |

**The Stairway is the best long-term second hub.** Its authored purpose is already to connect other virtual worlds.

The Web3D model archive is Tier A under the workspace ledger. The ledger separately flags bundled third-party images and audio for review before commercial derivative use. Keep those dependencies behind the existing media allowlist and rights checks.

Retain all required author notices. Keep recovered source archives immutable. No restricted worlds or quarantined engine code are required for this roadmap.

---

# Recommended overnight execution order

| Phase | Work | Exit criterion |
|---|---|---|
| **1 — Restore fidelity** | Metadata-based VM binding, representation visibility, sidedness, multipart PLGs | All placement and representation assertions pass |
| **2 — Repair comparison** | Split lighting isolation, shader clipping, linear color pipeline | Each half matches its standalone edition |
| **3 — Repair the park** | Hub fitting, seven portals, Room winding, PRISM transforms, Car interaction | All seven exhibits reachable and correctly staged |
| **4 — Make SCUBA exceptional** | Timber projection, RGB water, caustics, shafts, surface window | Barrel, planks, wheel and sail pass close-up review |
| **5 — Add spectacle** | Monolith dissolve, Keyboard ripples, Figures effects, Car daylight | All triggered effects survive edition switching |
| **6 — Add archaeology** | Freeze Time, wireframe, source provenance | Visitors can inspect the actual recovered data |
| **7 — Verify** | Deterministic desktop QA and Quest profiling | No missing bindings, clipping leaks or unbounded resource growth |

## Mandatory regression checks for tonight

Extend `tools/qa/capture_screenshots.py` to verify:

- All seven exhibits, including Room and OGRE.
- Seven nonempty, centered hub miniatures.
- Exactly one visible representation per animated placement.
- Actual rendered object transforms following VM motion.
- Correct front and back colors on the Car doors.
- Room floors visible from above and ceilings from below.
- PRISM columns above ground and aligned with the lintel.
- Frozen-frame comparison at split ratios 0.1, 0.5 and 0.9.
- Original Monolith opacity exactly following its six authored fractions.
- Keyboard playback ratios with no navigation-key conflicts.
- Two complete Car laps.
- Geometry, texture and material residency after ten hub/exhibit cycles.
- Actual rendered-frame swap latency.
- Headset stereo clipping and sustained forward-renderer performance.

**My strongest recommendation:** prioritize the animation binder, polygon sidedness and Split Lens correctness. Then make SCUBA the definitive visual showcase and Freeze Time plus Polygon Archaeology the definitive museum experience.

Those improvements would unlock much more value tonight than adding another dozen worlds.