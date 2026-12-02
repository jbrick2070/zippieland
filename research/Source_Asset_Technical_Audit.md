# Zippieland: Source Asset Technical Audit

**Date:** 1 December 2026  
**Scope:** Direct byte- and syntax-level audit of the cleared raw archives stored in [sources/](../sources/README.md) (`1,702` files, `22.74 MB` across `sources/` and `credits/notices/`). Every figure below was measured directly from disk.

---

## 1. REND386 / VR386 World & Model Telemetry

| Cleared Archive | `.WLD` | `.PLG` | `##MULTI` PLGs | `.FIG` | `.ANI` | Unique PLG Verts | Unique PLG Polys | Unique PLG Tris | `object` Placements | `polyobj` / `polyobj2` | `animation` Blocks |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| **Virtual SCUBA** (`sources/rend386/scuba/unpacked/`) | 3 | 37 | 6 | 0 | 0 | 1,083 | 891 | 1,469 | 158 | 2 | 43 (`31` world + `12` currents) |
| **Figures** (`sources/rend386/figures/unpacked/`) | 1 | 57 | 0 | 3 | 6 | 1,070 | 913 | 1,698 | 4 (+3 `figure`) | 0 | 3 |
| **Car Ride** (`sources/rend386/car/unpacked/`) | 2 *(1 dup)* | 21 | 0 | 3 | 0 | 1,037 | 817 | 1,968 | 48 *(x2 in dup WLD)* | 1 *(x2)* | 4 *(x2)* |
| **REND386 Demo4 ROOM** (`sources/rend386/rend386_core/demo4/ROOM/`) | 1 | 28 | 2 | 2 | 0 | 392 | 254 | 476 | 39 | 10 | 0 (`2` `task`) |
| **AVRIL SAMPLE (GPL-2.0)** (`sources/rend386/avril_gpl/unpacked/SAMPLE/`) | 1 | 26 | 2 | 1 | 3 | 356 | 258 | 438 | 39 | 10 | 0 (`2` `task`) |

*(Note: `Figures` contains `57` PLG files on disk — `19` in `3dman/`, `17` in `dragon/`, `21` in `robot/` — vs `51` cited in the earlier brief, because several alternate/unused PLGs such as `DRAGON1.PLG` and `CHEST3.PLG` sit alongside the active `.FIG` parts in `figures.zip`. Our converter must record both referenced and unreferenced PLGs in the manifest.)*

---

## 2. Virtual SCUBA Deep Dive (Phase 1 Converter Contract)

The converter must handle every real directive found across `SCUBA.WLD` (`306` lines), `SCUBA/FISH.WLD` (`238` lines), and `SCUBA/CURRENT.WLD` (`78` lines):

### 2.1 Critical Parser Edge Cases Observed in the Real Files (Verified against `devel5` C reference)
1. **Duplicate object aliases — declaration-order binding (5 collisions verified):**
   - `wh` (`2`x — first the whale in included `FISH.WLD:139`, later the ship wheel in `SCUBA.WLD:136`), `ss` (`3`x), `sw` (`3`x), `bb` (`6`x), `mt` (`8`x).
   - **Rule:** Expand `include` in place with active DOS `loadpath` and bind each animation target at parse time to the **latest preceding** matching declaration (matching `WPARSE.C:119` & `STATMACH.C:352`). A naive global last-name-wins pass makes the whale animate the ship's wheel! Assign deterministic placement IDs using `<include_instance_path>#<record_index>`.
2. **Missing whitespace typo (`hither10`):** Both `SCUBA.WLD:7` and `FIGURES.WLD:2` contain `hither10`. The `devel5` dispatcher compares the full token and ignores unknown commands; record the raw literal AND normalized editorial intent (`hither 10`) in metadata.
3. **Multi-representation (`##MULTI`) PLG animation frames — REVERSED `userep` ORDER!**
   - Detect `##MULTI` *before* stripping `#` comments! Six PLGs have multiple sub-objects: `SAIL.PLG` (`3` frames, all labeled `sail_50`), `MANTA1.PLG` (`4` frames), `FISHO.PLG`, `FISHR.PLG`, `SHARK.PLG`, and `SEAWEED.PLG`.
   - **Critical catch verified in `devel5/3DSUPP.C:230` & `STATMACH.C:396`:** `3DSUPP.C` inserts equal-threshold (`<=`) representations at the **head** of `replist`, and `userep(n)` indexes `n - 1` from the head (`0` = auto). Therefore, for `SAIL.PLG` where all three blocks share `_50`, **`userep(1)` selects physical block 3, `userep(2)` selects block 2, and `userep(3)` selects block 1**! Store file ordinal, screen-size threshold, runtime ordinal, and source selector separately.
4. **Coordinate system, scale, and explicit double-sided faces:**
   - REND386 is **left-handed, Y-up, +Z into screen**, `WORLDSCALE` default `1 mm/unit` (`0.001 m/unit`). Note: `BARREL.PLG` (`550` units tall × `6` foredeck scale) becomes **`3.30 m`** at `0.001 m/unit` — review scale in headset before commissioning life-sized props. Scale PLG geometry separately from parent motion segments so `reef1`'s `.01` scale does not shrink child shark offsets!
   - `WHEEL.PLG` (`40` verts, `28` polys, **`56` tris**) uses 14 reverse-wound quad pairs for double-sided faces; `BARREL.PLG` (`24` verts, `20` polys: 18 quads + 2 hexagonal caps) triangulates to **`44` triangles** (not 40!). Check normal orientation per face rather than blindly reversing indices.
5. **16-bit REND386 color/surface encoding (`COLORS.DOC` + `COLORMAP.C` + `ogre41_COLOR.DOC`):**
   - Format `H R SS CCCC BBBBBBBB`:
     - `H` = on-file surface-map lookup bit (low 15 bits index map); `R` = reserved (`0`).
     - `SS = 00`: fixed color (direct 256-color index if `CCCC == 0`, else base hue + top 4 bits of `B`).
     - `SS = 01`: cosine-lit flat shading (`0x1366` barrel = lit, hue `3`, brightness `0x66`).
     - `SS = 10`: pseudo-metallic shade cycle (`0x26ff` gold coin, `0x21ff` crab).
     - `SS = 11`: patterned transparency (`0x3fff` bubble, `0x36ff` window — alternating dot rows).
   - Store the raw 16-bit word alongside the period palette mapping (`ogre41_COLOR.DOC` RGB base table + nonlinear ramp) as a documented period profile.
6. **Overlapping `CURRENT.WLD` sensor band & primary `SCUBA.WLD` permission notice:**
   - `CURRENT.WLD:56` (`LEVEL 5`) uses `sensor(x,8000,x x,100000,x)[exit][]` (overlapping `LEVEL 2–4`, which end at `80000`) — preserve the literal and test boundaries `7999/8000/80000/80001`.
   - `SCUBA.WLD:304–306` contains Dennis McKenzie's primary modification/redistribution notice (`credits/notices/SCUBA_WLD_NOTICE.txt`).

### 2.2 Complete VR386 Animation Verb Set in SCUBA (43 Tracks)
All `43` animation tracks (`13` in `SCUBA.WLD` + `18` in `FISH.WLD` = `31` world tracks, plus `12` in `CURRENT.WLD` = `6` two-track automatic camera currents) use **8 `do` verbs** in SCUBA (`Figures` additionally uses `poslimit`, dotted segment paths like `dgn.tounge`, and `timer` in `FIRE.ANI`; `Car Ride` adds variables, `if`, selection, and text):

| Verb | Count | Files | Role |
|---|---:|---|---|
| `userep` | 63 | `SCUBA.WLD`, `FISH.WLD` | Switch `##MULTI` mesh representation frame (`1..N` walks head-inserted `replist`; `0` unlocks auto) |
| `step` | 45 | All 3 WLDs | Incremental position/rotation step (`x` = zero increment) |
| `postest` | 21 | `SCUBA.WLD`, `FISH.WLD` | Bounding-box / coordinate test with `[outside][inside]` or branch arms (`x` = unconstrained) |
| `attach` | 16 | `CURRENT.WLD` | Attach (`1`) / detach (`0`) visitor camera to automatic current carrier |
| `moveto` | 8 | `SCUBA.WLD`, `FISH.WLD` | Teleport/reset object transform (`x` = preserve component; crab uses 3-arg form) |
| `rotlimit` | 7 | `FISH.WLD` | Clamp rotation and branch state |
| `sensor` | 6 | `CURRENT.WLD` | Inclusive AABB zone test (first branch runs when *outside*, e.g. `[exit][]`) |
| `rottest` | 1 | `FISH.WLD` | Rotation angle test with branch |

### 2.3 Gold-Standard Vertical Slice Target Measurements (`SCUBA`)
- `BARREL.PLG`: `24` verts, `20` polys (**`44` tris** = 18 quads + 2 hexagonal caps), single surface word `0x1366` (550 units tall; `3.30 m` at `×6` foredeck scale under `0.001 m/unit`).
- `WHEEL.PLG`: `40` verts, `28` polys (**`56` tris**, 14 double-sided quad pairs), surface word `0x1388`.
- `SAIL.PLG`: `##MULTI` with `3` animation frames (`sail_50`, 11 verts, 10 polys each — watch reversed `userep(1..3)` → physical blocks `3..1` mapping!).
- `PLANKS.PLG` + `MAST.PLG` + `BEAMS.PLG` + `WHOUSE.PLG`: modular wreck superstructure suitable for trim-sheet PBR authoring and GPU instancing.

---

## 3. Web3D `Vrml2Sourcebook` & `Siggraph98Course` Audit

Stored cleanly at [sources/web3d_vrml2sourcebook/](../sources/web3d_vrml2sourcebook/license.txt) (`1,171` files, `18.16 MB` after removing `7` non-asset MooTools slideshow JS files; note `Siggraph98Course/originals/.htaccess` stays excluded by manifest allowlist during release builds):

- **SIGGRAPH 98 Course:** `147` `.x3d` scenes, `147` `.wrl` translations, `212` untouched 1998 files in `Siggraph98Course/originals/` (including `originals/monolith.wrl`, **`originals/kbd.wrl`**, `originals/floor.wrl`, `fire.jpg`, `stone2.jpg`, `tone1.wav`), plus `60` scene textures/reference images and archival `.wav` audio (`tone1.wav`, `air.wav`, `clunk1.wav`, `clunk2.wav`, `dropbrk.wav`, `paddle.wav`, `ping.wav`, `prop.wav`, `water.wav`, `willow1.wav`).
- **VRML 2 Sourcebook Chapters 02–31:** `269` additional `.x3d` scenes (plus `.wrl` counterparts, textures, and JS scripts like `donutmaker.js` and `Figure30_1ScriptSlidingBall.js`).
- **Key verified v1 exhibits:**
  - `originals/monolith.wrl` + `originals/floor.wrl` + `fire.jpg` (`3,442 B`) + `stone2.jpg` (`8,306 B`) — period `monolith.wrl` starts all six outer facades opaque (`transparency 0.0`) with unlit textured inner fire (`material NULL`), whereas later `Monolith.x3d` sets `transparency='1.0'`. Use `originals/monolith.wrl` for Original (`opacity = 1 - fraction`, non-looping 4.0–6.5 s timers, no authored fade-back route).
  - **`originals/kbd.wrl`** + `Keyboard.x3d` + `tone1.wav` (`19,170 B`, verified `9,562` mono 16-bit PCM frames at `6 kHz`, 13 pitch ratios `1.0` to `2.0`, `TouchSensor.touchTime` fires on release over key). *(Note: `Keyboard.x3d` metadata cites `originals/keybd.wrl`, whereas the actual archived file is `originals/kbd.wrl`.)*
- **Strong future BSD-3 exhibit candidates already in hand:** `Castle`, `DungeonRoom`, `Robots`, `Temple`, `Windmill`, `Arches`, `aTorch` (3-level LOD animated torches), and `PlayYard` inside `Siggraph98Course/`.

---

## 4. Additional Cleared Assets Ready for Prototyping

- **Car Ride (`sources/rend386/car/`):** `21` PLGs (`1,968` tris), `3` hierarchical `.FIG` assemblies (`CAR.FIG`, `AUTO.FIG`, `SEAT.FIG`), `4` animations using `if` conditionals—a great Phase 1 parser stress test alongside SCUBA and Figures.
- **OGRE 5.0 (`sources/rend386/ogre/`):** `98` generic procedural `.OSF`/`.PLG` models (including aquatic/island props like `BUOY`, `SHARK`, `SHARK2`, `PIRAHNA`, `KINGFISH`, `TIKI_1..5`) + C++ generator source + exact REND386 `COLOR.DOC` RGB table.
- **PRISM v1.1 (`sources/rend386/rend386_core/prism/`):** Public-domain column/portico generator (`PRISM.C` + `PORTICO.FIG` + fluted column PLGs).
