# Zippieland: Scoping Specification

**Version 0.3 (Hardened Sign-Off Candidate)** · 1 December 2026 · Owner: Jeffrey  
**Inputs:** [Zippieland_Development_Brief.md](Zippieland_Development_Brief.md) · *Early VR Megatripolis Software Traces* · [Engine_Decision_Research_Report.md](research/Engine_Decision_Research_Report.md) · [Source_Asset_Technical_Audit.md](research/Source_Asset_Technical_Audit.md) · [Codex_Astra_Final_Take.md](research/Codex_Astra_Final_Take.md) · [ASSET_LEDGER.md](credits/ASSET_LEDGER.md)  
**Status:** Hardened against live repo bytes and CLI Codex (`gpt-6.2-astra`, `xhigh`) review. Ready for Jeffrey's v1.0 sign-off on §11 before funding heavy production.

---

## 1. What we are building

Zippieland is a **museum-grade VR park of lost 1990s virtual worlds**, launching first as a **native Meta Quest 3 / 3S app** so every ounce of standalone GPU/CPU headroom goes into craft and visual fidelity—while keeping all assets, converters, and exhibit packages **engine-agnostic** so web reach (desktop, Quest Browser, Vision Pro Safari) and future native glasses/visionOS stay cheap to unlock later.

Each world is recovered deterministically from its original 1990s files and offered in two visual editions:

- **Original:** source-faithful polygons, period palette (`COLORS.DOC` / `COLORMAP.C`), winding, and behavior.
- **Enhanced:** the exact same world, objects, placements, pivots, and motions rebuilt with **hand-crafted, museum-grade modern PBR 3D**—zero blobby AI-generated geometry.

Visitors can switch editions at any moment, mid-animation (e.g., mid-wave on a *Virtual SCUBA* sail), with zero hitch, clock reset, or audio drop. A cyberdelic Zippie/Megatripolis-inspired festival hub links the exhibits together, while *MegaZippieland* remains a clearly separated, dated, credited **new-work** club reusing recovered artifacts alongside their originals.

### 1.1 In scope for v1 (Native Meta Quest 3 / 3S Flagship)

| Area | v1 commitment |
|---|---|
| Primary target | **Native Meta Quest 3 & Quest 3S** (Android / Vulkan, OpenXR + Meta XR SDK, sideload & Horizon Store release channels) |
| Exhibits | **Virtual SCUBA** (flagship full Original + Enhanced), **Figures**, **Monolith World**, **Synthesizer Keyboard** (Original + Enhanced-lite PBR/lighting pass in v1) |
| Hub | One compact Zippie/Megatripolis-inspired festival hub with portals to each exhibit, provenance plaques, and in-world credits |
| Pipeline | Standalone deterministic raw-archive → normalized-scene converter (Node CLI: PLG/WLD/FIG/VR386 8-verb animation VM first, VRML/X3D second) + canonical **Exhibit Package** contract (`manifest.json` + `scene/` + `.glb`) |
| Art bar | Strict **no AI-generated shipping meshes** policy (§6), starting with the gold-standard SCUBA barrel, planks, wheel, and 3-frame sail |
| Rights | Maintained [ASSET_LEDGER.csv](credits/ASSET_LEDGER.csv) & [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md) covering every shipped file |

### 1.2 Explicitly deferred past v1 (kept architecturally clean)

- **WebXR companion & Vision Pro / AR glasses:** deferred to post-v1 (P5–P6). The existing Three.js r187 web player stays frozen as a reference and later reads the exact same Exhibit Packages with KTX2/lighter textures.
- Multi-user networking, voice/text chat, and visible social avatars (rainbow tie-dye T-shirt avatar reserved as a `NEW` homage item when avatars arrive).
- Doom WAD, Worlds Chat, Active Worlds, and Superscape importers.
- Unreal Engine 5 (Nanite/Lumen) and WebGPU as shipping renderers.
- Any claim of a "recovered Megatripolis nightclub app" — stays an open research thread ([Megatripolis_and_WorldsChat_Leads.md](research/Megatripolis_and_WorldsChat_Leads.md)) until hard evidence surfaces.

---

## 2. Overall architecture (Engine-Agnostic Core, Native Quest Flagship)

```mermaid
flowchart LR
  subgraph Offline["Offline pipeline (Engine-agnostic: Node CLI + Blender)"]
    RAW["sources/ raw archives + SHA-256"] --> CONV["Deterministic parsers: PLG/WLD/FIG/ANI, VRML/X3D"]
    CONV --> SCENE["scene/ normalized JSON (IDs, placements, 8-verb tracks, cues)"]
    SCENE --> ORIG["original/ GLB (auto-generated)"]
    SCENE --> BLEND["authoring/ .blend masters (locked Reference + Enhanced)"]
    BLEND --> ENH["enhanced/ GLB (hand-authored PBR)"]
    ORIG --> OPT["Khronos Validator + gltf-transform (meshopt, LODs, KTX2/portable)"]
    ENH --> OPT
    OPT --> PKG["Canonical Exhibit Package + manifest.json"]
  end
  subgraph Quest["v1 Flagship: Native Quest Player (Unity 6 LTS)"]
    IMP["Build-time Addressables (lightmaps + ASTC) / runtime glTFast"] --> SIM["Shared Simulation: single clock, logical IDs, transforms, VR386/X3D VM, audio"]
    SIM --> VIS["Edition Binder: single-frame Original <-> Enhanced swap on VisualRoot"]
    VIS --> URP["URP Render Graph + Vulkan + FFR/Subsampled Layout"]
    URP --> OXR["OpenXR + Meta XR SDK (Quest 3 / 3S)"]
  end
  subgraph Later["Post-v1 Reach (Zero art rework)"]
    WEB["Three.js WebXR Player (Desktop / Quest Browser / Vision Pro Safari)"]
    GODOT["Godot 4.x Native Fallback (Quest + native visionOS)"]
  end
  PKG --> IMP
  PKG -.-> WEB
  PKG -.-> GODOT
```

### 2.1 Hard separation of layers

| Layer | Owns | Hard rule |
|---|---|---|
| **Source (`sources/`)** | Untouched raw ZIP bytes, per-member SHA-256 hashes (computed from ZIP bytes before text/CRLF decoding), verbatim license notices | Never modified. Build releases from an explicit manifest allowlist (never blind directory copies, so files like `originals/.htaccess` stay excluded). |
| **Normalized Scene (`scene/`)** | Deterministic placement IDs (`<include_instance_path>#<record_index>`), include-expanded declaration-order alias bindings, separate PLG geometry scale vs segment transform, `##MULTI` file ordinal / screen-size threshold / runtime ordinal (honoring head-insertion for equal `_50` sails), typed behavior tracks (SCUBA 8-verb VM, Figures `poslimit`/`timer`, X3D/period WRL routes), raw 16-bit color words, uncertainty log | Byte-identical across repeated runs. **Clean-room implementation only**—never copy C code from `devel5` (commercial clause in `WPARSE.C`/`STATMACH.C`) or quarantined GPL-2.0 `avril_gpl`. |
| **Shared Simulation** | One world clock, logical transforms, animation VM state, audio voices, collision & selection colliders, visitor pose | Completely decoupled from visual edition. Toggling editions never resets clocks, sail frames, monolith fades, or audio. |
| **Visual Editions** | Original & Enhanced meshes, PBR materials, LOD0–LOD2, baked lightmaps, reflection probes, underwater atmosphere | Bound strictly under each logical ID's `VisualRoot`. Every Enhanced mesh matches its Original's source pivot and attachment points. |
| **Platform / XR Layer** | Stereo cameras, OpenXR input actions, locomotion, comfort vignette, foveation, quality tier | Device profile is independent of edition choice. |

### 2.2 Canonical Exhibit Package layout

```
exhibits/<exhibit-id>/
  manifest.json        # schema-validated: version, units, stable IDs, edition bindings, audio/sensor cues, credits refs
  scene/               # normalized JSON (placements, hierarchies, tracks, uncertainty log)
  original/            # source-faithful .glb + verified period media
  enhanced/            # hand-authored .glb (portable + compressed derivatives) + PBR maps
  credits/             # ledger IDs and required attribution strings
```

Authoring masters (`.blend`, high-poly sculpts, raw texture sources) live in `authoring/<exhibit-id>/` (outside runtime bundles, stored via Git LFS / external art vault as file sizes grow).

---

## 3. 3D engine decision (Grounded in Late-2026 Research)

Full scored evaluation and citations live in [Engine_Decision_Research_Report.md](research/Engine_Decision_Research_Report.md).

**Working Pick: Option F — Unity 6 LTS (URP Render Graph + Vulkan) for the native Quest flagship, paired with our engine-agnostic Exhibit Package so the frozen Three.js r187 web player becomes the post-v1 web/Vision Pro reach client.**

| Option | Role | Promotion / Fallback Criterion |
|---|---|---|
| **Unity 6 LTS (URP + Vulkan)** | **v1 Native Quest 3 / 3S Flagship** | Highest Quest visual ceiling (baked lightmaps, ASTC, FFR + Subsampled Layout, Render Graph, AppSW w/ uGUI support), best on-device profiling (MQDH, OVR Metrics, RenderDoc), and full `glTFast 6.x` extension support (`KHR_texture_basisu`, `EXT_meshopt_compression`, `KHR_materials_variants`, `EXT_mesh_gpu_instancing`). Free up to `$200k` revenue for Quest/desktop. |
| **Godot 4.5–4.8 (Vulkan Mobile)** | **Independent GLB import check + Primary Native Fallback** | MIT (`$0`), supports Vulkan Mobile FFR + GPU LightmapGI + **native Apple visionOS** (whereas Unity gates visionOS/PolySpatial behind paid Unity Pro even at `$0`). Promote if visionOS native becomes a v1 requirement without Unity Pro, or if Unity fails the 2-week Quest 3 spike. |
| **Three.js r187 + WebXR** | **Frozen reference now; Post-v1 Web Reach client** | Single URL for desktop, Quest Browser, and Vision Pro Safari reading the same Exhibit Packages later. Not used as v1 Quest flagship because browser WebXR SpaceWarp breaks on translucent objects in the main layer and lacks native RenderDoc/Subsampled Layout headroom. |
| **Unity → WebXR (De-Panther)** | **Rejected** | No official Unity support; heavy builds and weak Safari/visionOS story. |
| **Unreal Engine 5** | **Optional PC art study only** | Nanite/Lumen unsupported on standalone mobile Quest; heavy mobile-forward workflow for a small team. |

### 3.1 One-Bake, Two-Consumer Lighting & Zero-Allocation Edition Switch
1. **Bake portable diffuse irradiance once** offline in Blender on the assembled Enhanced exhibit (with triangulation and `TEXCOORD_1` lightmap UVs frozen first). Store a linear irradiance atlas + documented decode + `{placementId, primitiveId, lod, atlasId, scaleOffset}` bindings in a portable sidecar, plus sparse light probes for moving parts and a filtered reflection env. Keep albedo, caustics, and moving sails out of the static irradiance bake.
2. **Generate Quest Addressables from that canonical package:** A Unity build importer generates static batches (preserving per-placement ID lookup), compresses maps with Android ASTC, and binds URP materials to the declared UVs and lighting sidecar. The runtime GLB preview and post-v1 Three.js companion read the **exact same portable package and sidecar**, avoiding two divergent lighting pipelines. Loose user `.PLG` files load through a standalone converter + `glTFast 6.x` with documented preview lighting (note: keep authoritative IDs in `manifest.json`, not glTFast custom instancing attributes).
3. **Zero-allocation single-frame switch (render transaction):** During exhibit entry, preload both editions, upload textures, build renderer bindings, and warm actual shader/pipeline variants. Once ready, toggling editions applies the current placement, `userep` state, monolith fade, and environment to the incoming visual set before either eye is culled—performing **zero loading, instantiation, shader compilation, or managed allocation** on button press. Release both visual sets on portal exit.

---

## 4. VR / XR layer & Quest 3 / 3S performance targets

| Topic | Specification |
|---|---|
| Target hardware | **Meta Quest 3 & Quest 3S** (shared Snapdragon XR2 Gen 2 SoC; qualify **both** physical models at their actual eye-buffer render resolutions) |
| XR runtime | **OpenXR + Meta XR SDK** (URP Forward + Render Graph, Vulkan single-pass multiview, 2× MSAA, measured Fixed Foveated Rendering + Meta XR Subsampled Layout, AppSW off by default) |
| Input | Touch Plus controllers (select, grip, thumbstick) + Quest hand tracking (pinch/poke), mapped through one abstract `select / point / move / turn / toggleEdition / lens` action layer |
| Locomotion & comfort | Default: **teleport + snap turn (30°/45°)**. Optional smooth locomotion with comfort vignette. Fixed **viewpoints** (including SCUBA's 6 `CURRENT.WLD` camera tracks as opt-in vignetted rides with immediate exit and user-controlled head pose—zero forced motion or artificial roll/pitch) |
| Edition comparison | Primary: instantaneous single-frame render transaction (§3.1). Optional secondary: **archaeologist's lens** (world-space clip plane scoped to one selected artifact, rendering Original and Enhanced on complementary sides of the same simulation snapshot, with a stationary mode for reduced motion) |
| Refresh & frame budget | **72 Hz (`13.89 ms`) native baseline** (AppSW off), stretch **90 Hz (`11.11 ms`)**. Acceptance: warmed **20-minute session** on each physical Quest 3 and 3S achieves **app-frame p95 `<= 13.89 ms`** and **GPU p95 `<= 11.5 ms`**, zero swap-correlated missed frames, and flat memory across 10 exhibit visits |

### 4.1 Proposed Starting Ceilings (Snapdragon XR2 Gen 2 — unverified until Week 4 headset traces)

| Metric | Proposed Quest 3 / 3S Starting Ceiling | Notes |
|---|---|---|
| Visible triangles | **200,000 – 350,000 tris/frame** (hard cap `500k` static w/ LODs) | Aggressive LOD0–LOD2 on deck planks, barrels, fish |
| Draw calls | **<= 250 – 300 / frame** (hard ceiling `400`) | GPU instancing, shared trim sheets, minimal shader variants |
| Textures | **ASTC 4×4** (normals/hero), **ASTC 6×6** (albedo/ORM), mipmapped; `512–1024 px` props/env (no raw 4K on Quest) | Keep total dual-edition resident VRAM bounded |
| Lighting & underwater craft | Offline baked diffuse irradiance + probe lighting for moving parts + single world-anchored caustic projection gated by depth/normal/baked sky-visibility mask | Zero real-time GI; preserve deep dark contrast under the rail |
| Fog, shafts, bubbles | Opaque depth-graded RGB transmittance fog shader (attenuating red faster than blue-green) + 2–3 bounded light-shaft meshes + source-motion bubbles | No full-screen volumetrics, camera-color copies, refraction, or stacked transparent fog planes |

---

## 5. Model format & asset pipeline

| Stage | Format | Rules |
|---|---|---|
| Source (`sources/`) | Raw `.PLG`, `.WLD`, `.FIG`, `.ANI`, `.X3D`, `.WRL`, `.JPG`, `.WAV` | Read-only, SHA-256 tracked in `credits/ASSET_LEDGER.csv` |
| Normalized scene | JSON (schema-validated) | Right-handed, **Y-up, meters**, preserving raw source coordinates and documented scale conversion |
| Authoring master | **Blender LTS `.blend`** + lossless PNG/TIFF/EXR texture sources | Locked `Reference_Original` collection + editable `Enhanced` collection |
| Canonical interchange | **glTF 2.0 binary `.glb`** | Validated with **Khronos glTF Validator (0 errors)**; tested in Unity, Godot, and Three.js |
| Allowed glTF extensions | `KHR_texture_basisu`, `EXT_meshopt_compression`, `KHR_mesh_quantization`, `KHR_materials_emissive_strength`, `KHR_texture_transform`, `KHR_materials_variants`, `EXT_mesh_gpu_instancing`, `KHR_lights_punctual` (sparingly) | **Disallowed in v1:** transmission, volume, sheen, clearcoat, vendor-specific extensions |
| PBR materials | Metallic-roughness; BaseColor/Emissive in sRGB; Normal (MikkTSpace) + packed **ORM** (`R=AO, G=Roughness, B=Metalness`) linear; **zero baked lighting/shadow in albedo** | Texel density: `512 px/m` general, `1024 px/m` within arm's reach |

---

## 6. Quality bar: "No Crappy AI 3D" (Hard Policy)

1. **No AI-generated meshes ship.** Never use text-to-3D or image-to-3D geometry as shipping meshes or as "cleaned-up" base meshes.
2. **No unreviewed AI textures ship.** Materials come from hand authoring, real photography/photogrammetry we hold rights to, or curated **CC0 PBR libraries** (Poly Haven, ambientCG) logged in `ASSET_LEDGER.csv`.
3. **Allowed AI uses:** archival research, reference moodboards (never shipped), converter/engine code, tooling, documentation, and QA automation.
4. **Asset acceptance gates (all mandatory):**
   - **Fidelity & Greybox Gate:** Mandatory **in-headset greybox scale check before sculpting** (e.g., `BARREL.PLG` is `550` units × `6` = `3.30 m` at `0.001 m/unit`). Registered hero cameras/sockets agree within `1 mm`; overlay against Original at source pivot matches silhouette, attachment points, and resolved `##MULTI` motion states.
   - **Topology:** clean quads in `.blend`, triangulated export, zero non-manifold edges/stray verts (permitting intentional open canvas and archival double-sided sheets); silhouette-driven polygon spend.
   - **UVs & Bake:** consistent texel density (checking extreme WLD plank scales), grain direction follows wood/spokes, clean MikkTSpace normal bakes inspected at arm's length.
   - **Materials:** physically plausible dielectric/metal values verified under neutral HDRI and underwater lighting (`<= 5%` linear-luminance parity target between Quest and portable preview away from edges/highlights; no plastic uniform roughness, no baked albedo shadows).
   - **Budget & Validation:** within §4.1 Quest starting ceilings, LOD0–LOD2, Khronos Validator = 0 errors, verified in Unity **and** Godot, approved by Jeffrey via 3-distance side-by-side renders (0.5 m, deck distance, far) plus in-headset review.
5. **Gold-standard benchmark:** Finish **`SCUBA/BARREL.PLG`** first (`24` verts, `20` faces, **`44` tris** = 18 quads + 2 hexagonal caps → beveled wet timber staves, irregular rim, 2 corroded iron hoops, distinct wet end-grain roughness), then `PLANKS.PLG`, `WHEEL.PLG` (`56` tris), and 3-frame `SAIL.PLG` (matching resolved `userep` order) as one approved family before commissioning additional props.

---

## 7. Asset collation & clearance status (Vault Built)

The cleared vault is now live in `sources/` (`1,704` files, `22.74 MB`) and tracked in [ASSET_LEDGER.md](credits/ASSET_LEDGER.md) and [ASSET_LEDGER.csv](credits/ASSET_LEDGER.csv).

- **Tier A — Stored & Cleared for v1 / Tooling:**
  - *Virtual SCUBA* (`sources/rend386/scuba/`, 37 PLG, 3 WLD — **primary modification/redistribution permission verified in `SCUBA.WLD:304–306`**, extracted to [SCUBA_WLD_NOTICE.txt](credits/notices/SCUBA_WLD_NOTICE.txt); still reconcile `SCUBA.txt` from `source.zip` and verify paid-store rights if commercial)
  - *Figures* (`sources/rend386/figures/`, 57 PLG on disk / 51 referenced by the 3 FIGs w/ intact notices, 6 ANI)
  - *Web3D VRML 2 Sourcebook & SIGGRAPH 98 Course* (`sources/web3d_vrml2sourcebook/`, BSD 3-Clause, 147 SIGGRAPH 98 + 269 chapter scenes incl. period `originals/monolith.wrl`, `originals/floor.wrl`, `originals/kbd.wrl`, `fire.jpg`, `stone2.jpg`, `tone1.wav` — per-file bundled media review required before commercial/club reuse; exclude `originals/.htaccess` via manifest allowlist)
  - *Car Ride* (`sources/rend386/car/`, explicit modify & upload permission; commercial unspecified)
  - *REND386 Core (`demo4`, `devel5`, `prims`, `plgstars`, Public Domain `PRISM.C`), `WLD2VRML`, `OGRE 5.0` (98 generic objects + exact `COLOR.DOC` RGB palette; 22 franchise-IP files excluded)* — **IMPORTANT:** `devel5/WPARSE.C` and `STATMACH.C` carry a commercial-contact clause (`credits/notices/REND386_DEVEL5_COMMERCIAL_NOTICE.txt`), and `wld2vrml` bundles AVRIL libs; treat both strictly as **clean-room format references**, never copy C code into MIT/commercial runtimes.
  - *AVRIL 2.0* (`sources/rend386/avril_gpl/`, **quarantined GPL-2.0** — format reference only, never mix into MIT code)
- **Stored Unaltered-Only (`sources/archival_unaltered_only/`):** *King Me* and *Virtual Chessboard* (unaltered redistribution only; barred from Enhanced modification without author permission).
- **Tier B — Cataloged Only (NOT in repo, outreach needed):** *DZZYLAND*, *Octopus Garden* (+ 11 UW HITL VRML worlds), *Valley*, *Fair*, *Dactyl*, *Cuttlefish/Nemeton* ephemera, etc.
- **Excluded / Do Not Use:** `r386w.zip` (Waite Group Press book copyright), `vr386.zip` (non-commercial code restriction), `btmate3.zip` (expired commercial beta), Philips *VNC: Virtual Nightclub*, Doom IWAD, Worlds Chat/WorldsPlayer proprietary binaries/worlds, and false positives.
- **Pending drop:** `source.zip` from `vr-archaeology-unearthed.flux-us.chatgpt.site` (returned `401 Unauthorized` to automated fetch).

---

## 8. Universe rules (The Canon)

1. **Claim-level provenance tags:** Attach `RECOVERED` (original files), `RECONSTRUCTED` (rebuilt from evidence), or `NEW` (contemporary work) to each *claim*—e.g., a barrel's placement is `RECOVERED`, its iron hoops are `NEW`, and an interpreted animation rate is `RECONSTRUCTED`—rather than hiding the distinction under one coarse label.
2. **Original is never "improved":** only documented format conversions (`COLORS.DOC` palette, `hither10` repair, coordinate conversion, period `originals/monolith.wrl` opaque start & `originals/kbd.wrl` release-triggered notes).
3. **Enhanced honors historical truth:** richer craft on the exact source objects, placements, pivots, and motions—no fabricated historical objects.
4. **Never fake history:** *Lost Megatripolis* stays an honest three-drawer research alcove (Doom Heaven/VirtualiTea account + printed URL, Sean Clark's REND386 rig, Jeffrey's Worlds Chat tie-dye memory + open call for dated files/screenshots).
5. **Physical & UX rules:** `1 unit = 1 meter`, Y-up, right-handed; single world clock per exhibit; stable IDs across editions; no combat, fail states, or pressure timers.
6. **World layout:** Cyberdelic **Zippieland Hub** (`NEW` projection booth with four live exhibit apertures) → isolated Exhibit Portals (freeing memory on exit) → separately dated, credited **MegaZippieland** commission (`NEW`, post-v1, showing every reused artifact beside its source object).
7. **Audio rules:** Recovered recordings (`tone1.wav`, 9,562 frames @ 6 kHz 16-bit mono) play untouched in their exhibit; contemporary sound/music is credited to named artists with a mute control and tagged `NEW`.

---

## 9. Hardened Execution Blueprint (4-Week Vertical Slice → v1)

```mermaid
flowchart LR
  W1["W1 Schema & Calibration Room"] --> W2["W2 Clean-Room Converter & Greybox"] --> W3["W3 4-Object Enhanced Slice & Parity"] --> W4["W4 Quest 3 & 3S 20-Min Qualification"] --> P4["P4 v1 Content Complete"] --> P5["P5 Horizon Store v1"] --> P6["P6 WebXR Companion + MegaZippieland"]
```

| Milestone | Deliverables | Hard Exit Test |
|---|---|---|
| **Week 1 — Evidence & Package Contract** | Pin Unity 6 LTS + URP + OpenXR + Meta SDK versions; version `manifest.json` JSON Schema (source ZIP/member hashes, include-instance paths, placement IDs, `##MULTI` ordinals, typed behavior tracks, irradiance atlas sidecar, claim-level provenance, rights decision); boot empty calibration room on Quest | Two clean runs on `scuba.zip` produce byte-identical JSON & Original GLB; all 37 PLGs, 158 placements, 2 decks, 6 carriers, 43 tracks, 6 `##MULTI` PLGs accounted for; repeated-include fixture passes |
| **Week 2 — Clean-Room Converter & Playable Control** | Independent VR386/REND386 behavior VM + Original SCUBA wreck; in-headset greyboxes of barrel, planks, wheel, and 3 sail poses; start Unity Quest spike | Golden traces verify whale vs wheel (`wh`), all 3 `ss` tracks, reversed `userep(1..3)` sail order, parented shark scale, `8000/80000` current overlap, crab 3-arg `moveto`; barrel = 44 tris, wheel = 56 tris; 72 vs 90 Hz yields identical logical state; zero Validator errors across Unity, Godot, Three.js |
| **Week 3 — Finished 4-Object Slice & Lighting Parity** | Hand-crafted Enhanced barrel, planks, wheel, and 3-frame sail + offline diffuse irradiance bake + generated Quest Addressable + portable preview + prewarmed render transaction | Hero registration within `1 mm`; neutral/underwater luminance parity `<= 5%`; 100 rapid ready-state toggles change both eyes on the same submitted frame with zero hitch, audio restart, or allocation |
| **Week 4 — Thermal, Comfort & Production Gate** | Warmed **20-minute standalone session on physical Quest 3 and Quest 3S** (72 Hz, AppSW off); Monolith (`originals/monolith.wrl`) & Keyboard (`originals/kbd.wrl`) event fixtures | App p95 `<= 13.89 ms`, GPU p95 `<= 11.5 ms` on both headsets; zero repeatable swap hitch; flat memory across 10 exhibit visits; Jeffrey approves wreck in headset → **release heavy-build budget** |
| **P4–P5 — v1 Content & Launch** | Full Enhanced SCUBA; Enhanced-lite Figures, Monolith, Keyboard; Zippieland Hub + Lost Megatripolis Research Alcove; Horizon Store release | Every shipped file traced to `ASSET_LEDGER.csv`; rights, comfort, and store checklists cleared |
| **P6 — Expansion** | Re-activate Three.js WebXR companion (desktop, Quest Browser, Vision Pro Safari); *MegaZippieland* first commission; rotating cabinet (*Car Ride* or `aTorch` LOD study, or *DZZYLAND* if rights clear) | Separate scoping addendum & rights record per world |

---

## 10. Key Risks

| Risk | Mitigation |
|---|---|
| Enhanced art quality falls short ("no crappy AI 3D") | Hard §6 policy, in-headset greybox gate, gold-standard 4-object family signed off before scaling, dedicated veteran 3D artist |
| Underwater alpha overdraw blows Quest 3/3S 13.89 ms budget | Offline baked irradiance, opaque depth-graded fog shader, bounded light shafts, Week 4 RenderDoc/OVR Metrics qualification |
| Commercial rights ambiguity (`SCUBA.WLD` paid-store silence, `devel5` commercial clause, Web3D bundled JPG/WAV, Unity industry vs entertainment terms) | Clean-room converter (zero `devel5`/AVRIL C reuse), decide free museum vs paid store in §11, verify Unity eligibility & close per-file rights list before store launch |
| Unity Pro cost if native Vision Pro becomes urgent | Engine-agnostic Exhibit Package + Godot 4.8+ fallback (native visionOS, MIT `$0`) + Safari WebXR companion |
| Parser/VM regressions (`wh` alias clash, reversed `userep`, `hither10`, `8000` current overlap) | Golden behavioral & numerical fixtures in Week 1–2 CI grounded in [Source_Asset_Technical_Audit.md](research/Source_Asset_Technical_Audit.md) |

---

## 11. Six Decisions for Jeffrey to Lock Now (v1.0 Sign-Off)

1. **Platform & scope:** Approve Option F (Unity 6 LTS native Quest 3/3S at 72 Hz, one fully Enhanced SCUBA + three Enhanced-lite exhibits), with the web companion and *MegaZippieland* scheduled post-v1.
2. **Hardware:** Confirm physical Quest 3 and/or Quest 3S availability for Week 4 qualification and who runs/records the traces.
3. **Art ownership:** Commission one veteran environment/prop artist for the 4-object SCUBA slice (with Jeffrey directing greybox & headset sign-off), or reserve equivalent uninterrupted solo production time.
4. **Package & lighting:** Approve one portable exhibit contract, one offline Blender diffuse-irradiance bake, generated Quest Addressables, and a zero-allocation ready-state instant switch as the release gate.
5. **Distribution & rights:** Choose **free museum release** vs **paid Horizon Store release** now; drop `source.zip` into `D:\zippieland\` to reconcile `SCUBA.txt` / `FIGURES.txt` / `web3d-provenance.json`, confirm Unity license eligibility, and close per-file rights for that distribution.
6. **Curatorial identity:** Confirm **Zippieland** (Hub), **Lost Megatripolis** (three-drawer research alcove), and **MegaZippieland** (post-v1 commissioned club), crediting contemporary artists alongside recovered creators.
