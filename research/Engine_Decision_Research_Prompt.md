# Research Prompt: Zippieland Engine & Platform Decision (Dec 2026)

Copy everything below the line into a deep-research tool.

---

You are a senior XR technical director advising a small team. Research **current (late 2026) facts with cited sources and version numbers** and recommend an engine/platform strategy for the project below. Flag anything you cannot verify as unverified. Prefer official docs, release notes, and Meta/Unity/Godot/Khronos/Apple sources; use forum or blog posts only as supporting evidence and label them.

## Project
**Zippieland: Lost Worlds of VR** is a VR museum of recovered 1990s virtual worlds (REND386 PLG/WLD/FIG files, VRML/X3D scenes). Each world has two visual editions bound to the same logical objects:
- **Original:** source-faithful low-poly geometry and palette.
- **Enhanced:** hand-modeled, high-quality PBR art (Blender masters, glTF 2.0 `.glb` interchange, baked lighting). **No AI-generated meshes.** Visual quality is the #1 priority.

Visitors can switch editions mid-animation (e.g., a sail mid-motion) with no hitch, no clock reset, and no audio interruption. The flagship exhibit is an underwater shipwreck (timber, iron, canvas, fog, light shafts, particles). A web player built on Three.js r187 + WebXR already exists for four exhibits. The four existing GLBs (114 meshes, 4,418 triangles) also import into Godot 4.7.2.

## Goal
1. **First target: a native Meta Quest app** (Quest 3 / 3S) with the best achievable visual quality at a stable 72 or 90 Hz.
2. **Later:** web reach (desktop browser, Quest Browser, Apple Vision Pro Safari) and possibly a native Apple Vision Pro app.

## Options to evaluate
A. **Unity 6 (LTS)** with URP + OpenXR + Meta XR SDK, native Android/Vulkan build for Quest.
B. **Godot 4.x** with OpenXR + Godot OpenXR Vendors plugin, native Quest build.
C. **Unreal Engine 5.x** (including Meta's fork, if relevant) for standalone Quest.
D. **Three.js WebXR app packaged as a Quest store PWA** (installable from the Meta Horizon Store).
E. **Babylon.js WebXR** (optionally packaged as PWA).
F. **Unity native Quest + a separate Three.js web player**, both reading a shared engine-agnostic exhibit package (scene JSON + GLB).
G. **Unity native Quest + Unity WebGL/WebGPU build with WebXR export** (e.g., De-Panther WebXR Export) for web reach.

## Questions to answer (with citations)
1. **Quest visual-quality ceiling per option:** renderer features usable on Quest 3 at 72/90 Hz (baked lightmaps and light probes, reflection probes, MSAA, tonemapping/post, fog, transparency cost, shader variants), plus Application SpaceWarp, fixed/eye-tracked foveated rendering, Vulkan vs GLES, and dynamic resolution. Which option gives the most headroom for high-end hand-made PBR art?
2. **Performance tooling on Quest:** profilers available per option (Meta Quest Developer Hub, OVR Metrics, RenderDoc for Quest, Perfetto, engine profilers). What can WebXR/PWA apps measure vs native apps?
3. **Is a Quest PWA a real store app today?** Current Meta Horizon Store policy for PWAs/WebXR apps, packaging tool, store review, discoverability, performance differences from native, and missing features (SpaceWarp, store entitlements, in-app purchase, etc.).
4. **Unity → WebXR:** current official status of WebXR in Unity 6, maturity of community packages, build size and load time, Quest Browser and Vision Pro Safari support, WebGPU status. Is option G viable for a quality-first product?
5. **glTF pipeline fidelity:** how well each option imports glTF 2.0 with `KHR_texture_basisu`, `EXT_meshopt_compression`, `KHR_mesh_quantization`, `KHR_materials_variants`, `EXT_mesh_gpu_instancing`, `KHR_materials_emissive_strength` (Unity glTFast, Godot importer, Unreal glTF importer, Three.js, Babylon). Editor import vs runtime loading.
6. **Runtime edition switching:** best pattern in each engine for swapping render meshes and materials on the same transforms in one frame, with streaming (Unity Addressables, Godot resource loading, Unreal streaming, web fetch). Memory release on exhibit exit.
7. **Apple Vision Pro path:** native (Unity PolySpatial / visionOS fully immersive mode, licensing tier required as of late 2026; Godot visionOS status; RealityKit) vs Safari WebXR. Cost and effort to reach Vision Pro from each option.
8. **Licensing and cost** for a small team in late 2026: Unity Personal/Pro thresholds and any visionOS requirements, Unreal royalties, Godot (MIT), Babylon/Three (Apache/MIT). Also Meta store fees.
9. **Team and hiring:** availability of freelance 3D/tech artists experienced with each engine's Quest optimization.
10. **Precedents:** shipped Quest titles or museum/cultural-heritage VR apps with high visual quality in each engine, and any WebXR/PWA titles on the Horizon Store with notable visual quality.

## Required output
1. **Recommendation:** one primary strategy (from A–G or a justified hybrid), plus a fallback, and the conditions that would trigger switching.
2. **Scored comparison table** across: Quest visual ceiling (weight 30%), Quest performance tooling (15%), glTF/Blender pipeline fit (15%), edition-switch implementation (10%), web reach later (10%), Vision Pro reach later (10%), cost/licensing (5%), team/hiring (5%). Show raw scores 1–5 and the weighted total.
3. **Quest technical baseline** for the recommended option: engine version, render pipeline, XR plugin/SDK versions, graphics API, texture compression, target refresh rate, a starting triangle/draw-call/texture-memory budget for Quest 3 with sources, and recommended lightmapping tool.
4. **Risks and unknowns** with mitigations, and a list of claims you could not verify.
5. **A two-week spike plan** to prove the choice: get the SCUBA barrel and sail (Original + Enhanced) on a physical Quest 3, switch editions mid-animation, and capture p50/p95/p99 frame times over 20 minutes.
6. Full source list with URLs and access dates.
