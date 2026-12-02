# Zippieland: Scoping Specification

**Version 0.1 (draft for sign-off)** · 1 December 2026 · Owner: Jeffrey
**Inputs:** [Zippieland_Development_Brief.md](Zippieland_Development_Brief.md) · *Early VR Megatripolis Software Traces* (Google Doc research notes)
**Status:** Scoping only. No heavy building starts until the decisions in §12 are signed off.

---

## 1. What we are building

Zippieland is a **web-delivered VR park of lost 1990s virtual worlds**. Each world is recovered from its original files and offered in two visual editions:

- **Original:** the period polygons, palette and behavior, kept faithful to the source.
- **Enhanced:** the same world, the same objects in the same places doing the same things, rebuilt with high-quality, hand-crafted modern 3D.

Visitors can switch editions at any moment, in any place, without the world skipping a beat. A hub world styled after the Megatripolis/Zippie culture links the exhibits together. A separate, clearly labeled new-work space (*MegaZippieland*) reuses recovered assets as raw material for new art.

### 1.1 In scope for v1

| Area | v1 commitment |
|---|---|
| Exhibits | Virtual SCUBA (flagship), Figures, Monolith World, Synthesizer Keyboard |
| Editions | Original + Enhanced for SCUBA. Original + "Enhanced-lite" (materials and lighting only) for the other three |
| Hub | One small hub with a portal or door to each exhibit, plus credits and provenance plaques |
| Platforms | Desktop browser, Meta Quest Browser, Safari on Apple Vision Pro |
| Pipeline | Reproducible raw-archive → normalized-scene converter (PLG/WLD/FIG first, VRML/X3D second) and a reusable exhibit-package loader |
| Rights | An asset ledger covering every shipped file |

### 1.2 Out of scope for v1 (explicitly deferred)

- Multi-user, networking, chat and avatars visible to other visitors
- Native store apps (Godot or other); kept as a fallback option only (§3)
- Doom WAD, Worlds Chat, Active Worlds, Superscape importers
- Unreal or WebGPU as the shipping renderer
- AI-generated shipping geometry (see the quality policy in §6)
- Claims about the "lost Megatripolis app". It stays a research thread until hard evidence turns up (§7.4)

---

## 2. Overall architecture

```mermaid
flowchart LR
  subgraph Offline["Offline pipeline (Node CLI + Blender)"]
    RAW["sources/ raw archives + hashes"] --> CONV["Format parsers: PLG, WLD, FIG, VRML/X3D"]
    CONV --> SCENE["scene/ normalized objects, placements, cues (JSON)"]
    SCENE --> ORIG["original/ GLB (auto-generated)"]
    SCENE --> BLEND["authoring/ .blend masters (locked reference + Enhanced)"]
    BLEND --> ENH["enhanced/ GLB (hand-authored)"]
    ORIG --> OPT["gltf-transform: validate, meshopt, KTX2, LODs"]
    ENH --> OPT
    OPT --> PKG["Exhibit package + manifest.json"]
  end
  subgraph Runtime["Runtime player (browser)"]
    LOADER["Package loader"] --> SIM["Shared simulation: clock, IDs, transforms, motion, sensors, audio"]
    SIM --> VIS["Edition binder: Original or Enhanced meshes on the same IDs"]
    VIS --> R["Three.js WebGL 2 renderer"]
    R --> XR["WebXR session: stereo, input, locomotion"]
    DEV["Device profile: quality tiers"] --> R
  end
  PKG --> LOADER
```

### 2.1 Layers and what each owns

| Layer | Owns | Hard rule |
|---|---|---|
| **Source** | Original bytes, SHA-256 hashes, author file listings, notices | Never modified. Everything downstream can be regenerated from here. |
| **Normalized scene** | Stable object IDs, placement IDs, hierarchy, pivots, motion tracks, sensors, audio cues, units and coordinate conversion, uncertainty notes | Deterministic: two converter runs on the same ZIP give byte-identical output. |
| **Shared simulation** | One world clock, transforms, animation state, sensor state, audio voices, collision and pick shapes, visitor pose | Independent of the edition. Switching editions never touches this layer. |
| **Visual editions** | Meshes, materials, LODs, lights, environment, effects | Bind to logical IDs only. An Enhanced mesh must match its Original's pivot and attachment points. |
| **Device and input** | Stereo cameras, input profiles, locomotion, render scale, quality tier | The quality tier is separate from the edition choice. Any device can show either edition. |

### 2.2 Exhibit package (contract between pipeline and player)

```
exhibits/<exhibit-id>/
  manifest.json        # version, units, IDs, edition bindings, audio/interaction bindings, credits refs
  sources/             # raw files + hashes (not served publicly unless rights allow)
  scene/               # normalized JSON: objects, placements, tracks, cues
  authoring/           # .blend masters, texture sources (not shipped to clients)
  original/            # runtime GLBs + textures
  enhanced/            # runtime GLBs + textures (per quality tier)
  credits/             # ledger rows, notices, licenses
```

The `manifest.json` schema is a Phase 1 deliverable. It gets a JSON Schema and a validator in CI.

---

## 3. 3D engine decision

**Decision: Three.js (WebGL 2) is the shipping renderer.** Use plain ES modules and no extra framework layer (no A-Frame or React Three Fiber), matching the existing codebase.

| Option | Role | Promotion or kill criterion |
|---|---|---|
| **Three.js + WebGL 2** | Shipping renderer, all three platforms | Default. Stays unless a physical headset fails its frame budget in a way that cannot be fixed. |
| **Three.js WebGPU renderer** | Rendering experiment on the same wreck scene | Promote per device only if a physical headset shows a visible gain *within* its frame budget. |
| **Godot 4.x** | Independent import check for every GLB; possible native player | Becomes the native path only if a store app turns into a hard requirement. |
| **Babylon.js** | Controlled trial | Only if Three.js lacks something we need. Run the same GLBs, sensor sequence and stereo benchmark before any migration. |
| **Unreal (Nanite/Lumen)** | Optional high-end PC art study and marketing stills | Never the shipping path. Epic documents XR support for these features as experimental and PC/DX12-only. |

**Why not switch engines:** the hard problem is recovering each world's objects and behavior faithfully. A bigger engine doesn't help with that, and it would cost us the single web URL that reaches all three headsets.

### 3.1 Runtime stack (proposed libraries)

| Need | Choice |
|---|---|
| Model loading | `GLTFLoader` + `KTX2Loader` (Basis Universal) + `MeshoptDecoder` |
| Raycasts and teleport surfaces | `three-mesh-bvh` |
| Audio | Web Audio API via Three.js `AudioListener` / `PositionalAudio` |
| Physics | None in v1. Teleport plus simple collision shapes is enough. Revisit only when an exhibit needs real dynamics. |
| Build | Vite (or the existing bundle) with static hosting over HTTPS |

---

## 4. VR engine (XR layer)

**Decision: WebXR through Three.js `WebXRManager`.** No native SDKs in v1.

| Topic | Spec |
|---|---|
| Session | `immersive-vr`, local-floor reference space with a bounded-floor fallback. Hand off cleanly on exit and re-entry. |
| Input | Quest controllers (select/squeeze/thumbstick), Quest hands (pinch), Vision Pro transient-pointer (gaze plus pinch), desktop mouse and keyboard. All of them map to a single internal `select / point / move / turn` action set. |
| Locomotion | Default: teleport + snap turn (30°/45°). Optional: smooth move with vignette. Exhibits also offer fixed **viewpoints** (SCUBA already has six camera currents), so pinch-only users never get stuck. |
| Comfort | No forced camera motion in XR unless the visitor opts in. No artificial roll or pitch. Underwater current rides are opt-in and use vignettes. |
| UI | In-world panels only: an edition toggle, a viewpoint list, plaques. Minimum text height is scaled for legibility at 1.5 m. |
| Frame budget | 72 Hz = 13.89 ms, 90 Hz = 11.11 ms. Acceptance: p95 application frame time stays within one interval after warm-up and over a 20-minute visit (per the brief). |
| Edition switch | Swap in a single frame at current transforms. The sail shape, slab opacity, audio, clock and visitor pose all continue. On a load failure, keep the current edition. |

### 4.1 Device quality tiers (proposed starting values, to be replaced by Phase 3 measurements)

| Tier | Device | Textures | Shadows | Effects | Starting triangle budget (visible) | Starting draw calls |
|---|---|---|---|---|---|---|
| **High** | Desktop (RTX 5080 laptop test machine) | Up to 2K, 4K only for proven close-ups | Real-time | Full fog, shafts, particles | ~1.5M | ~1,000 |
| **XR-Standalone** | Quest 3 / 3S Browser | 1K, KTX2 | Baked only | Light fog, few particles, limited overlapping transparency | ~300k | ~150 |
| **XR-Premium** | Vision Pro Safari | 1–2K, KTX2 | Baked + one dynamic | Medium | ~500k | ~300 |

---

## 5. Model format and asset pipeline

### 5.1 Formats

| Stage | Format | Notes |
|---|---|---|
| Source (input) | PLG, WLD, FIG (REND386); VRML 1.0/2.0, X3D; JPG/WAV | Parsers live in a Node CLI and log every unknown instruction with file and line |
| Normalized scene | JSON (our schema) | Right-handed, **Y-up, meters**. Raw coordinates are kept alongside, with the conversion documented and inferred scale explained |
| Authoring master | **Blender `.blend`** | Locked "Reference" collection (Original import) plus an editable "Enhanced" collection. Texture sources in PNG/TIFF/EXR |
| Interchange and runtime | **glTF 2.0 binary `.glb`** | One standard for the player, Godot, and any artist tool |
| Portable copy | `.glb` with PNG/JPEG textures, uncompressed | So any artist can lift a single asset into another tool |

### 5.2 Allowed glTF extensions

| Allowed | Use |
|---|---|
| `KHR_texture_basisu` | KTX2 textures for XR tiers |
| `EXT_meshopt_compression`, `KHR_mesh_quantization` | Geometry compression. Chosen over Draco because it decodes fast and handles animation |
| `KHR_materials_emissive_strength` | Club lighting, screens |
| `KHR_texture_transform` | Tiling for trim sheets |
| `KHR_materials_variants` | Material-only edition differences (same geometry) |
| `EXT_mesh_gpu_instancing` | Repeated barrels, planks, coins |
| `KHR_lights_punctual` | Sparingly; prefer baked lighting |

**Not allowed in v1:** transmission, volume, sheen, clearcoat (too expensive on Quest), and any vendor-specific extension.

### 5.3 Material rules

- glTF metallic-roughness only. Base color and emissive in sRGB. Normal and ORM maps linear. ORM packing: **R = occlusion, G = roughness, B = metalness**.
- Albedo carries **no baked lighting or shadow**. Lighting comes from lightmaps or the environment.
- Wood, canvas, stone and fabric have metalness 0. Exposed iron is metallic, rust is not. Rust, wetness and wear are expressed through roughness.
- Texel density targets (proposed): **512 px/m** general, **1024 px/m** for anything within arm's reach (props you can grab, keyboard keys, plaques).

### 5.4 Toolchain

Blender (current LTS) → glTF exporter → **Khronos glTF Validator** (zero errors) → **gltf-transform** (meshopt, KTX2, LOD, dedupe, instancing) → Godot import check → Three.js visual diff at fixed cameras.

---

## 6. Quality bar: "no crappy AI 3D"

This is a project-level policy, not a preference.

### 6.1 Policy

1. **No AI-generated meshes ship.** Text-to-3D and image-to-3D output is never shipping geometry, and never a base mesh that gets "cleaned up". Its topology, UVs and silhouettes are the exact problem we are avoiding.
2. **No unreviewed AI textures ship.** Base materials come from hand-authored work, real scans/photos, or curated **CC0 libraries** (Poly Haven, ambientCG), tracked in the ledger.
3. **Allowed AI uses:** research, reference boards, concept mood images (never shipped), code and tooling, documentation, and QA scripts.
4. Every Enhanced asset is **hand-modeled from the Original's reference** (high-to-low bake workflow per the brief) or built from real photogrammetry we have rights to.

### 6.2 Asset acceptance gates (every Enhanced asset passes all of them)

| Gate | Pass condition |
|---|---|
| **Fidelity** | Overlay against the Original at the source pivot from fixed cameras. Silhouette, placement, attachment points and motion states match. |
| **Topology** | Clean quads in the master, triangulated export, no non-manifold edges or stray verts. Polygons spent where they change the outline. |
| **UVs** | Consistent texel density, no visible stretching, grain follows the material (planks, spokes). |
| **Bake** | Matched tangent space (MikkTSpace), no seams or skew visible at arm's length. |
| **Materials** | Values follow §5.3. Checked under a neutral HDRI and under the exhibit lighting. |
| **Budget** | Within its tier triangle, texture and draw-call budget, with LOD0–LOD2 where needed. |
| **Validation** | Khronos validator clean. Opens correctly in Three.js **and** Godot. |
| **Review** | Screenshots at three distances (arm's length, across the deck, far) in both editions. Jeffrey signs off. |

### 6.3 Automatic reject list

Blobby or melted details · baked-in shadows in albedo · mismatched texel density · floating or intersecting junk geometry · wrong scale · shifted pivots · "generic asset store" props that ignore the source silhouette · plastic-looking uniform roughness.

### 6.4 The gold-standard asset

The SCUBA **barrel** is finished first and becomes the reference everything else is judged against: wood, iron hoops, wet end grain, rust. Then the deck planks, the wheel, and the sail (in every motion state).

---

## 7. Asset collation: what we use

### 7.1 Intake process

Every candidate goes through: **find → hash → ledger row → rights status → triage tier → (if approved) import**.
Ledger fields: creator, original filename, SHA-256, source URL, date found, license/terms, permission correspondence, modifications, editions it appears in.

### 7.2 Tier A: in hand and cleared for v1

| Asset | Source | Terms (per brief) | Use |
|---|---|---|---|
| Virtual SCUBA (37 PLG, 3 WLD, 158 placements, 31 motion tracks) | Dennis McKenzie, c. 1995 | Modification and redistribution allowed with acknowledgment | Flagship exhibit; MegaZippieland scrims |
| Figures (51 PLG, 3 FIG) | Dennis McKenzie, 1995 | Notices travel intact | Exhibit |
| Monolith World (+ `stone2.jpg`, `fire.jpg`) | David R. Nadeau, SIGGRAPH 1998 | Web3D archive model license; **per-file media license still to review** | Exhibit; MegaZippieland listening booths (after review) |
| Synthesizer Keyboard (6 kHz 16-bit WAV) | David R. Nadeau | Same as above | Exhibit; audio regression test |
| Existing player code | Our build | MIT | Starting codebase |

### 7.3 Tier B: identified, needs rights or source confirmation before use

| Asset | Why it matters | Blocking item |
|---|---|---|
| **DZZYLAND** (Chris Campbell, c. 1994–95, REND386/VR386) | Strongest next exhibit, same format family as SCUBA | Ride script inventory; reuse terms from credited collaborators |
| **REND386 / AVRIL sample worlds and source** (Roehl & Stampe) | The engine actually run inside Megatripolis's VirtualiTea Room | Confirm the distribution terms for sample worlds; reference for parser correctness |
| **Octopus Garden** (UW HITL, 1996 VRML 1.0) | Surviving geometry; documented loss of interaction | Reuse terms; rebuilt behavior must be labeled "reconstructed" |
| **Megatripolis ephemera** (Nemeton pages, flyers, pHreak BBS photo) | Hub visual identity and plaques | Per-item permission (Sean Clark / cuttlefish.org archive) |

### 7.4 Tier C: research leads only (nothing ships from these yet)

| Lead | Next action |
|---|---|
| Kavanagh & Clint's networked Doom "Heaven" / virtual nightclub (*Wired UK* 1.01, 1995) | Read the full scanned pages; identify the WAD and its distribution |
| Worlds Chat / WorldsPlayer club worlds (*Club Kiwi*, *Rainbow*), tie-dye avatar memory | Look for a dated screenshot, installer, bookmark or cache naming a Megatripolis room; ask the Worlio community |
| Superscape VRT / Viscape `.SVR` worlds | Search CD-ROM ISOs by extension |
| OZ Club (1997), Electronic Café AlphaWorld (1998), UROBOROS, Anamanaguchi's world | Per the brief's candidate table |

### 7.5 Do not use (reference or inspiration only)

- **Philips *VNC: Virtual Nightclub*** (1997): commercial, no license. Reference only.
- **Doom IWAD assets** (id Software): not redistributable. Any recovered "Heaven" WAD ships only if its custom content is cleared, running on free assets (for example Freedoom).
- **Megatripolis 3×CD audio**: music rights are separate from everything else. No use without explicit clearance.
- **False positives:** the *Zippies Avatar* Flash game, the Android *Zippie* app, CNET "Amos Avatars", Stanford VHIL tie-dye markers.
- Any asset under a non-commercial or no-derivatives license, or of unknown origin.

---

## 8. Universe rules (the canon)

These rules govern every exhibit, the hub, and new work.

### 8.1 Truth rules

1. **Every object carries a provenance tag:** `RECOVERED` (from original files), `RECONSTRUCTED` (rebuilt from evidence such as footage or accounts), or `NEW` (contemporary work). Visitors can see the tag on the plaque.
2. **The Original edition is never "improved".** Its fixes are limited to documented format conversion. Estimates (DOS palette, human scale, timing) are written down in evidence notes.
3. **Enhanced must keep the world true to the source:** same objects, same places, same motions, same interactions. New detail is allowed, but no new objects that pretend to be historical.
4. **We never fake history.** The lost Megatripolis app is presented as an open investigation, not a recreation, until evidence exists.
5. **Credits are in-world.** Each exhibit has a credits plaque linked to its ledger rows.

### 8.2 Physical rules

- 1 unit = 1 meter, Y-up, right-handed. Visitor eye height is calibrated from the floor.
- One world clock per exhibit. Editions never own time.
- Stable IDs: every logical object and placement keeps its ID across editions, versions and re-imports.
- No combat, no fail states, no timers pressuring the visitor. This is a museum and a festival, not a game you can lose.

### 8.3 World structure

- **The hub:** a small Zippie/Megatripolis-inspired festival space (Thursday night at Heaven under the arches, translated into new work). The look is cyberdelic: fractals, rainbow and tie-dye light, 90s CRT motifs. It is built with the same craft standard as the Enhanced editions.
- **Exhibits:** each one sits behind its own portal or door, loads independently, and frees its memory when you leave.
- **MegaZippieland:** a separate, dated, credited **new-work** club, never mixed with exhibits. It reuses recovered assets (sail scrims, monolith booths, keyboard-driven light score), and each one is shown next to its source object.
- **Visitor avatar (v1):** single-player hands and controllers only. A rainbow tie-dye T-shirt avatar is reserved as a `NEW` signature item for when avatars arrive. It is an homage to Jeffrey's Worlds Chat memory and not claimed as recovered.

### 8.4 Audio rules

Recovered recordings play untouched and unfiltered in their own exhibit. Any new music or sound is credited to a named artist and tagged `NEW`. No unattributed generated audio.

---

## 9. Rollout plan

Each phase ends at a gate. Nothing in a later phase starts until the gate before it passes.

```mermaid
flowchart LR
  P0["P0 Scoping sign-off"] --> P1["P1 Pipeline"] --> P2["P2 Gold vertical slice"] --> P3["P3 Headset qualification"] --> P4["P4 v1 content complete"] --> P5["P5 Public v1"] --> P6["P6 Next world + MegaZippieland"]
```

| Phase | Deliverables | Exit gate |
|---|---|---|
| **P0 Scoping** | This spec signed off; decisions in §12 answered; headset models named | Jeffrey approves v1.0 of this document |
| **P1 Pipeline** | Raw ZIP → normalized scene converter (PLG/WLD/FIG); manifest JSON Schema; package loader; CI running validator + determinism test; asset ledger started | Two runs on the SCUBA ZIP give identical IDs and placements; all 37 shapes, deck surfaces and 31 tracks accounted for; unsupported instructions logged |
| **P2 Gold vertical slice** | Barrel (gold standard), deck section, wheel, sail in every state: Original + Enhanced | All §6.2 gates pass; mid-sail edition switch is seamless; Godot import matches; side-by-side review screenshots approved |
| **P3 Headset qualification** | Desktop, Quest and Vision Pro sessions; performance traces; device tiers set from real numbers | p95 frame time within budget over a 20-minute visit on named physical devices; defects logged |
| **P4 v1 content** | Full Enhanced SCUBA; Enhanced-lite Figures, Monolith, Keyboard; VRML/X3D importer; hub; plaques and credits | Every shipped asset has a ledger row; all exhibits pass the P3 checks again |
| **P5 Public v1** | HTTPS hosting, landing page, credits page, feedback channel | Launch checklist: rights review, comfort review, accessibility pass |
| **P6 Expansion** | DZZYLAND (if rights clear) **or** Tier B alternate; MegaZippieland first room | Separate scoping addendum per world |

---

## 10. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Enhanced art quality falls short (the stated top concern) | Project loses its reason to exist | §6 policy, gold-standard barrel first, review gates, budget for a skilled 3D artist |
| Quest frame budget | Unusable in a headset | Baked light, instancing, KTX2, tiered effects, measured in P3 before content scales up |
| Media rights (Web3D JPEGs/WAV, ephemera, music) | Takedowns, can't ship | Ledger from day one, Tier gating, outreach early |
| Converter misreads aliases (SCUBA reuses them) | Wrong sail on the wrong mast | Placement IDs from file+record occurrence, determinism test |
| Scope creep into multi-user or the Megatripolis search | v1 never ships | §1.2 out-of-scope list; research runs in parallel and never blocks |
| Vision Pro WebXR behavior changes | Input breakage | Transient-pointer input isolated in one module; re-test each Safari release |

---

## 11. Definition of done for v1

A visitor on desktop, Quest or Vision Pro opens one URL, enters a Zippie hub, walks into the SCUBA wreck, switches to the Enhanced edition mid-sail and sees museum-grade, hand-crafted timber, iron and canvas with no hitch. They can visit three more exhibits, play all thirteen keys, read accurate provenance and credits, and leave every exhibit with memory released.

---

## 12. Decisions needed before building

1. **Headsets on hand:** which physical Quest model(s), and is a Vision Pro available for testing?
2. **Art resourcing:** will Jeffrey model the Enhanced assets, hire or commission a 3D artist, or both? (This is the main factor for quality and schedule.)
3. **Native app:** confirm a store app stays out of v1 (web only).
4. **Hub identity:** confirm the hub may use the Megatripolis/Zippie name and look as *inspired-by new work*, or pick a neutral name pending permission.
5. **Rights outreach owner:** who contacts Sean Clark, Chris Campbell (DZZYLAND), and the Web3D archive about media licensing?
6. **Quality-tier numbers:** accept the proposed §4.1 budgets as starting values until P3 replaces them?
