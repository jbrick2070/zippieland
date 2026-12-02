# Zippieland: Engine & Platform Decision Research Report

**Date:** 1 December 2026  
**Prompt answered:** [Engine_Decision_Research_Prompt.md](Engine_Decision_Research_Prompt.md)  
**Priority:** Best achievable hand-crafted PBR visual quality on standalone **Meta Quest 3 / 3S** first, while keeping web reach (desktop, Quest Browser, Vision Pro Safari) and future native glasses/visionOS cheap to open later.

---

## 1. Executive Recommendation

**Primary pick: Option F — Dual-Player Architecture (Unity 6 LTS Native Quest Flagship + Engine-Agnostic Exhibit Package + Existing Three.js Web Companion later).**

- **Build first:** A native Android/Vulkan Meta Quest app in **Unity 6 LTS** (URP Render Graph + OpenXR + Meta XR SDK + `glTFast 6.x`). This gives the highest achievable visual quality, best on-device profiling, and cleanest standalone XR optimizations (Application SpaceWarp with uGUI/TextMeshPro support, Fixed Foveated Rendering + Meta XR Subsampled Layout, ASTC textures, baked lightmaps + reflection probes) on the Snapdragon XR2 Gen 2 chipset shared by Quest 3 and Quest 3S.
- **Protect future reach:** Keep all high-value work **outside Unity**: the deterministic raw-archive converter (Node CLI), the normalized `scene/` JSON + `manifest.json` contract, the Blender `.blend` masters, and the validated glTF 2.0 `.glb` deliverables. The existing Three.js r187 WebXR player stays frozen as a reference and becomes the thin web-reach client later (reading the exact same Exhibit Packages with KTX2/lighter textures).
- **Strong runner-up / fallback: Option B — Godot 4.5–4.8 Native (Vulkan Mobile + OpenXR Vendors Plugin).** Godot has made major strides by late 2026: Vulkan Mobile FFR/AppSW improvements, GPU LightmapGI baking, MIT zero-cost licensing, and **native Apple Vision Pro (visionOS) support** (unlike Unity, which still gates visionOS/PolySpatial behind paid Unity Pro even at `$0` revenue). If Unity Pro licensing for visionOS or closed-engine dependency becomes a blocker, Godot 4.x is the cleanest fallback because the `.glb` + `manifest.json` package transfers without re-authoring art.

### Switch / Kill Triggers
- Switch from **Option F (Unity)** → **Option B (Godot 4.x)** if: (1) native Apple Vision Pro becomes an immediate v1 requirement and you want to avoid Unity Pro licensing, OR (2) the 2-week Quest 3 spike shows `glTFast` runtime swap / URP overhead cannot hold p95 `< 13.89 ms` (72 Hz) without unacceptable compromise.
- **Reject Option G (Unity → WebXR export)** permanently: Unity has no official WebXR support; community `De-Panther/unity-webxr-export` ships heavy WebGL/WebGPU payloads and underperforms thin native Three.js on Quest Browser and Vision Pro Safari.
- **Reject Option C (Unreal Engine 5)** for standalone Quest shipping: Nanite and Lumen remain unsuitable for standalone mobile VR; mobile Quest UE5 requires Mobile Forward Shading + Meta's UE fork, adding large engine/build weight for a small team.

---

## 2. Weighted Comparison Matrix (Options A–G)

Weights per [Engine_Decision_Research_Prompt.md](Engine_Decision_Research_Prompt.md): Quest visual ceiling `30%`, Quest profiling `15%`, glTF/Blender pipeline `15%`, edition-switch implementation `10%`, web reach later `10%`, Vision Pro reach later `10%`, cost/licensing `5%`, team/hiring `5%`. Raw scores `1–5`.

| Option | Visual (30%) | Tooling (15%) | glTF (15%) | Switch (10%) | Web Later (10%) | Vision Pro (10%) | Cost (5%) | Hiring (5%) | **Weighted Total** |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **F. Unity 6 Quest + Thin Three.js Web (Shared Package)** | 5 | 5 | 5 | 5 | 5 | 4 | 4 | 5 | **4.85** |
| **A. Unity 6 Native Quest Only** | 5 | 5 | 5 | 5 | 2 | 4 | 4 | 5 | **4.55** |
| **B. Godot 4.x Native Quest (+ visionOS)** | 4 | 3.5 | 4.5 | 4.5 | 3 | 4.5 | 5 | 3 | **4.00** |
| **D. Three.js WebXR Horizon Store PWA** | 3 | 3 | 5 | 4.5 | 5 | 4 | 5 | 4 | **3.80** |
| **E. Babylon.js WebXR (+ PWA)** | 3 | 3 | 4.5 | 4.5 | 5 | 4 | 5 | 3 | **3.68** |
| **G. Unity 6 Quest + De-Panther WebXR Export** | 4.5 | 5 | 4.5 | 4 | 2 | 3 | 4 | 4.5 | **4.10** |
| **C. Unreal Engine 5 (Meta Fork) Standalone Quest** | 4 | 4 | 3.5 | 3.5 | 1 | 2 | 4 | 3.5 | **3.35** |

---

## 3. Verified Technical Findings (Late 2026)

### 3.1 Quest 3 / 3S Visual Ceiling & Native Features
- **Shared SoC, different display load:** Quest 3 and Quest 3S both run the **Snapdragon XR2 Gen 2**. Quest 3 drives higher-resolution panels than Quest 3S, making **Quest 3 the stricter pixel/fill-rate target**—budgets must be qualified on Quest 3 and verified on Quest 3S.
- **Unity 6 + URP + Vulkan:** Unity 6 integrates XR natively without legacy Oculus URP forks. URP's **Render Graph** is required for modern passes (note: Application SpaceWarp is incompatible with URP Compatibility Mode). Vulkan unlocks multi-view rendering, low-overhead submission, **Fixed Foveated Rendering (FFR)** / Quad Views, and **Meta XR Subsampled Layout** (which reduces memory bandwidth and peripheral foveation artifacts).
- **Application SpaceWarp (AppSW):** Renders at half display refresh (e.g., 36 FPS synthesized to 72 Hz) using motion vectors and depth for ~70% compute savings. In Unity 6 OpenXR/Meta XR, AppSW now supports uGUI and TextMeshPro motion vectors. **Important caveat for SCUBA:** AppSW is an opt-in safety net, not a crutch—alpha-blended underwater light shafts, fog planes, and particles break motion-vector extrapolation if placed carelessly in the half-rate pass. Aim for native **72 Hz** (or 90 Hz) *without* relying on AppSW first.
- **Godot 4.x Vulkan Mobile:** Supports GPU-accelerated **LightmapGI** baking, reflection probes, Vulkan FFR via the **Godot OpenXR Vendors** plugin (backed by Meta/W4 Games), and unified Khronos Android OpenXR loader. Still trails Unity in profiling ecosystem polish and Quest-specific shader/subsampled-layout maturity.

### 3.2 Horizon Store PWAs & WebXR SpaceWarp Reality Check
- **Packaging:** Meta Horizon OS supports packaging WebXR apps as Android App Bundles (AABs / Trusted Web Activities) via **Bubblewrap** for Meta Horizon Store distribution, launching straight into `immersive-vr`.
- **WebXR SpaceWarp limitation (critical for SCUBA):** Meta's browser WebXR SpaceWarp (draft WebXR Layers `XRProjectionLayer` + motion/depth buffers) **does not work reliably with translucent/alpha-blended objects in the main projection layer**—translucent surfaces must be isolated onto separate full-rate compositor layers, and half-rate logic raises controller latency.
- **Profiling gap:** WebXR PWAs rely primarily on Chrome DevTools over ADB; native Vulkan Quest builds unlock full **Meta Quest Developer Hub (MQDH)**, **OVR Metrics Tool**, **RenderDoc for Meta Quest**, **Perfetto**, and Unity Profiler/Frame Debugger.

### 3.3 glTF 2.0 Pipeline Fidelity
- **Unity `com.unity.cloud.gltfast` (glTFast 6.x):** Fully optimized for Unity 6 (Burst/Collections) and supports **all four** core Zippieland extensions:
  - `KHR_texture_basisu` (via Unity's **KTX for Unity** UPM package)
  - `EXT_meshopt_compression` (via **meshoptimizer decompression for Unity** UPM package)
  - `KHR_materials_variants` (native in glTFast — ideal for material-only Enhanced-lite editions)
  - `EXT_mesh_gpu_instancing` (native in glTFast — critical for instanced SCUBA planks, barrels, and coins)
- **Three.js & Godot 4:** Both natively support glTF 2.0 `.glb` + KTX2/meshopt/instancing, ensuring the same Blender → Khronos Validator → `gltf-transform` pipeline feeds every player cleanly.

### 3.4 Runtime Edition Switching Pattern (Unity 6)
- Keep one authoritative **Logical Simulation Graph** (`ExhibitSimulation` C# controller driven by the normalized `scene/` JSON: single world clock, logical object IDs, placement transforms, sail `userep` state index, monolith opacity, audio voices, collision/pick proxies).
- Attach an empty `VisualRoot` child under every logical placement node.
- Preload/stream the requested edition's `.glb` (or Addressables group) asynchronously off the main frame; instantiate disabled under `VisualRoot`; on the next frame boundary, toggle active state (`origRoot.SetActive(false); enhRoot.SetActive(true)`) and apply the current animation state index (`userep` frame / material opacity) in **one frame** with zero clock drift or audio drop.
- On exhibit exit, explicitly release `GltfImport` / `Addressables` handles and call `Resources.UnloadUnusedAssets()` between exhibits so VRAM stays bounded.

### 3.5 Apple Vision Pro & Licensing Comparison (Late 2026)
- **Unity Personal:** Free up to **`$200,000` USD** trailing 12-month revenue/funding for Quest, desktop, and mobile. **However, Apple visionOS / PolySpatial strictly requires Unity Pro regardless of revenue** (even at `$0`).
- **Godot 4.5–4.8:** MIT licensed (`$0`, no revenue caps, no platform tier locks) and now supports **native visionOS** (Mobile renderer immersive spaces, RealityKit integration via `GodotVision`, Apple PHASE spatial audio).
- **WebXR (Safari on visionOS):** Free, works via transient-pointer input, and fits Option F cleanly as the zero-cost Vision Pro entry point until/unless a native visionOS build is justified.

---

## 4. Recommended Quest 3 / 3S Technical Baseline (Unity 6 LTS)

| Setting | Baseline Choice | Notes |
|---|---|---|
| Engine | **Unity 6 LTS** | URP with **Render Graph** enabled (no Compatibility Mode) |
| Graphics API | **Vulkan** | Multi-view stereo enabled; OpenGL ES disabled |
| XR Stack | **Unity OpenXR Plugin + Meta XR All-in-One SDK** | Khronos OpenXR + Meta Quest features |
| Foveation | **Fixed Foveated Rendering (Medium/High) + Meta XR Subsampled Layout** | Cuts peripheral fragment load cleanly |
| Target Refresh | **72 Hz (`13.89 ms`) baseline**, stretch **90 Hz (`11.11 ms`)** | Hit 72 Hz natively *without* AppSW; reserve AppSW for emergency headroom |
| Visible Triangles | **200,000 – 500,000 tris/frame** (hard target `<= 350k` for SCUBA w/ animated fish) | Aggressive LOD0–LOD2 on deck/props |
| Draw Calls | **200 – 300 draw calls/frame** (ceiling `<= 400`) | GPU instancing + shared trim sheets + minimal unique shaders |
| Textures | **ASTC 4×4 (normals/hero) & ASTC 6×6 (albedo/ORM)**, mipmapped; `512–1024 px` props/env (no raw 4K on Quest) | Transcoded from master PNG/EXR or KTX2 |
| Lighting | **Baked GPU Lightmaps (Progressive GPU / Bakery) + Light Probes + Reflection Probes** | Max 1 directional / 0–1 real-time shadow caster; avoid real-time GI |
| Underwater Transparency | Keep overdraw strict: **vertex-fog / height-fog shader** over opaque geometry + minimal sorted light-shaft cards + low-overdraw bubble sprites | Prevents mobile fill-rate collapse |
| Profiling | **MQDH + OVR Metrics + RenderDoc for Quest + Unity Frame Debugger** | Capture p50/p95/p99 over 20-minute warmed-up session |

---

## 5. Risks, Unknowns, and Unverified Items

| Item | Status / Risk | Mitigation |
|---|---|---|
| Exact Meta Horizon Store revenue share & current store-review SLA for museum/non-game apps | **Unverified in this pass** (confirm in Meta Horizon Developer Portal before store submission) | Sideload + Release Channels first; verify store fees before commercial launch |
| Runtime `glTFast` vs build-time Unity asset import for ASTC/lightmap baking | Runtime `.glb` loads skip Unity's baked lightmap UV2/static-batch baking unless lightmaps are either baked in Blender (custom lightmap texture channel) or imported into Unity scenes per exhibit | **Recommended hybrid:** keep `.glb` as the canonical cross-engine interchange, and for the native Quest build import `.glb` at build time into Unity Addressables so Unity's Progressive GPU / Bakery lightmapper and ASTC compressor produce peak visuals—while keeping runtime `glTFast` available for user-loaded/custom `.PLG` exhibits |
| Exact `SCUBA.txt` commercial clause | Pending drop of `source.zip` from `vr-archaeology-unearthed.flux-us.chatgpt.site` | Do not sell a commercial Quest store build containing SCUBA until `SCUBA.txt` is archived and verified |
| Underwater transparency overdraw on Quest 3 | High fill-rate risk if fog + light shafts + bubbles overlap | Measure in RenderDoc during the 2-week spike |

---

## 6. Two-Week Technical Spike Plan (Prove Option F on Physical Quest 3)

**Goal:** Stand beside the SCUBA wreck on a physical Quest 3 at native 72 Hz, toggle between Original and gold-standard Enhanced **barrel + deck plank section + wheel + 3-frame moving sail** mid-motion with zero hitch, and log a 20-minute warmed-up frame-time trace.

| Days | Deliverable | Pass Gate |
|---|---|---|
| **Days 1–2** | Deterministic Node converter (`sources/rend386/scuba/` → `scene.json` + `original.glb`), verifying all 37 PLGs, 158 placements, 2 `polyobj2` decks, duplicate alias disambiguation (`wh`, `ss`, `sw`, `bb`, `mt`), and 31+12 animation tracks | Two runs produce byte-identical JSON & GLB; Khronos Validator = 0 errors |
| **Days 3–5** | Blender gold-standard pass on **BARREL.PLG** (24-vert reference → beveled staves + 2 iron hoops + wet end-grain ORM PBR) + **SAIL.PLG** (all 3 `##MULTI` animation states matched at pivot) + deck plank trim sheet | Passes all Scoping Spec §6.2 gates; opens cleanly in Unity, Godot, and Three.js |
| **Days 6–8** | Unity 6 LTS Quest 3 project (URP Render Graph, Vulkan, OpenXR + Meta XR SDK, FFR + Subsampled Layout, baked lightmaps + reflection probe, teleport + snap turn + fixed viewpoints) loading the SCUBA package and running the 8-verb VR386 animation VM | Single-frame Original ↔ Enhanced swap while sail cycles across its 3 `userep` frames; zero transform jump or clock reset |
| **Days 9–10** | Physical Quest 3 profiling: MQDH + OVR Metrics + RenderDoc capture over a 20-minute warmed-up session (including repeated mode switches and XR pause/resume) | p95 frame time `<= 13.89 ms` (72 Hz), draw calls `<= 300`, no repeatable hitch on edition switch; written decision memo locking Unity vs Godot |
