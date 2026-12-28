codex : OpenAI Codex v0.180.0-alpha.5.1
At line:37 char:18
+ ... = $prompt | codex exec -m gpt-6.3-astra --effort high -s read-only -C ...
+                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: (OpenAI Codex v0.180.0-alpha.5.1:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError
 
--------
workdir: d:\zippieland
model: gpt-6.3-astra
provider: openai
approval: never
sandbox: read-only
reasoning effort: high
reasoning summaries: none
session id: 01a2bd31-a8a0-7ec1-a5c3-e913fa745b81
--------
user
You are Codex Astra performing formal QA Review #43 on Zippieland (D:\zippieland), branch 
feat/overnight-webxr-vertical-slice, Sprint 43: **1992-94 OGRE & PRISM Sculpture Garden — "The Sculptures Remember 
Their Making"** (0 Meshy credits, zero AI meshes, Enhanced-only) + ALL 3 Astra #42/#42b carryovers.

Please inspect directly in the repo:
1. player/src/visuals/sculptures-remember.js (SculpturesRememberController: 63/11076/3764 topology guard, 16 
#turntable placements, 39 primitive meshes, 1821 distinct points, 4671 distinct nonzero edges, 3092 palette faces, 6 
PRISM columns w/ fluted outlines + 0.25m/1.0m ticks, lintel, 16 plinths, zero-allocation Matrix4 carrier sync with 
matrixAutoUpdate=false, 12.8s silent 5-phase choreography, persistent courtyard contact shadows unlocked 
post-completion & hidden in incompatible modes, real _disposeOnce WeakSet guard).
2. player/src/visuals/cathedral-of-light.js (real _disposeOnce WeakSet guard & disposals/duplicateDisposals 
instrumentation).
3. player/src/main.js & player/src/style.css (eligibility, Make (G) / G hotkey ignoring repeat, scoped 
body.exhibit-ogre_gallery dock CSS, clearExhibit/setEdition/setTimeLens/setXRay cancellation & polish sync, render 
loop & stepSim syncTransforms after applyVmToVisuals(), stepOrbRitual syncCathedralLightBtn(), debug hooks).
4. tools/qa/capture_screenshots.py (pinned 6-file ARCHIVAL_SHA256 pre & post verification with ALL 6 archival write 
paths removed; explicit Temple Ritual interruption & pending-welcome regression suite; Sprint 43 ogre_make_proven 
suite).
5. The 3 new screenshots in qa_screenshots/: 11b_ogre_prism_survey.png, 11c_ogre_living_wireframe.png, 
11d_ogre_golden_exhibition.png + qa_report.json.

Verified results (just executed, EXIT CODE 0):
- 81/81 PNGs, console_errors: [], page_errors: []
- archival_hashes_ok: true (all 6 pinned SHA-256 digests verified pre- AND post-run!)
- temple_regression_proven: true (Ritual partial charge interrupts Cathedral & disables btn; pending welcome blocks at 
0.10s; active welcome blocks; recovers post-welcome; Cathedral disposals=3946, duplicateDisposals=0)
- ogre_make_proven: true
  - Topology: 63 meshes, 11,076 verts, 3,764 tris, 16 sculptures, 39 scMeshes, 1,821 points, 4,671 edges, 3,092 faces, 
6 columns, lintel, 16 plinths
  - 11b (2.20s, vp 4): survey, activeColumns=6, maxSyncErr=0
  - 4.30s: vertices, visiblePoints=1821, visibleEdges=0, visibleFaces=0, maxSyncErr=0
  - 11c (6.35s, vp 2): edges, visiblePoints=1821, visibleEdges=4671, visibleFaces=0, maxSyncErr=0
  - 8.65s: faces, visibleFaces=3092, maxSyncErr=0
  - 11d (10.55s, vp 0): exhibition, activePlinths=16, visibleFaces=3092, maxSyncErr=0
  - Done (12.90s): idle, completedCount=1, polishUnlocked=true, polishVisible=true, ownedGeos/Mats/Texs/Instances=0, 
disposals=218, duplicateDisposals=0, chimes_delta=0
  - Quat parity vs VM-only control run across ALL 6 timestamps: {'2.20': 0.0, '4.30': 0.0, '6.35': 0.0, '8.65': 0.0, 
'10.55': 0.0, '12.90': 0.0}; advanced=16/16
  - Polish modes: orig=false, split=false, timelens=false, xray=false, restored=true
  - Interrupts (orig/split/timelens/xray) & button toggle ALL true
  - 10-cycle rendered stress: completedCount=6, disposals=3308, duplicateDisposals=0, owned*=0, mem_base=2133/82 === 
mem_after=2133/82
  - Dock 1440x900: Enhanced 1244.81px (1072===1072), Split 1290.81px (1164===1164), Active 1244.81px (1072===1072)
- Node synthetic tests: OGRE_AUTH pass, OGRE_NO_PLINTH rejected, OGRE_MISSING_SCULPT rejected, DOUBLE_DISPOSE proved 
calls=1/disposals=1/dupes=1 on BOTH Cathedral & SculpturesRemember!
- npm run test:converter: 13/13 pass (406.8ms), npm run build: clean (215ms / 205ms).

Give a concise formal QA verdict:
- Verdict: GO or HOLD (list any blocking code/disposal/archival/isolation defects!)
- Scores (x/10): 11b, 11c, 11d, Carryovers (A/B/C), Craft & Disposal Safety, Overall, Archival Purity (10/10 x19?).
- Up to 3 small non-blocking polish items to fold into Sprint 44.
- Confirmation of Sprint 44 design seed: 1992 REND386 Demo Room — "The Room Remembers Its Inhabitant" (completing 
13-of-13 individual exhibit showcases, 0 cr, zero AI meshes).

codex
I’ll check the branch, source, capture suite, report, and three screenshots directly, then weigh the evidence for GO 
or HOLD.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Get-Location; git branch --show-current; 
git log -1 --oneline; git --no-optional-locks status --short; Get-Item player/src/visuals/sculptures-remember.js,player
/src/visuals/cathedral-of-light.js,player/src/main.js,player/src/style.css,tools/qa/capture_screenshots.py,qa_screensho
ts/11[bcd]*,qa_screenshots/qa_report.json | Format-Table Name,Length,LastWriteTime; Get-ChildItem -Name; Get-Command 
rg' in D:\zippieland
 exited 1 in 386ms:

feat/overnight-webxr-vertical-slice
21f00b4 feat(temple): Sprint 42 'The Cathedral of Light' + TempleRingRims (Astra #42b GO 9.8/10, 78 PNGs, 0 cr)
 M player/src/main.js
 M player/src/style.css
 M player/src/visuals/cathedral-of-light.js
 M qa_screenshots/01_hub.png
 M qa_screenshots/01b_hub_passport_alive.png
 M qa_screenshots/01c_hub_museum_awakens.png
 M qa_screenshots/01d_hub_museum_dreams.png
 M qa_screenshots/01e_hub_constellation_of_memory.png
 M qa_screenshots/01f_curator_closeup.png
 M qa_screenshots/01g_hub_maestro_constellation.png
 M qa_screenshots/01h_hub_curators_duet.png
 M qa_screenshots/01i_hub_portal_orchestra.png
 M qa_screenshots/01j_hub_portal_conductor.png
 M qa_screenshots/01k_hub_living_score.png
 M qa_screenshots/01l_hub_symphony_of_thirty.png
 M qa_screenshots/01m_hub_eternal_encore.png
 M qa_screenshots/02_scuba_original.png
 M qa_screenshots/03_scuba_enhanced.png
 M qa_screenshots/03b_scuba_whale_remembers.png
 M qa_screenshots/03c_scuba_looking_glass.png
 M qa_screenshots/04_scuba_split_lens.png
 M qa_screenshots/05_scuba_xray.png
 M qa_screenshots/06_monolith_mid_fade.png
 M qa_screenshots/06b_monolith_mirrors.png
 M qa_screenshots/06c_monolith_35.png
 M qa_screenshots/07_keyboard.png
 M qa_screenshots/07b_keyboard_memory_ascent.png
 M qa_screenshots/07c_keyboard_memory_36.png
 M qa_screenshots/07d_keyboard_memory_replay.png
 M qa_screenshots/07e_keyboard_memory_fold.png
 M qa_screenshots/08_figures.png
 M qa_screenshots/08b_figures_dragon_puppets.png
 M qa_screenshots/09_car_ride.png
 M qa_screenshots/09b_car_wind_airplane.png
 M qa_screenshots/09c_car_wind_landing.png
 M qa_screenshots/10_room_1992.png
 M qa_screenshots/12b_hand_pinch_universe.png
 M qa_screenshots/15c_temple_resonance_waves.png
 M qa_screenshots/15d_temple_vault_tracery.png
 M qa_screenshots/15e_temple_benediction.png
 M qa_screenshots/16_stairway_hub_1997.png
 M qa_screenshots/16b_stairway_trails.png
 M qa_screenshots/16c_stairway_silver_constellations.png
 M qa_screenshots/16d_stairway_six_doors_harmony.png
 M qa_screenshots/17_squisher_1997.png
 M qa_screenshots/17b_squisher_unfolding.png
 M qa_screenshots/17c_squisher_marey_37.png
 M qa_screenshots/17d_squisher_collapse.png
 M qa_screenshots/18_time_lens_scuba.png
 M qa_screenshots/20_museum_in_the_gap.png
 M qa_screenshots/20b_first_crown_closeup.png
 M qa_screenshots/20c_hand_oracle_closeup.png
 M qa_screenshots/20d_orbital_eye_closeup.png
 M qa_screenshots/20e_gap_archival_revelation.png
 M qa_screenshots/20f_high_five_across_time.png
 M qa_screenshots/20g_hand_waves_back.png
 M qa_screenshots/20h_gap_celestial_oculus.png
 M qa_screenshots/20i_gap_wing2_cathedral_of_motion.png
 M qa_screenshots/20j_gap_wing2_closeup.png
 M qa_screenshots/20k_gap_wing2_motion_demo.png
 M qa_screenshots/20l_gap_wing2_heartbeat_demo.png
 M qa_screenshots/20m_midnight_performance_crescendo.png
 M qa_screenshots/20n_midnight_performance_finale.png
 M qa_screenshots/20o_midnight_encore_recording.png
 M qa_screenshots/20p_midnight_encore_maestro.png
 M qa_screenshots/qa_report.json
 M tools/qa/capture_screenshots.py
?? player/src/visuals/sculptures-remember.js
?? qa_screenshots/11b_ogre_prism_survey.png
?? qa_screenshots/11c_ogre_living_wireframe.png
?? qa_screenshots/11d_ogre_golden_exhibition.png
?? research/Astra_Sprint43_Design.md
Path         
----         
D:\zippieland



Name                           Length LastWriteTime        
----                           ------ -------------        
sculptures-remember.js          37420 12/28/2026 7:03:10 AM
cathedral-of-light.js           33412 12/28/2026 6:52:49 AM
main.js                        291660 12/28/2026 6:56:46 AM
style.css                       12512 12/28/2026 6:56:46 AM
capture_screenshots.py         211834 12/28/2026 6:57:35 AM
11b_ogre_prism_survey.png      430941 12/28/2026 7:03:53 AM
11c_ogre_living_wireframe.png  396835 12/28/2026 7:03:53 AM
11d_ogre_golden_exhibition.png 295061 12/28/2026 7:03:54 AM
qa_report.json                 121215 12/28/2026 7:07:35 AM


commissions
credits
exhibits
player
qa_screenshots
research
shared
sources
tools
.gitignore
LICENSE
MORNING_REPORT.md
package.json
README.md
SPRINT_IMPROVEMENT_PLAN.md
THIRD_PARTY_NOTICES.md
Zippieland_Development_Brief.md
Zippieland_Scoping_Spec.md
Get-Command : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. 
Check the spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:2 char:385
+ ... -Table Name,Length,LastWriteTime; Get-ChildItem -Name; Get-Command rg
+                                                            ~~~~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [Get-Command], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException,Microsoft.PowerShell.Commands.GetCommandCommand
 

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Get-Content -Encoding UTF8 
research/Astra_Sprint43_Design.md; $i=0; Get-Content -Encoding UTF8 player/src/visuals/sculptures-remember.js | 
ForEach-Object { "$((++$i)) $_" }' in D:\zippieland
 succeeded in 443ms:
codex : OpenAI Codex v0.180.0-alpha.5.1
At line:36 char:18
+ ... = $prompt | codex exec -m gpt-6.3-astra --effort high -s read-only -C ...
+                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : NotSpecified: (OpenAI Codex v0.180.0-alpha.5.1:String) [], RemoteException
    + FullyQualifiedErrorId : NativeCommandError
 
--------
workdir: d:\zippieland
model: gpt-6.3-astra
provider: openai
approval: never
sandbox: read-only
reasoning effort: high
reasoning summaries: none
session id: 01a2bd20-4c01-7f51-a29f-8337769cbf50
--------
user
You are Codex Astra designing Sprint 43 for Zippieland (D:\zippieland), branch feat/overnight-webxr-vertical-slice:
**1992-94 OGRE & PRISM Sculpture Garden - "The Sculptures Remember Their Making"** (0 Meshy credits, zero AI meshes, 
Enhanced-only procedural layer inside enhancedExtrasGroup; keep 11_ogre_gallery.png baseline untouched byte-for-byte!).

Verified exact GLB topology of exhibits/ogre_gallery/original/scene.glb (just inspected in Node):
- 63 meshes, 11,076 vertices, 3,764 tris total
- 6 PRISM columns (prism_col_1..6 at x=[-7.5,-4.5,-1.5,1.5,4.5,7.5], z=-5.8, h=4.9, 228v/76t each) + prism_lintel 
([0,5.26,-5.8], 17x0.72x1.25)
- 12 hero OGRE sculptures on plinth_1..12 (1.45x1.05x1.45, top y=1.05):
  - Back arc: ogre_tiki_1 (-6.18,-2.66), ogre_tiki_2 (-4.10,-3.49), ogre_buoy (-1.44,-3.93), ogre_shark2 (1.44,-3.93), 
ogre_kingfish (4.10,-3.49), ogre_genie (6.18,-2.66)
  - Front arc: ogre_spaceshp (-9.27,1.08), ogre_sstation (-6.15,0.13), ogre_cog (-2.15,-0.38), ogre_spider 
(2.15,-0.38), ogre_the_eye (6.15,0.13), ogre_sword (9.27,1.08)
- 4 Domestic VR Cabinet furnishings on domestic_plinth_1..4: ogre_chair (-10.8,-3), ogre_table (-10.8,0.2), ogre_lamp1 
(10.8,-3), ogre_vase (10.8,0.2)
- CourtyardFloor ([0,-0.1,-0.8])
- 16 continuous turntable animation tracks (ogre_*#turntable) that MUST keep spinning smoothly and NEVER be mutated!

Also notice the bottom dock in 11_ogre_gallery.png currently has 5 viewpoints: Sculpture Courtyard | Island Wing | 
Sci-Fi Wing | Domestic Cabinet | PRISM Colonnade (so adding Make (G) needs compact ogre_gallery dock styling to keep 
Enter VR <= 1438px with scrollW === clientW).

Please also fold in the 3 Astra #42/#42b non-blocking carryovers:
1. Automated archival PNG hash verification in tools/qa/capture_screenshots.py (protecting 12, 14, 15, 15b, 19 AND 
11_ogre_gallery.png!).
2. Explicit Temple Ritual interruption and pending-welcome regression tests in capture_screenshots.py.
3. Real duplicateDisposals instrumentation in cathedral-of-light.js (and in the new Sprint 43 controller!).

Please design a crisp, museum-grade, visually unforgettable Sprint 43 spec covering:
1. Exact 5-phase choreography (~12.0s-13.5s, silent OR subtle harmonic clicks - recommend silent or single quiet tone, 
specify):
   - Survey (6 PRISM columns + lintel architectural drafting grid, colonnade measurement ticks, courtyard ground ring)
   - Vertices (amber/gold pinpoint vertices synced live to the rotating Enhanced sculptures without touching original 
transforms!)
   - Edges (luminous polygon wireframe edges tracing the actual rotating geometries - explain how to sync cheaply via 
Matrix4 into enhancedExtrasGroup so all 16 turntable tracks stay silky smooth!)
   - Faces (brief translucent palette-colored facet bloom revealing David Boeren & Chris Hand's 1992-94 REND386 
polygon craft)
   - Exhibition (all 12 plinths + optionally 4 domestic plinths breathe together in a calm sunset-gold wave, then 
gracefully dissolve)
2. Persistent Enhanced-only courtyard polish? (e.g. subtle limestone/terrazzo floor reflection cues, plinth contact 
shadows, or rim contrast - keep it restrained so 11_ogre_gallery.png stays byte-identical if captured BEFORE enabling 
or clearly gated!)
3. Exact trigger controls (G key, Make (G) button, optional XR gesture), mutual exclusion (Original/Split/Time 
Lens/X-Ray), and dock compacting so Enter VR stays <= 1438px.
4. Exact 3 new QA screenshot filenames (e.g., 11b, 11c, 11d) + viewpoint + phase timestamps so every phase looks 
dramatic and unmistakably distinct!
5. Brief Sprint 44 design seed (one remaining exhibit that hasn't had its "Remember" showcase yet - check which of the 
13 exhibits haven't!).

Keep the spec concise, actionable, and grounded in the actual repo files.

codex
I'll check the gallery loader, dock, QA script, and existing showcases so the spec fits the current branch and 
protects the archival capture.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git branch --show-current; git status 
--short; Get-ChildItem -Name; rg --files | rg 
'cathedral-of-light|capture_screenshots|temple-ritual|ogre_gallery.png|AGENTS.md|sprint-4'" in D:\zippieland
 exited 1 in 301ms:
feat/overnight-webxr-vertical-slice
commissions
credits
exhibits
player
qa_screenshots
research
shared
sources
tools
.gitignore
LICENSE
MORNING_REPORT.md
package.json
README.md
SPRINT_IMPROVEMENT_PLAN.md
THIRD_PARTY_NOTICES.md
Zippieland_Development_Brief.md
Zippieland_Scoping_Spec.md
rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:2 char:69
+ ... h --show-current; git status --short; Get-ChildItem -Name; rg --files ...
+                                                                ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'git ls-files player tools/qa | 
Select-Object -First 140; Get-ChildItem qa_screenshots -Name; Get-ChildItem exhibits -Name; git log -10 --oneline; 
Get-Content package.json' in D:\zippieland
 succeeded in 238ms:
player/index.html
player/package-lock.json
player/package.json
player/src/audio/spatial-audio.js
player/src/gap/museum-in-the-gap.js
player/src/hub/festival-hub.js
player/src/main.js
player/src/sim/hand-rig.js
player/src/sim/vrml-sim.js
player/src/studio-ref.js
player/src/style.css
player/src/ui/hud.js
player/src/visuals/advanced-shaders.js
player/src/visuals/castle-awakens.js
player/src/visuals/cathedral-of-light.js
player/src/visuals/edition-binder.js
player/src/visuals/first-touch.js
player/src/visuals/procedural-pbr.js
player/src/visuals/underwater-fx.js
player/src/xr/xr-rig.js
player/studio-ref.html
player/vite.config.js
tools/qa/capture_screenshots.py
01b_hub_passport_alive.png
01c_hub_museum_awakens.png
01d_hub_museum_dreams.png
01e_hub_constellation_of_memory.png
01f_curator_closeup.png
01g_hub_maestro_constellation.png
01h_hub_curators_duet.png
01i_hub_portal_orchestra.png
01j_hub_portal_conductor.png
01k_hub_living_score.png
01l_hub_symphony_of_thirty.png
01m_hub_eternal_encore.png
01_hub.png
02_scuba_original.png
03b_scuba_whale_remembers.png
03c_scuba_looking_glass.png
03_scuba_enhanced.png
04_scuba_split_lens.png
05_scuba_xray.png
06b_monolith_mirrors.png
06c_monolith_35.png
06_monolith_mid_fade.png
07b_keyboard_memory_ascent.png
07c_keyboard_memory_36.png
07d_keyboard_memory_replay.png
07e_keyboard_memory_fold.png
07_keyboard.png
08b_figures_dragon_puppets.png
08_figures.png
09b_car_wind_airplane.png
09c_car_wind_landing.png
09_car_ride.png
10b_room_hall_desk.png
10_room_1992.png
11_ogre_gallery.png
12b_hand_pinch_universe.png
12c_hand_palm_constellation.png
12d_hand_1992_silhouette.png
12_virtual_hand_1992.png
13b_slabs_green_transmission.png
13c_slabs_seven_gathering.png
13d_slabs_white_unity.png
13_slab_world_1996.png
14b_castle_survey_blueprint.png
14c_castle_coronation_spirals.png
14d_castle_kingdom_alive.png
14_castle_1997.png
15b_temple_remembers.png
15c_temple_resonance_waves.png
15d_temple_vault_tracery.png
15e_temple_benediction.png
15_temple_orb_1997.png
16b_stairway_trails.png
16c_stairway_silver_constellations.png
16d_stairway_six_doors_harmony.png
16_stairway_hub_1997.png
17b_squisher_unfolding.png
17c_squisher_marey_37.png
17d_squisher_collapse.png
17_squisher_1997.png
18_time_lens_scuba.png
19_castle_aurora_night.png
20b_first_crown_closeup.png
20c_hand_oracle_closeup.png
20d_orbital_eye_closeup.png
20e_gap_archival_revelation.png
20f_high_five_across_time.png
20g_hand_waves_back.png
20h_gap_celestial_oculus.png
20i_gap_wing2_cathedral_of_motion.png
20j_gap_wing2_closeup.png
20k_gap_wing2_motion_demo.png
20l_gap_wing2_heartbeat_demo.png
20m_midnight_performance_crescendo.png
20n_midnight_performance_finale.png
20o_midnight_encore_recording.png
20p_midnight_encore_maestro.png
20_museum_in_the_gap.png
qa_report.json
car
castle
figures
hand
keyboard
monolith
ogre_gallery
room
scuba
slabs
squisher
stairway
temple
catalog.json
21f00b4 feat(temple): Sprint 42 'The Cathedral of Light' + TempleRingRims (Astra #42b GO 9.8/10, 78 PNGs, 0 cr)
70cd40b feat(castle): Sprint 41 'The Kingdom Draws Itself' + First Touch polish (Astra #41b GO 9.8/10, 75 PNGs, 0 cr)
f8732b8 feat(hand): Milestone Sprint 40 'The First Touch' + Slab carryover (Astra #40c GO 9.8/10, 72 PNGs, 0 cr)
df18b85 feat(slabs): Sprint 39 The Seven Ways Light Remembers (Astra #39 GO 9.8/10, 69 PNGs, 0 cr)
bba0205 feat(stairway): Sprint 38 'The Six Doors Remember' + Squisher polish (9.8/10 GO, 0 cr)
3cf7faa feat(squisher): Sprint 37 'The Moment Before Impact' Marey 37 (9.8/10 GO, 0 cr)
f3d0c12 feat(keyboard): Sprint 36 'The Keys Remember' + audio/XR safety (9.7/10 GO, 0 cr)
430abbc feat(monolith): Milestone Sprint 35 'The Monolith Blinks' + Car Ride polish (9.7/10 GO, 0 cr)
cdc91b0 feat(car): Sprint 34 'The Wind Remembers' + Astra #33/#34 sign-off (9.7/10 GO, 0 cr)
b204345 Sprint 33: The Dragon's Shadow Puppets (1995 Figures puppet theatre, 52 PNGs & 10/10 purity)
{
  "name": "zippieland",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "description": "Museum-grade VR park of lost 1990s virtual worlds ??" clean-room converter and WebXR companion 
player.",
  "scripts": {
    "convert": "node tools/converter/src/cli.js",
    "convert:car": "node tools/converter/src/cli.js --include-car",
    "test:converter": "node --test tools/converter/test/converter.test.js",
    "test": "npm run test:converter",
    "dev": "npm --prefix player run dev",
    "build": "npm --prefix player run build",
    "qa:screenshots": "python tools/qa/capture_screenshots.py"
  },
  "license": "MIT"
}

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path player/src/main.js 
-Pattern 'ogre|temple|cathedral|ritual|enhancedExtrasGroup|KeyG|case .g.|mixer|turntable|keydown|remember' | 
ForEach-Object { \""'$($_.LineNumber) $($_.Line)" }' in D:\zippieland
 succeeded in 173ms:
18 import { KeyboardSim, MonolithSim, SquisherSim, TempleOrbSim } from './sim/vrml-sim.js';
22 import { CathedralOfLightController } from './visuals/cathedral-of-light.js';
58 const STAIRWAY_SEALS_TARGETS = ['temple', 'ogre_gallery', 'castle', 'monolith', 'slabs', 'figures'];
145   templeOrbSim: null,
159   orbRitual: { charge: 0, holdingDesktop: false, completed: false },
325   templeWelcome: {
346   templeOrbLights: [],
420 const cathedralLight = new CathedralOfLightController({
422   onStateChange: () => syncCathedralLightBtn(),
425 function isCathedralLightModeAllowed() {
428     state.exhibitId === 'temple' &&
437 function isCathedralLightEligible() {
438   const tw = state.templeWelcome;
440   const ritualBlocking = Boolean(state.orbRitual?.holdingDesktop || (state.orbRitual?.charge ?? 0) > 0);
441   const orbBlocking = Boolean(state.templeOrbSim?.active);
442   return isCathedralLightModeAllowed() && !welcomeBlocking && !ritualBlocking && !orbBlocking;
445 function syncCathedralLightBtn() {
446   const btn = document.getElementById('btn-temple-light');
448     btn.disabled = !isCathedralLightEligible() && !cathedralLight.isActive();
449     btn.classList.toggle('active', cathedralLight.isActive());
453 function triggerCathedralLight() {
454   if (cathedralLight.isActive()) {
455     cancelCathedralLight();
458   if (!isCathedralLightEligible()) return false;
459   const ok = cathedralLight.trigger();
460   syncCathedralLightBtn();
464 function cancelCathedralLight() {
465   const ok = cathedralLight.cancel();
466   syncCathedralLightBtn();
590     case 'ogre_gallery': return { bgHex: '#141c2c', exposure: 1.0 };
594     case 'temple': return { bgHex: '#040b18', exposure: 1.05 };
653   } else if (id === 'ogre_gallery') {
670   } else if (id === 'temple') {
779   } else if (exhibitId === 'ogre_gallery') {
835   } else if (exhibitId === 'temple') {
836     state.templeOrbLights = [];
837     // Authentic 1997 temple.wrl warm orange + crimson directional lights flanking the nave
849     state.templeOrbLights.push(orbLO, orbLE);
892     cancelCathedralLight();
896   syncCathedralLightBtn();
953     cancelCathedralLight();
964   syncCathedralLightBtn();
989   if (state.templeOrbSim) {
990     state.templeOrbSim.setMuted(!state.audioEnabled);
1028   cathedralLight.dispose();
1044   state.templeOrbSim = null;
1050   state.orbRitual = { charge: 0, holdingDesktop: false, completed: false };
1054   state.templeWelcome = {
1075   state.templeOrbLights = [];
1196       hud.showToast('1992 REMEMBERS YOU. ? The hand waves back.', 3400);
1220       if (cue.act === 1) hud.showToast('The Midnight Performance ? 24 s Cathedral Symphony begun!', 3400);
1225       hud.showToast('Encore Unlocked! Press B to conduct your own 8 s cathedral orchestra.', 4000);
1243         hud.showToast(`Replaying your ${ev.count}-note cathedral composition in harmony!`, 3400);
1352   exhibitStage.add(bound.enhancedExtrasGroup);
1517   } else if (exhibitId === 'temple') {
1518     const audioUrl = bound.sceneData?.audio ? `/exhibits/temple/${bound.sceneData.audio.file}` : null;
1519     state.templeOrbSim = new TempleOrbSim(bound.sceneData, audioUrl);
1520     cathedralLight.bind(bound);
1522       id: 'btn-temple-orb',
1525         cancelCathedralLight();
1526         state.templeOrbSim?.trigger();
1527         hud.showToast('Temple Orb awakened - 12s cyan resonance cycle!');
1531       id: 'btn-temple-ritual',
1532       label: state.earnedStamps.has('orb_keeper') ? 'Orb Keeper ?' : 'Ritual (R)',
1534         cancelCathedralLight();
1535         stepOrbRitual(1.5, true);
1539       id: 'btn-temple-light',
1541       onClick: () => triggerCathedralLight(),
1544       initTempleWelcome(bound);
1642   syncCathedralLightBtn();
1868   bound.enhancedExtrasGroup.add(bubbles);
1883   bctx.fillText('THE OCEAN REMEMBERS YOU.', 512, 86);
1893   bound.enhancedExtrasGroup.add(banner);
1955 // Sprint 39: "The Seven Ways Light Remembers" - 1996 Slab World optical ribbon & prism unity (Enhanced only, 0 
cr!)
2050   bound.enhancedExtrasGroup.add(root);
2372   hud.showToast('The Seven Ways Light Remembers - sweeping 7 VRML materials! (G to cancel)', 3200);
2550 // Sprint 38: "The Six Doors Remember" - 1997 Stairway luminous trails & stamp constellations (Enhanced only, 0 
cr!)
2552   { id: 'temple',       color: '#38e8ff', indices: [0, 1,2,3,4,5,6, 7, 8,9,10],                     sharedCut: 7, 
 sharedLane: 0.0,   hz: 523.25 },
2553   { id: 'ogre_gallery', color: '#fb7185', indices: [0, 1,2,3,4,5,6, 7, 13,14,15,16,17,18,19,20,21], sharedCut: 7, 
 sharedLane: -0.38, hz: 587.33 },
2717   bound.enhancedExtrasGroup.add(root);
3114   bound.enhancedExtrasGroup.add(root);
3413 // Sprint 36: "The Keys Remember" - 1997 Keyboard 6x6 = 36 floating piano-key prisms (Enhanced only, 0 cr!)
3467   state.bound.enhancedExtrasGroup.add(root);
3598   hud.showToast('The Keys Remember - play 6 notes! (Shift+G to cancel)', 3200);
3663     hud.showToast('The Keys Remember - replaying your exact rhythm in gold!', 2600);
3695     hud.showToast('The Keys Remember - press Shift+G to compose another memory.', 2600);
3839   bound.enhancedExtrasGroup.add(root);
4277 // Sprint 34: "The Wind Remembers" - 1994 Car Ride polygonal wind ribbon & origami paper airplane! (Enhanced 
only, 0 cr!)
4397   bound.enhancedExtrasGroup.add(rg);
4428   bound.enhancedExtrasGroup.add(pg);
4445   bctx.fillText('THE WIND REMEMBERS', 512, 74);
4462   bound.enhancedExtrasGroup.add(banner);
4621     hud.showToast('The Wind Remembers - press G to fold another airplane!', 2800);
4705   bound.enhancedExtrasGroup.add(fg);
4786   bound.enhancedExtrasGroup.add(banner);
5075   bound.enhancedExtrasGroup.add(ringMesh);
5099   bound.enhancedExtrasGroup.add(trailPoints);
5133   bound.enhancedExtrasGroup.add(banner);
5353 function initTempleWelcome(bound) {
5384     bound.enhancedExtrasGroup.add(ring);
5390   bound.enhancedExtrasGroup.add(aisleLight);
5432   bctx.fillText('THE ORB REMEMBERS YOUR TOUCH.', 512, 86);
5451   bound.enhancedExtrasGroup.add(banner);
5453   state.templeWelcome = {
5476 function resetTempleWelcomeVisuals() {
5477   const tw = state.templeWelcome;
5504 function stepTempleWelcome(dt) {
5505   const tw = state.templeWelcome;
5506   if (!tw.knowsVisitor || state.exhibitId !== 'temple') return;
5512     !state.templeOrbSim?.active &&
5520   if (tw.active && (state.templeOrbSim?.active || state.edition !== 'enhanced' || state.splitActive)) {
5523     resetTempleWelcomeVisuals();
5603     resetTempleWelcomeVisuals();
5654 function stepOrbRitual(dt, isCharging) {
5655   if (state.exhibitId !== 'temple' || !state.templeOrbSim) return;
5656   const r = state.orbRitual;
5658   if (isCharging && !state.templeOrbSim.active) {
5659     if (cathedralLight.isActive()) cancelCathedralLight();
5663       state.templeOrbSim.trigger();
5673       const b = document.getElementById('btn-temple-ritual');
5675       hud.showToast('? ORB KEEPER STAMP EARNED - Temple Resonance Ritual awakened! ?', 3800);
5680   if (fx?.templeRitualLight) fx.templeRitualLight.intensity = r.charge * 32.0;
5681   if (fx?.templeHaloMat && !state.templeOrbSim.active) {
5682     fx.templeHaloMat.opacity = Math.max(fx.templeHaloMat.opacity, r.charge * 0.65);
5705   else if (state.exhibitId === 'temple') {
5706     cancelCathedralLight();
5707     state.templeOrbSim?.trigger();
5708     hud.showToast('Temple Orb awakened - 12s cyan resonance cycle!');
5852     cancelCathedralLight();
5856   syncCathedralLightBtn();
5929 function applyTempleOrbToVisuals() {
5930   if (!state.templeOrbSim || !state.bound) return;
5931   const st = state.templeOrbSim;
5932   // Original & X-Ray always stay strictly driven by authentic 1997 TempleOrbSim
5944   if (state.templeOrbLights[0]) {
5945     state.templeOrbLights[0].intensity = st.lightIntensity * 23.5;
5949   const tw = state.templeWelcome;
5974   if (state.templeOrbLights[1]) {
5975     state.templeOrbLights[1].intensity = useWelcome
5979   if (state.bound.fxRefs?.templeHaloMat) {
5980     state.bound.fxRefs.templeHaloMat.opacity = useWelcome
5984   cathedralLight.syncRingRims(Boolean(
5991     && !cathedralLight.isActive()
6147       else if (stampHit.value === 'orb_keeper') enterExhibit('temple', { edition: 'enhanced', viewpoint: 0 });
6267   if (state.exhibitId === 'temple' && phase === 'click') {
6268     cancelCathedralLight();
6269     state.templeOrbSim?.trigger();
6270     hud.showToast('Temple Orb awakened - 12s cyan resonance cycle!');
6358 window.addEventListener('keydown', (e) => {
6433   } else if (k === 'r' && state.exhibitId === 'temple') {
6434     state.orbRitual.holdingDesktop = true;
6455   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'temple') {
6456     triggerCathedralLight();
6464   if (k === 'r') state.orbRitual.holdingDesktop = false;
6613     if (state.templeOrbSim) {
6614       state.templeOrbSim.step(dt);
6616       stepOrbRitual(dt, state.orbRitual.holdingDesktop || (aim.bothAiming && aim.separationMeters > 0.42));
6617       stepTempleWelcome(dt);
6618       cathedralLight.step(dt, isCathedralLightModeAllowed() && !state.templeWelcome.active && 
!state.templeOrbSim.active);
6619       applyTempleOrbToVisuals();
6620       syncCathedralLightBtn();
6759       state.bound.enhancedExtrasGroup.visible = false;
6772       state.bound.enhancedExtrasGroup.visible = true;
6789       state.bound.enhancedExtrasGroup.visible = false;
6799       state.bound.enhancedExtrasGroup.visible = true;
6825     state.bound.enhancedExtrasGroup.visible = true;
6843     state.bound.enhancedExtrasGroup.visible = false;
6904     state.bound.enhancedExtrasGroup.visible = false;
6919     state.bound.enhancedExtrasGroup.visible = true;
6997       if (state.templeOrbSim) state.templeOrbSim.step(d);
7010       if (state.exhibitId === 'temple') {
7011         stepTempleWelcome(d);
7012         cathedralLight.step(d, isCathedralLightModeAllowed() && !state.templeWelcome.active && 
!(state.templeOrbSim?.active));
7013         syncCathedralLightBtn();
7032     if (state.templeOrbSim) applyTempleOrbToVisuals();
7174   triggerTempleOrb: () => {
7175     cancelCathedralLight();
7176     return state.templeOrbSim?.trigger() ?? false;
7178   getTempleOrbState: () => state.templeOrbSim?.getState() ?? null,
7179   triggerCathedralLight: () => triggerCathedralLight(),
7180   cancelCathedralLight: () => cancelCathedralLight(),
7181   getCathedralLightState: () => ({
7182     ...cathedralLight.getDebugState(),
7183     welcomeActive: Boolean(state.templeWelcome.active),
7184     welcomePending: Boolean(state.templeWelcome.knowsVisitor && !state.templeWelcome.fired),
7185     orbActive: Boolean(state.templeOrbSim?.active),
7295   chargeTempleRitual: (sec) => {
7296     for (let t = 0; t < sec; t += 0.1) stepOrbRitual(0.1, true);
7297     applyTempleOrbToVisuals();
7299       charge: state.orbRitual.charge,
7300       orbActive: Boolean(state.templeOrbSim?.active),
7373   getTempleOrigRingEmissives: () => {
7443   getTempleWelcomeState: () => ({
7444     knowsVisitor: state.templeWelcome.knowsVisitor,
7445     fired: state.templeWelcome.fired,
7446     active: state.templeWelcome.active,
7447     elapsed: Number(state.templeWelcome.elapsed.toFixed(3)),
7448     eyeAlignment: Number(state.templeWelcome.eyeAlignment.toFixed(4)),
7449     orbScale: Number(state.templeWelcome.orbScale.toFixed(4)),
7450     columnsLit: state.templeWelcome.columnsLit,
7451     bannerOpacity: Number((state.templeWelcome.bannerMat?.opacity ?? 0).toFixed(4)),

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path 
player/src/visuals/edition-binder.js -Pattern 
'ogre|turntable|mixer|clone|enhancedGroup|dispose|animation|update|enhancedExtras' | ForEach-Object { 
\""'$($_.LineNumber) $($_.Line)" }' in D:\zippieland
 succeeded in 147ms:
2  * EditionBinder: loads an exhibit's canonical `original/scene.glb`, clones it into
166       color: origMat?.color ? origMat.color.clone() : new THREE.Color('#ffffff'),
185     const col = origMat?.color ? origMat.color.clone() : new THREE.Color('#cccccc');
190       const gMap = pbrLib.sand.map ? pbrLib.sand.map.clone() : null;
194         gMap.needsUpdate = true;
196       const gNorm = pbrLib.sand.normalMap ? pbrLib.sand.normalMap.clone() : null;
200         gNorm.needsUpdate = true;
245       color: origMat?.color ? origMat.color.clone() : new THREE.Color('#e6e2dc'),
260     const col = origMat?.color ? origMat.color.clone() : new THREE.Color('#cccccc');
299       color: origMat?.color ? origMat.color.clone() : new THREE.Color('#d8d2c6'),
312     const col = origMat?.color ? origMat.color.clone().multiplyScalar(1.12) : new THREE.Color('#e0b89c');
326   // REND386 exhibits (SCUBA, Figures, Car Ride, Room, OGRE/PRISM Gallery)
327   const baseColor = origMat?.color ? origMat.color.clone() : new THREE.Color(0.7, 0.7, 0.7);
340   } else if (exhibitId === 'ogre_gallery' && fLower.includes('prism')) {
380   if (exhibitId === 'ogre_gallery' && fLower.includes('prism')) {
456       color: origMat.color ? origMat.color.clone() : new THREE.Color('#ffffff'),
463       color: origMat.color ? origMat.color.clone() : new THREE.Color(0.2, 0.2, 0.2),
471     const m = origMat.clone();
478       color: origMat.color ? origMat.color.clone() : new THREE.Color('#cccccc'),
489       color: origMat.color ? origMat.color.clone() : new THREE.Color('#ffffff'),
503       color: origMat.color ? origMat.color.clone() : new THREE.Color('#cccccc'),
513   const origEm = origMat?.emissive ? origMat.emissive.clone() : new THREE.Color(0x000000);
516     color: origMat.color ? origMat.color.clone() : new THREE.Color('#cccccc'),
561     exhibitId === 'ogre_gallery' ? 'monolith' : 'studio';
570   const enhancedRoot = gltf.scene.clone(true);
572   const xrayRoot = gltf.scene.clone(true);
623     // Clone geometry only if we add box-projected UVs so Original stays untouched
625       obj.geometry = obj.geometry.clone();
697   const enhancedExtrasGroup = new THREE.Group();
698   enhancedExtrasGroup.name = `${exhibitId}_EnhancedExtras`;
708     enhancedExtrasGroup.add(skyDome.mesh);
712     enhancedExtrasGroup.add(fxRefs.oceanSurface.mesh);
714     enhancedExtrasGroup.add(lightShafts.group);
716     enhancedExtrasGroup.add(microBubbles.points);
731     enhancedExtrasGroup.add(sonarRing);
736     enhancedExtrasGroup.add(carSky.mesh);
754     enhancedExtrasGroup.add(grass);
755   } else if (exhibitId === 'ogre_gallery' || exhibitId === 'castle') {
759     enhancedExtrasGroup.add(gardenSky.mesh);
787         enhancedExtrasGroup.add(dm);
796       enhancedExtrasGroup.add(doorGlow);
828       enhancedExtrasGroup.add(haloSprite);
834     enhancedExtrasGroup.add(ritualLight);
886     enhancedExtrasGroup.add(sSky);
891     enhancedRoot.updateMatrixWorld(true);
904       if (!doorBoxes.has(tid)) doorBoxes.set(tid, b.clone());
921     const sealOrder = ['temple', 'ogre_gallery', 'castle', 'monolith', 'slabs', 'figures'];
960       enhancedExtrasGroup.add(sg);
976         box: b.isEmpty() ? null : b.clone(),
999     enhancedExtrasGroup.add(bMesh);
1001     fxRefs.updateStairwayBanner = (litCount, total = 6) => {
1026       bTex.needsUpdate = true;
1028     fxRefs.updateStairwayBanner(0, 6);
1045     enhancedExtrasGroup.add(floor);
1056     enhancedExtrasGroup.add(ring);
1065     enhancedExtrasGroup.add(stage);
1081     enhancedExtrasGroup.add(plinth);
1088     enhancedExtrasGroup.add(ring);
1100     enhancedExtrasGroup.add(gridFloor);
1136     enhancedExtrasGroup.add(sqDome);
1152     enhancedExtrasGroup.add(stage);
1162     enhancedExtrasGroup.add(ring);
1191       enhancedExtrasGroup.add(m);
1207     enhancedExtrasGroup.add(bar);
1226     enhancedExtrasGroup.add(bdMesh);
1229     fxRefs.updateSquisherBoard = (score, combo, judgement, phase) => {
1265       bdTex.needsUpdate = true;
1267     fxRefs.updateSquisherBoard(0, 0, null, 0);
1284     enhancedExtrasGroup.add(floor);
1288     enhancedExtrasGroup.add(redGlow);
1291     enhancedExtrasGroup.add(blueGlow);
1294     enhancedExtrasGroup.add(magGlow);
1306     enhancedExtrasGroup,
1361         enhancedExtrasGroup.visible = true;
1366         setGroupClipping(enhancedExtrasGroup, enhancedClipPlane);
1371         enhancedExtrasGroup.visible = false;
1379         enhancedExtrasGroup.visible = true;
1382         setGroupClipping(enhancedExtrasGroup, null);
1385     updateSplitPlanes(camera, splitRatio) {
1387       const origin = camera.position.clone();
1393       originalClipPlane.setFromNormalAndCoplanarPoint(right.clone().negate(), origin);
1395     updateFx(dt, time) {
1406       if (microBubbles) microBubbles.update(dt, time);
1408     dispose() {
1409       envMap.dispose();

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path 
tools/qa/capture_screenshots.py -Pattern 'ogre|cathedral|temple|hash|def 
|dock|1438|19_castle|14_castle|12_virtual|screenshot\\(' | ForEach-Object { \""'$($_.LineNumber) $($_.Line)" }' in 
D:\zippieland
 succeeded in 143ms:
25 def wait_for_server(url: str, timeout: float = 25.0) -> None:
38 def kill_proc_tree(proc: subprocess.Popen) -> None:
56 def wait_frames(page, count: int = 8) -> None:
69 def main() -> int:
125             page.screenshot(path=str(OUT_DIR / "01_hub.png"))
134             page.screenshot(path=str(OUT_DIR / "02_scuba_original.png"))
151             page.screenshot(path=str(OUT_DIR / "03_scuba_enhanced.png"))
172             page.screenshot(path=str(OUT_DIR / "04_scuba_split_lens.png"))
179             page.screenshot(path=str(OUT_DIR / "05_scuba_xray.png"))
202             page.screenshot(path=str(OUT_DIR / "06_monolith_mid_fade.png"))
218             page.screenshot(path=str(OUT_DIR / "06b_monolith_mirrors.png"))
223             page.screenshot(path=str(OUT_DIR / "06c_monolith_35.png"))
279                 and monolith_vr_right <= 1438
290             page.screenshot(path=str(OUT_DIR / "07_keyboard.png"))
318             page.screenshot(path=str(OUT_DIR / "07b_keyboard_memory_ascent.png"))
333             page.screenshot(path=str(OUT_DIR / "07c_keyboard_memory_36.png"))
340             page.screenshot(path=str(OUT_DIR / "07d_keyboard_memory_replay.png"))
347             page.screenshot(path=str(OUT_DIR / "07e_keyboard_memory_fold.png"))
431                 and kbd_vr_right <= 1438
439             page.screenshot(path=str(OUT_DIR / "08_figures.png"))
455             page.screenshot(path=str(OUT_DIR / "08b_figures_dragon_puppets.png"))
487             page.screenshot(path=str(OUT_DIR / "09_car_ride.png"))
513             page.screenshot(path=str(OUT_DIR / "09b_car_wind_airplane.png"))
531             page.screenshot(path=str(OUT_DIR / "09c_car_wind_landing.png"))
554                 and car_vr_right <= 1438
569             page.screenshot(path=str(OUT_DIR / "10_room_1992.png"))
575             page.screenshot(path=str(OUT_DIR / "10b_room_hall_desk.png"))
578             # 11. OGRE 5.0 & PRISM Classical Sculpture Garden (+ Domestic VR Cabinet!)
579             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('ogre_gallery', { edition: 'enhanced', 
viewpoint: 0 })")
580             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'ogre_gallery' && 
window.__ZIPPIELAND__.getState().vmTicks > 0")
583             page.screenshot(path=str(OUT_DIR / "11_ogre_gallery.png"))
584             print("Captured 11_ogre_gallery.png")
591             p12_path = OUT_DIR / "12_virtual_hand_1992.png"
593                 page.screenshot(path=str(p12_path))
594                 print("Captured 12_virtual_hand_1992.png")
596                 print("Preserved existing archival baseline 12_virtual_hand_1992.png")
604             hand_dock_split = page.evaluate("""() => {
605                 const dock = document.getElementById('hud-dock');
607                 return { vrRight: vr, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
615             hand_dock_enh = page.evaluate("""() => {
616                 const dock = document.getElementById('hud-dock');
618                 return { vrRight: vr, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
644             page.screenshot(path=str(OUT_DIR / "12b_hand_pinch_universe.png"))
652             page.screenshot(path=str(OUT_DIR / "12c_hand_palm_constellation.png"))
660             page.screenshot(path=str(OUT_DIR / "12d_hand_1992_silhouette.png"))
671             # Real dock button start & cancel
673             ft_dock_started = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()?.phase")
675             ft_dock_cancelled = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
700             def _max_quat_diff(m1, m2):
750                 "dock_enh": hand_dock_enh,
751                 "dock_split": hand_dock_split,
761                 "dock_started": ft_dock_started,
762                 "dock_cancelled": ft_dock_cancelled,
781                 and hand_dock_enh["vrRight"] <= 1438
782                 and hand_dock_enh["scrollW"] <= hand_dock_enh["clientW"] + 1
783                 and hand_dock_split["vrRight"] <= 1438
784                 and hand_dock_split["scrollW"] <= hand_dock_split["clientW"] + 1
820                 and ft_dock_started == "awakening"
821                 and ft_dock_cancelled and ft_dock_cancelled.get("phase") == "idle"
835             page.screenshot(path=str(OUT_DIR / "13_slab_world_1996.png"))
863             def _pt_dist(a, b):
890             page.screenshot(path=str(OUT_DIR / "13b_slabs_green_transmission.png"))
897             page.screenshot(path=str(OUT_DIR / "13c_slabs_seven_gathering.png"))
912             page.screenshot(path=str(OUT_DIR / "13d_slabs_white_unity.png"))
1012                 and slabs_vr_right <= 1438
1019             p14_path = OUT_DIR / "14_castle_1997.png"
1021                 page.screenshot(path=str(p14_path))
1022                 print("Captured 14_castle_1997.png")
1024                 print("Preserved existing archival baseline 14_castle_1997.png")
1033             cd_split_dock = page.evaluate("""() => {
1034                 const dock = document.getElementById('hud-dock');
1035                 return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, 
scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
1043             cd_enh_dock = page.evaluate("""() => {
1044                 const dock = document.getElementById('hud-dock');
1045                 return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, 
scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
1047             # Test dock width across all 4 sky labels!
1048             cd_sky_docks_ok = True
1052                     const dock = document.getElementById('hud-dock');
1053                     return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, 
scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
1055                 if not (d_m["vrRight"] <= 1438 and d_m["scrollW"] == d_m["clientW"]):
1056                     cd_sky_docks_ok = False
1068             page.screenshot(path=str(OUT_DIR / "14b_castle_survey_blueprint.png"))
1078             page.screenshot(path=str(OUT_DIR / "14c_castle_coronation_spirals.png"))
1086             page.screenshot(path=str(OUT_DIR / "14d_castle_kingdom_alive.png"))
1096             # Dock button start & cancel + incompatible-mode interruptions
1098             cd_dock_phase = page.evaluate("() => window.__ZIPPIELAND__.getCastleDrawState()?.phase")
1100             cd_dock_cancelled = page.evaluate("() => window.__ZIPPIELAND__.getCastleDrawState()?.phase")
1148                 "enh_dock": cd_enh_dock,
1149                 "split_dock": cd_split_dock,
1150                 "sky_docks_ok": cd_sky_docks_ok,
1161                 "dock_phase": cd_dock_phase,
1162                 "dock_cancelled": cd_dock_cancelled,
1174                 and cd_enh_dock["vrRight"] <= 1438 and cd_enh_dock["scrollW"] == cd_enh_dock["clientW"]
1175                 and cd_split_dock["vrRight"] <= 1438 and cd_split_dock["scrollW"] == cd_split_dock["clientW"]
1176                 and cd_sky_docks_ok is True
1196                 and cd_dock_phase == "survey" and cd_dock_cancelled == "idle"
1203             # 15. 1997 Temple of the Orb (temple.wrl - Resonance Ritual + Orb Keeper stamp!)
1204             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('temple', { edition: 'enhanced', viewpoint: 0 
})")
1205             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'temple'")
1206             ritual = page.evaluate("() => window.__ZIPPIELAND__.chargeTempleRitual(1.5)")
1209             orb_state = page.evaluate("() => window.__ZIPPIELAND__.getTempleOrbState()")
1210             assertions["temple_orb_state"] = orb_state
1211             assertions["temple_orb_active"] = bool(orb_state and orb_state["scale"] > 2.5 and 
orb_state["lightIntensity"] > 0.5)
1213             orig_rings_em = page.evaluate("() => window.__ZIPPIELAND__.getTempleOrigRingEmissives()")
1214             assertions["temple_orig_ring_emissives"] = orig_rings_em
1215             assertions["temple_orig_rings_emissive"] = bool(len(orig_rings_em) == 4 and all(e[2] > 0.5 for e in 
orig_rings_em))
1216             cl_rim_active_count = page.evaluate("() => 
window.__ZIPPIELAND__.getCathedralLightState()?.rimVisibleCount ?? 0")
1217             p15_path = OUT_DIR / "15_temple_orb_1997.png"
1219                 page.screenshot(path=str(p15_path))
1220                 print("Captured 15_temple_orb_1997.png")
1222                 print("Preserved existing archival baseline 15_temple_orb_1997.png")
1224             # 15b. THE TEMPLE REMEMBERS - return-visit recognition (column ripple, eye alignment, heartbeat!)
1225             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('temple', { edition: 'enhanced', viewpoint: 0 
})")
1226             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'temple' && 
window.__ZIPPIELAND__.getTempleWelcomeState()?.knowsVisitor === true")
1229             tw = page.evaluate("() => window.__ZIPPIELAND__.getTempleWelcomeState()")
1230             cl_welcome_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
1231             cl_rim_during_welcome = page.evaluate("() => 
window.__ZIPPIELAND__.getCathedralLightState()?.rimVisibleCount ?? 99")
1232             assertions["temple_welcome_state"] = tw
1233             assertions["temple_welcome_proven"] = bool(
1243             assertions["temple_welcome_orig_untouched"] = bool(tw and tw.get("origOrbScale", 99) < 0.05)
1244             p15b_path = OUT_DIR / "15b_temple_remembers.png"
1246                 page.screenshot(path=str(p15b_path))
1247                 print("Captured 15b_temple_remembers.png")
1249                 print("Preserved existing archival baseline 15b_temple_remembers.png")
1251             tw_end = page.evaluate("() => window.__ZIPPIELAND__.getTempleWelcomeState()")
1252             assertions["temple_welcome_end_state"] = tw_end
1253             assertions["temple_welcome_settled"] = bool(
1257             # 15c-15e. SPRINT 42: 1997 TEMPLE OF THE ORB - "THE CATHEDRAL OF LIGHT" (0 cr, zero AI meshes!)
1260             cl_orig_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
1262             cl_split_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
1263             cl_dock_split = page.evaluate("""() => {
1264                 const dock = document.getElementById('hud-dock');
1265                 return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, 
scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
1268             cl_tl_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
1270             cl_xray_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
1272             cl_dock_enh = page.evaluate("""() => {
1273                 const dock = document.getElementById('hud-dock');
1274                 return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, 
scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
1284             cl_inv = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
1287             cl_15c = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
1290             page.screenshot(path=str(OUT_DIR / "15c_temple_resonance_waves.png"))
1291             print("Captured 15c_temple_resonance_waves.png")
1294             cl_proc = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
1300             cl_15d = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
1303             page.screenshot(path=str(OUT_DIR / "15d_temple_vault_tracery.png"))
1304             print("Captured 15d_temple_vault_tracery.png")
1310             cl_15e = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
1313             page.screenshot(path=str(OUT_DIR / "15e_temple_benediction.png"))
1314             print("Captured 15e_temple_benediction.png")
1318             cl_done = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
1321             # Real dock button start/cancel + mode interruptions + authentic Orb priority
1322             page.click('#btn-temple-light')
1323             cl_btn_phase = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()?.phase")
1324             page.click('#btn-temple-light')
1325             cl_btn_cancel = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()?.phase")
1333                 page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); 
window.__ZIPPIELAND__.setXRay(false); window.__ZIPPIELAND__.setEdition('enhanced', false); 
window.__ZIPPIELAND__.triggerCathedralLight(); window.__ZIPPIELAND__.stepSim(1.5); }")
1335                 si = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
1339             # Authentic Orb priority interrupts Cathedral!
1340             page.evaluate("() => { window.__ZIPPIELAND__.triggerCathedralLight(); 
window.__ZIPPIELAND__.stepSim(1.5); window.__ZIPPIELAND__.triggerTempleOrb(); }")
1341             cl_orb_prio = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
1342             # Wait out orb or re-enter clean temple for 10-cycle rendered stress test
1343             page.evaluate("async () => { await window.__ZIPPIELAND__.enterExhibit('temple', { edition: 
'enhanced', viewpoint: 0 }); window.__ZIPPIELAND__.stepSim(6.5); }")
1349                     z.triggerCathedralLight();
1356                         z.cancelCathedralLight();
1362             cl_stress = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
1368             assertions["cathedral_light_state"] = {
1376                 "dock_enh": cl_dock_enh,
1377                 "dock_split": cl_dock_split,
1397             assertions["cathedral_light_proven"] = bool(
1400                 and cl_dock_enh["vrRight"] <= 1438 and cl_dock_enh["scrollW"] == cl_dock_enh["clientW"]
1401                 and cl_dock_split["vrRight"] <= 1438 and cl_dock_split["scrollW"] == cl_dock_split["clientW"]
1426             page.evaluate("() => { 
window.__ZIPPIELAND__.setDiscoveredWorlds(['temple','ogre_gallery','castle','monolith','slabs','figures']); 
window.__ZIPPIELAND__.stepSim(3.5); }")
1435             page.screenshot(path=str(OUT_DIR / "16_stairway_hub_1997.png"))
1460             page.screenshot(path=str(OUT_DIR / "16b_stairway_trails.png"))
1472             page.screenshot(path=str(OUT_DIR / "16c_stairway_silver_constellations.png"))
1482             page.screenshot(path=str(OUT_DIR / "16d_stairway_six_doors_harmony.png"))
1500             expected_stairway_anchors = ['temple','ogre_gallery','castle','monolith','slabs','figures']
1543                 and stairway_vr_right <= 1438
1570             page.screenshot(path=str(OUT_DIR / "17_squisher_1997.png"))
1594             page.screenshot(path=str(OUT_DIR / "17b_squisher_unfolding.png"))
1597             # 17c hero shot: select Pendulum Angle via dock button so active highlight follows camera! (Astra #37 
polish)
1607             page.screenshot(path=str(OUT_DIR / "17c_squisher_marey_37.png"))
1610             # 17d mid-collapse from Squish Front via dock button right before targetImpactTime!
1623             page.screenshot(path=str(OUT_DIR / "17d_squisher_collapse.png"))
1709                 and squisher_vr_right <= 1438
1719             page.screenshot(path=str(tl_path))
1738                 c_bytes = page.screenshot()
1747                 sq_bytes = page.screenshot()
1781             page.screenshot(path=str(OUT_DIR / "03b_scuba_whale_remembers.png"))
1813             page.screenshot(path=str(OUT_DIR / "03c_scuba_looking_glass.png"))
1834             assertions["scuba_dock_fits_1440"] = bool(scuba_vr_right <= 1438)
1858             p19_path = OUT_DIR / "19_castle_aurora_night.png"
1860                 page.screenshot(path=str(p19_path))
1861                 print("Captured 19_castle_aurora_night.png")
1863                 print("Preserved existing archival baseline 19_castle_aurora_night.png")
1899             page.screenshot(path=str(OUT_DIR / "20_museum_in_the_gap.png"))
1905             page.screenshot(path=str(OUT_DIR / "20b_first_crown_closeup.png"))
1911             page.screenshot(path=str(OUT_DIR / "20c_hand_oracle_closeup.png"))
1917             page.screenshot(path=str(OUT_DIR / "20d_orbital_eye_closeup.png"))
1923             page.screenshot(path=str(OUT_DIR / "20h_gap_celestial_oculus.png"))
1926             # 20i. WING 2 - THE CATHEDRAL OF MOTION (viewpoint 5)
1929             page.screenshot(path=str(OUT_DIR / "20i_gap_wing2_cathedral_of_motion.png"))
1930             print("Captured 20i_gap_wing2_cathedral_of_motion.png")
1935             page.screenshot(path=str(OUT_DIR / "20j_gap_wing2_closeup.png"))
1955             page.screenshot(path=str(OUT_DIR / "20l_gap_wing2_heartbeat_demo.png"))
1968             page.screenshot(path=str(OUT_DIR / "20k_gap_wing2_motion_demo.png"))
2024             # Act IV Full Cathedral Crescendo at t = 16.4s (dead-on 2.0s Heartbeat peak squish!)
2028             page.screenshot(path=str(OUT_DIR / "20m_midnight_performance_crescendo.png"))
2036             page.screenshot(path=str(OUT_DIR / "20n_midnight_performance_finale.png"))
2068             assertions["gap_dock_vr_right_px"] = vr_btn_right
2069             assertions["gap_dock_fits_1440"] = bool(vr_btn_right <= 1440)
2086             page.screenshot(path=str(OUT_DIR / "20o_midnight_encore_recording.png"))
2095             page.screenshot(path=str(OUT_DIR / "20p_midnight_encore_maestro.png"))
2145             page.screenshot(path=str(OUT_DIR / "20e_gap_archival_revelation.png"))
2170             page.screenshot(path=str(OUT_DIR / "20f_high_five_across_time.png"))
2187             page.screenshot(path=str(OUT_DIR / "20g_hand_waves_back.png"))
2214             page.screenshot(path=str(OUT_DIR / "01_hub.png"))
2231             page.screenshot(path=str(OUT_DIR / "01g_hub_maestro_constellation.png"))
2266             page.screenshot(path=str(OUT_DIR / "01h_hub_curators_duet.png"))
2300             page.screenshot(path=str(OUT_DIR / "01i_hub_portal_orchestra.png"))
2344             page.screenshot(path=str(OUT_DIR / "01j_hub_portal_conductor.png"))
2358                 page.evaluate("() => { window.__ZIPPIELAND__.sweepPortalConductor('mouse', 'monolith'); 
window.__ZIPPIELAND__.sweepPortalConductor('mouse', 'temple'); }")
2428             page.screenshot(path=str(OUT_DIR / "01k_hub_living_score.png"))
2497             page.screenshot(path=str(OUT_DIR / "01l_hub_symphony_of_thirty.png"))
2562             page.screenshot(path=str(OUT_DIR / "01m_hub_eternal_encore.png"))
2642             page.screenshot(path=str(OUT_DIR / "01b_hub_passport_alive.png"))
2656             page.screenshot(path=str(OUT_DIR / "01c_hub_museum_awakens.png"))
2665             page.screenshot(path=str(OUT_DIR / "01d_hub_museum_dreams.png"))
2712             page.screenshot(path=str(OUT_DIR / "01e_hub_constellation_of_memory.png"))
2730             page.screenshot(path=str(OUT_DIR / "01f_curator_closeup.png"))
2775     if not assertions.get("temple_orb_active"):
2776         print(f"FAIL: Temple Orb activation check failed: {assertions.get('temple_orb_state')}")
2779         not assertions.get("temple_welcome_proven")
2780         or not assertions.get("temple_welcome_orig_untouched")
2781         or not assertions.get("temple_welcome_settled")
2784             f"FAIL: The Temple Remembers failed: state={assertions.get('temple_welcome_state')} "
2785             f"orig_ok={assertions.get('temple_welcome_orig_untouched')} "
2786             f"settled={assertions.get('temple_welcome_settled')} "
2787             f"end={assertions.get('temple_welcome_end_state')}"
2796     if not assertions.get("temple_orig_rings_emissive"):
2797         print(f"FAIL: Original Temple rings lost emissive: {assertions.get('temple_orig_ring_emissives')}")
2821         print("FAIL: Temple Orb Resonance Ritual stamp failed")
2862     if not assertions.get("midnight_encore_proven") or not assertions.get("gap_dock_fits_1440") or not 
assertions.get("hub_maestro_bow_proven"):
2866             f"vr_right={assertions.get('gap_dock_vr_right_px')} "
2924     if not assertions.get("cathedral_light_proven"):
2925         print(f"FAIL: Sprint 42 Cathedral of Light failed: {assertions.get('cathedral_light_state')}")

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path player/src/main.js 
-Pattern 'bound\\.|\\.step\\(dt\\)|stepSim|qaMode|paused|freeze|setViewpoint|qaPause|timeLensActive' | ForEach-Object 
{ \""'$($_.LineNumber) $($_.Line)" }' in D:\zippieland
 succeeded in 153ms:
125   timeLensActive: false,
264   squisherFreeze: {
269     freezesCompleted: 0,
400   onToggleTimeLens: () => setTimeLens(!state.timeLensActive),
431     !state.timeLensActive &&
476     !state.timeLensActive &&
510     !state.timeLensActive &&
550   state.handSim.step(dt);
551   state.handSim.applyToNodeMap(state.bound.origNodes);
552   state.handSim.applyToNodeMap(state.bound.xrayNodes);
555     state.handSim.applyToNodeMap(state.bound.enhNodes);
561     firstTouch.sim?.applyToNodeMap(state.bound.enhNodes);
562     state.bound.enhancedRoot?.updateWorldMatrix(true, true);
571       state.handSim.applyToNodeMap(state.bound.enhNodes);
887     cancelSquisherFreeze();
897   if (state.bound) state.bound.setXRay(state.xrayActive);
900     const s = state.bound.manifest.stats || {};
902       ? ` ? BARREL.PLG: 24v/44t ? WHEEL.PLG: 40v/56t ? SAIL.PLG: 11vx3 
(userep=${state.vm?.nodes.get(state.bound.sceneData.placements.find((p) => 
p.plgFile?.toUpperCase().includes('SAIL.PLG'))?.id)?.activeRep ?? 1})`
905       + `GLB Geometry: ${state.bound.totalSceneVerts.toLocaleString()} verts ? 
${state.bound.totalSceneTris.toLocaleString()} tris`
923   state.timeLensActive = false;
939   if (state.squisherFreeze.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
940     cancelSquisherFreeze();
959   state.bound.setEditionMode(state.edition, state.splitActive);
1023   disposeSquisherFreeze();
1037     state.bound.dispose();
1090   state.timeLensActive = false;
1187   state.timeLensActive = false;
1349   exhibitStage.add(bound.originalRoot);
1350   exhibitStage.add(bound.originalExtrasGroup);
1351   exhibitStage.add(bound.enhancedRoot);
1352   exhibitStage.add(bound.enhancedExtrasGroup);
1353   exhibitStage.add(bound.xrayRoot);
1355   bound.setXRay(state.xrayActive);
1357   buildExhibitLights(exhibitId, bound.sceneData);
1363     state.handSim = new VirtualHandSim(bound.sceneData);
1384   } else if (bound.manifest.format === 'rend386') {
1385     state.vm = new Vr386VM(bound.sceneData, { enableSensors: true });
1439     state.monolithSim = new MonolithSim(bound.sceneData);
1441     bound.originalRoot.traverse((o) => {
1446     bound.enhancedRoot.traverse((o) => {
1473     state.keyboardSim = new KeyboardSim(bound.sceneData, `/exhibits/keyboard/original/media/tone1.wav`);
1474     bound.originalRoot.traverse((o) => {
1485     bound.enhancedRoot.traverse((o) => {
1518     const audioUrl = bound.sceneData?.audio ? `/exhibits/temple/${bound.sceneData.audio.file}` : null;
1519     state.templeOrbSim = new TempleOrbSim(bound.sceneData, audioUrl);
1578     if (bound.fxRefs?.updateStairwayBanner) bound.fxRefs.updateStairwayBanner(litCount, 6);
1584     state.squisherSim = new SquisherSim(bound.sceneData);
1587     const sqO = bound.origDefs?.get('Squishee');
1593     const sqE = bound.enhDefs?.get('Squishee');
1602       const root = bound.enhDefs?.get(defName);
1620       id: 'btn-squisher-freeze',
1621       label: 'Freeze (G)',
1622       onClick: () => triggerSquisherFreeze({ manual: true }),
1630     onClick: () => setTimeLens(!state.timeLensActive),
1637   bound.setEditionMode(state.edition, state.splitActive);
1639   hud.setExhibitMode(bound.manifest, bound.sceneData.viewpoints || [], state.edition, state.splitActive, 
state.splitRatio, actionButtons);
1676   const keyP = state.bound.sceneData.placements.find((p) => p.alias === 'key');
1762     state.bound.fxRefs.castleDoorGlow.intensity = m.doorGlow ?? 0;
1837   const whaleP = state.bound.sceneData.placements.find((p) => p.plgFile?.toUpperCase().includes('WHALE'));
1838   return whaleP ? state.bound.enhNodes.get(whaleP.id) : null;
1868   bound.enhancedExtrasGroup.add(bubbles);
1893   bound.enhancedExtrasGroup.add(banner);
2046   sl.origExtrasBaseline = bound.originalExtrasGroup?.children?.length ?? 0;
2050   bound.enhancedExtrasGroup.add(root);
2053   const slabDataList = bound.sceneData?.slabs || [];
2353     state.timeLensActive ||
2383       && !state.timeLensActive
2411   if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive || state.xrayActive || !sl.root) {
2707   sm.origExtrasBaseline = bound.originalExtrasGroup?.children?.length ?? 0;
2709   const fx = bound.fxRefs || {};
2717   bound.enhancedExtrasGroup.add(root);
2929     state.timeLensActive ||
2954   if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive || state.xrayActive || !sm.root) {
3057 function disposeSquisherFreeze() {
3058   const sf = state.squisherFreeze;
3084   const btn = document.getElementById('btn-squisher-freeze');
3088 function cancelSquisherFreeze() {
3089   const sf = state.squisherFreeze;
3091   disposeSquisherFreeze();
3107 function buildSquisherFreezeSculpture(bound) {
3108   const sf = state.squisherFreeze;
3109   disposeSquisherFreeze();
3110   sf.origExtrasBaseline = bound.originalExtrasGroup?.children?.length ?? 0;
3113   root.name = 'SquisherFreezeRoot';
3114   bound.enhancedExtrasGroup.add(root);
3117   // Shared geometries disposed ONCE in disposeSquisherFreeze()!
3304 function triggerSquisherFreeze({ manual = false } = {}) {
3310     state.timeLensActive ||
3317   const sf = state.squisherFreeze;
3319     if (manual) cancelSquisherFreeze();
3322   buildSquisherFreezeSculpture(state.bound);
3330   const btn = document.getElementById('btn-squisher-freeze');
3341 function stepSquisherFreeze() {
3342   const sf = state.squisherFreeze;
3344   if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive || state.xrayActive || 
!state.squisherSim || !sf.root) {
3345     cancelSquisherFreeze();
3355     sf.freezesCompleted += 1;
3359     disposeSquisherFreeze();
3464   km.origExtrasBaseline = state.bound.originalExtrasGroup?.children?.length ?? 0;
3467   state.bound.enhancedExtrasGroup.add(root);
3578     state.timeLensActive ||
3606   if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive) return false;
3648   if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive) {
3835   mb.origExtrasBaseline = bound.originalExtrasGroup?.children?.length ?? 0;
3839   bound.enhancedExtrasGroup.add(root);
4015     state.timeLensActive ||
4075     if (xrRig.inVR && state.edition === 'enhanced' && !state.splitActive && !state.timeLensActive) {
4091   if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive || !mb.root) {
4318   const frameP = state.bound.sceneData.placements.find((p) => p.alias === 'frame');
4319   return frameP ? state.bound.enhNodes.get(frameP.id) : null;
4392   cw.origExtrasBaseline = bound.originalExtrasGroup?.children?.length ?? 0;
4397   bound.enhancedExtrasGroup.add(rg);
4428   bound.enhancedExtrasGroup.add(pg);
4462   bound.enhancedExtrasGroup.add(banner);
4687     for (const p of state.bound.sceneData.placements) {
4689         const n = state.bound.enhNodes.get(p.id);
4700   dp.origExtrasBaseline = bound.originalExtrasGroup?.children?.length ?? 0;
4705   bound.enhancedExtrasGroup.add(fg);
4786   bound.enhancedExtrasGroup.add(banner);
5062   lg.origExtrasBaseline = bound.originalExtrasGroup?.children?.length ?? 0;
5075   bound.enhancedExtrasGroup.add(ringMesh);
5099   bound.enhancedExtrasGroup.add(trailPoints);
5133   bound.enhancedExtrasGroup.add(banner);
5176   if (state.timeLensActive) setTimeLens(false);
5354   bound.enhancedRoot.updateMatrixWorld(true);
5357   bound.enhancedRoot.traverse((obj) => {
5384     bound.enhancedExtrasGroup.add(ring);
5390   bound.enhancedExtrasGroup.add(aisleLight);
5392   const r1 = bound.enhDefs.get('RingSet1');
5393   const r2 = bound.enhDefs.get('RingSet2');
5451   bound.enhancedExtrasGroup.add(banner);
5692     if (res.hit === 'perfect' && !opts.suppressFreeze && state.squisherFreeze.phase === 'idle') {
5693       triggerSquisherFreeze({ manual: false });
5841   state.timeLensActive = Boolean(active);
5842   if (state.timeLensActive) {
5847     cancelSquisherFreeze();
5858   if (btn) btn.classList.toggle('active', state.timeLensActive);
5859   xrRig.setTimeLensVisible(state.timeLensActive);
5862   if (state.timeLensActive) {
5874   for (const defMap of [state.bound.origDefs, state.bound.enhDefs, state.bound.xrayDefs]) {
5893   const fx = state.bound.fxRefs;
5933   for (const map of [state.bound.origDefs, state.bound.xrayDefs]) {
5948   const enhMap = state.bound.enhDefs;
5979   if (state.bound.fxRefs?.templeHaloMat) {
5980     state.bound.fxRefs.templeHaloMat.opacity = useWelcome
5987     && !state.timeLensActive
6008   const p = state.bound.sceneData.placements.find((x) => x.alias === alias);
6014     cur = cur.parentId ? state.bound.sceneData.placements.find((x) => x.id === cur.parentId) : null;
6022   const activeNodes = state.edition === 'original' ? state.bound.origNodes : state.bound.enhNodes;
6050   for (const p of state.bound.sceneData.placements) {
6053     const oObj = state.bound.origNodes.get(p.id);
6054     const eObj = state.bound.enhNodes.get(p.id);
6055     const xObj = state.bound.xrayNodes.get(p.id);
6069       state.bound.applyRepVisibility(p.id, xf.activeRep);
6218   const activeRoot = state.edition === 'original' ? state.bound.originalRoot : state.bound.enhancedRoot;
6250       const p = state.bound.sceneData.placements.find((x) => x.id === found.value);
6301   if (state.timeLensActive) {
6424     if (state.mode === 'exhibit') setTimeLens(!state.timeLensActive);
6446     triggerSquisherFreeze({ manual: true });
6497     const sail = state.bound.sceneData.placements.find((p) => p.plgFile?.toUpperCase().includes('SAIL.PLG'));
6514   hud.renderInspector(state.bound.manifest, state.bound.credits, tel);
6597       state.vm.step(dt);
6602       state.monolithSim.step(dt);
6606       state.keyboardSim.step(dt);
6614       state.templeOrbSim.step(dt);
6623       state.squisherSim.step(dt);
6624       stepSquisherFreeze();
6657         const sonar = state.bound.fxRefs?.whaleSonarRing;
6668           if (state.bound.uwUniforms) {
6669             state.bound.uwUniforms.uCausticsStrength.value = 0.46 + ww.pulseFlash * 0.45;
6673           if (state.bound.uwUniforms) state.bound.uwUniforms.uCausticsStrength.value = 0.46;
6681         const whaleP = state.bound.sceneData.placements.find((p) => p.plgFile?.toUpperCase().includes('WHALE'));
6682         const wNode = whaleP ? state.bound.enhNodes.get(whaleP.id) : null;
6689         const frameP = state.bound.sceneData.placements.find((p) => p.alias === 'frame');
6690         const fNode = frameP ? state.bound.enhNodes.get(frameP.id) : null;
6722     state.bound.updateFx(dt, state.simTime);
6724       state.bound.updateSplitPlanes(camera, state.splitRatio);
6756       state.bound.originalRoot.visible = true;
6757       state.bound.originalExtrasGroup.visible = true;
6758       state.bound.enhancedRoot.visible = false;
6759       state.bound.enhancedExtrasGroup.visible = false;
6769       state.bound.originalRoot.visible = false;
6770       state.bound.originalExtrasGroup.visible = false;
6771       state.bound.enhancedRoot.visible = true;
6772       state.bound.enhancedExtrasGroup.visible = true;
6786       state.bound.originalRoot.visible = true;
6787       state.bound.originalExtrasGroup.visible = true;
6788       state.bound.enhancedRoot.visible = false;
6789       state.bound.enhancedExtrasGroup.visible = false;
6796       state.bound.originalRoot.visible = false;
6797       state.bound.originalExtrasGroup.visible = false;
6798       state.bound.enhancedRoot.visible = true;
6799       state.bound.enhancedExtrasGroup.visible = true;
6812   } else if (state.mode === 'exhibit' && state.timeLensActive && state.bound && renderer.xr.isPresenting) {
6821     state.bound.setOriginalStencilMode(false);
6822     state.bound.originalRoot.visible = false;
6823     state.bound.originalExtrasGroup.visible = false;
6824     state.bound.enhancedRoot.visible = true;
6825     state.bound.enhancedExtrasGroup.visible = true;
6840     state.bound.originalRoot.visible = true;
6841     state.bound.originalExtrasGroup.visible = true;
6842     state.bound.enhancedRoot.visible = false;
6843     state.bound.enhancedExtrasGroup.visible = false;
6846     state.bound.setOriginalStencilMode(true);
6850     state.bound.setOriginalStencilMode(false);
6851     state.bound.setEditionMode(state.edition, state.splitActive);
6859       state.timeLensActive
6865     const useBubble = !state.timeLensActive && state.lookingGlass.phase !== 'idle' && state.lookingGlass.visible;
6901     state.bound.originalRoot.visible = true;
6902     state.bound.originalExtrasGroup.visible = false;
6903     state.bound.enhancedRoot.visible = false;
6904     state.bound.enhancedExtrasGroup.visible = false;
6916     state.bound.originalRoot.visible = false;
6917     state.bound.originalExtrasGroup.visible = false;
6918     state.bound.enhancedRoot.visible = true;
6919     state.bound.enhancedExtrasGroup.visible = true;
6941     state.bound.setEditionMode(state.edition, state.splitActive);
6960       const sail = state.bound.sceneData.placements.find((p) => p.plgFile?.toUpperCase().includes('SAIL.PLG'));
6984   stepSim: (sec) => {
7000         stepSquisherFreeze();
7035       state.handSim.applyToNodeMap(state.bound.origNodes);
7036       state.handSim.applyToNodeMap(state.bound.enhNodes);
7037       state.handSim.applyToNodeMap(state.bound.xrayNodes);
7191   triggerSquisherFreeze: (opts) => triggerSquisherFreeze(opts),
7192   cancelSquisherFreeze: () => cancelSquisherFreeze(),
7193   getSquisherFreezeState: () => {
7194     const sf = state.squisherFreeze;
7240       freezesCompleted: sf.freezesCompleted,
7377       const g = state.bound.origDefs.get(defName);
7494     const whaleP = state.bound.sceneData.placements.find((p) => p.plgFile?.toUpperCase().includes('WHALE'));
7495     const wheelP = state.bound.sceneData.placements.find((p) => p.plgFile?.toUpperCase().includes('WHEEL'));
7496     const sailP = state.bound.sceneData.placements.find((p) => p.plgFile?.toUpperCase().includes('SAIL.PLG'));
7497     const wObj = whaleP ? state.bound.enhNodes.get(whaleP.id) : null;
7498     const whObj = wheelP ? state.bound.enhNodes.get(wheelP.id) : null;
7514       const p = state.bound.sceneData.placements.find((x) => x.alias === alias);
7515       const obj = p ? state.bound.enhNodes.get(p.id) : null;

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path 
player/src/visuals/cathedral-of-light.js -Pattern 
'dispose|duplicate|Set\\(|trigger|step\\(|bind\\(|cancel|Debug|visible|disposeCount' | ForEach-Object { 
\""'$($_.LineNumber) $($_.Line)" }' in D:\zippieland
 succeeded in 169ms:
39 function smoothstep(e0, e1, x) {
115     this.duplicateDisposals = 0;
118     // Deduplicated transient GPU ownership
119     this.ownedGeos = new Set();
120     this.ownedMats = new Set();
121     this.ownedTexs = new Set();
122     this.ownedInstances = new Set();
163   bind(bound) {
164     this.dispose();
195             colCentersMap.set(key, {
209           pedestalTip.set(center.x, box.max.y, center.z);
250     const canonicalColKeys = new Set([
310     this._disposeRingRims();
313     grp.visible = false;
336   _disposeRingRims() {
341     this.rimGeo?.dispose?.();
342     this.rimMat?.dispose?.();
352       this.rimGroup.visible = false;
355     this.rimGroup.visible = true;
371   trigger() {
374       this.cancel();
378     this._disposeTransient();
396     if (this.rimGroup) this.rimGroup.visible = false;
400     this.hud?.showToast('The Cathedral of Light - 1997 awakens in silence. (G to cancel)', 1500);
449     this.floorHalo.position.set(0, 0.012, 0);
472       mesh.position.set(0, ORB_CENTER.y, 0);
574       collar.position.set(col.x, 0.28, col.z);
585       cap.position.set(col.x, 0, col.z);
598       glow.position.set(col.x, 1.75, col.z);
669       jewel.position.set(bay.x, 4.56, bay.z);
680       halo.position.set(bay.x, 4.56, bay.z);
741   step(dt, eligible = true) {
743       this.cancel();
758       this._disposeTransient();
769     const endFade = 1.0 - smoothstep(10.80, 11.95, t);
770     const sparkEndFade = 1.0 - smoothstep(11.30, 11.98, t);
773     const inv = smoothstep(0.0, 0.90, t);
779     if (this.filamentMat) this.filamentMat.opacity = smoothstep(0.15, 0.85, t) * (1.0 - smoothstep(9.6, 11.2, t)) 
* 0.82;
781       const hs = 0.69 + smoothstep(0.0, 1.2, t) * 0.31;
783       this.floorHaloMat.opacity = smoothstep(0.1, 0.9, t) * (1.0 - smoothstep(4.0, 5.2, t)) * 0.55;
786       const s = (er.scale || 1.0) * smoothstep(0.25, 1.18, t);
788       er.mesh.position.y = ORB_CENTER.y + er.dy * smoothstep(0.25, 1.18, t);
790       er.mat.opacity = smoothstep(0.25, 0.95, t) * (1.0 - smoothstep(10.2, 11.6, t)) * 0.72;
804         w.grp.position.set(0, THREE.MathUtils.lerp(ORB_CENTER.y, 0.014, u), 0);
811         w.grp.position.set(0, 0.014, 0);
814         const f = 1.0 - smoothstep(3.45, 4.40, t);
821     const archFade = 1.0 - smoothstep(9.55, 10.85, t);
830       ce.capMat.opacity = smoothstep(0.85, 1.0, u) * 0.88 * archFade;
831       ce.glowMat.opacity = smoothstep(0.2, 1.0, u) * 0.18 * archFade;
849     const jewelOn = smoothstep(8.75, 9.20, t);
859       const mOn = smoothstep(9.55, 10.25, t) * endFade;
878   cancel() {
880     this._disposeTransient();
885   _disposeTransient() {
890     for (const inst of this.ownedInstances) inst.dispose?.();
891     for (const g of this.ownedGeos) g.dispose?.();
892     for (const m of this.ownedMats) m.dispose?.();
893     for (const t of this.ownedTexs) t.dispose?.();
923   dispose() {
924     this._disposeTransient();
925     this._disposeRingRims();
931   getDebugState() {
955       sparkVisible: Boolean(this.sparkMat && this.sparkMat.opacity > 0.05),
956       floorHaloVisible: Boolean(this.floorHaloMat && this.floorHaloMat.opacity > 0.05),
963       motesVisible: Boolean(this.moteMat && this.moteMat.opacity > 0.05),
964       rimVisibleCount: this.rimGroup?.visible ? this.rimMeshes.length : 0,
969       duplicateDisposals: this.duplicateDisposals,

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path 
player/src/style.css,player/src/ui/hud.js -Pattern 'temple|castle|ogre|data-exhibit|viewpoint|hud-dock' | 
ForEach-Object { \""'$($_.LineNumber) $($_.Line)" }' in D:\zippieland
 succeeded in 158ms:
376 #hud-dock {
488 body.photo-mode #hud-dock,
544 body.exhibit-hand #hud-dock .dock-btn {
549 #btn-castle-draw:disabled,
550 #btn-temple-light:disabled {
20     this.elViewControls = document.getElementById('viewpoint-controls');
79   setExhibitMode(manifest, viewpoints, edition, splitActive, splitRatio, actionButtons = []) {
94     // Viewpoint buttons
96     if (viewpoints && viewpoints.length > 0) {
98       viewpoints.forEach((vp, i) => {
104           this.setActiveViewpointButton(i);
105           this.cb.onSelectViewpoint(i);
136   setActiveViewpointButton(index) {

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$lines=Get-Content -Encoding UTF8 
player/src/main.js; $lines[424..442]; $lines[1383..1438]; $lines[5452..5465]; $lines[5503..5521]; $lines[5653..5678]; 
$lines[6047..6074]; $lines[6591..6601]; $lines[6983..7033]' in D:\zippieland
 succeeded in 178ms:
function isCathedralLightModeAllowed() {
  return (
    state.mode === 'exhibit' &&
    state.exhibitId === 'temple' &&
    state.edition === 'enhanced' &&
    !state.splitActive &&
    !state.timeLensActive &&
    !state.xrayActive &&
    Boolean(state.bound)
  );
}

function isCathedralLightEligible() {
  const tw = state.templeWelcome;
  const welcomeBlocking = Boolean(tw?.active || (tw?.knowsVisitor && !tw?.fired));
  const ritualBlocking = Boolean(state.orbRitual?.holdingDesktop || (state.orbRitual?.charge ?? 0) > 0);
  const orbBlocking = Boolean(state.templeOrbSim?.active);
  return isCathedralLightModeAllowed() && !welcomeBlocking && !ritualBlocking && !orbBlocking;
}
  } else if (bound.manifest.format === 'rend386') {
    state.vm = new Vr386VM(bound.sceneData, { enableSensors: true });
    if (exhibitId === 'scuba') {
      actionButtons.push({
        id: 'btn-current-ride',
        label: 'Current: Off',
        onClick: () => toggleCurrentRide(),
      });
      actionButtons.push({
        id: 'btn-whale-whisper',
        label: state.earnedStamps.has('whale_whisperer') ? 'Whale ?' : 'Call: 0/3',
        onClick: () => {
          applyViewpoint(4);
          triggerWhaleAnswer();
        },
      });
      actionButtons.push({
        id: 'btn-looking-glass',
        label: 'Glass (G)',
        onClick: () => triggerWhaleLookingGlass(),
      });
      initLookingGlassFx(bound);
      if (state.earnedStamps.has('whale_whisperer')) {
        initWhaleWelcome(bound);
      }
    } else if (exhibitId === 'figures') {
      actionButtons.push({
        label: 'Highlight Robot Hand Chain',
        onClick: () => highlightFigureChain('rob.rfing13'),
      });
      actionButtons.push({
        id: 'btn-dragon-puppets',
        label: 'Puppets (G)',
        onClick: () => triggerDragonPuppets(),
      });
      initDragonPuppetsFx(bound);
    } else if (exhibitId === 'car') {
      actionButtons.push({
        label: 'Ignition',
        onClick: () => startCarIgnition(),
      });
      actionButtons.push({
        id: 'btn-car-wind',
        label: 'Wind (G)',
        onClick: () => triggerCarWind(),
      });
      initCarWindFx(bound);
    } else if (exhibitId === 'room') {
      actionButtons.push({
        id: 'btn-enter-gap',
        label: 'Enter 100mm Gap ?',
        onClick: () => enterGapChamber({ descent: true }),
      });
    }
  } else if (exhibitId === 'monolith') {
    state.monolithSim = new MonolithSim(bound.sceneData);
  state.templeWelcome = {
    knowsVisitor: true,
    fired: false,
    active: false,
    entryDelay: 0,
    elapsed: 0,
    columns,
    aisleLight,
    banner,
    bannerMat,
    ringMats,
    qEye1,
    qEye2,
    eyeAlignment: 0,
function stepTempleWelcome(dt) {
  const tw = state.templeWelcome;
  if (!tw.knowsVisitor || state.exhibitId !== 'temple') return;
  tw.entryDelay += dt;
  if (
    !tw.fired &&
    state.edition === 'enhanced' &&
    !state.splitActive &&
    !state.templeOrbSim?.active &&
    tw.entryDelay >= 0.35
  ) {
    tw.fired = true;
    tw.active = true;
    tw.elapsed = 0;
    hud.hideToast?.();
  }
  if (tw.active && (state.templeOrbSim?.active || state.edition !== 'enhanced' || state.splitActive)) {
    tw.active = false;
    tw.orbScale = 0.01;
function stepOrbRitual(dt, isCharging) {
  if (state.exhibitId !== 'temple' || !state.templeOrbSim) return;
  const r = state.orbRitual;
  const fx = state.bound?.fxRefs;
  if (isCharging && !state.templeOrbSim.active) {
    if (cathedralLight.isActive()) cancelCathedralLight();
    r.charge = Math.min(1.0, r.charge + dt * 0.75);
    xrRig.pulseHaptic('both', 0.15 + r.charge * 0.4, 25);
    if (r.charge >= 1.0) {
      state.templeOrbSim.trigger();
      r.charge = 0;
      r.completed = true;
      state.earnedStamps.add('orb_keeper');
      state.pendingHomecomingStamp = 'orb_keeper';
      savePassport();
      spatialAudio.playChime(523.25, [0, 2, 0], 0.45);
      setTimeout(() => spatialAudio.playChime(659.25, [0, 2.2, 0], 0.4), 120);
      setTimeout(() => spatialAudio.playChime(783.99, [0, 2.4, 0], 0.35), 240);
      xrRig.pulseHaptic('both', 0.85, 110);
      const b = document.getElementById('btn-temple-ritual');
      if (b) { b.textContent = 'Orb Keeper ?'; b.classList.add('active'); }
      hud.showToast('? ORB KEEPER STAMP EARNED - Temple Resonance Ritual awakened! ?', 3800);
    }
  } else {
    r.charge = Math.max(0, r.charge - dt * 0.6);
  }
function applyVmToVisuals() {
  if (!state.vm || !state.bound) return;
  for (const p of state.bound.sceneData.placements) {
    const xf = state.vm.getNodeRhTransform(p.id);
    if (!xf) continue;
    const oObj = state.bound.origNodes.get(p.id);
    const eObj = state.bound.enhNodes.get(p.id);
    const xObj = state.bound.xrayNodes.get(p.id);
    if (oObj) {
      oObj.position.set(...xf.position);
      oObj.quaternion.set(...xf.quaternion);
    }
    if (eObj) {
      eObj.position.set(...xf.position);
      eObj.quaternion.set(...xf.quaternion);
    }
    if (xObj) {
      xObj.position.set(...xf.position);
      xObj.quaternion.set(...xf.quaternion);
    }
    if (p.isMulti) {
      state.bound.applyRepVisibility(p.id, xf.activeRep);
    }
  }
}

function applyMonolithToVisuals() {
  if (!state.monolithSim) return;
  } else if (state.mode === 'exhibit' && state.bound) {
    const headPos = new THREE.Vector3();
    camera.getWorldPosition(headPos);
    if (state.vm) {
      state.vm.setProbePosMeters(headPos.x, headPos.y, headPos.z);
      state.vm.step(dt);
      applyVmToVisuals();
      if (state.vm.poptext) hud.showToast(state.vm.poptext, 1200);
    }
    if (state.monolithSim) {
      state.monolithSim.step(dt);
  stepSim: (sec) => {
    let rem = Math.max(0, sec);
    while (rem > 1e-6) {
      const d = Math.min(0.1, rem);
      rem -= d;
      state.simTime += d;
      if (state.vm) state.vm.step(d);
      if (state.monolithSim) state.monolithSim.step(d);
      if (state.keyboardSim) {
        state.keyboardSim.step(d);
        stepKeyboardMemory(d);
      }
      if (state.handSim) stepHandSimulation(d, null);
      if (state.templeOrbSim) state.templeOrbSim.step(d);
      if (state.squisherSim) {
        state.squisherSim.step(d);
        stepSquisherFreeze();
      }
      if (state.whaleWhisper.cooldown > 0) state.whaleWhisper.cooldown = Math.max(0, state.whaleWhisper.cooldown - d);
      if (state.exhibitId === 'scuba') {
        stepWhaleWelcome(d);
        stepLookingGlass(d);
      }
      if (state.exhibitId === 'figures') applyDragonPuppets(d);
      if (state.exhibitId === 'car') stepCarWind(d);
      if (state.exhibitId === 'monolith') stepMonolithBlink(d);
      if (state.exhibitId === 'temple') {
        stepTempleWelcome(d);
        cathedralLight.step(d, isCathedralLightModeAllowed() && !state.templeWelcome.active && 
!(state.templeOrbSim?.active));
        syncCathedralLightBtn();
      }
      if (state.exhibitId === 'stairway') {
        updateStairwaySeals();
        stepStairwayMemory();
      }
      if (state.exhibitId === 'slabs') {
        stepSlabLightMemory(d);
      }
      if (state.exhibitId === 'castle') {
        castleAwakens.step(d, null, isCastleDrawEligible());
      }
      if (state.mode === 'hub' && state.hub) state.hub.update(d, state.simTime, camera);
      if (state.mode === 'gap' && state.gapChamber) state.gapChamber.update(d, state.simTime, camera);
      state.bound?.updateFx(d, state.simTime);
    }
    if (state.vm) applyVmToVisuals();
    if (state.monolithSim) applyMonolithToVisuals();
    if (state.keyboardSim) applyKeyboardToVisuals();
    if (state.templeOrbSim) applyTempleOrbToVisuals();
    if (state.squisherSim) applySquisherToVisuals();
    if (state.handSim && state.bound && !firstTouch.isActive()) {

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$lines=Get-Content -Encoding UTF8 
player/src/style.css; $lines[375..443]; $lines[516..559]' in D:\zippieland
 succeeded in 135ms:
#hud-dock {
  position: fixed;
  bottom: 14px;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  align-items: center;
  gap: 5px;
  flex-wrap: nowrap;
  max-width: calc(100vw - 20px);
  padding: 5px 7px;
  border-radius: 13px;
  background: var(--bg-glass);
  border: 1px solid var(--border-glass);
  backdrop-filter: blur(16px);
  z-index: 25;
  box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
  overflow-x: auto;
}

.dock-group {
  display: flex;
  align-items: center;
  gap: 3px;
  padding-right: 6px;
  border-right: 1px solid rgba(255, 255, 255, 0.12);
}

.dock-group:last-child {
  padding-right: 0;
  border-right: none;
}

.dock-btn {
  background: rgba(255, 255, 255, 0.06);
  border: 1px solid rgba(255, 255, 255, 0.1);
  color: var(--text-main);
  padding: 5px 8px;
  border-radius: 8px;
  font-size: 10.75px;
  font-weight: 500;
  cursor: pointer;
  white-space: nowrap;
  transition: background 0.15s, border-color 0.15s, color 0.15s;
}

/* 100 mm Descent into the Gap Transition Curtain */
#gap-descent-curtain {
  position: fixed;
  inset: 0;
  z-index: 60;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  background: radial-gradient(circle at 50% 50%, rgba(8, 22, 38, 0.94), rgba(5, 3, 12, 0.99));
  opacity: 0;
  pointer-events: none;
  transition: opacity 0.45s ease;
}

#gap-descent-curtain.active {
  opacity: 1;
}

#gap-descent-curtain.hidden {
  display: none;
}


body.photo-mode-clean #btn-exit-photo {
  display: none !important;
}

.dock-btn:hover {
  background: rgba(44, 240, 255, 0.14);
  border-color: rgba(44, 240, 255, 0.45);
}

.dock-btn.active {
  background: rgba(44, 240, 255, 0.24);
  border-color: var(--cyan);
  color: #ffffff;
}

.dock-btn-vr {
  background: rgba(255, 71, 194, 0.2);
  border-color: rgba(255, 71, 194, 0.55);
  color: #ffdcf5;
}

.dock-btn-vr:hover {
  background: rgba(255, 71, 194, 0.34);
}

/* Hand-only compact padding so all 5 poses + Touch (G) fit comfortably at 1440px */
body.exhibit-hand #hud-dock .dock-btn {
  padding: 5px 6px;
}

#btn-first-touch:disabled,
#btn-castle-draw:disabled,
#btn-temple-light:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}

#split-slider {
  width: 90px;
  accent-color: var(--cyan);
  cursor: pointer;
}


exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$lines=Get-Content -Encoding UTF8 
player/src/ui/hud.js; $lines[74..138]' in D:\zippieland
 succeeded in 142ms:
    this.elSplitBar.classList.add('hidden');
    this.elKbdHud.classList.add('hidden');
  }

  setExhibitMode(manifest, viewpoints, edition, splitActive, splitRatio, actionButtons = []) {
    this.elTitle.textContent = manifest.title;
    this.elSubtitle.textContent = `${manifest.creator} ? ${manifest.era} ? ${manifest.format.toUpperCase()}`;
    this.elBtnHub.classList.remove('active');
    if (manifest.badgeOverride) {
      this.elBadge.className = 'badge badge-hub';
      this.elBadge.textContent = manifest.badgeOverride;
      this.elEditionControls.classList.add('hidden');
      this.elSplitBar.classList.add('hidden');
    } else {
      this.elEditionControls.classList.remove('hidden');
      this.updateEditionUI(edition, splitActive, splitRatio);
    }
    this.elArchControls.classList.remove('hidden');

    // Viewpoint buttons
    this.elViewControls.innerHTML = '';
    if (viewpoints && viewpoints.length > 0) {
      this.elViewControls.classList.remove('hidden');
      viewpoints.forEach((vp, i) => {
        const b = document.createElement('button');
        b.className = 'dock-btn' + (i === 0 ? ' active' : '');
        b.textContent = vp.label;
        b.dataset.vpIndex = String(i);
        b.addEventListener('click', () => {
          this.setActiveViewpointButton(i);
          this.cb.onSelectViewpoint(i);
        });
        this.elViewControls.appendChild(b);
      });
    } else {
      this.elViewControls.classList.add('hidden');
    }

    // Exhibit-specific actions
    this.elActionControls.innerHTML = '';
    if (actionButtons.length > 0) {
      this.elActionControls.classList.remove('hidden');
      for (const act of actionButtons) {
        const b = document.createElement('button');
        b.className = 'dock-btn';
        b.id = act.id || '';
        b.textContent = act.label;
        b.addEventListener('click', act.onClick);
        this.elActionControls.appendChild(b);
      }
    } else {
      this.elActionControls.classList.add('hidden');
    }

    if (manifest.exhibitId === 'keyboard') {
      this.elKbdHud.classList.remove('hidden');
    } else {
      this.elKbdHud.classList.add('hidden');
    }
  }

  setActiveViewpointButton(index) {
    this.elViewControls.querySelectorAll('.dock-btn').forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.vpIndex) === index);
    });

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-ChildItem exhibits/ogre_gallery 
-Recurse | Select-Object FullName,Length; git log --oneline -18 | Select-Object -Last 9; git grep -in turntable -- 
'*.js' | Select-Object -First 25" in D:\zippieland
 succeeded in 229ms:

FullName                                                 Length
--------                                                 ------
D:\zippieland\exhibits\ogre_gallery\credits                    
D:\zippieland\exhibits\ogre_gallery\original                   
D:\zippieland\exhibits\ogre_gallery\scene                      
D:\zippieland\exhibits\ogre_gallery\manifest.json        1926  
D:\zippieland\exhibits\ogre_gallery\credits\credits.json 2539  
D:\zippieland\exhibits\ogre_gallery\original\scene.glb   331236
D:\zippieland\exhibits\ogre_gallery\scene\scene.json     45213 
b204345 Sprint 33: The Dragon's Shadow Puppets (1995 Figures puppet theatre, 52 PNGs & 10/10 purity)
b5fdda7 Sprint 32: The Whale's Looking Glass (iridescent 1995 bubble window, 51 PNGs & 10/10 purity)
1e48413 Sprint 31: The Eternal Encore (30-beat replay, 13-portal salute, 50 PNGs & 10/10 purity)
36d68fc Milestone Sprint 30: The Symphony of Thirty (30-beat halo, 3D Golden Crown & 10/10 purity)
5f6381c Sprint 29: The Living Score (persisted constellation, gold retrace, Astra #28/#29 fixes & 10/10 purity)
fe486b6 Sprint 28: The Portal Conductor (G-key & VR baton sweep, mirrored reverse replay & 10/10 purity)
f8c8dea Sprint 27: The Portal Orchestra (13-portal spatial wave, glowing ribbon & curtain call)
f72d63b Sprint 26: The Curator's Duet (Golden Counterpoint, J-Key Call-Response & 10/10 Purity)
392ccff Sprint 25: The Maestro's Constellation (Persisted Sky Score & 10/10 Archival Purity)
player/src/studio-ref.js:2: * Dev-only Stage 1 studio reference turntable for Meshy 7.5 (0 credits).
tools/converter/src/exhibit-builder.js:1994:    // Turntable sculpture node driven by VR386 VM (seated directly on 
1.05m plinth top!)
tools/converter/src/exhibit-builder.js:2047:      id: `${pid}#turntable`,
tools/converter/src/exhibit-builder.js:2070:              raw: `turntable ${sc.spin} deg/s`,
tools/converter/src/exhibit-builder.js:2165:      id: `${pid}#turntable`,
tools/converter/src/exhibit-builder.js:2188:              raw: `turntable ${sc.spin} deg/s`,
tools/converter/src/exhibit-builder.js:2320:      { tag: 'NEW', claim: 'Classical courtyard plinth arrangement, 
turntable rotation tracks, and Enhanced-Lite gallery PBR lighting.' },



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-Content -Encoding UTF8 
exhibits/ogre_gallery/manifest.json; Get-Content -Encoding UTF8 exhibits/ogre_gallery/credits/credits.json; node -e 
\"let fs=require('fs'),s=JSON.parse(fs.readFileSync('exhibits/ogre_gallery/scene/scene.json')),b=fs.readFileSync('exhib
its/ogre_gallery/original/scene.glb'),g=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12))); 
console.log(s.viewpoints,Object.keys(s),g.animations?.length,g.meshes.length,g.nodes.length); 
console.log(g.nodes.filter(n=>n.name?.startsWith('ogre_')).slice(0,5)); 
console.log(g.meshes.filter(m=>m.name?.includes('tiki')).slice(0,2).map(m=>JSON.stringify(m))); 
console.log(g.materials.slice(0,3),g.meshes.slice(-3));\"; Get-FileHash -Algorithm SHA256 -Path qa_screenshots/11_*.png
,qa_screenshots/12_*.png,qa_screenshots/14_*.png,qa_screenshots/15_*.png,qa_screenshots/15b_*.png,qa_screenshots/19_*.p
ng | ForEach-Object {\""'$($_.Hash) $($_.Path)"}; git ls-files qa_screenshots/*ogre*; Select-String -Path 
player/src/main.js -Pattern '"'exhibit-hand|body.classList|exhibit-\\"'$|qa.*time|fixed.*time'"'" in D:\zippieland
 succeeded in 346ms:
{
  "schemaVersion": "1.0.0",
  "exhibitId": "ogre_gallery",
  "title": "OGRE & PRISM Sculpture Garden",
  "creator": "David Boeren & Chris Hand",
  "era": "1992-1994",
  "description": "Open-air sculpture courtyard pairing Chris Hand's Public Domain PRISM fluted portico with 12 iconic 
generic OGRE 5.0 PLG models on live rotating plinths.",
  "format": "rend386",
  "units": "meters",
  "coordinateBasis": "right-handed, Y-up, +Z out of screen",
  "paths": {
    "scene": "scene/scene.json",
    "originalGlb": "original/scene.glb",
    "credits": "credits/credits.json"
  },
  "sourceHashes": {
    "ogreModels": 12,
    "prismModels": 2
  },
  "stats": {
    "plgFilesOnDisk": 18,
    "ogreSculptures": 12,
    "domesticCabinetObjects": 4,
    "prismColumns": 6,
    "uniquePlgVerts": 1881,
    "uniquePlgPolys": 1556,
    "uniquePlgTris": 3176,
    "animationTracks": 16,
    "glbBytes": 331236
  },
  "editionBindings": {
    "original": {
      "label": "Original (1992-94 Source-Faithful)",
      "source": "original/scene.glb",
      "notes": "Flat-shaded OGRE 5.0 and PRISM geometry with ogre41_COLOR.DOC palette."
    },
    "enhancedLite": {
      "label": "Enhanced-Lite (Procedural PBR / Lighting / Shader Preview - Same Source Geometry)",
      "source": "original/scene.glb",
      "aiGeneratedMeshes": false,
      "notes": "Same recovered PLG sculptures with brushed metal/marble procedural PBR maps and warm gallery 
spotlighting."
    }
  },
  "provenanceClaims": [
    {
      "tag": "RECOVERED",
      "claim": "12 generic OGRE 5.0 PLG models + 4 Domestic VR Cabinet furnishings (CHAIR, TABLE, LAMP1, VASE) and 
Public Domain PRISM FLUTE20.PLG + LINTEL.PLG (PORTICO.FIG reference cataloged)."
    },
    {
      "tag": "NEW",
      "claim": "Classical courtyard plinth arrangement, turntable rotation tracks, and Enhanced-Lite gallery PBR 
lighting."
    }
  ],
  "creditsRef": "rend386-ogre-src"
}
{
  "schemaVersion": "1.0.0",
  "exhibitId": "ogre_gallery",
  "ledgerId": "rend386-ogre-src",
  "title": "OGRE 5.0 & PRISM Sculpture Garden",
  "creator": "David Boeren & Chris Hand",
  "era": "1992-1994",
  "ledgerEntry": {
    "id": "rend386-ogre-src",
    "title": "OGRE 5.0 C++ Source & Docs + COLOR.DOC",
    "creator": "David Boeren",
    "era": "1992-1999",
    "category": "tool_and_assets",
    "clearance_tier": "Tier A (stored)",
    "license_summary": "Freeware (\"OGRE is free, and will stay free forever\", David Boeren)",
    "modification_allowed": "Yes",
    "commercial_allowed": "Yes",
    "attribution_required": "Yes",
    "sha256": "077cc34c9f52f93adddfac726472a6b7d1a0effec1be27ea1e10cf8b084a2dc1",
    "bytes": "39554",
    "source_url": "https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/ogre/ogr50src.zip",
    "local_path": "sources/rend386/ogre/ogr50src.zip",
    "notes": "COLOR.DOC gives exact REND386 palette RGB values; generic_objects/ excludes 22 franchise-IP files (10 
prefixes)."
  },
  "secondaryLedgerEntry": {
    "id": "rend386-prism",
    "title": "PRISM v1.1 Generator + Portico FIG/PLGs",
    "creator": "Chris Hand",
    "era": "1992-1999",
    "category": "tool_and_assets",
    "clearance_tier": "Tier A (stored)",
    "license_summary": "Public Domain (PRISM.C header, Chris Hand 1992)",
    "modification_allowed": "Yes",
    "commercial_allowed": "Yes",
    "attribution_required": "Good practice",
    "sha256": "db098d4be32a10955c4565a72a54e73cf4cd048868ff39da5fc5c0b07f2c2e8e",
    "bytes": "30517",
    "source_url": "https://www.ibiblio.org/pub/academic/computer-science/virtual-reality/rend386/utils/prism.zip",
    "local_path": "sources/rend386/rend386_core/prism.zip",
    "notes": "PRISM.C explicitly states \"This code is Public Domain.\""
  },
  "notices": [
    {
      "path": "credits/notices/PRISM_PUBLIC_DOMAIN.txt",
      "sha256": "983bca8268446e4a79eea230844384601c4fce25db7f359130ae935c4fcff36e",
      "text": "/*\r\n *  PRISM -- create a prism in .PLG format \r\n *\r\n *  Copyright (c) Chris Hand 1992\r\n *\r\n 
*  This program is intended for use with the marvellous REND386 3-D\r\n *  rendering software for the IBM PC, written 
by Bernie Roehl\r\n *  <broehl@sunee.uwaterloo.ca> and Dave Stampe <dstampe@sunee.uwaterloo.ca>.  \r\n *\r\n *  This 
code is Public Domain.\r\n *\r\n *  History\r\n *  -------\r\n *\t\tv1.0\t09-Aug-92\tOriginal version.\r\n 
*\t\tv1.1\t12-Aug-92\tAdded \"fluted\" prism capability.\r\n */\r\n"
    }
  ]
}
[
  {
    id: 'courtyard',
    label: 'Sculpture Courtyard',
    position: [ 0, 4.4, 16.5 ],
    target: [ 0, 1.8, -2 ]
  },
  {
    id: 'tikiWing',
    label: 'Island Wing',
    position: [ -6.4, 2.2, 5.4 ],
    target: [ -4.2, 1.5, -1.6 ]
  },
  {
    id: 'scifiWing',
    label: 'Sci-Fi Wing',
    position: [ 6.4, 2.2, 5.4 ],
    target: [ 4.2, 1.5, -1.6 ]
  },
  {
    id: 'domesticWing',
    label: 'Domestic Cabinet',
    position: [ -10.8, 2.4, 5.6 ],
    target: [ -10.8, 1.4, -1.4 ]
  },
  {
    id: 'colonnade',
    label: 'PRISM Colonnade',
    position: [ 0, 2.8, 3.2 ],
    target: [ 0, 2.6, -5.8 ]
  }
] [
  'schemaVersion',
  'exhibitId',
  'format',
  'coordinateBasis',
  'globals',
  'viewpoints',
  'placements',
  'animations',
  'plgCatalog',
  'diagnostics',
  'uncertaintyLog'
] undefined 25 63
[
  {
    name: 'ogre_tiki_1',
    translation: [ -6.18195783639924, 1.05, -2.656732421568716 ],
    rotation: [ 0, 0, 0, 1 ],
    scale: [ 1, 1, 1 ],
    extras: {
      placementId: 'ogre_tiki_1',
      plgFile: 'ogre/TIKI_1.PLG',
      title: 'Tiki Totem I',
      wing: 'Island & Aquatic'
    },
    children: [ 16 ]
  },
  {
    name: 'ogre_tiki_1::mesh',
    mesh: 8,
    extras: {
      placementId: 'ogre_tiki_1',
      plgFile: 'ogre/TIKI_1.PLG',
      title: 'Tiki Totem I'
    }
  },
  {
    name: 'ogre_tiki_2',
    translation: [ -4.101203570378166, 1.05, -3.4873479127179623 ],
    rotation: [ 0, 0, 0, 1 ],
    scale: [ 1, 1, 1 ],
    extras: {
      placementId: 'ogre_tiki_2',
      plgFile: 'ogre/TIKI_2.PLG',
      title: 'Tiki Totem II',
      wing: 'Island & Aquatic'
    },
    children: [ 19 ]
  },
  {
    name: 'ogre_tiki_2::mesh',
    mesh: 9,
    extras: {
      placementId: 'ogre_tiki_2',
      plgFile: 'ogre/TIKI_2.PLG',
      title: 'Tiki Totem II'
    }
  },
  {
    name: 'ogre_buoy',
    translation: [ -1.4353276018214038, 1.05, -3.9345575184943264 ],
    rotation: [ 0, 0, 0, 1 ],
    scale: [ 1, 1, 1 ],
    extras: {
      placementId: 'ogre_buoy',
      plgFile: 'ogre/BUOY.PLG',
      title: 'Harbor Buoy',
      wing: 'Island & Aquatic'
    },
    children: [ 22 ]
  }
]
[
  '{"name":"ogre_tiki_1::mesh","primitives":[{"attributes":{"POSITION":26,"NORMAL":27},"indices":28,"material":3,"mode"
:4},{"attributes":{"POSITION":29,"NORMAL":30},"indices":31,"material":4,"mode":4},{"attributes":{"POSITION":32,"NORMAL"
:33},"indices":34,"material":5,"mode":4},{"attributes":{"POSITION":35,"NORMAL":36},"indices":37,"material":6,"mode":4}]
,"extras":{"placementId":"ogre_tiki_1","plgFile":"ogre/TIKI_1.PLG","title":"Tiki Totem I"}}',
  '{"name":"ogre_tiki_2::mesh","primitives":[{"attributes":{"POSITION":38,"NORMAL":39},"indices":40,"material":7,"mode"
:4},{"attributes":{"POSITION":41,"NORMAL":42},"indices":43,"material":8,"mode":4},{"attributes":{"POSITION":44,"NORMAL"
:45},"indices":46,"material":4,"mode":4},{"attributes":{"POSITION":47,"NORMAL":48},"indices":49,"material":5,"mode":4},
{"attributes":{"POSITION":50,"NORMAL":51},"indices":52,"material":6,"mode":4}],"extras":{"placementId":"ogre_tiki_2","p
lgFile":"ogre/TIKI_2.PLG","title":"Tiki Totem II"}}'
]
[
  {
    name: 'r386_lit_flat_0x18af_n_ds',
    doubleSided: true,
    pbrMetallicRoughness: {
      baseColorFactor: [Array],
      metallicFactor: 0,
      roughnessFactor: 0.82
    },
    extras: {
      rend386RawWord: 6319,
      rend386Hex: '0x18af',
      surfaceType: 'lit_flat',
      hue: 8,
      brightness: 175,
      patternedTransparency: false,
      mapped: false,
      srgb: [Array]
    }
  },
  {
    name: 'prism_architrave_mat',
    doubleSided: false,
    pbrMetallicRoughness: {
      baseColorFactor: [Array],
      metallicFactor: 0.04,
      roughnessFactor: 0.62
    },
    extras: { role: 'prism_architrave', plgFile: 'prism/LINTEL.PLG' }
  },
  {
    name: 'ogre_plinth_mat',
    doubleSided: false,
    pbrMetallicRoughness: {
      baseColorFactor: [Array],
      metallicFactor: 0.12,
      roughnessFactor: 0.68
    },
    extras: { role: 'plinth' }
  }
] [
  {
    name: 'ogre_lamp1::mesh',
    primitives: [ [Object], [Object], [Object] ],
    extras: {
      placementId: 'ogre_lamp1',
      plgFile: 'ogre/LAMP1.PLG',
      title: 'Table Lamp I'
    }
  },
  {
    name: 'ogre_vase::mesh',
    primitives: [ [Object] ],
    extras: {
      placementId: 'ogre_vase',
      plgFile: 'ogre/VASE.PLG',
      title: 'Ceramic Vase'
    }
  },
  { name: 'CourtyardFloorMesh', primitives: [ [Object] ] }
]
EC94337F1F01C57302FA9ABCFFB9AE6EA236FF4042E4AA9FE8B0263CDDE4E506 D:\zippieland\qa_screenshots\11_ogre_gallery.png
C2789474448B59858D0D8720A9ED39B09326AA08DF19FF3244A6D074F306124D D:\zippieland\qa_screenshots\12_virtual_hand_1992.png
9A6FC45E8A7589E7DC9A702F46621134193D2E4D27CED8F5C5DF8D3BD2B603B4 D:\zippieland\qa_screenshots\14_castle_1997.png
439BB093641D6E89F012DB2071888A1C0A10764B95DC582919CA43A774406244 D:\zippieland\qa_screenshots\15_temple_orb_1997.png
7511F8CD92BEDA0F9C4A464D2DA7026CAFC8DB91E7C36F6EF29BED0B6A8CAAA3 D:\zippieland\qa_screenshots\15b_temple_remembers.png
3A64E5441FFB9060D34E5D5C68E0D3600C987213933D79E073150D8A38E7EB45 
D:\zippieland\qa_screenshots\19_castle_aurora_night.png
qa_screenshots/11_ogre_gallery.png

player\src\main.js:1029:  document.body.classList.remove('exhibit-hand');
player\src\main.js:1131:  document.body.classList.toggle('photo-mode', state.photoMode);
player\src\main.js:1132:  document.body.classList.toggle('photo-mode-clean', chromeFree);
player\src\main.js:1362:    document.body.classList.add('exhibit-hand');
player\src\main.js:6521:  const dt = state.qaManualClock ? 0 : Math.min(0.05, (now - lastTime) / 1000);



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$lines=Get-Content -Encoding UTF8 
player/src/visuals/edition-binder.js; $lines[564..650]' in D:\zippieland
 succeeded in 133ms:
  const originalClipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
  const enhancedClipPlane = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);

  const originalRoot = gltf.scene;
  originalRoot.name = `${exhibitId}_OriginalRoot`;
  const enhancedRoot = gltf.scene.clone(true);
  enhancedRoot.name = `${exhibitId}_EnhancedLiteRoot`;
  const xrayRoot = gltf.scene.clone(true);
  xrayRoot.name = `${exhibitId}_XRayRoot`;
  xrayRoot.visible = false;

  const fxRefs = {
    monolithFireMats: new Map(),
    monolithDissolveUniforms: new Map(),
    animatedShaderMats: [],
    keyboardStageMat: null,
    oceanSurface: null,
  };

  const uwUniforms = exhibitId === 'scuba' ? createUnderwaterUniforms() : null;

  // Build Original materials
  originalRoot.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.userData.placementId = obj.parent?.userData?.placementId || obj.userData?.placementId || obj.name;
    obj.userData.plgFile = obj.userData?.plgFile || obj.parent?.userData?.plgFile || '';
    obj.userData.title = obj.userData?.title || obj.parent?.userData?.title || '';
    obj.userData.role = obj.userData?.role || obj.parent?.userData?.role;
    obj.userData.monolithId = obj.userData?.monolithId || obj.parent?.userData?.monolithId;
    obj.userData.keyId = obj.userData?.keyId || obj.parent?.userData?.keyId;
    const origMat = obj.material;
    obj.material = createOriginalMaterial(origMat, originalClipPlane);
    obj.material.userData = { ...(origMat.userData || {}) };
  });

  // Build X-Ray Polygon Archaeology Wireframe Overlay (synced live to VM!)
  const xrayMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#2cf0ff'),
    wireframe: true,
    transparent: true,
    opacity: 0.58,
    depthWrite: false,
  });
  let totalSceneTris = 0;
  let totalSceneVerts = 0;
  xrayRoot.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.material = xrayMat;
    const posAttr = obj.geometry.getAttribute('position');
    const idxAttr = obj.geometry.getIndex();
    if (posAttr) totalSceneVerts += posAttr.count;
    if (idxAttr) totalSceneTris += idxAttr.count / 3;
    else if (posAttr) totalSceneTris += posAttr.count / 3;
  });

  // Build Enhanced-Lite materials (exact same geometry!)
  enhancedRoot.traverse((obj) => {
    if (!obj.isMesh) return;
    // Clone geometry only if we add box-projected UVs so Original stays untouched
    if (!obj.geometry.getAttribute('uv')) {
      obj.geometry = obj.geometry.clone();
      const uvScale = exhibitId === 'scuba' ? 0.14 : exhibitId === 'car' ? 0.08 : 0.6;
      ensureBoxProjectedUvs(obj.geometry, uvScale);
    }
    obj.userData.placementId = obj.parent?.userData?.placementId || obj.userData?.placementId || obj.name;
    obj.userData.plgFile = obj.userData?.plgFile || obj.parent?.userData?.plgFile || '';
    obj.userData.title = obj.userData?.title || obj.parent?.userData?.title || '';
    const origMat = obj.material;
    const meta = {
      name: obj.name,
      plgFile: obj.userData?.plgFile || obj.parent?.userData?.plgFile || '',
      role: origMat?.userData?.role || obj.userData?.role || '',
      monolithId: origMat?.userData?.monolithId || obj.userData?.monolithId || '',
    };
    obj.material = createEnhancedMaterial(exhibitId, origMat, meta, pbrLib, uwUniforms, enhancedClipPlane, envMap, 
fxRefs);
    obj.material.userData = { ...(origMat.userData || {}) };
    obj.castShadow = false;
    obj.receiveShadow = true;
  });

  // Index logical nodes + multi-rep children via glTF extras (IMMUNE to GLTFLoader name sanitization!)
  const origNodes = new Map();
  const enhNodes = new Map();
  const xrayNodes = new Map();
  const origReps = new Map(); // placementId -> Map<runtimeOrdinal, Object3D>
  const enhReps = new Map();
  const xrayReps = new Map();

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$lines=Get-Content -Encoding UTF8 
tools/qa/capture_screenshots.py; $lines[568..585]; $lines[1223..1277]; $lines[1329..1366]' in D:\zippieland
 succeeded in 123ms:
            page.screenshot(path=str(OUT_DIR / "10_room_1992.png"))
            print("Captured 10_room_1992.png")

            # 10b. 1992 Demo Room Main Hall (proves DESK3.PLG & SHELF.PLG multipart reconstruction!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('room', { edition: 'enhanced', viewpoint: 1 })")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "10b_room_hall_desk.png"))
            print("Captured 10b_room_hall_desk.png")

            # 11. OGRE 5.0 & PRISM Classical Sculpture Garden (+ Domestic VR Cabinet!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('ogre_gallery', { edition: 'enhanced', viewpoint: 
0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'ogre_gallery' && 
window.__ZIPPIELAND__.getState().vmTicks > 0")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.0)")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "11_ogre_gallery.png"))
            print("Captured 11_ogre_gallery.png")

            # 12. 1992 Virtual Hand (HANDSM.FIG, Dave Stampe) - preserve committed baseline byte-for-byte (40B)!
            # 15b. THE TEMPLE REMEMBERS - return-visit recognition (column ripple, eye alignment, heartbeat!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('temple', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'temple' && 
window.__ZIPPIELAND__.getTempleWelcomeState()?.knowsVisitor === true")
            page.evaluate("() => { for (let i = 0; i < 23; i++) window.__ZIPPIELAND__.stepSim(0.095); }")
            wait_frames(page, 6)
            tw = page.evaluate("() => window.__ZIPPIELAND__.getTempleWelcomeState()")
            cl_welcome_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            cl_rim_during_welcome = page.evaluate("() => 
window.__ZIPPIELAND__.getCathedralLightState()?.rimVisibleCount ?? 99")
            assertions["temple_welcome_state"] = tw
            assertions["temple_welcome_proven"] = bool(
                tw
                and tw.get("knowsVisitor") is True
                and tw.get("fired") is True
                and tw.get("active") is True
                and tw.get("eyeAlignment", 0) > 0.9
                and tw.get("orbScale", 0) > 2.6
                and tw.get("columnsLit", 0) >= 4
                and tw.get("bannerOpacity", 0) > 0.85
            )
            assertions["temple_welcome_orig_untouched"] = bool(tw and tw.get("origOrbScale", 99) < 0.05)
            p15b_path = OUT_DIR / "15b_temple_remembers.png"
            if not p15b_path.exists():
                page.screenshot(path=str(p15b_path))
                print("Captured 15b_temple_remembers.png")
            else:
                print("Preserved existing archival baseline 15b_temple_remembers.png")
            page.evaluate("() => { for (let i = 0; i < 40; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            tw_end = page.evaluate("() => window.__ZIPPIELAND__.getTempleWelcomeState()")
            assertions["temple_welcome_end_state"] = tw_end
            assertions["temple_welcome_settled"] = bool(
                tw_end and tw_end.get("fired") is True and tw_end.get("active") is False and 
tw_end.get("bannerOpacity", 1) == 0
            )

            # 15c-15e. SPRINT 42: 1997 TEMPLE OF THE ORB - "THE CATHEDRAL OF LIGHT" (0 cr, zero AI meshes!)
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            cl_orig_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
            cl_split_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            cl_dock_split = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: 
dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
            }""")
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); 
window.__ZIPPIELAND__.setTimeLens(true); }")
            cl_tl_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); }")
            cl_xray_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")
            cl_dock_enh = page.evaluate("""() => {
                const dock = document.getElementById('hud-dock');
                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: 
dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
            }""")

            cl_chimes_before = page.evaluate("() => window.__ZIPPIELAND__.getChimeStarts()")
            wait_frames(page, 2)
                ("timelens", "window.__ZIPPIELAND__.setTimeLens(true)"),
                ("xray", "window.__ZIPPIELAND__.setXRay(true)"),
            ]:
                page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(false); 
window.__ZIPPIELAND__.setEdition('enhanced', false); window.__ZIPPIELAND__.triggerCathedralLight(); 
window.__ZIPPIELAND__.stepSim(1.5); }")
                page.evaluate(f"() => {{ {js}; }}")
                si = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
                cl_interrupts[lbl] = bool(si and si.get("phase") == "idle" and si.get("rootPresent") is False)
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(false); 
window.__ZIPPIELAND__.setEdition('enhanced', false); }")

            # Authentic Orb priority interrupts Cathedral!
            page.evaluate("() => { window.__ZIPPIELAND__.triggerCathedralLight(); window.__ZIPPIELAND__.stepSim(1.5); 
window.__ZIPPIELAND__.triggerTempleOrb(); }")
            cl_orb_prio = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            # Wait out orb or re-enter clean temple for 10-cycle rendered stress test
            page.evaluate("async () => { await window.__ZIPPIELAND__.enterExhibit('temple', { edition: 'enhanced', 
viewpoint: 0 }); window.__ZIPPIELAND__.stepSim(6.5); }")
            wait_frames(page, 2)
            cl_mem_stress_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("""async () => {
                const z = window.__ZIPPIELAND__;
                for (let c = 0; c < 10; c++) {
                    z.triggerCathedralLight();
                    if (c % 2 === 0) {
                        z.stepSim(6.5); await new Promise((r) => requestAnimationFrame(() => 
requestAnimationFrame(r)));
                        z.stepSim(2.7); await new Promise((r) => requestAnimationFrame(() => 
requestAnimationFrame(r)));
                        z.stepSim(2.9);
                    } else {
                        z.stepSim(5.5); await new Promise((r) => requestAnimationFrame(() => 
requestAnimationFrame(r)));
                        z.cancelCathedralLight();
                    }
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                }
            }""")
            wait_frames(page, 2)
            cl_stress = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            cl_mem_stress_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")

            expected_radii = [3.02, 2.30, 1.58, 0.86]
            cl_radii_ok = bool(cl_15c and len(cl_15c.get("waveRadii", [])) == 4 and all(abs(cl_15c["waveRadii"][i] - 
expected_radii[i]) <= 0.015 for i in range(4)))

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "node -e \"let f=require('fs'),b=f.readFileSy
nc('exhibits/ogre_gallery/original/scene.glb'),g=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));console.log(g.
nodes.filter(n=>['domestic_plinth_1','CourtyardFloor','prism_col_1','plinth_1'].includes(n.name)));for(let m of 
g.meshes){let v=0,t=0;for(let p of m.primitives){v+=g.accessors[p.attributes.POSITION].count;t+=g.accessors[p.indices].
count/3}console.log(m.name,m.primitives.length,v,t)};console.log(g.materials[3]);console.log(require('./exhibits/room/s
cene/scene.json').viewpoints)\";Select-String -Path player/src/main.js -Pattern 
'ManualClock|PerspectiveCamera|setFocalLength|\\.fov'; git ls-files qa_screenshots | Measure-Object" in D:\zippieland
 succeeded in 251ms:
[
  {
    name: 'prism_col_1',
    translation: [ -7.5, 0, -5.8 ],
    rotation: [ 0.7071067811865475, 0, 0, 0.7071067811865476 ],
    scale: [ 1, 1, 1 ],
    extras: {
      placementId: 'prism_col_1',
      plgFile: 'prism/FLUTE20.PLG',
      title: 'Fluted Column 1 (PRISM)'
    },
    children: [ 1 ]
  },
  {
    name: 'plinth_1',
    translation: [ -6.18195783639924, 0.525, -2.656732421568716 ],
    mesh: 7,
    extras: { role: 'plinth', sculpture: 'Tiki Totem I' }
  },
  {
    name: 'domestic_plinth_1',
    translation: [ -10.8, 0.525, -3 ],
    mesh: 7,
    extras: {
      role: 'plinth',
      wing: 'Domestic VR Cabinet',
      sculpture: 'Gallery Chair'
    }
  },
  {
    name: 'CourtyardFloor',
    translation: [ 0, -0.1, -0.8 ],
    mesh: 24,
    extras: { role: 'courtyard_floor' }
  }
]
prism_col_1::mesh 1 228 76
prism_col_2::mesh 1 228 76
prism_col_3::mesh 1 228 76
prism_col_4::mesh 1 228 76
prism_col_5::mesh 1 228 76
prism_col_6::mesh 1 228 76
prism_lintel::mesh 1 24 12
PlinthMesh 1 24 12
ogre_tiki_1::mesh 4 258 86
ogre_tiki_2::mesh 5 306 102
ogre_buoy::mesh 2 660 220
ogre_shark2::mesh 2 312 104
ogre_kingfish::mesh 4 402 134
ogre_genie::mesh 1 852 284
ogre_spaceshp::mesh 2 840 280
ogre_sstation::mesh 1 1788 596
ogre_cog::mesh 1 276 92
ogre_spider::mesh 3 1668 556
ogre_the_eye::mesh 4 84 28
ogre_sword::mesh 4 498 166
ogre_chair::mesh 1 216 72
ogre_table::mesh 1 180 60
ogre_lamp1::mesh 3 228 76
ogre_vase::mesh 1 708 236
CourtyardFloorMesh 1 24 12
{
  name: 'r386_lit_flat_0x1190_n_ds',
  doubleSided: true,
  pbrMetallicRoughness: {
    baseColorFactor: [ 0.194618, 0, 0, 1 ],
    metallicFactor: 0,
    roughnessFactor: 0.82
  },
  extras: {
    rend386RawWord: 4496,
    rend386Hex: '0x1190',
    surfaceType: 'lit_flat',
    hue: 1,
    brightness: 144,
    patternedTransparency: false,
    mapped: false,
    srgb: [ 122, 0, 0 ]
  }
}
[
  {
    id: 'gallery',
    label: 'Gallery & Metalman',
    position: [ 7.6, 1.55, -2 ],
    target: [ 2.8, 1.15, -2.6 ]
  },
  {
    id: 'hall',
    label: 'Main Hall & Desk',
    position: [ 3.2, 1.55, -6.2 ],
    target: [ 3.4, 0.7, -9.8 ]
  },
  {
    id: 'sunroom',
    label: 'Sunroom & Sofa',
    position: [ 4.2, 1.65, -9.2 ],
    target: [ 6.5, 1, -12 ]
  },
  {
    id: 'courtyard',
    label: 'Exterior Road',
    position: [ 14.5, 3.6, -4.8 ],
    target: [ 5.5, 1.4, -7.2 ]
  }
]

player\src\main.js:42:const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.08, 
1200);
player\src\main.js:164:  qaManualClock: false,
player\src\main.js:5214:  const halfH = dist * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
player\src\main.js:6521:  const dt = state.qaManualClock ? 0 : Math.min(0.05, (now - lastTime) / 1000);
player\src\main.js:7077:  setQaManualClock: (on) => {
player\src\main.js:7078:    state.qaManualClock = Boolean(on);

Count    : 79
Average  : 
Sum      : 
Maximum  : 
Minimum  : 
Property : 




codex
I found two details that affect the design. The VR386 VM drives the turntables from `scene.json`, and QA currently 
overwrites `11_ogre_gallery.png` on every run. I'll specify where to sample the live poses and how to protect all six 
PNGs before capture starts.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
const fs=require('fs'),b=fs.readFileSync('exhibits/ogre_gallery/original/scene.glb'),n=b.readUInt32LE(12),g=JSON.parse(
b.toString('utf8',20,20+n)),bin=b.subarray(28+n);
function read(id){
 const a=g.accessors[id],v=g.bufferViews[a.bufferView],size=a.type==='VEC3'?3:1,C={5126:Float32Array,5123:Uint16Array,5
125:Uint32Array,5121:Uint8Array}[a.componentType];return new 
C(bin.buffer,bin.byteOffset+(v.byteOffset||0)+(a.byteOffset||0),a.count*size)
}
let totals=[0,0,0,0,0],all=[0,0,0];
for(let {mesh} of g.nodes.filter(x=>x.mesh"'!=null)){
 let m=g.meshes[mesh],pts=new Map(),edges=new Set(),vert=0,tris=0;
 for(let p of m.primitives){
  let pos=read(p.attributes.POSITION),ix=read(p.indices);vert+=pos.length/3;tris+=ix.length/3;
  let ids=[]; for(let i=0;i<pos.length;i+=3){let k=pos.subarray(i,i+3).join('"','); 
if("'!pts.has(k))pts.set(k,pts.size);ids.push(pts.get(k))}
  for(let i=0;i<ix.length;i+=3)for(let j=0;j<3;j++){let a=ids[ix[i+j]],c=ids[ix[i+(j+1)%3]]; 
if(a!=c)edges.add([Math.min(a,c),Math.max(a,c)].join('"':'))}
 }
 all[0]+=m.primitives.length;all[1]+=vert;all[2]+=tris;
 if(m.name.startsWith('ogre_')){let 
vals=[m.primitives.length,vert,tris,pts.size,edges.size];totals=totals.map((x,i)=>x+vals[i]);console.log(m.name,vals)}
 if(m.name==='CourtyardFloorMesh')console.log(g.accessors[m.primitives[0].attributes.POSITION])
}
console.log('sculptures',totals,'all',all);
console.log(require('./exhibits/ogre_gallery/scene/scene.json').animations[0])
'@ | node
Get-Content -Encoding utf8 player/src/visuals/edition-binder.js | Select-Object -Skip 651 -First 40; git log --oneline 
--grep='Room' -i | Select-Object -First 10; git status --short" in D:\zippieland
 succeeded in 286ms:
ogre_tiki_1::mesh [ 4, 258, 86, 83, 137 ]
ogre_tiki_2::mesh [ 5, 306, 102, 87, 161 ]
ogre_buoy::mesh [ 2, 660, 220, 116, 330 ]
ogre_shark2::mesh [ 2, 312, 104, 64, 151 ]
ogre_kingfish::mesh [ 4, 402, 134, 102, 219 ]
ogre_genie::mesh [ 1, 852, 284, 144, 426 ]
ogre_spaceshp::mesh [ 2, 840, 280, 156, 428 ]
ogre_sstation::mesh [ 1, 1788, 596, 304, 886 ]
ogre_cog::mesh [ 1, 276, 92, 48, 138 ]
ogre_spider::mesh [ 3, 1668, 556, 346, 834 ]
ogre_the_eye::mesh [ 4, 84, 28, 26, 46 ]
ogre_sword::mesh [ 4, 498, 166, 93, 249 ]
ogre_chair::mesh [ 1, 216, 72, 48, 108 ]
ogre_table::mesh [ 1, 180, 60, 40, 90 ]
ogre_lamp1::mesh [ 3, 228, 76, 44, 114 ]
ogre_vase::mesh [ 1, 708, 236, 120, 354 ]
{
  bufferView: 143,
  componentType: 5126,
  count: 24,
  type: 'VEC3',
  min: [ -16, -0.10000000149011612, -11 ],
  max: [ 16, 0.10000000149011612, 11 ]
}
sculptures [ 39, 9276, 3092, 1821, 4671 ] all [ 63, 11076, 3764 ]
{
  id: 'ogre_tiki_1#turntable',
  rate: 20,
  periodTicks: 9,
  periodSeconds: 0.05,
  sourceFile: 'ogre/TIKI_1.PLG',
  includeInstancePath: 'ogre_tiki_1',
  lineNumber: 1,
  trackIndex: 0,
  initialState: 'turn',
  states: [ { name: 'turn', lineNumber: 1, instructions: [Array] } ]
}

  const origDefs = new Map();
  const enhDefs = new Map();
  const xrayDefs = new Map();

  function indexHierarchy(root, nodeMap, repMap, defMap = null) {
    root.traverse((obj) => {
      const u = obj.userData;
      if (u?.vrmlDef && defMap && !defMap.has(u.vrmlDef)) defMap.set(u.vrmlDef, obj);
      const id = u?.placementId;
      if (!id) return;

      if (Number.isInteger(u.runtimeOrdinal)) {
        // Multi-rep node (avoid duplicating multi-primitive child meshes under the same rep group)
        if (obj.parent?.userData?.runtimeOrdinal != null) return;
        if (!repMap.has(id)) repMap.set(id, new Map());
        repMap.get(id).set(u.runtimeOrdinal, obj);
        return;
      }

      if (obj.parent?.userData?.placementId !== id && !nodeMap.has(id)) {
        nodeMap.set(id, obj);
      }
    });
  }
  indexHierarchy(originalRoot, origNodes, origReps, origDefs);
  indexHierarchy(enhancedRoot, enhNodes, enhReps, enhDefs);
  indexHierarchy(xrayRoot, xrayNodes, xrayReps, xrayDefs);

  // Set initial visibility for ##MULTI representations (runtimeOrdinal = 1 visible)
  function applyRepVisibility(repMap, pId, activeOrd) {
    const map = repMap.get(pId);
    if (!map || map.size <= 1) return;
    const target = activeOrd <= 0 ? 1 : Math.min(map.size, activeOrd);
    for (const [ord, obj] of map.entries()) {
      obj.visible = ord === target;
    }
  }
  for (const pId of origReps.keys()) {
    applyRepVisibility(origReps, pId, 1);
1a830c9 Milestone D2+D3: ROOM5 crosshatch fix, Castle shadows & meadow, Stairway portals, 12-portal Hub, 17-shot QA & 
Astra Sprint D 9.2/10 sign-off
91da6ce Milestone 3a: add 1992 REND386 Demo Room (ROOM5.WLD) & OGRE/PRISM Sculpture Garden + SURFACEDEF/task support
57db074 Milestone 1: clean-room deterministic converter, VR386 VM, and 5 Exhibit Packages

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git rev-parse HEAD; node -e \"let 
cp=require('child_process'),c=require('crypto'),fs=require('fs');for(let file of 
fs.readdirSync('qa_screenshots').filter(f=>/"'^(11|12|14|15|15b|19)_/.test(f))){let path='"'qa_screenshots/'+file, 
data=cp.execFileSync('git',['show','HEAD:'+path],{maxBuffer:5000000});console.log(file, 
data.equals(fs.readFileSync(path)),c.createHash('sha256').update(data).digest('hex'))}\";Get-Content -Encoding UTF8 
exhibits/room/manifest.json | Select-Object -First 48; Select-String -Path player/src/main.js -Pattern \"k === 'g'|k 
=== 'G'|function applyViewpoint|setQaManualClock\" -Context 0,2; Select-String -Path tools/qa/capture_screenshots.py 
-Pattern '1440.*height|OUT_DIR =|unlink|rmtree|glob\\('" in D:\zippieland
 succeeded in 292ms:
21f00b4f38c077531ea9f859027e0421dc8b8748
<ref *1> node:child_process:964
    throw err;
    ^

Error: spawnSync git EPERM
    at Object.spawnSync (node:internal/child_process:1127:20)
    at spawnSync (node:child_process:911:24)
    at Object.execFileSync (node:child_process:954:15)
    at [eval]:1:216
    at [eval]:1:385
    at runScriptInThisContext (node:internal/vm:219:10)
    at node:internal/process/execution:483:12
    at [eval]-wrapper:6:24
    at runScriptInContext (node:internal/process/execution:481:60)
    at evalFunction (node:internal/process/execution:315:30) {
  errno: -4048,
  code: 'EPERM',
  syscall: 'spawnSync git',
  path: 'git',
  spawnargs: [ 'show', 'HEAD:qa_screenshots/11_ogre_gallery.png' ],
  error: [Circular *1],
  status: null,
  signal: null,
  output: null,
  pid: 0,
  stdout: undefined,
  stderr: undefined
}

Node.js v25.9.0
{
  "schemaVersion": "1.0.0",
  "exhibitId": "room",
  "title": "1992 REND386 Demo Room",
  "creator": "Bernie Roehl",
  "era": "June 1992",
  "description": "The iconic earliest REND386 demo suite featuring mapped brick/plaster/glass surfaces, Metalman 
figure, spinning sculptures, office desk, windows, and forest courtyard.",
  "format": "rend386",
  "units": "meters",
  "coordinateBasis": "right-handed, Y-up, +Z out of screen",
  "worldScaleMetersPerUnit": 0.001,
  "paths": {
    "scene": "scene/scene.json",
    "originalGlb": "original/scene.glb",
    "credits": "credits/credits.json"
  },
  "sourceHashes": {
    "archive": {
      "path": "sources/rend386/rend386_core/demo4.zip",
      "sha256": "548cac094e8572893408f62207e01fe27b34b2f5fb7a832aa25ff682965951ad",
      "bytes": 129462
    },
    "entryFile": {
      "path": "ROOM5.WLD",
      "sha256": "20656be160bf02f426988ef2ec29012593f2340e8e1f8df0ae6d774e50b0edfd"
    },
    "plgFilesHashed": 28
  },
  "stats": {
    "plgFilesOnDisk": 28,
    "plgFilesReferenced": 23,
    "multiRepPlgs": 0,
    "figFilesReferenced": 1,
    "aniFilesReferenced": 0,
    "uniquePlgVerts": 364,
    "uniquePlgPolys": 238,
    "uniquePlgTris": 448,
    "objectPlacements": 39,
    "figurePlacements": 1,
    "segmentPlacements": 0,
    "polyobjDecks": 10,
    "animationTracks": 2,
    "duplicateAliasesCount": 0,
    "glbBytes": 236776
  },
  "editionBindings": {
    "original": {
      "label": "Original (1990s Source-Faithful)",

> player\src\main.js:998:function applyViewpoint(index) {
  player\src\main.js:999:  const vps =
  player\src\main.js:1000:    state.mode === 'gap' && state.gapChamber
> player\src\main.js:6362:  if (state.mode === 'exhibit' && state.exhibitId === 'keyboard' && e.shiftKey && k === 'g') 
{
  player\src\main.js:6363:    if (!e.repeat) triggerKeyboardMemory();
  player\src\main.js:6364:    e.preventDefault();
> player\src\main.js:6376:  else if (k === 'g' && !e.repeat && state.mode === 'hub' && state.hub) {
  player\src\main.js:6377:    if (state.hub.triggerPortalConductor?.()) {
  player\src\main.js:6378:      hud.showToast('The Portal Conductor ? Sweep portals for 8s! (G to cancel)', 3400);
> player\src\main.js:6437:  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 
'scuba') {
  player\src\main.js:6438:    triggerWhaleLookingGlass();
> player\src\main.js:6439:  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 
'figures') {
  player\src\main.js:6440:    triggerDragonPuppets();
> player\src\main.js:6441:  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 
'car') {
  player\src\main.js:6442:    triggerCarWind();
> player\src\main.js:6443:  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 
'monolith') {
  player\src\main.js:6444:    triggerMonolithBlink();
> player\src\main.js:6445:  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 
'squisher') {
  player\src\main.js:6446:    triggerSquisherFreeze({ manual: true });
> player\src\main.js:6447:  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 
'stairway') {
  player\src\main.js:6448:    triggerStairwayMemory();
> player\src\main.js:6449:  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 
'slabs') {
  player\src\main.js:6450:    triggerSlabLightMemory();
> player\src\main.js:6451:  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 
'hand') {
  player\src\main.js:6452:    triggerFirstTouch();
> player\src\main.js:6453:  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 
'castle') {
  player\src\main.js:6454:    triggerCastleDraw();
> player\src\main.js:6455:  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 
'temple') {
  player\src\main.js:6456:    triggerCathedralLight();
  player\src\main.js:6457:  } else if (/^[1-5]$/.test(k) && state.mode === 'exhibit') {
> player\src\main.js:7077:  setQaManualClock: (on) => {
  player\src\main.js:7078:    state.qaManualClock = Boolean(on);
  player\src\main.js:7079:    lastTime = performance.now();
tools\qa\capture_screenshots.py:20:OUT_DIR = REPO_ROOT / "qa_screenshots"
tools\qa\capture_screenshots.py:103:            context = browser.new_context(viewport={"width": 1440, "height": 900}, 
device_scale_factor=1)



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Get-ChildItem qa_screenshots -Filter *.png 
| Where-Object { $_.Name -match '"'"'^(11|12|14|15|15b|19)_'"' } | ForEach-Object { 
"'$path="qa_screenshots/$($_.Name)"; $blob=git rev-parse "HEAD:$path"; $raw=git hash-object --no-filters $path; "$path 
HEAD matches bytes $($raw -eq $blob)" }; Get-Content player/src/main.js | Select-Object -Skip 997 -First 17; 
Get-Content player/src/main.js | Select-Object -Skip 5982 -First 12; Get-Content 
player/src/visuals/cathedral-of-light.js | Select-Object -Skip 927 -First 48' in D:\zippieland
 succeeded in 492ms:
qa_screenshots/11_ogre_gallery.png HEAD matches bytes True
qa_screenshots/12_virtual_hand_1992.png HEAD matches bytes True
qa_screenshots/14_castle_1997.png HEAD matches bytes True
qa_screenshots/15b_temple_remembers.png HEAD matches bytes True
qa_screenshots/15_temple_orb_1997.png HEAD matches bytes True
qa_screenshots/19_castle_aurora_night.png HEAD matches bytes True
function applyViewpoint(index) {
  const vps =
    state.mode === 'gap' && state.gapChamber
      ? state.gapChamber.viewpoints || []
      : state.bound?.sceneData?.viewpoints || [];
  const vp = vps[index];
  if (!vp) return;
  state.viewpointIndex = index;
  state.currentRideActive = false;
  camera.position.set(...vp.position);
  controls.target.set(...vp.target);
  controls.update();
  if (xrRig.inVR) xrRig.setRigPosition(vp.position[0], Math.max(0, vp.position[1] - 1.55), vp.position[2]);
  hud.setActiveViewpointButton(index);
}

function clearExhibit() {
  }
  cathedralLight.syncRingRims(Boolean(
    state.edition === 'enhanced'
    && !state.splitActive
    && !state.timeLensActive
    && !state.xrayActive
    && st.active
    && !tw.active
    && !cathedralLight.isActive()
  ));
}

    this.ringSources = [];
  }

  getDebugState() {
    return {
      phase: this.phase,
      elapsed: Number(this.elapsed.toFixed(3)),
      completedCount: this.completedCount,
      rootPresent: Boolean(this.root && this.root.parent),
      meshCount: this.topo?.meshCount ?? 0,
      columnCount: this.topo?.columns?.length ?? 0,
      rowCounts: this.topo?.rowCounts ?? [],
      ribCount: this.topo?.ribs?.length ?? 0,
      diagCount: this.topo?.diags?.length ?? 0,
      bayCount: this.topo?.bays?.length ?? 0,
      ringCount: this.topo?.ringCount ?? 0,
      maxAnchorErr: Number((this.topo?.maxAnchorErr ?? 0).toFixed(5)),
      pedestalTip: this.topo?.pedestalTip ? [
        Number(this.topo.pedestalTip.x.toFixed(3)),
        Number(this.topo.pedestalTip.y.toFixed(3)),
        Number(this.topo.pedestalTip.z.toFixed(3)),
      ] : null,
      orbCenter: this.topo?.orbCenter ? [
        Number(this.topo.orbCenter.x.toFixed(3)),
        Number(this.topo.orbCenter.y.toFixed(3)),
        Number(this.topo.orbCenter.z.toFixed(3)),
      ] : null,
      sparkVisible: Boolean(this.sparkMat && this.sparkMat.opacity > 0.05),
      floorHaloVisible: Boolean(this.floorHaloMat && this.floorHaloMat.opacity > 0.05),
      waveRadii: this.waves.map((w) => Number(w.curRadius.toFixed(3))),
      completedColumns: this.colEffects.filter((c) => c.completed).length,
      completedRibs: this.archLines.filter((a) => a.complete).length,
      completedDiags: this.diagLines.filter((d) => d.complete).length,
      litApexes: this.apexJewels.filter((a) => a.lit).length,
      moteCount: this.motes?.geometry?.getAttribute('position')?.count ?? 0,
      motesVisible: Boolean(this.moteMat && this.moteMat.opacity > 0.05),
      rimVisibleCount: this.rimGroup?.visible ? this.rimMeshes.length : 0,
      ownedGeos: this.ownedGeos.size,
      ownedMats: this.ownedMats.size,
      ownedTexs: this.ownedTexs.size,
      ownedInstances: this.ownedInstances.size,
      duplicateDisposals: this.duplicateDisposals,
    };
  }
}

codex
# Sprint 43 - The Sculptures Remember Their Making
**1992-94 � OGRE & PRISM Sculpture Garden � Enhanced-Lite**

> For thirteen seconds, the courtyard remembers the moment when a handful of coordinates became a world.

**Astra recommendation - GO.** This should be Zippieland's most geometrically authentic showcase yet. Let the visitor 
witness the actual construction of early polygonal art, from architectural measurements through vertices, edges, 
colored faces and finally the finished exhibition.

| Specification | Decision |
|---|---|
| Duration | **12.8 seconds** |
| Audio | Completely silent |
| Meshy credits | **0** |
| AI-generated meshes | **0** |
| New screenshots | 3, bringing the collection to 81 |
| Original fidelity | Strictly preserved |
| Camera | Visitor-controlled throughout |
| Implementation | Dedicated procedural Three.js controller |

## 1. The five movements

Use a restrained visual vocabulary of drafting cyan `#83E5F5`, incandescent amber `#FFD078`, warm ivory `#FFF0CA` and 
sunset gold `#F5B968`. Preserve the recovered REND386 colors for the actual sculptures.

### I - Survey � 0.00-2.40 s

*Chris Hand's architecture reveals its mathematical origins.*

- **0.00-0.65** - A fine, elliptical surveying line expands across the courtyard floor, centered at `(0, 0.012, 
-0.8)`, reaching radii 12.2 x 5.8 m.
- **0.35-1.65** - Six cyan drafting outlines climb the PRISM columns, center pair first, then the middle pair, then 
the outer pair, staggered by 160 ms.
- **0.80-1.95** - Horizontal measurement ticks appear every 0.25 m, with longer ivory ticks at whole meters.
- **1.35-2.20** - The 17 m lintel draws outward from its midpoint. A faint 0.5 m architectural grid resolves behind 
the portico.

Trace the actual fluted profiles. Keep the drafting plane translucent enough for the sunset to remain visible.

Hold the completed drawing briefly, then fade it through 3.20 s.

### II - Vertices � 2.40-4.80 s

*The sculptures remember their coordinates.*

Gold pinpoints ignite directly on recovered sculpture vertices.

- Begin with the central buoy, shark, cog and spider.
- Propagate symmetrically toward both wings.
- Reach the four Domestic Cabinet objects by 4.15 s.
- Use tiny ivory cores with soft amber falloff, approximately 2-4 screen pixels at normal viewing distance.
- Sustain a quiet constellation across all 16 rotating objects.

The points remain locked to the turning sculptures. No airborne particles, random glitter or detached trails.

**Signature moment:** the spider becomes a constellation that still walks around its own axis.

### III - Edges � 4.80-7.40 s

*The coordinates discover their neighbors.*

Draw luminous line segments between the actual vertices, progressively revealing each sculpture's polygonal structure.

- Sweep upward through each sculpture's local height.
- Use pale cyan edges against the remaining amber vertices.
- Reach complete wireframes at 6.25 s.
- Reduce vertex brightness to 35% as the connecting lines mature.
- Hold the complete structure through 7.10 s.

The Eye should become an exceptionally clean geometric jewel, contrasting with the intricate spider and space station.

Keep depth testing enabled. The illuminated edges should describe visible surfaces without turning every sculpture 
into a transparent X-Ray cloud.

### IV - Faces � 7.40-9.60 s

*David Boeren's palette returns.*

A translucent wash of recovered REND386 color fills the wireframe facets.

- Reveal faces in the same deterministic construction order as their edges.
- Peak around 8.65 s at approximately 35-42% opacity.
- Retain fine ivory seam highlights.
- Let the colored facets settle back into the Enhanced materials through 10.65 s.

Read the actual palette metadata from `material.userData.srgb`, which `edition-binder.js` already preserves.

Use unlit, vertex-colored overlay geometry with controlled transparency. Avoid global bloom, exposure changes and 
additional scene lights.

### V - Exhibition � 9.60-12.80 s

*The finished collection takes a collective breath.*

All 16 plinths participate.

- **9.60-10.55** - Thin gold perimeter lines awaken on the plinth tops in a center-outward wave.
- **10.55-11.35** - All plinths breathe together once, accompanied by soft pools of reflected gold at their feet.
- **11.35-12.30** - The architectural survey line returns in gold and gently contracts.
- **12.30-12.80** - Everything dissolves to the untouched garden.

Use rounded `smoothstep` envelopes. No floating text, fireworks, trophy effects or forced camera movement.

**The final image should feel like a museum closing at sunset.**

---

## 2. Geometry and synchronization

I independently checked the committed GLB and found a particularly useful optimization opportunity.

| Verified topology | Count |
|---|---:|
| Complete scene mesh instances | 63 |
| Complete scene vertices | 11,076 |
| Complete scene triangles | 3,764 |
| Rotating sculpture primitive meshes | 39 |
| Sculpture vertex records | 9,276 |
| Sculpture triangles | 3,092 |
| **Distinct sculpture positions** | **1,821** |
| **Distinct nonzero triangle edges** | **4,671** |

The last two counts come from exact position deduplication within each individual sculpture, including across its 
material primitives.

These give Sprint 43 unusually strong, deterministic QA targets.

### New controller

`player/src/visuals/sculptures-remember.js`

```js
SculpturesRememberController
  bind(bound)
  trigger()
  cancel()
  step(dt, eligible)
  syncTransforms()
  isActive()
  getDebugState()
  dispose()
```

Follow the established `cathedral-of-light.js` controller lifecycle.

One important repository detail is that the 16 turntables are driven by `Vr386VM` using `scene.json` animation 
instructions. The GLB itself contains no embedded animation clips.

**Leave the VM and its existing transform application completely alone.**

### Build once, follow cheaply

Resolve the 16 placement IDs from the `#turntable` tracks using `bound.enhNodes`.

For each placement, traverse its Enhanced child meshes once, transform geometry into placement-local coordinates, then 
prepare three owned buffers.

- `THREE.Points` containing deduplicated positions.
- `THREE.LineSegments` containing deduplicated triangle edges.
- `THREE.Mesh` containing palette-colored triangles.

Preserve the recovered triangle topology, including coplanar triangulation edges. Avoid relying on `EdgesGeometry` 
crease filtering, which would omit some of the structure being celebrated.

Create one transform carrier per sculpture beneath an identity root in `enhancedExtrasGroup`.

```js
// After applyVmToVisuals()
bound.enhancedRoot.updateWorldMatrix(true, true);
root.updateWorldMatrix(true, false);

inverseRoot.copy(root.matrixWorld).invert();

for (const { source, carrier } of followers) {
  carrier.matrix.multiplyMatrices(
    inverseRoot,
    source.matrixWorld
  );
  carrier.matrixWorldNeedsUpdate = true;
}
```

Set `carrier.matrixAutoUpdate = false` during construction.

This requires one inverse and 16 matrix multiplications per active frame. All three overlay layers inherit their 
carrier's current pose.

**Rendering budget**

- Zero per-frame geometry reconstruction or vertex transformation loops.
- Zero per-frame buffer allocations.
- Preordered buffers and `setDrawRange()` for progressive reveals.
- Shared materials where practical.
- At most 48 sculpture overlay draw calls, with inactive layers hidden.
- `depthTest: true`, `depthWrite: false`, small controlled depth bias.
- No postprocessing passes.

Wire synchronization into both the normal rendering path and the end of `window.__ZIPPIELAND__.stepSim()` after 
`applyVmToVisuals()`.

Never reparent, pause, reset, rescale or independently animate a source sculpture.

---

## 3. Persistent courtyard polish

**Recommendation - understated contact shadows, unlocked after the first completed performance.**

The existing screenshot has an attractive sunset and a very flat floor. Grounding the plinths would deliver the 
largest improvement for the least visual intervention.

| Element | Treatment |
|---|---|
| Plinth contact | 16 soft, square-falloff shadows, approximately 1.85 m wide |
| Shadow color | Warm charcoal, maximum opacity 0.14 |
| Floor offset | Approximately 0.008 m above the floor |
| Plinth rim | Fine champagne highlight, maximum opacity 0.09 |
| Geometry | Shared procedural geometry and instancing |
| Activation | After the first natural completion, current visit only |

Hide these completely during Original, Split, Time Lens and X-Ray. Remove them on exhibit exit. Cancellation before 
the first completion earns no persistent polish.

Skip real-time floor reflections, additional PBR maps and a new sky treatment.

The existing garden already supplies the perfect sunset.

---

## 4. Controls, eligibility and dock

### Controls

| Input | Behavior |
|---|---|
| `G` | Begin or cancel |
| `Make (G)` | Identical toggle |
| Held `G` | Ignore repeated keydown events |
| `1-5` | Change viewpoints without interrupting the performance |
| Second activation after completion | Replay from Survey |
| XR | Keep the performance XR-compatible. Defer a dedicated gesture. |

I would keep this one completely silent, including the finale. Its subject is visual construction, and silence 
distinguishes it from the musical showcases.

### Eligibility

Mirror `isCathedralLightModeAllowed()` in `player/src/main.js`.

```js
state.mode === 'exhibit' &&
state.exhibitId === 'ogre_gallery' &&
state.edition === 'enhanced' &&
!state.splitActive &&
!state.timeLensActive &&
!state.xrayActive &&
Boolean(state.bound)
```

Entering any incompatible mode immediately cancels and disposes the transient performance. Returning to Enhanced 
restores eligibility without automatic replay.

Use `btn-ogre-make`, with `.active` during playback and native `disabled` while ineligible.

### Compact dock

Register the button in the existing REND386 exhibit branch, alongside Figures, Car and Room. Preserve every existing 
viewpoint label.

Add a gallery-specific body class at entry and remove it in `clearExhibit()`.

```css
body.exhibit-ogre_gallery #hud-dock {
  gap: 4px;
}

body.exhibit-ogre_gallery #hud-dock .dock-group {
  gap: 2px;
  padding-right: 4px;
}

body.exhibit-ogre_gallery #hud-dock .dock-btn {
  padding: 5px 6px;
}

#btn-ogre-make:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}
```

The existing 1440 px archival screenshot actually has comfortable horizontal breathing room. These changes provide 
additional margin without shrinking typography.

**Hard QA gate at 1440 x 900, DPR 1**

- Enter VR right edge � 1438 px.
- `scrollWidth === clientWidth`.
- All five viewpoints visible.
- Verify Enhanced idle, Enhanced active, Original and Split.

---

## 5. Three new hero screenshots

Use the actual viewpoints in `exhibits/ogre_gallery/scene/scene.json` and the existing manual QA clock.

| Filename | Viewpoint | Time | Composition |
|---|---|---:|---|
| `11b_ogre_prism_survey.png` | 4 � PRISM Colonnade | **2.20 s** | Six drafted columns, measured lintel, luminous 
architectural grid against the sunset |
| `11c_ogre_living_wireframe.png` | 2 � Sci-Fi Wing | **6.35 s** | Intricate spider, geometric Eye and sword with 
amber vertices and completed cyan edges |
| `11d_ogre_golden_exhibition.png` | 0 � Sculpture Courtyard | **10.55 s** | All 16 illuminated plinths, residual 
palette facets, shared golden breath |

For `11d`, keep enough face color through 10.65 s to photograph the transition between Faces and Exhibition.

Use real viewpoint button clicks so HUD selection agrees with the camera. Freeze simulation using 
`setQaManualClock(true)`, advance by deterministic deltas and wait two rendered frames before each capture.

Additionally assert pure Vertices at **4.30 s** and peak Faces at **8.65 s** without writing extra PNGs.

---

## 6. Astra #42/#42b carryovers

### A. Archival PNG protection

**Priority P0.** `tools/qa/capture_screenshots.py` currently overwrites `11_ogre_gallery.png` unconditionally at line 
583.

I verified that all six existing files match their committed Git blobs byte-for-byte at `21f00b4`.

Pin these SHA-256 digests in the QA script.

```python
ARCHIVAL_SHA256 = {
    "11_ogre_gallery.png":
        "ec94337f1f01c57302fa9abcffb9ae6ea236ff4042e4aa9fe8b0263cdde4e506",
    "12_virtual_hand_1992.png":
        "c2789474448b59858d0d8720a9ed39b09326aa08df19ff3244a6d074f306124d",
    "14_castle_1997.png":
        "9a6fc45e8a7589e7dc9a702f46621134193d2e4d27ced8f5c5df8d3bd2b603b4",
    "15_temple_orb_1997.png":
        "439bb093641d6e89f012db2071888a1c0a10764b95dc582919ca43a774406244",
    "15b_temple_remembers.png":
        "7511f8cd92beda0f9c4a464d2da7026cafc8db91e7c36f6ef29bed0b6a8caaa3",
    "19_castle_aurora_night.png":
        "3a64e5441ffb9060d34e5d5c68e0d3600c987213933d79e073150d8a38e7eb45",
}
```

- Verify all six before starting browser capture and again during final cleanup.
- Fail on missing files or mismatched hashes.
- Remove all six archival screenshot write paths, including existing capture-if-missing branches.
- Keep their live exhibit tests running.
- Record expected and actual hashes in `qa_report.json`.

The new dock button necessarily changes a fresh screenshot of the gallery. Preserving the committed archival file is 
therefore essential.

### B. Temple Ritual and pending-welcome regression

Extend the existing Sprint 42 section in `capture_screenshots.py`.

| Regression | Test | Required result |
|---|---|---|
| Ritual interruption | Start Cathedral, advance 1.5 s, call `chargeTempleRitual(0.2)` | Cathedral idle, transient 
root removed, positive charge |
| Ritual exclusion | Attempt Cathedral during partial charge | Rejected |
| Ritual completion | Continue charging through activation | Authentic Orb active, Cathedral inactive |
| Pending welcome | Enable manual clock before returning as Orb Keeper, attempt Cathedral at 0.10 s | `welcomePending 
=== true`, trigger rejected |
| Active welcome | Advance past the existing 0.35 s entry delay | Welcome active, Cathedral rejected |
| Recovery | Advance beyond welcome completion | Cathedral starts successfully |

Require both real button state and programmatic trigger behavior where applicable.

### C. Genuine duplicate-disposal instrumentation

`cathedral-of-light.js` currently initializes and reports `duplicateDisposals`, but never increments it.

Use a controller-lifetime `WeakSet` and route every owned disposal through a common guard in both controllers.

```js
_disposeOnce(resource) {
  if (!resource?.dispose) return;

  if (this.disposedResources.has(resource)) {
    this.duplicateDisposals++;
    return;
  }

  this.disposedResources.add(resource);
  resource.dispose();
  this.disposals++;
}
```

Include transient geometries, materials, textures, instanced meshes, persistent Temple rims and gallery contact-shadow 
resources.

Keep the existing ownership sets. Preserve counters across cancellation and rebinding so cleanup errors remain 
observable.

Add an isolated synthetic test that sends the same disposable object through the guard twice and verifies exactly one 
actual disposal and one detected duplicate.

---

## 7. Sprint 43 acceptance gates

Expose through `window.__ZIPPIELAND__`:

```js
triggerOgreMake()
cancelOgreMake()
getOgreMakeState()
```

Require an `ogre_make_proven` assertion in the QA report.

| Gate | Acceptance |
|---|---|
| Source topology | 63 meshes, 11,076 vertices, 3,764 triangles |
| Sculpture extraction | 16 placements, 39 primitive meshes |
| Reconstructed geometry | 1,821 points, 4,671 edges, 3,092 faces |
| Architectural anchors | 6 columns, 1 lintel, 16 plinths |
| Synchronization | Maximum sampled world-space anchor error � 0.0001 m |
| Turntables | All 16 advance during playback and cancellation |
| Transform purity | Match a deterministic VM-only control run at identical simulation times |
| Edition isolation | All four incompatible modes reject and interrupt |
| Lifecycle | Ten rendered cycles alternating completion and cancellation |
| Cleanup | Zero transient ownership, detached transient root, zero duplicate disposals |
| GPU memory | Stable after warmup, accounting for gated persistent polish |
| Audio | Zero additional chime starts |
| Archive | All six SHA-256 checks pass before and after |
| Dock | Exact fit at 1440 x 900 |
| Deliverables | 81 PNGs, production build passing, converter tests passing |

### File scope

| File | Work |
|---|---|
| `player/src/visuals/sculptures-remember.js` | New controller |
| `player/src/main.js` | Binding, controls, eligibility, simulation, QA API |
| `player/src/style.css` | Scoped dock styling |
| `player/src/visuals/cathedral-of-light.js` | Real disposal instrumentation |
| `tools/qa/capture_screenshots.py` | Archival protection, Temple regression, Sprint 43 validation |
| `qa_screenshots/` | Exactly three new PNGs and updated report |

No converter, source GLB, scene JSON, manifest or edition-binder modifications should be necessary.

---

## 8. Sprint 44 seed - The Room Remembers Its Inhabitant

**1992 REND386 Demo Room � Bernie Roehl � `ROOM5.WLD`**

I checked all 13 exhibits against the existing showcase controls and sprint history.

| Coverage | Exhibits |
|---|---|
| Existing individual showcases | SCUBA, Figures, Car, Monolith, Keyboard, Squisher, Stairway, Slabs, Hand, Castle, 
Temple |
| Sprint 43 | OGRE & PRISM |
| **Remaining individual showcase** | **1992 Demo Room** |

The Room already hosts the Museum in the Gap entrance, but still lacks its own standalone `G`-key remembrance.

### *The Room Remembers Its Inhabitant*

An invisible visitor returns to the earliest furnished virtual world.

1. **Threshold** - Thin light traces the recovered doorways and window frames.
2. **Footsteps** - A restrained sequence of floor impressions crosses the Main Hall.
3. **Work** - The reconstructed `DESK3.PLG` and `SHELF.PLG` illuminate piece by piece.
4. **Presence** - Metalman's silhouette appears as a luminous reflection in the room's architectural surfaces.
5. **Departure** - Light withdraws beneath the door, leaving a final 100 mm line pointing toward the existing Gap 
entrance.

Suggested control `Visit (G)`. Preserve the existing Gap button and both authentic animation tracks.

This would complete the **13-of-13 individual exhibit showcase collection** at zero additional Meshy cost.

---

**Astra verdict - Sprint 43 is ready for implementation.** Its defining achievement should be that every glowing 
vertex, every connecting edge and every colored facet belongs to the recovered sculpture beneath it.

I verified the topology, integration points and archival hashes against the current branch. This is a design 
specification only. No repository files were changed, and the proposed rendering and QA gates remain to be implemented 
and tested.
tokens used
49,825
# Sprint 43 - The Sculptures Remember Their Making
**1992-94 � OGRE & PRISM Sculpture Garden � Enhanced-Lite**

> For thirteen seconds, the courtyard remembers the moment when a handful of coordinates became a world.

**Astra recommendation - GO.** This should be Zippieland's most geometrically authentic showcase yet. Let the visitor 
witness the actual construction of early polygonal art, from architectural measurements through vertices, edges, 
colored faces and finally the finished exhibition.

| Specification | Decision |
|---|---|
| Duration | **12.8 seconds** |
| Audio | Completely silent |
| Meshy credits | **0** |
| AI-generated meshes | **0** |
| New screenshots | 3, bringing the collection to 81 |
| Original fidelity | Strictly preserved |
| Camera | Visitor-controlled throughout |
| Implementation | Dedicated procedural Three.js controller |

## 1. The five movements

Use a restrained visual vocabulary of drafting cyan `#83E5F5`, incandescent amber `#FFD078`, warm ivory `#FFF0CA` and 
sunset gold `#F5B968`. Preserve the recovered REND386 colors for the actual sculptures.

### I - Survey � 0.00-2.40 s

*Chris Hand's architecture reveals its mathematical origins.*

- **0.00-0.65** - A fine, elliptical surveying line expands across the courtyard floor, centered at `(0, 0.012, 
-0.8)`, reaching radii 12.2 x 5.8 m.
- **0.35-1.65** - Six cyan drafting outlines climb the PRISM columns, center pair first, then the middle pair, then 
the outer pair, staggered by 160 ms.
- **0.80-1.95** - Horizontal measurement ticks appear every 0.25 m, with longer ivory ticks at whole meters.
- **1.35-2.20** - The 17 m lintel draws outward from its midpoint. A faint 0.5 m architectural grid resolves behind 
the portico.

Trace the actual fluted profiles. Keep the drafting plane translucent enough for the sunset to remain visible.

Hold the completed drawing briefly, then fade it through 3.20 s.

### II - Vertices � 2.40-4.80 s

*The sculptures remember their coordinates.*

Gold pinpoints ignite directly on recovered sculpture vertices.

- Begin with the central buoy, shark, cog and spider.
- Propagate symmetrically toward both wings.
- Reach the four Domestic Cabinet objects by 4.15 s.
- Use tiny ivory cores with soft amber falloff, approximately 2-4 screen pixels at normal viewing distance.
- Sustain a quiet constellation across all 16 rotating objects.

The points remain locked to the turning sculptures. No airborne particles, random glitter or detached trails.

**Signature moment:** the spider becomes a constellation that still walks around its own axis.

### III - Edges � 4.80-7.40 s

*The coordinates discover their neighbors.*

Draw luminous line segments between the actual vertices, progressively revealing each sculpture's polygonal structure.

- Sweep upward through each sculpture's local height.
- Use pale cyan edges against the remaining amber vertices.
- Reach complete wireframes at 6.25 s.
- Reduce vertex brightness to 35% as the connecting lines mature.
- Hold the complete structure through 7.10 s.

The Eye should become an exceptionally clean geometric jewel, contrasting with the intricate spider and space station.

Keep depth testing enabled. The illuminated edges should describe visible surfaces without turning every sculpture 
into a transparent X-Ray cloud.

### IV - Faces � 7.40-9.60 s

*David Boeren's palette returns.*

A translucent wash of recovered REND386 color fills the wireframe facets.

- Reveal faces in the same deterministic construction order as their edges.
- Peak around 8.65 s at approximately 35-42% opacity.
- Retain fine ivory seam highlights.
- Let the colored facets settle back into the Enhanced materials through 10.65 s.

Read the actual palette metadata from `material.userData.srgb`, which `edition-binder.js` already preserves.

Use unlit, vertex-colored overlay geometry with controlled transparency. Avoid global bloom, exposure changes and 
additional scene lights.

### V - Exhibition � 9.60-12.80 s

*The finished collection takes a collective breath.*

All 16 plinths participate.

- **9.60-10.55** - Thin gold perimeter lines awaken on the plinth tops in a center-outward wave.
- **10.55-11.35** - All plinths breathe together once, accompanied by soft pools of reflected gold at their feet.
- **11.35-12.30** - The architectural survey line returns in gold and gently contracts.
- **12.30-12.80** - Everything dissolves to the untouched garden.

Use rounded `smoothstep` envelopes. No floating text, fireworks, trophy effects or forced camera movement.

**The final image should feel like a museum closing at sunset.**

---

## 2. Geometry and synchronization

I independently checked the committed GLB and found a particularly useful optimization opportunity.

| Verified topology | Count |
|---|---:|
| Complete scene mesh instances | 63 |
| Complete scene vertices | 11,076 |
| Complete scene triangles | 3,764 |
| Rotating sculpture primitive meshes | 39 |
| Sculpture vertex records | 9,276 |
| Sculpture triangles | 3,092 |
| **Distinct sculpture positions** | **1,821** |
| **Distinct nonzero triangle edges** | **4,671** |

The last two counts come from exact position deduplication within each individual sculpture, including across its 
material primitives.

These give Sprint 43 unusually strong, deterministic QA targets.

### New controller

`player/src/visuals/sculptures-remember.js`

```js
SculpturesRememberController
  bind(bound)
  trigger()
  cancel()
  step(dt, eligible)
  syncTransforms()
  isActive()
  getDebugState()
  dispose()
```

Follow the established `cathedral-of-light.js` controller lifecycle.

One important repository detail is that the 16 turntables are driven by `Vr386VM` using `scene.json` animation 
instructions. The GLB itself contains no embedded animation clips.

**Leave the VM and its existing transform application completely alone.**

### Build once, follow cheaply

Resolve the 16 placement IDs from the `#turntable` tracks using `bound.enhNodes`.

For each placement, traverse its Enhanced child meshes once, transform geometry into placement-local coordinates, then 
prepare three owned buffers.

- `THREE.Points` containing deduplicated positions.
- `THREE.LineSegments` containing deduplicated triangle edges.
- `THREE.Mesh` containing palette-colored triangles.

Preserve the recovered triangle topology, including coplanar triangulation edges. Avoid relying on `EdgesGeometry` 
crease filtering, which would omit some of the structure being celebrated.

Create one transform carrier per sculpture beneath an identity root in `enhancedExtrasGroup`.

```js
// After applyVmToVisuals()
bound.enhancedRoot.updateWorldMatrix(true, true);
root.updateWorldMatrix(true, false);

inverseRoot.copy(root.matrixWorld).invert();

for (const { source, carrier } of followers) {
  carrier.matrix.multiplyMatrices(
    inverseRoot,
    source.matrixWorld
  );
  carrier.matrixWorldNeedsUpdate = true;
}
```

Set `carrier.matrixAutoUpdate = false` during construction.

This requires one inverse and 16 matrix multiplications per active frame. All three overlay layers inherit their 
carrier's current pose.

**Rendering budget**

- Zero per-frame geometry reconstruction or vertex transformation loops.
- Zero per-frame buffer allocations.
- Preordered buffers and `setDrawRange()` for progressive reveals.
- Shared materials where practical.
- At most 48 sculpture overlay draw calls, with inactive layers hidden.
- `depthTest: true`, `depthWrite: false`, small controlled depth bias.
- No postprocessing passes.

Wire synchronization into both the normal rendering path and the end of `window.__ZIPPIELAND__.stepSim()` after 
`applyVmToVisuals()`.

Never reparent, pause, reset, rescale or independently animate a source sculpture.

---

## 3. Persistent courtyard polish

**Recommendation - understated contact shadows, unlocked after the first completed performance.**

The existing screenshot has an attractive sunset and a very flat floor. Grounding the plinths would deliver the 
largest improvement for the least visual intervention.

| Element | Treatment |
|---|---|
| Plinth contact | 16 soft, square-falloff shadows, approximately 1.85 m wide |
| Shadow color | Warm charcoal, maximum opacity 0.14 |
| Floor offset | Approximately 0.008 m above the floor |
| Plinth rim | Fine champagne highlight, maximum opacity 0.09 |
| Geometry | Shared procedural geometry and instancing |
| Activation | After the first natural completion, current visit only |

Hide these completely during Original, Split, Time Lens and X-Ray. Remove them on exhibit exit. Cancellation before 
the first completion earns no persistent polish.

Skip real-time floor reflections, additional PBR maps and a new sky treatment.

The existing garden already supplies the perfect sunset.

---

## 4. Controls, eligibility and dock

### Controls

| Input | Behavior |
|---|---|
| `G` | Begin or cancel |
| `Make (G)` | Identical toggle |
| Held `G` | Ignore repeated keydown events |
| `1-5` | Change viewpoints without interrupting the performance |
| Second activation after completion | Replay from Survey |
| XR | Keep the performance XR-compatible. Defer a dedicated gesture. |

I would keep this one completely silent, including the finale. Its subject is visual construction, and silence 
distinguishes it from the musical showcases.

### Eligibility

Mirror `isCathedralLightModeAllowed()` in `player/src/main.js`.

```js
state.mode === 'exhibit' &&
state.exhibitId === 'ogre_gallery' &&
state.edition === 'enhanced' &&
!state.splitActive &&
!state.timeLensActive &&
!state.xrayActive &&
Boolean(state.bound)
```

Entering any incompatible mode immediately cancels and disposes the transient performance. Returning to Enhanced 
restores eligibility without automatic replay.

Use `btn-ogre-make`, with `.active` during playback and native `disabled` while ineligible.

### Compact dock

Register the button in the existing REND386 exhibit branch, alongside Figures, Car and Room. Preserve every existing 
viewpoint label.

Add a gallery-specific body class at entry and remove it in `clearExhibit()`.

```css
body.exhibit-ogre_gallery #hud-dock {
  gap: 4px;
}

body.exhibit-ogre_gallery #hud-dock .dock-group {
  gap: 2px;
  padding-right: 4px;
}

body.exhibit-ogre_gallery #hud-dock .dock-btn {
  padding: 5px 6px;
}

#btn-ogre-make:disabled {
  opacity: 0.42;
  cursor: not-allowed;
}
```

The existing 1440 px archival screenshot actually has comfortable horizontal breathing room. These changes provide 
additional margin without shrinking typography.

**Hard QA gate at 1440 x 900, DPR 1**

- Enter VR right edge � 1438 px.
- `scrollWidth === clientWidth`.
- All five viewpoints visible.
- Verify Enhanced idle, Enhanced active, Original and Split.

---

## 5. Three new hero screenshots

Use the actual viewpoints in `exhibits/ogre_gallery/scene/scene.json` and the existing manual QA clock.

| Filename | Viewpoint | Time | Composition |
|---|---|---:|---|
| `11b_ogre_prism_survey.png` | 4 � PRISM Colonnade | **2.20 s** | Six drafted columns, measured lintel, luminous 
architectural grid against the sunset |
| `11c_ogre_living_wireframe.png` | 2 � Sci-Fi Wing | **6.35 s** | Intricate spider, geometric Eye and sword with 
amber vertices and completed cyan edges |
| `11d_ogre_golden_exhibition.png` | 0 � Sculpture Courtyard | **10.55 s** | All 16 illuminated plinths, residual 
palette facets, shared golden breath |

For `11d`, keep enough face color through 10.65 s to photograph the transition between Faces and Exhibition.

Use real viewpoint button clicks so HUD selection agrees with the camera. Freeze simulation using 
`setQaManualClock(true)`, advance by deterministic deltas and wait two rendered frames before each capture.

Additionally assert pure Vertices at **4.30 s** and peak Faces at **8.65 s** without writing extra PNGs.

---

## 6. Astra #42/#42b carryovers

### A. Archival PNG protection

**Priority P0.** `tools/qa/capture_screenshots.py` currently overwrites `11_ogre_gallery.png` unconditionally at line 
583.

I verified that all six existing files match their committed Git blobs byte-for-byte at `21f00b4`.

Pin these SHA-256 digests in the QA script.

```python
ARCHIVAL_SHA256 = {
    "11_ogre_gallery.png":
        "ec94337f1f01c57302fa9abcffb9ae6ea236ff4042e4aa9fe8b0263cdde4e506",
    "12_virtual_hand_1992.png":
        "c2789474448b59858d0d8720a9ed39b09326aa08df19ff3244a6d074f306124d",
    "14_castle_1997.png":
        "9a6fc45e8a7589e7dc9a702f46621134193d2e4d27ced8f5c5df8d3bd2b603b4",
    "15_temple_orb_1997.png":
        "439bb093641d6e89f012db2071888a1c0a10764b95dc582919ca43a774406244",
    "15b_temple_remembers.png":
        "7511f8cd92beda0f9c4a464d2da7026cafc8db91e7c36f6ef29bed0b6a8caaa3",
    "19_castle_aurora_night.png":
        "3a64e5441ffb9060d34e5d5c68e0d3600c987213933d79e073150d8a38e7eb45",
}
```

- Verify all six before starting browser capture and again during final cleanup.
- Fail on missing files or mismatched hashes.
- Remove all six archival screenshot write paths, including existing capture-if-missing branches.
- Keep their live exhibit tests running.
- Record expected and actual hashes in `qa_report.json`.

The new dock button necessarily changes a fresh screenshot of the gallery. Preserving the committed archival file is 
therefore essential.

### B. Temple Ritual and pending-welcome regression

Extend the existing Sprint 42 section in `capture_screenshots.py`.

| Regression | Test | Required result |
|---|---|---|
| Ritual interruption | Start Cathedral, advance 1.5 s, call `chargeTempleRitual(0.2)` | Cathedral idle, transient 
root removed, positive charge |
| Ritual exclusion | Attempt Cathedral during partial charge | Rejected |
| Ritual completion | Continue charging through activation | Authentic Orb active, Cathedral inactive |
| Pending welcome | Enable manual clock before returning as Orb Keeper, attempt Cathedral at 0.10 s | `welcomePending 
=== true`, trigger rejected |
| Active welcome | Advance past the existing 0.35 s entry delay | Welcome active, Cathedral rejected |
| Recovery | Advance beyond welcome completion | Cathedral starts successfully |

Require both real button state and programmatic trigger behavior where applicable.

### C. Genuine duplicate-disposal instrumentation

`cathedral-of-light.js` currently initializes and reports `duplicateDisposals`, but never increments it.

Use a controller-lifetime `WeakSet` and route every owned disposal through a common guard in both controllers.

```js
_disposeOnce(resource) {
  if (!resource?.dispose) return;

  if (this.disposedResources.has(resource)) {
    this.duplicateDisposals++;
    return;
  }

  this.disposedResources.add(resource);
  resource.dispose();
  this.disposals++;
}
```

Include transient geometries, materials, textures, instanced meshes, persistent Temple rims and gallery contact-shadow 
resources.

Keep the existing ownership sets. Preserve counters across cancellation and rebinding so cleanup errors remain 
observable.

Add an isolated synthetic test that sends the same disposable object through the guard twice and verifies exactly one 
actual disposal and one detected duplicate.

---

## 7. Sprint 43 acceptance gates

Expose through `window.__ZIPPIELAND__`:

```js
triggerOgreMake()
cancelOgreMake()
getOgreMakeState()
```

Require an `ogre_make_proven` assertion in the QA report.

| Gate | Acceptance |
|---|---|
| Source topology | 63 meshes, 11,076 vertices, 3,764 triangles |
| Sculpture extraction | 16 placements, 39 primitive meshes |
| Reconstructed geometry | 1,821 points, 4,671 edges, 3,092 faces |
| Architectural anchors | 6 columns, 1 lintel, 16 plinths |
| Synchronization | Maximum sampled world-space anchor error � 0.0001 m |
| Turntables | All 16 advance during playback and cancellation |
| Transform purity | Match a deterministic VM-only control run at identical simulation times |
| Edition isolation | All four incompatible modes reject and interrupt |
| Lifecycle | Ten rendered cycles alternating completion and cancellation |
| Cleanup | Zero transient ownership, detached transient root, zero duplicate disposals |
| GPU memory | Stable after warmup, accounting for gated persistent polish |
| Audio | Zero additional chime starts |
| Archive | All six SHA-256 checks pass before and after |
| Dock | Exact fit at 1440 x 900 |
| Deliverables | 81 PNGs, production build passing, converter tests passing |

### File scope

| File | Work |
|---|---|
| `player/src/visuals/sculptures-remember.js` | New controller |
| `player/src/main.js` | Binding, controls, eligibility, simulation, QA API |
| `player/src/style.css` | Scoped dock styling |
| `player/src/visuals/cathedral-of-light.js` | Real disposal instrumentation |
| `tools/qa/capture_screenshots.py` | Archival protection, Temple regression, Sprint 43 validation |
| `qa_screenshots/` | Exactly three new PNGs and updated report |

No converter, source GLB, scene JSON, manifest or edition-binder modifications should be necessary.

---

## 8. Sprint 44 seed - The Room Remembers Its Inhabitant

**1992 REND386 Demo Room � Bernie Roehl � `ROOM5.WLD`**

I checked all 13 exhibits against the existing showcase controls and sprint history.

| Coverage | Exhibits |
|---|---|
| Existing individual showcases | SCUBA, Figures, Car, Monolith, Keyboard, Squisher, Stairway, Slabs, Hand, Castle, 
Temple |
| Sprint 43 | OGRE & PRISM |
| **Remaining individual showcase** | **1992 Demo Room** |

The Room already hosts the Museum in the Gap entrance, but still lacks its own standalone `G`-key remembrance.

### *The Room Remembers Its Inhabitant*

An invisible visitor returns to the earliest furnished virtual world.

1. **Threshold** - Thin light traces the recovered doorways and window frames.
2. **Footsteps** - A restrained sequence of floor impressions crosses the Main Hall.
3. **Work** - The reconstructed `DESK3.PLG` and `SHELF.PLG` illuminate piece by piece.
4. **Presence** - Metalman's silhouette appears as a luminous reflection in the room's architectural surfaces.
5. **Departure** - Light withdraws beneath the door, leaving a final 100 mm line pointing toward the existing Gap 
entrance.

Suggested control `Visit (G)`. Preserve the existing Gap button and both authentic animation tracks.

This would complete the **13-of-13 individual exhibit showcase collection** at zero additional Meshy cost.

---

**Astra verdict - Sprint 43 is ready for implementation.** Its defining achievement should be that every glowing 
vertex, every connecting edge and every colored facet belongs to the recovered sculpture beneath it.

I verified the topology, integration points and archival hashes against the current branch. This is a design 
specification only. No repository files were changed, and the proposed rendering and QA gates remain to be implemented 
and tested.
1 /**
2  * Sprint 43: 1992-94 OGRE & PRISM Sculpture Garden - "The Sculptures Remember Their Making"
3  * (0 Meshy credits, zero AI meshes, Enhanced-only procedural layer inside enhancedExtrasGroup).
4  * Preserves all 63 GLB meshes, 16 Vr386VM turntable animations, cameras, and Original mode untouched.
5  */
6 
7 import * as THREE from 'three';
8 
9 const TOTAL_DURATION = 12.80;
10 const SURVEY_CENTER = new THREE.Vector3(0, 0.012, -0.8);
11 const SURVEY_RX = 12.2;
12 const SURVEY_RZ = 5.8;
13 
14 // Symmetric center-outward arrival times for Vertices (II) & Edges (III) & Faces (IV)
15 const STAGGER_BY_ID = new Map([
16   ['ogre_buoy', 0.00],
17   ['ogre_shark2', 0.00],
18   ['ogre_cog', 0.00],
19   ['ogre_spider', 0.00],
20   ['ogre_tiki_2', 0.24],
21   ['ogre_kingfish', 0.24],
22   ['ogre_sstation', 0.36],
23   ['ogre_the_eye', 0.36],
24   ['ogre_tiki_1', 0.56],
25   ['ogre_genie', 0.56],
26   ['ogre_spaceshp', 0.72],
27   ['ogre_sword', 0.72],
28   ['ogre_chair', 0.92],
29   ['ogre_table', 1.00],
30   ['ogre_lamp1', 0.92],
31   ['ogre_vase', 1.00],
32 ]);
33 
34 // Symmetric PRISM column pairs (center -> middle -> outer, staggered 160 ms)
35 const COL_PAIR_DELAY = new Map([
36   ['prism_col_3', 0.00], ['prism_col_4', 0.00],
37   ['prism_col_2', 0.16], ['prism_col_5', 0.16],
38   ['prism_col_1', 0.32], ['prism_col_6', 0.32],
39 ]);
40 
41 function smoothstep(e0, e1, x) {
42   if (e1 <= e0) return x >= e1 ? 1 : 0;
43   const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0, 1);
44   return t * t * (3 - 2 * t);
45 }
46 
47 function makeDotTex() {
48   const c = document.createElement('canvas');
49   c.width = c.height = 64;
50   const ctx = c.getContext('2d');
51   const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
52   g.addColorStop(0.00, 'rgba(255, 248, 224, 1.0)');
53   g.addColorStop(0.28, 'rgba(255, 208, 120, 0.92)');
54   g.addColorStop(0.65, 'rgba(255, 190, 92, 0.25)');
55   g.addColorStop(1.00, 'rgba(255, 180, 72, 0.0)');
56   ctx.fillStyle = g;
57   ctx.fillRect(0, 0, 64, 64);
58   const tex = new THREE.CanvasTexture(c);
59   tex.colorSpace = THREE.SRGBColorSpace;
60   return tex;
61 }
62 
63 function makeContactShadowTex() {
64   const c = document.createElement('canvas');
65   c.width = c.height = 128;
66   const ctx = c.getContext('2d');
67   ctx.clearRect(0, 0, 128, 128);
68   const img = ctx.createImageData(128, 128);
69   const data = img.data;
70   for (let y = 0; y < 128; y++) {
71     const ny = (y / 127) * 2 - 1;
72     for (let x = 0; x < 128; x++) {
73       const nx = (x / 127) * 2 - 1;
74       // Soft rounded-square plinth footprint falloff
75       const qx = Math.max(Math.abs(nx) - 0.56, 0);
76       const qy = Math.max(Math.abs(ny) - 0.56, 0);
77       const d = Math.hypot(qx, qy) / 0.44;
78       const a = Math.max(0, 1 - smoothstep(0.0, 1.0, d));
79       const idx = (y * 128 + x) * 4;
80       data[idx] = 28;
81       data[idx + 1] = 22;
82       data[idx + 2] = 30;
83       data[idx + 3] = Math.round(a * a * 255);
84     }
85   }
86   ctx.putImageData(img, 0, 0);
87   const tex = new THREE.CanvasTexture(c);
88   tex.colorSpace = THREE.SRGBColorSpace;
89   return tex;
90 }
91 
92 function makeGoldPoolTex() {
93   const c = document.createElement('canvas');
94   c.width = c.height = 128;
95   const ctx = c.getContext('2d');
96   const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
97   g.addColorStop(0.00, 'rgba(245, 185, 104, 0.55)');
98   g.addColorStop(0.50, 'rgba(245, 185, 104, 0.22)');
99   g.addColorStop(1.00, 'rgba(245, 185, 104, 0.00)');
100   ctx.fillStyle = g;
101   ctx.fillRect(0, 0, 128, 128);
102   const tex = new THREE.CanvasTexture(c);
103   tex.colorSpace = THREE.SRGBColorSpace;
104   return tex;
105 }
106 
107 function makeEllipsePts(rx, rz, segs = 96, y = 0) {
108   const arr = new Float32Array((segs + 1) * 3);
109   for (let i = 0; i <= segs; i++) {
110     const a = (i / segs) * Math.PI * 2;
111     arr[i * 3] = Math.cos(a) * rx;
112     arr[i * 3 + 1] = y;
113     arr[i * 3 + 2] = Math.sin(a) * rz;
114   }
115   return arr;
116 }
117 
118 function readRecoveredColor(mat, out) {
119   if (Array.isArray(mat?.userData?.srgb) && mat.userData.srgb.length >= 3) {
120     out.setRGB(mat.userData.srgb[0], mat.userData.srgb[1], mat.userData.srgb[2], THREE.SRGBColorSpace);
121     return out;
122   }
123   if (mat?.color?.isColor) {
124     out.copy(mat.color);
125     return out;
126   }
127   out.set('#F5B968');
128   return out;
129 }
130 
131 function extractSculptureData(sourceNode) {
132   sourceNode.updateWorldMatrix(true, true);
133   const invPlacement = new THREE.Matrix4().copy(sourceNode.matrixWorld).invert();
134   const childMat = new THREE.Matrix4();
135   const vTmp = new THREE.Vector3();
136   const cTmp = new THREE.Color();
137 
138   const posMap = new Map();
139   const uniquePositions = [];
140   const edgeSet = new Set();
141   const edges = [];
142   const tris = [];
143   let primitiveMeshes = 0;
144   let vertRecords = 0;
145   let minY = Infinity;
146   let maxY = -Infinity;
147 
148   const keyOf = (vec) => `${Math.round(vec.x * 1e5)},${Math.round(vec.y * 1e5)},${Math.round(vec.z * 1e5)}`;
149 
150   sourceNode.traverse((obj) => {
151     if (!obj.isMesh || !obj.geometry) return;
152     primitiveMeshes += 1;
153     childMat.multiplyMatrices(invPlacement, obj.matrixWorld);
154     const pos = obj.geometry.getAttribute('position');
155     if (!pos) return;
156     const idx = obj.geometry.getIndex();
157     vertRecords += pos.count;
158     const triCount = idx ? Math.floor(idx.count / 3) : Math.floor(pos.count / 3);
159     const col = readRecoveredColor(Array.isArray(obj.material) ? obj.material[0] : obj.material, cTmp);
160     const cr = col.r;
161     const cg = col.g;
162     const cb = col.b;
163 
164     const localIndices = new Array(pos.count);
165     for (let vi = 0; vi < pos.count; vi++) {
166       vTmp.fromBufferAttribute(pos, vi).applyMatrix4(childMat);
167       if (vTmp.y < minY) minY = vTmp.y;
168       if (vTmp.y > maxY) maxY = vTmp.y;
169       const k = keyOf(vTmp);
170       let uIdx = posMap.get(k);
171       if (uIdx === undefined) {
172         uIdx = uniquePositions.length;
173         posMap.set(k, uIdx);
174         uniquePositions.push([vTmp.x, vTmp.y, vTmp.z]);
175       }
176       localIndices[vi] = uIdx;
177     }
178 
179     for (let t = 0; t < triCount; t++) {
180       const aRaw = idx ? idx.getX(t * 3) : t * 3;
181       const bRaw = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
182       const cRaw = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
183       const ia = localIndices[aRaw];
184       const ib = localIndices[bRaw];
185       const ic = localIndices[cRaw];
186 
187       const pa = uniquePositions[ia];
188       const pb = uniquePositions[ib];
189       const pc = uniquePositions[ic];
190       tris.push({
191         pa, pb, pc,
192         r: cr, g: cg, b: cb,
193         cy: (pa[1] + pb[1] + pc[1]) / 3,
194       });
195 
196       for (const [u, w] of [[ia, ib], [ib, ic], [ic, ia]]) {
197         if (u === w) continue;
198         const ek = u < w ? `${u}_${w}` : `${w}_${u}`;
199         if (!edgeSet.has(ek)) {
200           edgeSet.add(ek);
201           const pu = uniquePositions[u];
202           const pw = uniquePositions[w];
203           edges.push({ pu, pw, my: (pu[1] + pw[1]) * 0.5 });
204         }
205       }
206     }
207   });
208 
209   // Sort for deterministic upward local-height reveal via setDrawRange()
210   uniquePositions.sort((a, b) => a[1] - b[1] || a[0] - b[0] || a[2] - b[2]);
211   edges.sort((a, b) => a.my - b.my);
212   tris.sort((a, b) => a.cy - b.cy);
213 
214   const ptArr = new Float32Array(uniquePositions.length * 3);
215   for (let i = 0; i < uniquePositions.length; i++) {
216     ptArr[i * 3] = uniquePositions[i][0];
217     ptArr[i * 3 + 1] = uniquePositions[i][1];
218     ptArr[i * 3 + 2] = uniquePositions[i][2];
219   }
220 
221   const edgeArr = new Float32Array(edges.length * 6);
222   for (let i = 0; i < edges.length; i++) {
223     const e = edges[i];
224     edgeArr[i * 6] = e.pu[0];
225     edgeArr[i * 6 + 1] = e.pu[1];
226     edgeArr[i * 6 + 2] = e.pu[2];
227     edgeArr[i * 6 + 3] = e.pw[0];
228     edgeArr[i * 6 + 4] = e.pw[1];
229     edgeArr[i * 6 + 5] = e.pw[2];
230   }
231 
232   const facePosArr = new Float32Array(tris.length * 9);
233   const faceColArr = new Float32Array(tris.length * 9);
234   for (let i = 0; i < tris.length; i++) {
235     const tr = tris[i];
236     const o = i * 9;
237     facePosArr[o] = tr.pa[0]; facePosArr[o + 1] = tr.pa[1]; facePosArr[o + 2] = tr.pa[2];
238     facePosArr[o + 3] = tr.pb[0]; facePosArr[o + 4] = tr.pb[1]; facePosArr[o + 5] = tr.pb[2];
239     facePosArr[o + 6] = tr.pc[0]; facePosArr[o + 7] = tr.pc[1]; facePosArr[o + 8] = tr.pc[2];
240     faceColArr[o] = tr.r; faceColArr[o + 1] = tr.g; faceColArr[o + 2] = tr.b;
241     faceColArr[o + 3] = tr.r; faceColArr[o + 4] = tr.g; faceColArr[o + 5] = tr.b;
242     faceColArr[o + 6] = tr.r; faceColArr[o + 7] = tr.g; faceColArr[o + 8] = tr.b;
243   }
244 
245   return {
246     primitiveMeshes,
247     vertRecords,
248     pointCount: uniquePositions.length,
249     edgeCount: edges.length,
250     faceCount: tris.length,
251     minY: Number.isFinite(minY) ? minY : 0,
252     maxY: Number.isFinite(maxY) ? maxY : 1,
253     ptArr,
254     edgeArr,
255     facePosArr,
256     faceColArr,
257   };
258 }
259 
260 export class SculpturesRememberController {
261   constructor({ hud, onStateChange } = {}) {
262     this.hud = hud;
263     this.onStateChange = onStateChange;
264 
265     this.bound = null;
266     this.topo = null;
267     this.root = null;
268     this.phase = 'idle'; // idle | survey | vertices | edges | faces | exhibition
269     this.elapsed = 0;
270     this.completedCount = 0;
271     this.polishUnlocked = false;
272     this.disposals = 0;
273     this.duplicateDisposals = 0;
274     this.disposedResources = new WeakSet();
275 
276     // Deduplicated transient GPU ownership
277     this.ownedGeos = new Set();
278     this.ownedMats = new Set();
279     this.ownedTexs = new Set();
280     this.ownedInstances = new Set();
281 
282     // Persistent Enhanced-only courtyard polish (unlocked after first natural completion)
283     this.polishGroup = null;
284     this.polishResources = [];
285     this.polishShadowInst = null;
286     this.polishRimLines = null;
287 
288     // Animated transient refs
289     this.surveyEllipse = null;
290     this.surveyEllipseMat = null;
291     this.returnEllipse = null;
292     this.returnEllipseMat = null;
293     this.colEffects = [];
294     this.lintelParts = [];
295     this.porticoGrid = null;
296     this.porticoGridMat = null;
297     this.followers = [];
298     this.plinthEffects = [];
299 
300     this._invRoot = new THREE.Matrix4();
301     this._p0 = new THREE.Vector3();
302     this._q0 = new THREE.Quaternion();
303     this._s0 = new THREE.Vector3();
304     this._m0 = new THREE.Matrix4();
305   }
306 
307   _regG(g) { this.ownedGeos.add(g); return g; }
308   _regM(m) { this.ownedMats.add(m); return m; }
309   _regT(t) { this.ownedTexs.add(t); return t; }
310 
311   _disposeOnce(resource) {
312     if (!resource?.dispose) return;
313     if (this.disposedResources.has(resource)) {
314       this.duplicateDisposals += 1;
315       return;
316     }
317     this.disposedResources.add(resource);
318     resource.dispose();
319     this.disposals += 1;
320   }
321 
322   isActive() {
323     return this.phase !== 'idle';
324   }
325 
326   bind(bound) {
327     this.dispose();
328     this.bound = bound;
329     this.polishUnlocked = false;
330     if (!bound?.enhancedRoot) return;
331 
332     bound.enhancedRoot.updateMatrixWorld(true);
333     let meshCount = 0;
334     let totalVerts = 0;
335     let totalTris = 0;
336     const columns = [];
337     let lintel = null;
338     const plinths = [];
339 
340     const box = new THREE.Box3();
341     const center = new THREE.Vector3();
342     const size = new THREE.Vector3();
343 
344     bound.enhancedRoot.traverse((obj) => {
345       if (obj.isMesh && obj.geometry) {
346         meshCount += 1;
347         const pos = obj.geometry.getAttribute('position');
348         const idx = obj.geometry.getIndex();
349         totalVerts += pos ? pos.count : 0;
350         totalTris += idx ? Math.floor(idx.count / 3) : Math.floor((pos?.count ?? 0) / 3);
351       }
352       if (/^prism_col_\d+$/.test(obj.name)) {
353         box.setFromObject(obj);
354         box.getCenter(center);
355         box.getSize(size);
356         columns.push({
357           name: obj.name,
358           node: obj,
359           x: center.x,
360           z: center.z,
361           minY: box.min.y,
362           maxY: box.max.y,
363           w: size.x,
364           d: size.z,
365           delay: COL_PAIR_DELAY.get(obj.name) ?? 0.32,
366         });
367       } else if (obj.name === 'prism_lintel') {
368         box.setFromObject(obj);
369         box.getCenter(center);
370         box.getSize(size);
371         lintel = {
372           node: obj,
373           cx: center.x, cy: center.y, cz: center.z,
374           w: size.x, h: size.y, d: size.z,
375         };
376       } else if (/^(plinth|domestic_plinth)_\d+$/.test(obj.name)) {
377         box.setFromObject(obj);
378         box.getCenter(center);
379         box.getSize(size);
380         const isDomestic = obj.name.startsWith('domestic_');
381         plinths.push({
382           name: obj.name,
383           node: obj,
384           x: center.x,
385           z: center.z,
386           minY: box.min.y,
387           topY: box.max.y,
388           w: size.x,
389           d: size.z,
390           isDomestic,
391           dist: Math.hypot(center.x, center.z + 1.5),
392         });
393       }
394     });
395 
396     columns.sort((a, b) => a.x - b.x);
397     plinths.sort((a, b) => a.dist - b.dist || a.name.localeCompare(b.name));
398 
399     // Resolve the exact 16 #turntable placements from sceneData.animations
400     const animIds = [];
401     const anims = bound.sceneData?.animations ?? [];
402     for (const a of anims) {
403       if (typeof a?.id === 'string' && a.id.endsWith('#turntable')) {
404         animIds.push(a.id.slice(0, -'#turntable'.length));
405       }
406     }
407 
408     const sculptures = [];
409     let scMeshes = 0;
410     let scVertRecords = 0;
411     let totalPoints = 0;
412     let totalEdges = 0;
413     let totalFaces = 0;
414 
415     for (const id of animIds) {
416       const node = bound.enhNodes?.get(id) ?? bound.enhancedRoot.getObjectByName(id);
417       if (!node) continue;
418       const data = extractSculptureData(node);
419       scMeshes += data.primitiveMeshes;
420       scVertRecords += data.vertRecords;
421       totalPoints += data.pointCount;
422       totalEdges += data.edgeCount;
423       totalFaces += data.faceCount;
424       sculptures.push({
425         id,
426         node,
427         stagger: STAGGER_BY_ID.get(id) ?? 0.45,
428         data,
429       });
430     }
431 
432     const valid = meshCount === 63
433       && totalVerts === 11076
434       && totalTris === 3764
435       && sculptures.length === 16
436       && scMeshes === 39
437       && totalPoints === 1821
438       && totalEdges === 4671
439       && totalFaces === 3092
440       && columns.length === 6
441       && Boolean(lintel)
442       && plinths.length === 16;
443 
444     this.topo = {
445       valid,
446       meshCount,
447       totalVerts,
448       totalTris,
449       sculptureCount: sculptures.length,
450       scMeshes,
451       scVertRecords,
452       pointCount: totalPoints,
453       edgeCount: totalEdges,
454       faceCount: totalFaces,
455       columns,
456       lintel,
457       plinths,
458       sculptures,
459     };
460 
461     if (valid) this._buildPersistentPolish(bound);
462   }
463 
464   /** Persistent contact shadows + fine champagne plinth rims (shown only after first natural completion). */
465   _buildPersistentPolish(bound) {
466     this._disposePersistentPolish();
467     const grp = new THREE.Group();
468     grp.name = 'OgreCourtyardPolish';
469     grp.visible = false;
470     bound.enhancedExtrasGroup.add(grp);
471     this.polishGroup = grp;
472 
473     const shadowTex = makeContactShadowTex();
474     const shadowGeo = new THREE.PlaneGeometry(1.85, 1.85);
475     shadowGeo.rotateX(-Math.PI * 0.5);
476     const shadowMat = new THREE.MeshBasicMaterial({
477       map: shadowTex,
478       transparent: true,
479       opacity: 0.14,
480       depthWrite: false,
481       depthTest: true,
482     });
483     const inst = new THREE.InstancedMesh(shadowGeo, shadowMat, this.topo.plinths.length);
484     inst.frustumCulled = false;
485     inst.renderOrder = 1;
486     this.topo.plinths.forEach((p, idx) => {
487       this._m0.makeTranslation(p.x, 0.008, p.z);
488       inst.setMatrixAt(idx, this._m0);
489     });
490     inst.instanceMatrix.needsUpdate = true;
491     grp.add(inst);
492     this.polishShadowInst = inst;
493 
494     const rimPts = [];
495     for (const p of this.topo.plinths) {
496       const hw = p.w * 0.5 + 0.005;
497       const hd = p.d * 0.5 + 0.005;
498       const y = p.topY + 0.004;
499       rimPts.push(
500         p.x - hw, y, p.z - hd, p.x + hw, y, p.z - hd,
501         p.x + hw, y, p.z - hd, p.x + hw, y, p.z + hd,
502         p.x + hw, y, p.z + hd, p.x - hw, y, p.z + hd,
503         p.x - hw, y, p.z + hd, p.x - hw, y, p.z - hd
504       );
505     }
506     const rimGeo = new THREE.BufferGeometry();
507     rimGeo.setAttribute('position', new THREE.Float32BufferAttribute(rimPts, 3));
508     const rimMat = new THREE.LineBasicMaterial({
509       color: '#FFF0CA',
510       transparent: true,
511       opacity: 0.09,
512       depthTest: true,
513       depthWrite: false,
514     });
515     const rimLines = new THREE.LineSegments(rimGeo, rimMat);
516     grp.add(rimLines);
517     this.polishRimLines = rimLines;
518 
519     this.polishResources = [inst, shadowGeo, shadowMat, shadowTex, rimGeo, rimMat];
520   }
521 
522   _disposePersistentPolish() {
523     if (this.polishGroup) {
524       this.polishGroup.parent?.remove(this.polishGroup);
525       this.polishGroup = null;
526     }
527     for (const r of this.polishResources) this._disposeOnce(r);
528     this.polishResources = [];
529     this.polishShadowInst = null;
530     this.polishRimLines = null;
531   }
532 
533   syncPersistentPolish(allowed) {
534     if (!this.polishGroup) return;
535     this.polishGroup.visible = Boolean(allowed && this.polishUnlocked && !this.isActive());
536   }
537 
538   trigger() {
539     if (!this.bound || !this.topo?.valid) return false;
540     if (this.isActive()) {
541       this.cancel();
542       return true;
543     }
544 
545     this._disposeTransient();
546     const root = new THREE.Group();
547     root.name = 'SculpturesRememberRoot';
548     this.bound.enhancedExtrasGroup.add(root);
549     this.root = root;
550 
551     const dotTex = this._regT(makeDotTex());
552     const goldPoolTex = this._regT(makeGoldPoolTex());
553 
554     this._buildSurvey(root);
555     this._buildSculptureOverlays(root, dotTex);
556     this._buildExhibition(root, goldPoolTex);
557 
558     this.phase = 'survey';
559     this.elapsed = 0;
560     if (this.polishGroup) this.polishGroup.visible = false;
561     this.syncTransforms();
562 
563     const btn = document.getElementById('btn-ogre-make');
564     if (btn) btn.classList.add('active');
565     this.hud?.hideToast?.();
566     this.onStateChange?.('survey');
567     return true;
568   }
569 
570   _buildSurvey(root) {
571     const g = new THREE.Group();
572     g.name = 'Survey';
573     root.add(g);
574 
575     // Expanding elliptical courtyard survey line
576     const eGeo = this._regG(new THREE.BufferGeometry());
577     eGeo.setAttribute('position', new THREE.BufferAttribute(makeEllipsePts(SURVEY_RX, SURVEY_RZ, 96, 0), 3));
578     this.surveyEllipseMat = this._regM(new THREE.LineBasicMaterial({
579       color: '#83E5F5',
580       transparent: true,
581       opacity: 0,
582       depthTest: true,
583       depthWrite: false,
584     }));
585     this.surveyEllipse = new THREE.Line(eGeo, this.surveyEllipseMat);
586     this.surveyEllipse.position.copy(SURVEY_CENTER);
587     g.add(this.surveyEllipse);
588 
589     // Returning sunset-gold survey line for Phase V (Exhibition)
590     this.returnEllipseMat = this._regM(new THREE.LineBasicMaterial({
591       color: '#F5B968',
592       transparent: true,
593       opacity: 0,
594       depthTest: true,
595       depthWrite: false,
596     }));
597     this.returnEllipse = new THREE.Line(eGeo, this.returnEllipseMat);
598     this.returnEllipse.position.set(SURVEY_CENTER.x, SURVEY_CENTER.y + 0.004, SURVEY_CENTER.z);
599     g.add(this.returnEllipse);
600 
601     // 6 fluted PRISM column drafting outlines + 0.25m cyan / 1.0m ivory measurement ticks
602     this.colEffects = [];
603     for (const col of this.topo.columns) {
604       const colPts = [];
605       const colNode = col.node;
606       colNode.updateWorldMatrix(true, true);
607       const colMesh = [];
608       colNode.traverse((o) => { if (o.isMesh && o.geometry) colMesh.push(o); });
609       const matEdge = this._regM(new THREE.LineBasicMaterial({
610         color: '#83E5F5',
611         transparent: true,
612         opacity: 0,
613         depthTest: true,
614         depthWrite: false,
615       }));
616       const colSegs = [];
617       this.root.updateWorldMatrix(true, false);
618       const invRootSurvey = this._invRoot.copy(this.root.matrixWorld).invert();
619       const vA = new THREE.Vector3();
620       const vB = new THREE.Vector3();
621       for (const m of colMesh) {
622         const eg = new THREE.EdgesGeometry(m.geometry, 18);
623         const pos = eg.getAttribute('position');
624         const arr = [];
625         for (let i = 0; i < pos.count; i += 2) {
626           vA.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld).applyMatrix4(invRootSurvey);
627           vB.fromBufferAttribute(pos, i + 1).applyMatrix4(m.matrixWorld).applyMatrix4(invRootSurvey);
628           arr.push({ a: vA.clone(), b: vB.clone(), my: (vA.y + vB.y) * 0.5 });
629         }
630         eg.dispose();
631         arr.sort((u, w) => u.my - w.my);
632         for (let i = 0; i < arr.length; i++) {
633           colPts.push(arr[i].a.x, arr[i].a.y, arr[i].a.z, arr[i].b.x, arr[i].b.y, arr[i].b.z);
634         }
635       }
636       const lineGeo = this._regG(new THREE.BufferGeometry());
637       lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(colPts, 3));
638       const line = new THREE.LineSegments(lineGeo, matEdge);
639       g.add(line);
640       colSegs.push(line);
641 
642       // Horizontal measurement ticks every 0.25m (ivory at whole meters)
643       const qPts = [];
644       const mPts = [];
645       const hw = col.w * 0.5 + 0.04;
646       const zFront = col.z + col.d * 0.5 + 0.03;
647       const steps = Math.floor((col.maxY - col.minY) / 0.25 + 0.01);
648       for (let s = 0; s <= steps; s++) {
649         const y = col.minY + s * 0.25;
650         const isWhole = s % 4 === 0;
651         const tickHalf = isWhole ? 0.14 : 0.065;
652         const target = isWhole ? mPts : qPts;
653         target.push(col.x - hw - tickHalf, y, zFront, col.x - hw + tickHalf * 0.4, y, zFront);
654         target.push(col.x + hw - tickHalf * 0.4, y, zFront, col.x + hw + tickHalf, y, zFront);
655       }
656       const qGeo = this._regG(new THREE.BufferGeometry());
657       qGeo.setAttribute('position', new THREE.Float32BufferAttribute(qPts, 3));
658       const qMat = this._regM(new THREE.LineBasicMaterial({ color: '#83E5F5', transparent: true, opacity: 0, 
depthWrite: false }));
659       const mGeo = this._regG(new THREE.BufferGeometry());
660       mGeo.setAttribute('position', new THREE.Float32BufferAttribute(mPts, 3));
661       const mMat = this._regM(new THREE.LineBasicMaterial({ color: '#FFF0CA', transparent: true, opacity: 0, 
depthWrite: false }));
662       g.add(new THREE.LineSegments(qGeo, qMat), new THREE.LineSegments(mGeo, mMat));
663 
664       this.colEffects.push({
665         col,
666         line,
667         lineGeo,
668         lineMat: matEdge,
669         vertCount: colPts.length / 3,
670         qMat,
671         mMat,
672       });
673     }
674 
675     // 17m PRISM lintel drawing outward from midpoint + faint 0.5m architectural grid behind portico
676     const L = this.topo.lintel;
677     this.lintelParts = [];
678     const lintelMat = this._regM(new THREE.LineBasicMaterial({
679       color: '#FFF0CA',
680       transparent: true,
681       opacity: 0,
682       depthWrite: false,
683     }));
684     const lBox = new THREE.BoxGeometry(L.w + 0.04, L.h + 0.04, L.d + 0.04);
685     const lEdges = this._regG(new THREE.EdgesGeometry(lBox));
686     lBox.dispose();
687     const lLine = new THREE.LineSegments(lEdges, lintelMat);
688     lLine.position.set(L.cx, L.cy, L.cz);
689     g.add(lLine);
690     this.lintelParts.push({ mesh: lLine, mat: lintelMat });
691 
692     const gridPts = [];
693     const gZ = L.cz - 0.72;
694     for (let x = -9.0; x <= 9.01; x += 0.5) {
695       gridPts.push(x, 0.02, gZ, x, 5.9, gZ);
696     }
697     for (let y = 0.02; y <= 5.91; y += 0.5) {
698       gridPts.push(-9.0, y, gZ, 9.0, y, gZ);
699     }
700     const gridGeo = this._regG(new THREE.BufferGeometry());
701     gridGeo.setAttribute('position', new THREE.Float32BufferAttribute(gridPts, 3));
702     this.porticoGridMat = this._regM(new THREE.LineBasicMaterial({
703       color: '#83E5F5',
704       transparent: true,
705       opacity: 0,
706       depthWrite: false,
707     }));
708     this.porticoGrid = new THREE.LineSegments(gridGeo, this.porticoGridMat);
709     g.add(this.porticoGrid);
710   }
711 
712   _buildSculptureOverlays(root, dotTex) {
713     const g = new THREE.Group();
714     g.name = 'Sculptures';
715     root.add(g);
716     this.followers = [];
717 
718     for (const sc of this.topo.sculptures) {
719       const carrier = new THREE.Group();
720       carrier.name = `Carrier_${sc.id}`;
721       carrier.matrixAutoUpdate = false;
722       g.add(carrier);
723 
724       const d = sc.data;
725       const ptGeo = this._regG(new THREE.BufferGeometry());
726       ptGeo.setAttribute('position', new THREE.BufferAttribute(d.ptArr, 3));
727       const ptMat = this._regM(new THREE.PointsMaterial({
728         map: dotTex,
729         size: 0.118,
730         sizeAttenuation: true,
731         transparent: true,
732         opacity: 0,
733         blending: THREE.AdditiveBlending,
734         depthTest: true,
735         depthWrite: false,
736         toneMapped: false,
737       }));
738       const points = new THREE.Points(ptGeo, ptMat);
739       points.renderOrder = 4;
740 
741       const edgeGeo = this._regG(new THREE.BufferGeometry());
742       edgeGeo.setAttribute('position', new THREE.BufferAttribute(d.edgeArr, 3));
743       const edgeMat = this._regM(new THREE.LineBasicMaterial({
744         color: '#83E5F5',
745         transparent: true,
746         opacity: 0,
747         depthTest: true,
748         depthWrite: false,
749         toneMapped: false,
750       }));
751       const edges = new THREE.LineSegments(edgeGeo, edgeMat);
752       edges.renderOrder = 3;
753 
754       const seamMat = this._regM(new THREE.LineBasicMaterial({
755         color: '#FFF0CA',
756         transparent: true,
757         opacity: 0,
758         depthTest: true,
759         depthWrite: false,
760         toneMapped: false,
761       }));
762       const seams = new THREE.LineSegments(edgeGeo, seamMat);
763       seams.renderOrder = 5;
764 
765       const faceGeo = this._regG(new THREE.BufferGeometry());
766       faceGeo.setAttribute('position', new THREE.BufferAttribute(d.facePosArr, 3));
767       faceGeo.setAttribute('color', new THREE.BufferAttribute(d.faceColArr, 3));
768       const faceMat = this._regM(new THREE.MeshBasicMaterial({
769         vertexColors: true,
770         transparent: true,
771         opacity: 0,
772         depthTest: true,
773         depthWrite: false,
774         side: THREE.DoubleSide,
775         polygonOffset: true,
776         polygonOffsetFactor: -1,
777         polygonOffsetUnits: -1,
778       }));
779       const faces = new THREE.Mesh(faceGeo, faceMat);
780       faces.renderOrder = 2;
781 
782       carrier.add(faces, edges, seams, points);
783 
784       this.followers.push({
785         id: sc.id,
786         source: sc.node,
787         carrier,
788         stagger: sc.stagger,
789         pointCount: d.pointCount,
790         edgeCount: d.edgeCount,
791         faceCount: d.faceCount,
792         ptGeo, ptMat, points,
793         edgeGeo, edgeMat, edges,
794         seamMat, seams,
795         faceGeo, faceMat, faces,
796       });
797     }
798   }
799 
800   _buildExhibition(root, goldPoolTex) {
801     const g = new THREE.Group();
802     g.name = 'Exhibition';
803     root.add(g);
804     this.plinthEffects = [];
805 
806     const poolGeo = this._regG(new THREE.PlaneGeometry(2.75, 2.75));
807     poolGeo.rotateX(-Math.PI * 0.5);
808 
809     const n = this.topo.plinths.length;
810     for (let i = 0; i < n; i++) {
811       const p = this.topo.plinths[i];
812       const hw = p.w * 0.5 + 0.015;
813       const hd = p.d * 0.5 + 0.015;
814       const hw2 = p.w * 0.5 + 0.055;
815       const hd2 = p.d * 0.5 + 0.055;
816       const y = p.topY + 0.009;
817       const y2 = p.topY + 0.011;
818       const perimPts = new Float32Array([
819         p.x - hw, y, p.z - hd,
820         p.x + hw, y, p.z - hd,
821         p.x + hw, y, p.z - hd,
822         p.x + hw, y, p.z + hd,
823         p.x + hw, y, p.z + hd,
824         p.x - hw, y, p.z + hd,
825         p.x - hw, y, p.z + hd,
826         p.x - hw, y, p.z - hd,
827         // Outer luminous golden breath ring
828         p.x - hw2, y2, p.z - hd2,
829         p.x + hw2, y2, p.z - hd2,
830         p.x + hw2, y2, p.z - hd2,
831         p.x + hw2, y2, p.z + hd2,
832         p.x + hw2, y2, p.z + hd2,
833         p.x - hw2, y2, p.z + hd2,
834         p.x - hw2, y2, p.z + hd2,
835         p.x - hw2, y2, p.z - hd2,
836       ]);
837       const pGeo = this._regG(new THREE.BufferGeometry());
838       pGeo.setAttribute('position', new THREE.BufferAttribute(perimPts, 3));
839       const pMat = this._regM(new THREE.LineBasicMaterial({
840         color: '#F5B968',
841         transparent: true,
842         opacity: 0,
843         depthWrite: false,
844         toneMapped: false,
845       }));
846       const perim = new THREE.LineSegments(pGeo, pMat);
847       g.add(perim);
848 
849       const poolMat = this._regM(new THREE.MeshBasicMaterial({
850         map: goldPoolTex,
851         transparent: true,
852         opacity: 0,
853         blending: THREE.AdditiveBlending,
854         depthWrite: false,
855         toneMapped: false,
856       }));
857       const pool = new THREE.Mesh(poolGeo, poolMat);
858       pool.position.set(p.x, 0.010, p.z);
859       g.add(pool);
860 
861       this.plinthEffects.push({
862         p,
863         delay: (i / Math.max(1, n - 1)) * 0.62,
864         perim,
865         pMat,
866         pool,
867         poolMat,
868       });
869     }
870   }
871 
872   /** Cheap zero-allocation Matrix4 carrier sync after applyVmToVisuals(). */
873   syncTransforms() {
874     if (!this.root || !this.bound?.enhancedRoot || this.followers.length === 0) return;
875     this.bound.enhancedRoot.updateWorldMatrix(true, true);
876     this.root.updateWorldMatrix(true, false);
877     this._invRoot.copy(this.root.matrixWorld).invert();
878     for (let i = 0; i < this.followers.length; i++) {
879       const f = this.followers[i];
880       f.carrier.matrix.multiplyMatrices(this._invRoot, f.source.matrixWorld);
881       f.carrier.matrixWorldNeedsUpdate = true;
882     }
883   }
884 
885   step(dt, eligible = true) {
886     if (!eligible) {
887       if (this.isActive()) this.cancel();
888       this.syncPersistentPolish(false);
889       return;
890     }
891     if (!this.isActive()) {
892       this.syncPersistentPolish(true);
893       return;
894     }
895 
896     this.elapsed += Math.max(0, dt);
897     const t = this.elapsed;
898 
899     const prevPhase = this.phase;
900     if (t < 2.40) this.phase = 'survey';
901     else if (t < 4.80) this.phase = 'vertices';
902     else if (t < 7.40) this.phase = 'edges';
903     else if (t < 9.60) this.phase = 'faces';
904     else if (t < TOTAL_DURATION) this.phase = 'exhibition';
905     else {
906       this.completedCount += 1;
907       this.polishUnlocked = true;
908       this._disposeTransient();
909       this.syncPersistentPolish(true);
910       this.onStateChange?.('idle');
911       return;
912     }
913     if (this.phase !== prevPhase) this.onStateChange?.(this.phase);
914 
915     this._applyVisuals(t);
916     this.syncTransforms();
917   }
918 
919   _applyVisuals(t) {
920     // I - Survey (0.00-2.40, fades through 3.20)
921     const surveyExpand = smoothstep(0.00, 0.65, t);
922     const surveyFade = 1 - smoothstep(2.40, 3.20, t);
923     if (this.surveyEllipse && this.surveyEllipseMat) {
924       const sc = Math.max(0.001, surveyExpand);
925       this.surveyEllipse.scale.set(sc, 1, sc);
926       this.surveyEllipseMat.opacity = 0.85 * surveyExpand * surveyFade;
927       this.surveyEllipse.visible = this.surveyEllipseMat.opacity > 0.005;
928     }
929 
930     for (const ce of this.colEffects) {
931       const delay = ce.col.delay ?? 0;
932       const p = smoothstep(0.35 + delay, 1.33 + delay, t);
933       const tickP = smoothstep(0.80 + delay * 0.6, 1.95, t);
934       ce.lineGeo.setDrawRange(0, Math.floor(ce.vertCount * p));
935       ce.lineMat.opacity = 0.96 * surveyFade * (p > 0 ? 1 : 0);
936       ce.line.visible = ce.lineMat.opacity > 0.005;
937       ce.qMat.opacity = 0.72 * tickP * surveyFade;
938       ce.mMat.opacity = 0.95 * tickP * surveyFade;
939     }
940 
941     const lintelP = smoothstep(1.35, 2.20, t);
942     for (const lp of this.lintelParts) {
943       lp.mesh.scale.set(Math.max(0.001, lintelP), 1, 1);
944       lp.mat.opacity = 0.95 * (lintelP > 0 ? 1 : 0) * surveyFade;
945       lp.mesh.visible = lp.mat.opacity > 0.005;
946     }
947     if (this.porticoGrid && this.porticoGridMat) {
948       const gP = smoothstep(1.35, 2.20, t);
949       this.porticoGridMat.opacity = 0.34 * gP * surveyFade;
950       this.porticoGrid.visible = this.porticoGridMat.opacity > 0.005;
951     }
952 
953     // II - Vertices (2.40-4.80), III - Edges (4.80-7.40), IV - Faces (7.40-9.60, settles 11.00)
954     const ptDimTo35 = 1 - 0.65 * smoothstep(4.80, 6.25, t);
955     const ptFinalFade = 1 - smoothstep(8.20, 9.75, t);
956     const edgeFade = 1 - smoothstep(8.30, 9.85, t);
957     const faceFade = 1 - smoothstep(9.40, 11.00, t);
958 
959     for (const f of this.followers) {
960       const vp = smoothstep(2.40 + f.stagger * 0.72, 3.15 + f.stagger * 0.72, t);
961       const ptCount = Math.floor(f.pointCount * vp);
962       f.ptGeo.setDrawRange(0, ptCount);
963       f.ptMat.opacity = 0.95 * vp * ptDimTo35 * ptFinalFade;
964       f.points.visible = f.ptMat.opacity > 0.005 && ptCount > 0;
965 
966       const ep = smoothstep(4.80 + f.stagger * 0.36, 5.89 + f.stagger * 0.36, t);
967       const edgeVerts = Math.floor(f.edgeCount * ep) * 2;
968       f.edgeGeo.setDrawRange(0, edgeVerts);
969       f.edgeMat.opacity = 0.88 * (ep > 0 ? 1 : 0) * edgeFade;
970       f.edges.visible = f.edgeMat.opacity > 0.005 && edgeVerts > 0;
971 
972       const fp = smoothstep(7.40 + f.stagger * 0.35, 8.30 + f.stagger * 0.35, t);
973       const faceVerts = Math.floor(f.faceCount * fp) * 3;
974       f.faceGeo.setDrawRange(0, faceVerts);
975       f.faceMat.opacity = 0.42 * fp * faceFade;
976       f.faces.visible = f.faceMat.opacity > 0.005 && faceVerts > 0;
977 
978       f.seamMat.opacity = 0.48 * fp * faceFade;
979       f.seams.visible = f.seamMat.opacity > 0.005 && edgeVerts > 0;
980     }
981 
982     // V - Exhibition (9.60-12.80)
983     const exhFade = 1 - smoothstep(12.05, TOTAL_DURATION, t);
984     const sharedBreath = smoothstep(10.05, 10.60, t) * (1 - smoothstep(10.95, 11.55, t));
985     for (const pe of this.plinthEffects) {
986       const wake = smoothstep(9.60 + pe.delay, 9.93 + pe.delay, t);
987       pe.pMat.opacity = (0.72 * wake + 0.28 * sharedBreath) * exhFade;
988       pe.perim.visible = pe.pMat.opacity > 0.005;
989       pe.poolMat.opacity = (0.42 * wake + 0.56 * sharedBreath) * exhFade;
990       pe.pool.visible = pe.poolMat.opacity > 0.005;
991     }
992 
993     if (this.returnEllipse && this.returnEllipseMat) {
994       const retIn = smoothstep(11.15, 11.55, t);
995       const retShrink = 1 - 0.82 * smoothstep(11.35, 12.35, t);
996       const retOut = 1 - smoothstep(12.25, TOTAL_DURATION, t);
997       this.returnEllipse.scale.set(retShrink, 1, retShrink);
998       this.returnEllipseMat.opacity = 0.72 * retIn * retOut;
999       this.returnEllipse.visible = this.returnEllipseMat.opacity > 0.005;
1000     }
1001   }
1002 
1003   cancel(allowPolish = false) {
1004     if (!this.isActive() && !this.root) return false;
1005     this._disposeTransient();
1006     this.syncPersistentPolish(allowPolish);
1007     this.onStateChange?.('idle');
1008     return true;
1009   }
1010 
1011   _disposeTransient() {
1012     if (this.root) {
1013       this.root.parent?.remove(this.root);
1014       this.root = null;
1015     }
1016     for (const inst of this.ownedInstances) this._disposeOnce(inst);
1017     for (const g of this.ownedGeos) this._disposeOnce(g);
1018     for (const m of this.ownedMats) this._disposeOnce(m);
1019     for (const t of this.ownedTexs) this._disposeOnce(t);
1020     this.ownedInstances.clear();
1021     this.ownedGeos.clear();
1022     this.ownedMats.clear();
1023     this.ownedTexs.clear();
1024 
1025     this.surveyEllipse = null;
1026     this.surveyEllipseMat = null;
1027     this.returnEllipse = null;
1028     this.returnEllipseMat = null;
1029     this.colEffects = [];
1030     this.lintelParts = [];
1031     this.porticoGrid = null;
1032     this.porticoGridMat = null;
1033     this.followers = [];
1034     this.plinthEffects = [];
1035     this.phase = 'idle';
1036     this.elapsed = 0;
1037 
1038     const btn = document.getElementById('btn-ogre-make');
1039     if (btn) btn.classList.remove('active');
1040   }
1041 
1042   dispose() {
1043     this._disposeTransient();
1044     this._disposePersistentPolish();
1045     this.bound = null;
1046     this.topo = null;
1047   }
1048 
1049   /** Sample maximum world-space position & quat error between each carrier and its live VM source. */
1050   _measureSyncError() {
1051     if (this.followers.length === 0) return 0;
1052     this.bound?.enhancedRoot?.updateMatrixWorld(true);
1053     this.root?.updateMatrixWorld(true);
1054     const pSrc = new THREE.Vector3();
1055     const pDst = new THREE.Vector3();
1056     const qSrc = new THREE.Quaternion();
1057     const qDst = new THREE.Quaternion();
1058     let maxErr = 0;
1059     for (const f of this.followers) {
1060       f.source.getWorldPosition(pSrc);
1061       f.carrier.getWorldPosition(pDst);
1062       f.source.getWorldQuaternion(qSrc);
1063       f.carrier.getWorldQuaternion(qDst);
1064       maxErr = Math.max(maxErr, pSrc.distanceTo(pDst), 1 - Math.abs(qSrc.dot(qDst)));
1065     }
1066     return maxErr;
1067   }
1068 
1069   getDebugState() {
1070     const visiblePts = this.followers.reduce((s, f) => s + (f.points.visible ? f.ptGeo.drawRange.count : 0), 0);
1071     const visibleEdges = this.followers.reduce((s, f) => s + (f.edges.visible ? 
Math.floor(f.edgeGeo.drawRange.count / 2) : 0), 0);
1072     const visibleFaces = this.followers.reduce((s, f) => s + (f.faces.visible ? 
Math.floor(f.faceGeo.drawRange.count / 3) : 0), 0);
1073     const activePlinths = this.plinthEffects.filter((pe) => pe.perim.visible).length;
1074     const activeCols = this.colEffects.filter((ce) => ce.line.visible).length;
1075     return {
1076       phase: this.phase,
1077       elapsed: Number(this.elapsed.toFixed(3)),
1078       completedCount: this.completedCount,
1079       polishUnlocked: this.polishUnlocked,
1080       polishVisible: Boolean(this.polishGroup?.visible),
1081       rootPresent: Boolean(this.root && this.root.parent),
1082       meshCount: this.topo?.meshCount ?? 0,
1083       totalVerts: this.topo?.totalVerts ?? 0,
1084       totalTris: this.topo?.totalTris ?? 0,
1085       sculptureCount: this.topo?.sculptureCount ?? 0,
1086       scMeshes: this.topo?.scMeshes ?? 0,
1087       pointCount: this.topo?.pointCount ?? 0,
1088       edgeCount: this.topo?.edgeCount ?? 0,
1089       faceCount: this.topo?.faceCount ?? 0,
1090       columnCount: this.topo?.columns?.length ?? 0,
1091       hasLintel: Boolean(this.topo?.lintel),
1092       plinthCount: this.topo?.plinths?.length ?? 0,
1093       activeColumns: activeCols,
1094       visiblePoints: visiblePts,
1095       visibleEdges,
1096       visibleFaces,
1097       activePlinths,
1098       maxSyncErr: Number(this._measureSyncError().toFixed(7)),
1099       ownedGeos: this.ownedGeos.size,
1100       ownedMats: this.ownedMats.size,
1101       ownedTexs: this.ownedTexs.size,
1102       ownedInstances: this.ownedInstances.size,
1103       disposals: this.disposals,
1104       duplicateDisposals: this.duplicateDisposals,
1105       turntableQuats: (this.topo?.sculptures ?? []).map((sc) => sc.node.quaternion.toArray()),
1106     };
1107   }
1108 }

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$i=0; Get-Content -Encoding UTF8 
player/src/visuals/sculptures-remember.js -TotalCount 635 | ForEach-Object { "$((++$i)) $_" }; Get-Content -Encoding 
UTF8 research/Astra_Sprint43_Design.md -Tail 44' in D:\zippieland
 succeeded in 156ms:
1 /**
2  * Sprint 43: 1992-94 OGRE & PRISM Sculpture Garden - "The Sculptures Remember Their Making"
3  * (0 Meshy credits, zero AI meshes, Enhanced-only procedural layer inside enhancedExtrasGroup).
4  * Preserves all 63 GLB meshes, 16 Vr386VM turntable animations, cameras, and Original mode untouched.
5  */
6 
7 import * as THREE from 'three';
8 
9 const TOTAL_DURATION = 12.80;
10 const SURVEY_CENTER = new THREE.Vector3(0, 0.012, -0.8);
11 const SURVEY_RX = 12.2;
12 const SURVEY_RZ = 5.8;
13 
14 // Symmetric center-outward arrival times for Vertices (II) & Edges (III) & Faces (IV)
15 const STAGGER_BY_ID = new Map([
16   ['ogre_buoy', 0.00],
17   ['ogre_shark2', 0.00],
18   ['ogre_cog', 0.00],
19   ['ogre_spider', 0.00],
20   ['ogre_tiki_2', 0.24],
21   ['ogre_kingfish', 0.24],
22   ['ogre_sstation', 0.36],
23   ['ogre_the_eye', 0.36],
24   ['ogre_tiki_1', 0.56],
25   ['ogre_genie', 0.56],
26   ['ogre_spaceshp', 0.72],
27   ['ogre_sword', 0.72],
28   ['ogre_chair', 0.92],
29   ['ogre_table', 1.00],
30   ['ogre_lamp1', 0.92],
31   ['ogre_vase', 1.00],
32 ]);
33 
34 // Symmetric PRISM column pairs (center -> middle -> outer, staggered 160 ms)
35 const COL_PAIR_DELAY = new Map([
36   ['prism_col_3', 0.00], ['prism_col_4', 0.00],
37   ['prism_col_2', 0.16], ['prism_col_5', 0.16],
38   ['prism_col_1', 0.32], ['prism_col_6', 0.32],
39 ]);
40 
41 function smoothstep(e0, e1, x) {
42   if (e1 <= e0) return x >= e1 ? 1 : 0;
43   const t = THREE.MathUtils.clamp((x - e0) / (e1 - e0), 0, 1);
44   return t * t * (3 - 2 * t);
45 }
46 
47 function makeDotTex() {
48   const c = document.createElement('canvas');
49   c.width = c.height = 64;
50   const ctx = c.getContext('2d');
51   const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 30);
52   g.addColorStop(0.00, 'rgba(255, 248, 224, 1.0)');
53   g.addColorStop(0.28, 'rgba(255, 208, 120, 0.92)');
54   g.addColorStop(0.65, 'rgba(255, 190, 92, 0.25)');
55   g.addColorStop(1.00, 'rgba(255, 180, 72, 0.0)');
56   ctx.fillStyle = g;
57   ctx.fillRect(0, 0, 64, 64);
58   const tex = new THREE.CanvasTexture(c);
59   tex.colorSpace = THREE.SRGBColorSpace;
60   return tex;
61 }
62 
63 function makeContactShadowTex() {
64   const c = document.createElement('canvas');
65   c.width = c.height = 128;
66   const ctx = c.getContext('2d');
67   ctx.clearRect(0, 0, 128, 128);
68   const img = ctx.createImageData(128, 128);
69   const data = img.data;
70   for (let y = 0; y < 128; y++) {
71     const ny = (y / 127) * 2 - 1;
72     for (let x = 0; x < 128; x++) {
73       const nx = (x / 127) * 2 - 1;
74       // Soft rounded-square plinth footprint falloff
75       const qx = Math.max(Math.abs(nx) - 0.56, 0);
76       const qy = Math.max(Math.abs(ny) - 0.56, 0);
77       const d = Math.hypot(qx, qy) / 0.44;
78       const a = Math.max(0, 1 - smoothstep(0.0, 1.0, d));
79       const idx = (y * 128 + x) * 4;
80       data[idx] = 28;
81       data[idx + 1] = 22;
82       data[idx + 2] = 30;
83       data[idx + 3] = Math.round(a * a * 255);
84     }
85   }
86   ctx.putImageData(img, 0, 0);
87   const tex = new THREE.CanvasTexture(c);
88   tex.colorSpace = THREE.SRGBColorSpace;
89   return tex;
90 }
91 
92 function makeGoldPoolTex() {
93   const c = document.createElement('canvas');
94   c.width = c.height = 128;
95   const ctx = c.getContext('2d');
96   const g = ctx.createRadialGradient(64, 64, 6, 64, 64, 62);
97   g.addColorStop(0.00, 'rgba(245, 185, 104, 0.55)');
98   g.addColorStop(0.50, 'rgba(245, 185, 104, 0.22)');
99   g.addColorStop(1.00, 'rgba(245, 185, 104, 0.00)');
100   ctx.fillStyle = g;
101   ctx.fillRect(0, 0, 128, 128);
102   const tex = new THREE.CanvasTexture(c);
103   tex.colorSpace = THREE.SRGBColorSpace;
104   return tex;
105 }
106 
107 function makeEllipsePts(rx, rz, segs = 96, y = 0) {
108   const arr = new Float32Array((segs + 1) * 3);
109   for (let i = 0; i <= segs; i++) {
110     const a = (i / segs) * Math.PI * 2;
111     arr[i * 3] = Math.cos(a) * rx;
112     arr[i * 3 + 1] = y;
113     arr[i * 3 + 2] = Math.sin(a) * rz;
114   }
115   return arr;
116 }
117 
118 function readRecoveredColor(mat, out) {
119   if (Array.isArray(mat?.userData?.srgb) && mat.userData.srgb.length >= 3) {
120     out.setRGB(mat.userData.srgb[0], mat.userData.srgb[1], mat.userData.srgb[2], THREE.SRGBColorSpace);
121     return out;
122   }
123   if (mat?.color?.isColor) {
124     out.copy(mat.color);
125     return out;
126   }
127   out.set('#F5B968');
128   return out;
129 }
130 
131 function extractSculptureData(sourceNode) {
132   sourceNode.updateWorldMatrix(true, true);
133   const invPlacement = new THREE.Matrix4().copy(sourceNode.matrixWorld).invert();
134   const childMat = new THREE.Matrix4();
135   const vTmp = new THREE.Vector3();
136   const cTmp = new THREE.Color();
137 
138   const posMap = new Map();
139   const uniquePositions = [];
140   const edgeSet = new Set();
141   const edges = [];
142   const tris = [];
143   let primitiveMeshes = 0;
144   let vertRecords = 0;
145   let minY = Infinity;
146   let maxY = -Infinity;
147 
148   const keyOf = (vec) => `${Math.round(vec.x * 1e5)},${Math.round(vec.y * 1e5)},${Math.round(vec.z * 1e5)}`;
149 
150   sourceNode.traverse((obj) => {
151     if (!obj.isMesh || !obj.geometry) return;
152     primitiveMeshes += 1;
153     childMat.multiplyMatrices(invPlacement, obj.matrixWorld);
154     const pos = obj.geometry.getAttribute('position');
155     if (!pos) return;
156     const idx = obj.geometry.getIndex();
157     vertRecords += pos.count;
158     const triCount = idx ? Math.floor(idx.count / 3) : Math.floor(pos.count / 3);
159     const col = readRecoveredColor(Array.isArray(obj.material) ? obj.material[0] : obj.material, cTmp);
160     const cr = col.r;
161     const cg = col.g;
162     const cb = col.b;
163 
164     const localIndices = new Array(pos.count);
165     for (let vi = 0; vi < pos.count; vi++) {
166       vTmp.fromBufferAttribute(pos, vi).applyMatrix4(childMat);
167       if (vTmp.y < minY) minY = vTmp.y;
168       if (vTmp.y > maxY) maxY = vTmp.y;
169       const k = keyOf(vTmp);
170       let uIdx = posMap.get(k);
171       if (uIdx === undefined) {
172         uIdx = uniquePositions.length;
173         posMap.set(k, uIdx);
174         uniquePositions.push([vTmp.x, vTmp.y, vTmp.z]);
175       }
176       localIndices[vi] = uIdx;
177     }
178 
179     for (let t = 0; t < triCount; t++) {
180       const aRaw = idx ? idx.getX(t * 3) : t * 3;
181       const bRaw = idx ? idx.getX(t * 3 + 1) : t * 3 + 1;
182       const cRaw = idx ? idx.getX(t * 3 + 2) : t * 3 + 2;
183       const ia = localIndices[aRaw];
184       const ib = localIndices[bRaw];
185       const ic = localIndices[cRaw];
186 
187       const pa = uniquePositions[ia];
188       const pb = uniquePositions[ib];
189       const pc = uniquePositions[ic];
190       tris.push({
191         pa, pb, pc,
192         r: cr, g: cg, b: cb,
193         cy: (pa[1] + pb[1] + pc[1]) / 3,
194       });
195 
196       for (const [u, w] of [[ia, ib], [ib, ic], [ic, ia]]) {
197         if (u === w) continue;
198         const ek = u < w ? `${u}_${w}` : `${w}_${u}`;
199         if (!edgeSet.has(ek)) {
200           edgeSet.add(ek);
201           const pu = uniquePositions[u];
202           const pw = uniquePositions[w];
203           edges.push({ pu, pw, my: (pu[1] + pw[1]) * 0.5 });
204         }
205       }
206     }
207   });
208 
209   // Sort for deterministic upward local-height reveal via setDrawRange()
210   uniquePositions.sort((a, b) => a[1] - b[1] || a[0] - b[0] || a[2] - b[2]);
211   edges.sort((a, b) => a.my - b.my);
212   tris.sort((a, b) => a.cy - b.cy);
213 
214   const ptArr = new Float32Array(uniquePositions.length * 3);
215   for (let i = 0; i < uniquePositions.length; i++) {
216     ptArr[i * 3] = uniquePositions[i][0];
217     ptArr[i * 3 + 1] = uniquePositions[i][1];
218     ptArr[i * 3 + 2] = uniquePositions[i][2];
219   }
220 
221   const edgeArr = new Float32Array(edges.length * 6);
222   for (let i = 0; i < edges.length; i++) {
223     const e = edges[i];
224     edgeArr[i * 6] = e.pu[0];
225     edgeArr[i * 6 + 1] = e.pu[1];
226     edgeArr[i * 6 + 2] = e.pu[2];
227     edgeArr[i * 6 + 3] = e.pw[0];
228     edgeArr[i * 6 + 4] = e.pw[1];
229     edgeArr[i * 6 + 5] = e.pw[2];
230   }
231 
232   const facePosArr = new Float32Array(tris.length * 9);
233   const faceColArr = new Float32Array(tris.length * 9);
234   for (let i = 0; i < tris.length; i++) {
235     const tr = tris[i];
236     const o = i * 9;
237     facePosArr[o] = tr.pa[0]; facePosArr[o + 1] = tr.pa[1]; facePosArr[o + 2] = tr.pa[2];
238     facePosArr[o + 3] = tr.pb[0]; facePosArr[o + 4] = tr.pb[1]; facePosArr[o + 5] = tr.pb[2];
239     facePosArr[o + 6] = tr.pc[0]; facePosArr[o + 7] = tr.pc[1]; facePosArr[o + 8] = tr.pc[2];
240     faceColArr[o] = tr.r; faceColArr[o + 1] = tr.g; faceColArr[o + 2] = tr.b;
241     faceColArr[o + 3] = tr.r; faceColArr[o + 4] = tr.g; faceColArr[o + 5] = tr.b;
242     faceColArr[o + 6] = tr.r; faceColArr[o + 7] = tr.g; faceColArr[o + 8] = tr.b;
243   }
244 
245   return {
246     primitiveMeshes,
247     vertRecords,
248     pointCount: uniquePositions.length,
249     edgeCount: edges.length,
250     faceCount: tris.length,
251     minY: Number.isFinite(minY) ? minY : 0,
252     maxY: Number.isFinite(maxY) ? maxY : 1,
253     ptArr,
254     edgeArr,
255     facePosArr,
256     faceColArr,
257   };
258 }
259 
260 export class SculpturesRememberController {
261   constructor({ hud, onStateChange } = {}) {
262     this.hud = hud;
263     this.onStateChange = onStateChange;
264 
265     this.bound = null;
266     this.topo = null;
267     this.root = null;
268     this.phase = 'idle'; // idle | survey | vertices | edges | faces | exhibition
269     this.elapsed = 0;
270     this.completedCount = 0;
271     this.polishUnlocked = false;
272     this.disposals = 0;
273     this.duplicateDisposals = 0;
274     this.disposedResources = new WeakSet();
275 
276     // Deduplicated transient GPU ownership
277     this.ownedGeos = new Set();
278     this.ownedMats = new Set();
279     this.ownedTexs = new Set();
280     this.ownedInstances = new Set();
281 
282     // Persistent Enhanced-only courtyard polish (unlocked after first natural completion)
283     this.polishGroup = null;
284     this.polishResources = [];
285     this.polishShadowInst = null;
286     this.polishRimLines = null;
287 
288     // Animated transient refs
289     this.surveyEllipse = null;
290     this.surveyEllipseMat = null;
291     this.returnEllipse = null;
292     this.returnEllipseMat = null;
293     this.colEffects = [];
294     this.lintelParts = [];
295     this.porticoGrid = null;
296     this.porticoGridMat = null;
297     this.followers = [];
298     this.plinthEffects = [];
299 
300     this._invRoot = new THREE.Matrix4();
301     this._p0 = new THREE.Vector3();
302     this._q0 = new THREE.Quaternion();
303     this._s0 = new THREE.Vector3();
304     this._m0 = new THREE.Matrix4();
305   }
306 
307   _regG(g) { this.ownedGeos.add(g); return g; }
308   _regM(m) { this.ownedMats.add(m); return m; }
309   _regT(t) { this.ownedTexs.add(t); return t; }
310 
311   _disposeOnce(resource) {
312     if (!resource?.dispose) return;
313     if (this.disposedResources.has(resource)) {
314       this.duplicateDisposals += 1;
315       return;
316     }
317     this.disposedResources.add(resource);
318     resource.dispose();
319     this.disposals += 1;
320   }
321 
322   isActive() {
323     return this.phase !== 'idle';
324   }
325 
326   bind(bound) {
327     this.dispose();
328     this.bound = bound;
329     this.polishUnlocked = false;
330     if (!bound?.enhancedRoot) return;
331 
332     bound.enhancedRoot.updateMatrixWorld(true);
333     let meshCount = 0;
334     let totalVerts = 0;
335     let totalTris = 0;
336     const columns = [];
337     let lintel = null;
338     const plinths = [];
339 
340     const box = new THREE.Box3();
341     const center = new THREE.Vector3();
342     const size = new THREE.Vector3();
343 
344     bound.enhancedRoot.traverse((obj) => {
345       if (obj.isMesh && obj.geometry) {
346         meshCount += 1;
347         const pos = obj.geometry.getAttribute('position');
348         const idx = obj.geometry.getIndex();
349         totalVerts += pos ? pos.count : 0;
350         totalTris += idx ? Math.floor(idx.count / 3) : Math.floor((pos?.count ?? 0) / 3);
351       }
352       if (/^prism_col_\d+$/.test(obj.name)) {
353         box.setFromObject(obj);
354         box.getCenter(center);
355         box.getSize(size);
356         columns.push({
357           name: obj.name,
358           node: obj,
359           x: center.x,
360           z: center.z,
361           minY: box.min.y,
362           maxY: box.max.y,
363           w: size.x,
364           d: size.z,
365           delay: COL_PAIR_DELAY.get(obj.name) ?? 0.32,
366         });
367       } else if (obj.name === 'prism_lintel') {
368         box.setFromObject(obj);
369         box.getCenter(center);
370         box.getSize(size);
371         lintel = {
372           node: obj,
373           cx: center.x, cy: center.y, cz: center.z,
374           w: size.x, h: size.y, d: size.z,
375         };
376       } else if (/^(plinth|domestic_plinth)_\d+$/.test(obj.name)) {
377         box.setFromObject(obj);
378         box.getCenter(center);
379         box.getSize(size);
380         const isDomestic = obj.name.startsWith('domestic_');
381         plinths.push({
382           name: obj.name,
383           node: obj,
384           x: center.x,
385           z: center.z,
386           minY: box.min.y,
387           topY: box.max.y,
388           w: size.x,
389           d: size.z,
390           isDomestic,
391           dist: Math.hypot(center.x, center.z + 1.5),
392         });
393       }
394     });
395 
396     columns.sort((a, b) => a.x - b.x);
397     plinths.sort((a, b) => a.dist - b.dist || a.name.localeCompare(b.name));
398 
399     // Resolve the exact 16 #turntable placements from sceneData.animations
400     const animIds = [];
401     const anims = bound.sceneData?.animations ?? [];
402     for (const a of anims) {
403       if (typeof a?.id === 'string' && a.id.endsWith('#turntable')) {
404         animIds.push(a.id.slice(0, -'#turntable'.length));
405       }
406     }
407 
408     const sculptures = [];
409     let scMeshes = 0;
410     let scVertRecords = 0;
411     let totalPoints = 0;
412     let totalEdges = 0;
413     let totalFaces = 0;
414 
415     for (const id of animIds) {
416       const node = bound.enhNodes?.get(id) ?? bound.enhancedRoot.getObjectByName(id);
417       if (!node) continue;
418       const data = extractSculptureData(node);
419       scMeshes += data.primitiveMeshes;
420       scVertRecords += data.vertRecords;
421       totalPoints += data.pointCount;
422       totalEdges += data.edgeCount;
423       totalFaces += data.faceCount;
424       sculptures.push({
425         id,
426         node,
427         stagger: STAGGER_BY_ID.get(id) ?? 0.45,
428         data,
429       });
430     }
431 
432     const valid = meshCount === 63
433       && totalVerts === 11076
434       && totalTris === 3764
435       && sculptures.length === 16
436       && scMeshes === 39
437       && totalPoints === 1821
438       && totalEdges === 4671
439       && totalFaces === 3092
440       && columns.length === 6
441       && Boolean(lintel)
442       && plinths.length === 16;
443 
444     this.topo = {
445       valid,
446       meshCount,
447       totalVerts,
448       totalTris,
449       sculptureCount: sculptures.length,
450       scMeshes,
451       scVertRecords,
452       pointCount: totalPoints,
453       edgeCount: totalEdges,
454       faceCount: totalFaces,
455       columns,
456       lintel,
457       plinths,
458       sculptures,
459     };
460 
461     if (valid) this._buildPersistentPolish(bound);
462   }
463 
464   /** Persistent contact shadows + fine champagne plinth rims (shown only after first natural completion). */
465   _buildPersistentPolish(bound) {
466     this._disposePersistentPolish();
467     const grp = new THREE.Group();
468     grp.name = 'OgreCourtyardPolish';
469     grp.visible = false;
470     bound.enhancedExtrasGroup.add(grp);
471     this.polishGroup = grp;
472 
473     const shadowTex = makeContactShadowTex();
474     const shadowGeo = new THREE.PlaneGeometry(1.85, 1.85);
475     shadowGeo.rotateX(-Math.PI * 0.5);
476     const shadowMat = new THREE.MeshBasicMaterial({
477       map: shadowTex,
478       transparent: true,
479       opacity: 0.14,
480       depthWrite: false,
481       depthTest: true,
482     });
483     const inst = new THREE.InstancedMesh(shadowGeo, shadowMat, this.topo.plinths.length);
484     inst.frustumCulled = false;
485     inst.renderOrder = 1;
486     this.topo.plinths.forEach((p, idx) => {
487       this._m0.makeTranslation(p.x, 0.008, p.z);
488       inst.setMatrixAt(idx, this._m0);
489     });
490     inst.instanceMatrix.needsUpdate = true;
491     grp.add(inst);
492     this.polishShadowInst = inst;
493 
494     const rimPts = [];
495     for (const p of this.topo.plinths) {
496       const hw = p.w * 0.5 + 0.005;
497       const hd = p.d * 0.5 + 0.005;
498       const y = p.topY + 0.004;
499       rimPts.push(
500         p.x - hw, y, p.z - hd, p.x + hw, y, p.z - hd,
501         p.x + hw, y, p.z - hd, p.x + hw, y, p.z + hd,
502         p.x + hw, y, p.z + hd, p.x - hw, y, p.z + hd,
503         p.x - hw, y, p.z + hd, p.x - hw, y, p.z - hd
504       );
505     }
506     const rimGeo = new THREE.BufferGeometry();
507     rimGeo.setAttribute('position', new THREE.Float32BufferAttribute(rimPts, 3));
508     const rimMat = new THREE.LineBasicMaterial({
509       color: '#FFF0CA',
510       transparent: true,
511       opacity: 0.09,
512       depthTest: true,
513       depthWrite: false,
514     });
515     const rimLines = new THREE.LineSegments(rimGeo, rimMat);
516     grp.add(rimLines);
517     this.polishRimLines = rimLines;
518 
519     this.polishResources = [inst, shadowGeo, shadowMat, shadowTex, rimGeo, rimMat];
520   }
521 
522   _disposePersistentPolish() {
523     if (this.polishGroup) {
524       this.polishGroup.parent?.remove(this.polishGroup);
525       this.polishGroup = null;
526     }
527     for (const r of this.polishResources) this._disposeOnce(r);
528     this.polishResources = [];
529     this.polishShadowInst = null;
530     this.polishRimLines = null;
531   }
532 
533   syncPersistentPolish(allowed) {
534     if (!this.polishGroup) return;
535     this.polishGroup.visible = Boolean(allowed && this.polishUnlocked && !this.isActive());
536   }
537 
538   trigger() {
539     if (!this.bound || !this.topo?.valid) return false;
540     if (this.isActive()) {
541       this.cancel();
542       return true;
543     }
544 
545     this._disposeTransient();
546     const root = new THREE.Group();
547     root.name = 'SculpturesRememberRoot';
548     this.bound.enhancedExtrasGroup.add(root);
549     this.root = root;
550 
551     const dotTex = this._regT(makeDotTex());
552     const goldPoolTex = this._regT(makeGoldPoolTex());
553 
554     this._buildSurvey(root);
555     this._buildSculptureOverlays(root, dotTex);
556     this._buildExhibition(root, goldPoolTex);
557 
558     this.phase = 'survey';
559     this.elapsed = 0;
560     if (this.polishGroup) this.polishGroup.visible = false;
561     this.syncTransforms();
562 
563     const btn = document.getElementById('btn-ogre-make');
564     if (btn) btn.classList.add('active');
565     this.hud?.hideToast?.();
566     this.onStateChange?.('survey');
567     return true;
568   }
569 
570   _buildSurvey(root) {
571     const g = new THREE.Group();
572     g.name = 'Survey';
573     root.add(g);
574 
575     // Expanding elliptical courtyard survey line
576     const eGeo = this._regG(new THREE.BufferGeometry());
577     eGeo.setAttribute('position', new THREE.BufferAttribute(makeEllipsePts(SURVEY_RX, SURVEY_RZ, 96, 0), 3));
578     this.surveyEllipseMat = this._regM(new THREE.LineBasicMaterial({
579       color: '#83E5F5',
580       transparent: true,
581       opacity: 0,
582       depthTest: true,
583       depthWrite: false,
584     }));
585     this.surveyEllipse = new THREE.Line(eGeo, this.surveyEllipseMat);
586     this.surveyEllipse.position.copy(SURVEY_CENTER);
587     g.add(this.surveyEllipse);
588 
589     // Returning sunset-gold survey line for Phase V (Exhibition)
590     this.returnEllipseMat = this._regM(new THREE.LineBasicMaterial({
591       color: '#F5B968',
592       transparent: true,
593       opacity: 0,
594       depthTest: true,
595       depthWrite: false,
596     }));
597     this.returnEllipse = new THREE.Line(eGeo, this.returnEllipseMat);
598     this.returnEllipse.position.set(SURVEY_CENTER.x, SURVEY_CENTER.y + 0.004, SURVEY_CENTER.z);
599     g.add(this.returnEllipse);
600 
601     // 6 fluted PRISM column drafting outlines + 0.25m cyan / 1.0m ivory measurement ticks
602     this.colEffects = [];
603     for (const col of this.topo.columns) {
604       const colPts = [];
605       const colNode = col.node;
606       colNode.updateWorldMatrix(true, true);
607       const colMesh = [];
608       colNode.traverse((o) => { if (o.isMesh && o.geometry) colMesh.push(o); });
609       const matEdge = this._regM(new THREE.LineBasicMaterial({
610         color: '#83E5F5',
611         transparent: true,
612         opacity: 0,
613         depthTest: true,
614         depthWrite: false,
615       }));
616       const colSegs = [];
617       this.root.updateWorldMatrix(true, false);
618       const invRootSurvey = this._invRoot.copy(this.root.matrixWorld).invert();
619       const vA = new THREE.Vector3();
620       const vB = new THREE.Vector3();
621       for (const m of colMesh) {
622         const eg = new THREE.EdgesGeometry(m.geometry, 18);
623         const pos = eg.getAttribute('position');
624         const arr = [];
625         for (let i = 0; i < pos.count; i += 2) {
626           vA.fromBufferAttribute(pos, i).applyMatrix4(m.matrixWorld).applyMatrix4(invRootSurvey);
627           vB.fromBufferAttribute(pos, i + 1).applyMatrix4(m.matrixWorld).applyMatrix4(invRootSurvey);
628           arr.push({ a: vA.clone(), b: vB.clone(), my: (vA.y + vB.y) * 0.5 });
629         }
630         eg.dispose();
631         arr.sort((u, w) => u.my - w.my);
632         for (let i = 0; i < arr.length; i++) {
633           colPts.push(arr[i].a.x, arr[i].a.y, arr[i].a.z, arr[i].b.x, arr[i].b.y, arr[i].b.z);
634         }
635       }
| `player/src/visuals/sculptures-remember.js` | New controller |
| `player/src/main.js` | Binding, controls, eligibility, simulation, QA API |
| `player/src/style.css` | Scoped dock styling |
| `player/src/visuals/cathedral-of-light.js` | Real disposal instrumentation |
| `tools/qa/capture_screenshots.py` | Archival protection, Temple regression, Sprint 43 validation |
| `qa_screenshots/` | Exactly three new PNGs and updated report |

No converter, source GLB, scene JSON, manifest or edition-binder modifications should be necessary.

---

## 8. Sprint 44 seed - The Room Remembers Its Inhabitant

**1992 REND386 Demo Room � Bernie Roehl � `ROOM5.WLD`**

I checked all 13 exhibits against the existing showcase controls and sprint history.

| Coverage | Exhibits |
|---|---|
| Existing individual showcases | SCUBA, Figures, Car, Monolith, Keyboard, Squisher, Stairway, Slabs, Hand, Castle, 
Temple |
| Sprint 43 | OGRE & PRISM |
| **Remaining individual showcase** | **1992 Demo Room** |

The Room already hosts the Museum in the Gap entrance, but still lacks its own standalone `G`-key remembrance.

### *The Room Remembers Its Inhabitant*

An invisible visitor returns to the earliest furnished virtual world.

1. **Threshold** - Thin light traces the recovered doorways and window frames.
2. **Footsteps** - A restrained sequence of floor impressions crosses the Main Hall.
3. **Work** - The reconstructed `DESK3.PLG` and `SHELF.PLG` illuminate piece by piece.
4. **Presence** - Metalman's silhouette appears as a luminous reflection in the room's architectural surfaces.
5. **Departure** - Light withdraws beneath the door, leaving a final 100 mm line pointing toward the existing Gap 
entrance.

Suggested control `Visit (G)`. Preserve the existing Gap button and both authentic animation tracks.

This would complete the **13-of-13 individual exhibit showcase collection** at zero additional Meshy cost.

---

**Astra verdict - Sprint 43 is ready for implementation.** Its defining achievement should be that every glowing 
vertex, every connecting edge and every colored facet belongs to the recovered sculpture beneath it.

I verified the topology, integration points and archival hashes against the current branch. This is a design 
specification only. No repository files were changed, and the proposed rendering and QA gates remain to be implemented 
and tested.

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git diff -- player/src/main.js 
player/src/style.css player/src/visuals/cathedral-of-light.js; Select-String player/src/visuals/cathedral-of-light.js 
-Pattern 'dispose|owned|register|_reg|rimResources'; Select-String player/src/main.js -Pattern 
'applyVmToVisuals|stepSim|sculpturesRemember|syncCathedralLightBtn|body.class|function setEdition|function 
setTimeLens|function setXRay'" in D:\zippieland
 succeeded in 235ms:
warning: in the working copy of 'player/src/main.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'player/src/style.css', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'player/src/visuals/cathedral-of-light.js', LF will be replaced by CRLF the next time 
Git touches it
diff --git a/player/src/main.js b/player/src/main.js
index bb9f5e8..f75a30d 100644
--- a/player/src/main.js
+++ b/player/src/main.js
@@ -21,6 +21,7 @@ import { loadBoundExhibit } from './visuals/edition-binder.js';
 import { CastleAwakensController } from './visuals/castle-awakens.js';
 import { CathedralOfLightController } from './visuals/cathedral-of-light.js';
 import { FirstTouchController } from './visuals/first-touch.js';
+import { SculpturesRememberController } from './visuals/sculptures-remember.js';
 import { buildProceduralEnvMap } from './visuals/procedural-pbr.js';
 import { UnderwaterAmbience } from './visuals/underwater-fx.js';
 import { XrRig } from './xr/xr-rig.js';
@@ -467,6 +468,50 @@ function cancelCathedralLight() {
   return ok;
 }
 
+const sculpturesRemember = new SculpturesRememberController({
+  hud,
+  onStateChange: () => syncOgreMakeBtn(),
+});
+
+function isOgreMakeModeAllowed() {
+  return (
+    state.mode === 'exhibit' &&
+    state.exhibitId === 'ogre_gallery' &&
+    state.edition === 'enhanced' &&
+    !state.splitActive &&
+    !state.timeLensActive &&
+    !state.xrayActive &&
+    Boolean(state.bound)
+  );
+}
+
+function syncOgreMakeBtn() {
+  const btn = document.getElementById('btn-ogre-make');
+  if (btn) {
+    btn.disabled = !isOgreMakeModeAllowed() && !sculpturesRemember.isActive();
+    btn.classList.toggle('active', sculpturesRemember.isActive());
+  }
+}
+
+function triggerOgreMake() {
+  if (sculpturesRemember.isActive()) {
+    cancelOgreMake();
+    return true;
+  }
+  if (!isOgreMakeModeAllowed()) return false;
+  const ok = sculpturesRemember.trigger();
+  syncOgreMakeBtn();
+  return ok;
+}
+
+function cancelOgreMake() {
+  const allowed = isOgreMakeModeAllowed();
+  const ok = sculpturesRemember.cancel(allowed);
+  sculpturesRemember.syncPersistentPolish(allowed);
+  syncOgreMakeBtn();
+  return ok;
+}
+
 function isCastleDrawEligible() {
   return (
     state.mode === 'exhibit' &&
@@ -890,10 +935,12 @@ function setXRay(enabled) {
     cancelFirstTouch();
     cancelCastleDraw();
     cancelCathedralLight();
+    cancelOgreMake();
   }
   syncFirstTouchBtn();
   syncCastleDrawBtn();
   syncCathedralLightBtn();
+  syncOgreMakeBtn();
   if (state.bound) state.bound.setXRay(state.xrayActive);
   let pillHtml = '';
   if (state.xrayActive && state.bound) {
@@ -962,6 +1009,9 @@ function setEdition(mode, splitActive = false) {
   syncFirstTouchBtn();
   syncCastleDrawBtn();
   syncCathedralLightBtn();
+  cancelOgreMake();
+  sculpturesRemember.syncPersistentPolish(isOgreMakeModeAllowed());
+  syncOgreMakeBtn();
   updateAudioRouting();
   state.lastToggleElapsedMs = performance.now() - t0;
   if (state.inspectorOpen) refreshInspector();
@@ -1026,7 +1076,9 @@ function clearExhibit() {
   firstTouch.dispose(state.bound, state.handSim);
   castleAwakens.dispose();
   cathedralLight.dispose();
+  sculpturesRemember.dispose();
   document.body.classList.remove('exhibit-hand');
+  document.body.classList.remove('exhibit-ogre_gallery');
   state.monolithFacadeMatsOrig.clear();
   state.monolithFacadeMatsEnh.clear();
   state.keyboardMeshesOrig.clear();
@@ -1434,6 +1486,14 @@ async function enterExhibit(exhibitId, opts = {}) {
         label: 'Enter 100mm Gap ✦',
         onClick: () => enterGapChamber({ descent: true }),
       });
+    } else if (exhibitId === 'ogre_gallery') {
+      document.body.classList.add('exhibit-ogre_gallery');
+      sculpturesRemember.bind(bound);
+      actionButtons.push({
+        id: 'btn-ogre-make',
+        label: 'Make (G)',
+        onClick: () => triggerOgreMake(),
+      });
     }
   } else if (exhibitId === 'monolith') {
     state.monolithSim = new MonolithSim(bound.sceneData);
@@ -1640,6 +1700,7 @@ async function enterExhibit(exhibitId, opts = {}) {
   syncFirstTouchBtn();
   syncCastleDrawBtn();
   syncCathedralLightBtn();
+  syncOgreMakeBtn();
   if (state.xrayActive) setXRay(true);
   else hud.updateArchaeologyUI(false, state.crtActive, '');
   applyViewpoint(opts.viewpoint ?? 0);
@@ -5681,6 +5742,7 @@ function stepOrbRitual(dt, isCharging) {
   if (fx?.templeHaloMat && !state.templeOrbSim.active) {
     fx.templeHaloMat.opacity = Math.max(fx.templeHaloMat.opacity, r.charge * 0.65);
   }
+  syncCathedralLightBtn();
 }
 
 function triggerSquishBoing(opts = {}) {
@@ -5850,10 +5912,13 @@ function setTimeLens(active) {
     cancelFirstTouch();
     cancelCastleDraw();
     cancelCathedralLight();
+    cancelOgreMake();
   }
   syncFirstTouchBtn();
   syncCastleDrawBtn();
   syncCathedralLightBtn();
+  sculpturesRemember.syncPersistentPolish(isOgreMakeModeAllowed());
+  syncOgreMakeBtn();
   const btn = document.getElementById('btn-time-lens');
   if (btn) btn.classList.toggle('active', state.timeLensActive);
   xrRig.setTimeLensVisible(state.timeLensActive);
@@ -6454,6 +6519,8 @@ window.addEventListener('keydown', (e) => {
     triggerCastleDraw();
   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'temple') {
     triggerCathedralLight();
+  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'ogre_gallery') {
+    triggerOgreMake();
   } else if (/^[1-5]$/.test(k) && state.mode === 'exhibit') {
     applyViewpoint(parseInt(k, 10) - 1);
   }
@@ -6598,6 +6665,10 @@ renderer.setAnimationLoop((_timestamp, xrFrame) => {
       applyVmToVisuals();
       if (state.vm.poptext) hud.showToast(state.vm.poptext, 1200);
     }
+    if (state.exhibitId === 'ogre_gallery') {
+      sculpturesRemember.step(dt, isOgreMakeModeAllowed());
+      sculpturesRemember.syncTransforms();
+    }
     if (state.monolithSim) {
       state.monolithSim.step(dt);
       applyMonolithToVisuals();
@@ -7022,11 +7093,15 @@ window.__ZIPPIELAND__ = {
       if (state.exhibitId === 'castle') {
         castleAwakens.step(d, null, isCastleDrawEligible());
       }
+      if (state.exhibitId === 'ogre_gallery') {
+        sculpturesRemember.step(d, isOgreMakeModeAllowed());
+      }
       if (state.mode === 'hub' && state.hub) state.hub.update(d, state.simTime, camera);
       if (state.mode === 'gap' && state.gapChamber) state.gapChamber.update(d, state.simTime, camera);
       state.bound?.updateFx(d, state.simTime);
     }
     if (state.vm) applyVmToVisuals();
+    if (state.exhibitId === 'ogre_gallery') sculpturesRemember.syncTransforms();
     if (state.monolithSim) applyMonolithToVisuals();
     if (state.keyboardSim) applyKeyboardToVisuals();
     if (state.templeOrbSim) applyTempleOrbToVisuals();
@@ -7186,6 +7261,13 @@ window.__ZIPPIELAND__ = {
     camPos: [Number(camera.position.x.toFixed(4)), Number(camera.position.y.toFixed(4)), 
Number(camera.position.z.toFixed(4))],
     camTarget: [Number(controls.target.x.toFixed(4)), Number(controls.target.y.toFixed(4)), 
Number(controls.target.z.toFixed(4))],
   }),
+  triggerOgreMake: () => triggerOgreMake(),
+  cancelOgreMake: () => cancelOgreMake(),
+  getOgreMakeState: () => ({
+    ...sculpturesRemember.getDebugState(),
+    btnDisabled: Boolean(document.getElementById('btn-ogre-make')?.disabled),
+    btnActive: Boolean(document.getElementById('btn-ogre-make')?.classList.contains('active')),
+  }),
   getSquisherState: () => state.squisherSim?.getState() ?? null,
   attemptSquishBoing: (opts) => triggerSquishBoing(opts),
   triggerSquisherFreeze: (opts) => triggerSquisherFreeze(opts),
diff --git a/player/src/style.css b/player/src/style.css
index 9231a04..4aae02f 100644
--- a/player/src/style.css
+++ b/player/src/style.css
@@ -601,3 +601,19 @@ body.exhibit-hand #hud-dock .dock-btn {
   backdrop-filter: blur(10px);
   box-shadow: 0 0 18px rgba(44, 240, 255, 0.22);
 }
+
+/* Sprint 43: Compact dock layout for OGRE & PRISM Sculpture Garden (5 viewpoints + Make (G)) */
+body.exhibit-ogre_gallery #hud-dock {
+  gap: 4px;
+}
+body.exhibit-ogre_gallery #hud-dock .dock-group {
+  gap: 2px;
+  padding-right: 4px;
+}
+body.exhibit-ogre_gallery #hud-dock .dock-btn {
+  padding: 5px 6px;
+}
+#btn-ogre-make:disabled {
+  opacity: 0.42;
+  cursor: not-allowed;
+}
diff --git a/player/src/visuals/cathedral-of-light.js b/player/src/visuals/cathedral-of-light.js
index cf19014..8eb8c79 100644
--- a/player/src/visuals/cathedral-of-light.js
+++ b/player/src/visuals/cathedral-of-light.js
@@ -112,7 +112,9 @@ export class CathedralOfLightController {
     this.phase = 'idle'; // idle | invocation | resonance | procession | vault | benediction
     this.elapsed = 0;
     this.completedCount = 0;
+    this.disposals = 0;
     this.duplicateDisposals = 0;
+    this.disposedResources = new WeakSet();
     this.toastHidden = false;
 
     // Deduplicated transient GPU ownership
@@ -156,6 +158,17 @@ export class CathedralOfLightController {
   _regM(m) { this.ownedMats.add(m); return m; }
   _regT(t) { this.ownedTexs.add(t); return t; }
 
+  _disposeOnce(resource) {
+    if (!resource?.dispose) return;
+    if (this.disposedResources.has(resource)) {
+      this.duplicateDisposals += 1;
+      return;
+    }
+    this.disposedResources.add(resource);
+    resource.dispose();
+    this.disposals += 1;
+  }
+
   isActive() {
     return this.phase !== 'idle';
   }
@@ -338,8 +351,8 @@ export class CathedralOfLightController {
       this.rimGroup.parent?.remove(this.rimGroup);
       this.rimGroup = null;
     }
-    this.rimGeo?.dispose?.();
-    this.rimMat?.dispose?.();
+    this._disposeOnce(this.rimGeo);
+    this._disposeOnce(this.rimMat);
     this.rimGeo = null;
     this.rimMat = null;
     this.rimMeshes = [];
@@ -887,10 +900,10 @@ export class CathedralOfLightController {
       this.root.parent?.remove(this.root);
       this.root = null;
     }
-    for (const inst of this.ownedInstances) inst.dispose?.();
-    for (const g of this.ownedGeos) g.dispose?.();
-    for (const m of this.ownedMats) m.dispose?.();
-    for (const t of this.ownedTexs) t.dispose?.();
+    for (const inst of this.ownedInstances) this._disposeOnce(inst);
+    for (const g of this.ownedGeos) this._disposeOnce(g);
+    for (const m of this.ownedMats) this._disposeOnce(m);
+    for (const t of this.ownedTexs) this._disposeOnce(t);
     this.ownedInstances.clear();
     this.ownedGeos.clear();
     this.ownedMats.clear();
@@ -966,6 +979,7 @@ export class CathedralOfLightController {
       ownedMats: this.ownedMats.size,
       ownedTexs: this.ownedTexs.size,
       ownedInstances: this.ownedInstances.size,
+      disposals: this.disposals,
       duplicateDisposals: this.duplicateDisposals,
     };
   }

player\src\visuals\cathedral-of-light.js:117:    this.disposedResources = new WeakSet();
player\src\visuals\cathedral-of-light.js:121:    this.ownedGeos = new Set();
player\src\visuals\cathedral-of-light.js:122:    this.ownedMats = new Set();
player\src\visuals\cathedral-of-light.js:123:    this.ownedTexs = new Set();
player\src\visuals\cathedral-of-light.js:124:    this.ownedInstances = new Set();
player\src\visuals\cathedral-of-light.js:157:  _regG(g) { this.ownedGeos.add(g); return g; }
player\src\visuals\cathedral-of-light.js:158:  _regM(m) { this.ownedMats.add(m); return m; }
player\src\visuals\cathedral-of-light.js:159:  _regT(t) { this.ownedTexs.add(t); return t; }
player\src\visuals\cathedral-of-light.js:161:  _disposeOnce(resource) {
player\src\visuals\cathedral-of-light.js:162:    if (!resource?.dispose) return;
player\src\visuals\cathedral-of-light.js:163:    if (this.disposedResources.has(resource)) {
player\src\visuals\cathedral-of-light.js:167:    this.disposedResources.add(resource);
player\src\visuals\cathedral-of-light.js:168:    resource.dispose();
player\src\visuals\cathedral-of-light.js:177:    this.dispose();
player\src\visuals\cathedral-of-light.js:323:    this._disposeRingRims();
player\src\visuals\cathedral-of-light.js:349:  _disposeRingRims() {
player\src\visuals\cathedral-of-light.js:354:    this._disposeOnce(this.rimGeo);
player\src\visuals\cathedral-of-light.js:355:    this._disposeOnce(this.rimMat);
player\src\visuals\cathedral-of-light.js:391:    this._disposeTransient();
player\src\visuals\cathedral-of-light.js:397:    const glowTex = this._regT(makeGlowTex('#ffffff', '#60EEFF'));
player\src\visuals\cathedral-of-light.js:398:    const goldTex = this._regT(makeGlowTex('#FFF5D9', '#FFD88A'));
player\src\visuals\cathedral-of-light.js:423:    const sparkGeo = this._regG(new THREE.OctahedronGeometry(0.016, 1));
player\src\visuals\cathedral-of-light.js:424:    this.sparkMat = this._regM(new THREE.MeshBasicMaterial({
player\src\visuals\cathedral-of-light.js:436:    const fGeo = this._regG(new THREE.BufferGeometry());
player\src\visuals\cathedral-of-light.js:441:    this.filamentMat = this._regM(new THREE.LineBasicMaterial({
player\src\visuals\cathedral-of-light.js:451:    const hGeo = this._regG(new THREE.PlaneGeometry(1.36, 1.36));
player\src\visuals\cathedral-of-light.js:453:    this.floorHaloMat = this._regM(new THREE.MeshBasicMaterial({
player\src\visuals\cathedral-of-light.js:466:    const eGeo = this._regG(new THREE.TorusGeometry(0.15 * 
RING_FULL_SCALE, 0.009, 6, 64));
player\src\visuals\cathedral-of-light.js:476:      const m = this._regM(new THREE.MeshBasicMaterial({
player\src\visuals\cathedral-of-light.js:498:    const leadGeo = this._regG(makeFloorWaveGeo(0.975, 1.000, 72));
player\src\visuals\cathedral-of-light.js:499:    const glowGeo = this._regG(makeFloorWaveGeo(0.895, 1.000, 72));
player\src\visuals\cathedral-of-light.js:501:      const leadMat = this._regM(new THREE.MeshBasicMaterial({
player\src\visuals\cathedral-of-light.js:510:      const glowMat = this._regM(new THREE.MeshBasicMaterial({
player\src\visuals\cathedral-of-light.js:543:    const capGeo = this._regG(new THREE.BufferGeometry());
player\src\visuals\cathedral-of-light.js:546:    const collarGeo = this._regG(new THREE.TorusGeometry(0.218, 0.012, 6, 
28));
player\src\visuals\cathedral-of-light.js:549:    const shaftGeo = this._regG(new THREE.CylinderGeometry(0.214, 0.214, 
2.94, 20, 1, true));
player\src\visuals\cathedral-of-light.js:565:      const spGeo = this._regG(new THREE.TubeGeometry(spCurve, 40, 
0.0085, 5, false));
player\src\visuals\cathedral-of-light.js:566:      const spMat = this._regM(new THREE.MeshBasicMaterial({
player\src\visuals\cathedral-of-light.js:578:      const collarMat = this._regM(new THREE.MeshBasicMaterial({
player\src\visuals\cathedral-of-light.js:590:      const capMat = this._regM(new THREE.LineBasicMaterial({
player\src\visuals\cathedral-of-light.js:601:      const glowMat = this._regM(new THREE.MeshBasicMaterial({
player\src\visuals\cathedral-of-light.js:635:        const tGeo = this._regG(new THREE.TubeGeometry(curve, 16, 0.013, 
5, false));
player\src\visuals\cathedral-of-light.js:636:        const mat = this._regM(new THREE.MeshBasicMaterial({
player\src\visuals\cathedral-of-light.js:655:      const dGeo = this._regG(new THREE.TubeGeometry(curve, 12, 0.0085, 
5, false));
player\src\visuals\cathedral-of-light.js:656:      const mat = this._regM(new THREE.MeshBasicMaterial({
player\src\visuals\cathedral-of-light.js:671:    const jGeo = this._regG(new THREE.OctahedronGeometry(0.065, 0));
player\src\visuals\cathedral-of-light.js:673:      const jm = this._regM(new THREE.MeshBasicMaterial({
player\src\visuals\cathedral-of-light.js:684:      const spMat = this._regM(new THREE.SpriteMaterial({
player\src\visuals\cathedral-of-light.js:737:    const pGeo = this._regG(new THREE.BufferGeometry());
player\src\visuals\cathedral-of-light.js:740:    this.moteMat = this._regM(new THREE.PointsMaterial({
player\src\visuals\cathedral-of-light.js:771:      this._disposeTransient();
player\src\visuals\cathedral-of-light.js:893:    this._disposeTransient();
player\src\visuals\cathedral-of-light.js:898:  _disposeTransient() {
player\src\visuals\cathedral-of-light.js:903:    for (const inst of this.ownedInstances) this._disposeOnce(inst);
player\src\visuals\cathedral-of-light.js:904:    for (const g of this.ownedGeos) this._disposeOnce(g);
player\src\visuals\cathedral-of-light.js:905:    for (const m of this.ownedMats) this._disposeOnce(m);
player\src\visuals\cathedral-of-light.js:906:    for (const t of this.ownedTexs) this._disposeOnce(t);
player\src\visuals\cathedral-of-light.js:907:    this.ownedInstances.clear();
player\src\visuals\cathedral-of-light.js:908:    this.ownedGeos.clear();
player\src\visuals\cathedral-of-light.js:909:    this.ownedMats.clear();
player\src\visuals\cathedral-of-light.js:910:    this.ownedTexs.clear();
player\src\visuals\cathedral-of-light.js:936:  dispose() {
player\src\visuals\cathedral-of-light.js:937:    this._disposeTransient();
player\src\visuals\cathedral-of-light.js:938:    this._disposeRingRims();
player\src\visuals\cathedral-of-light.js:978:      ownedGeos: this.ownedGeos.size,
player\src\visuals\cathedral-of-light.js:979:      ownedMats: this.ownedMats.size,
player\src\visuals\cathedral-of-light.js:980:      ownedTexs: this.ownedTexs.size,
player\src\visuals\cathedral-of-light.js:981:      ownedInstances: this.ownedInstances.size,
player\src\main.js:24:import { SculpturesRememberController } from './visuals/sculptures-remember.js';
player\src\main.js:423:  onStateChange: () => syncCathedralLightBtn(),
player\src\main.js:446:function syncCathedralLightBtn() {
player\src\main.js:461:  syncCathedralLightBtn();
player\src\main.js:467:  syncCathedralLightBtn();
player\src\main.js:471:const sculpturesRemember = new SculpturesRememberController({
player\src\main.js:491:    btn.disabled = !isOgreMakeModeAllowed() && !sculpturesRemember.isActive();
player\src\main.js:492:    btn.classList.toggle('active', sculpturesRemember.isActive());
player\src\main.js:497:  if (sculpturesRemember.isActive()) {
player\src\main.js:502:  const ok = sculpturesRemember.trigger();
player\src\main.js:509:  const ok = sculpturesRemember.cancel(allowed);
player\src\main.js:510:  sculpturesRemember.syncPersistentPolish(allowed);
player\src\main.js:929:function setXRay(enabled) {
player\src\main.js:942:  syncCathedralLightBtn();
player\src\main.js:964:function setEdition(mode, splitActive = false) {
player\src\main.js:1011:  syncCathedralLightBtn();
player\src\main.js:1013:  sculpturesRemember.syncPersistentPolish(isOgreMakeModeAllowed());
player\src\main.js:1079:  sculpturesRemember.dispose();
player\src\main.js:1080:  document.body.classList.remove('exhibit-hand');
player\src\main.js:1081:  document.body.classList.remove('exhibit-ogre_gallery');
player\src\main.js:1183:  document.body.classList.toggle('photo-mode', state.photoMode);
player\src\main.js:1184:  document.body.classList.toggle('photo-mode-clean', chromeFree);
player\src\main.js:1414:    document.body.classList.add('exhibit-hand');
player\src\main.js:1490:      document.body.classList.add('exhibit-ogre_gallery');
player\src\main.js:1491:      sculpturesRemember.bind(bound);
player\src\main.js:1702:  syncCathedralLightBtn();
player\src\main.js:1715:    applyVmToVisuals();
player\src\main.js:5745:  syncCathedralLightBtn();
player\src\main.js:5902:function setTimeLens(active) {
player\src\main.js:5919:  syncCathedralLightBtn();
player\src\main.js:5920:  sculpturesRemember.syncPersistentPolish(isOgreMakeModeAllowed());
player\src\main.js:6113:function applyVmToVisuals() {
player\src\main.js:6665:      applyVmToVisuals();
player\src\main.js:6669:      sculpturesRemember.step(dt, isOgreMakeModeAllowed());
player\src\main.js:6670:      sculpturesRemember.syncTransforms();
player\src\main.js:6691:      syncCathedralLightBtn();
player\src\main.js:7055:  stepSim: (sec) => {
player\src\main.js:7084:        syncCathedralLightBtn();
player\src\main.js:7097:        sculpturesRemember.step(d, isOgreMakeModeAllowed());
player\src\main.js:7103:    if (state.vm) applyVmToVisuals();
player\src\main.js:7104:    if (state.exhibitId === 'ogre_gallery') sculpturesRemember.syncTransforms();
player\src\main.js:7267:    ...sculpturesRemember.getDebugState(),



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git diff -- 
tools/qa/capture_screenshots.py; Get-ChildItem qa_screenshots -Filter *.png | Measure-Object; Get-ChildItem 
exhibits/ogre_gallery/original; Get-Command node,python; Select-String -Path player/src/visuals/edition-binder.js 
-Pattern 'srgb|ogre|dispose|enhancedExtrasGroup'" in D:\zippieland
 succeeded in 288ms:
warning: in the working copy of 'tools/qa/capture_screenshots.py', LF will be replaced by CRLF the next time Git 
touches it
diff --git a/tools/qa/capture_screenshots.py b/tools/qa/capture_screenshots.py
index 5d356c7..4c3b145 100644
--- a/tools/qa/capture_screenshots.py
+++ b/tools/qa/capture_screenshots.py
@@ -6,6 +6,7 @@ zero console/page errors and live simulation invariants, captures all 11 scene
 screenshots into qa_screenshots/, and cleanly tears down the server process tree.
 """
 
+import hashlib
 import json
 import os
 import subprocess
@@ -21,6 +22,33 @@ OUT_DIR = REPO_ROOT / "qa_screenshots"
 PORT = 4179
 URL = f"http://127.0.0.1:{PORT}"
 
+# Carryover A (Astra #42/#42b): Pinned SHA-256 archival baselines (never overwritten by QA)
+ARCHIVAL_SHA256 = {
+    "11_ogre_gallery.png": "ec94337f1f01c57302fa9abcffb9ae6ea236ff4042e4aa9fe8b0263cdde4e506",
+    "12_virtual_hand_1992.png": "c2789474448b59858d0d8720a9ed39b09326aa08df19ff3244a6d074f306124d",
+    "14_castle_1997.png": "9a6fc45e8a7589e7dc9a702f46621134193d2e4d27ced8f5c5df8d3bd2b603b4",
+    "15_temple_orb_1997.png": "439bb093641d6e89f012db2071888a1c0a10764b95dc582919ca43a774406244",
+    "15b_temple_remembers.png": "7511f8cd92beda0f9c4a464d2da7026cafc8db91e7c36f6ef29bed0b6a8caaa3",
+    "19_castle_aurora_night.png": "3a64e5441ffb9060d34e5d5c68e0d3600c987213933d79e073150d8a38e7eb45",
+}
+
+
+def verify_archival_hashes(stage: str) -> tuple[bool, dict]:
+    results = {}
+    all_ok = True
+    for name, expected in ARCHIVAL_SHA256.items():
+        path = OUT_DIR / name
+        if not path.exists():
+            results[name] = {"expected": expected, "actual": None, "ok": False, "stage": stage}
+            all_ok = False
+            continue
+        actual = hashlib.sha256(path.read_bytes()).hexdigest()
+        ok = actual == expected
+        results[name] = {"expected": expected, "actual": actual, "ok": ok, "stage": stage}
+        if not ok:
+            all_ok = False
+    return all_ok, results
+
 
 def wait_for_server(url: str, timeout: float = 25.0) -> None:
     deadline = time.time() + timeout
@@ -68,6 +96,11 @@ def wait_frames(page, count: int = 8) -> None:
 
 def main() -> int:
     OUT_DIR.mkdir(parents=True, exist_ok=True)
+    pre_ok, pre_hashes = verify_archival_hashes("pre")
+    if not pre_ok:
+        print(f"FAIL: Pre-run archival SHA-256 check failed: {json.dumps(pre_hashes, indent=2)}")
+        return 1
+    print("Verified 6/6 archival PNG SHA-256 baselines (pre-run).")
     server_cmd = ["npm.cmd", "--prefix", str(REPO_ROOT / "player"), "run", "dev", "--", "--port", str(PORT), 
"--strictPort"]
     if os.name != "nt":
         server_cmd[0] = "npm"
@@ -576,24 +609,242 @@ def main() -> int:
             print("Captured 10b_room_hall_desk.png")
 
             # 11. OGRE 5.0 & PRISM Classical Sculpture Garden (+ Domestic VR Cabinet!)
+            # Archival baseline protected via pinned SHA-256 (never overwritten).
             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('ogre_gallery', { edition: 'enhanced', viewpoint: 
0 })")
             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'ogre_gallery' && 
window.__ZIPPIELAND__.getState().vmTicks > 0")
             page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.0)")
             wait_frames(page, 10)
-            page.screenshot(path=str(OUT_DIR / "11_ogre_gallery.png"))
-            print("Captured 11_ogre_gallery.png")
+            print("Verified existing archival baseline 11_ogre_gallery.png (write path removed)")
+
+            # 11b-11d. SPRINT 43: 1992-94 OGRE & PRISM — "THE SCULPTURES REMEMBER THEIR MAKING" (0 cr, zero AI 
meshes!)
+            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
+            # Deterministic VM-only control run across identical timestamps (without triggering Make)
+            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('ogre_gallery', { edition: 'enhanced', viewpoint: 
0 })")
+            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'ogre_gallery'")
+            ctrl_quats = {}
+            ctrl_quats["t0"] = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()?.turntableQuats ?? []")
+            for key, dt_s in [("2.20", 2.20), ("4.30", 2.10), ("6.35", 2.05), ("8.65", 2.30), ("10.55", 1.90), 
("12.90", 2.35)]:
+                page.evaluate(f"() => window.__ZIPPIELAND__.stepSim({dt_s})")
+                ctrl_quats[key] = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()?.turntableQuats ?? 
[]")
+
+            def _max_quat_list_diff(qa, qb):
+                if not qa or not qb or len(qa) != len(qb):
+                    return 99.0
+                worst = 0.0
+                for a, b in zip(qa, qb):
+                    dot = abs(sum(x * y for x, y in zip(a, b)))
+                    worst = max(worst, 1.0 - min(1.0, dot))
+                return round(worst, 7)
+
+            # Fresh exhibit entry for Sprint 43 playback & isolation checks
+            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('ogre_gallery', { edition: 'enhanced', viewpoint: 
0 })")
+            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'ogre_gallery'")
+            og_dock_enh = page.evaluate("""() => {
+                const dock = document.getElementById('hud-dock');
+                const vps = document.querySelectorAll('[data-vp-index]').length;
+                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: 
dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0, vps };
+            }""")
+            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
+            og_orig_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerOgreMake()")
+            og_orig_dis = page.evaluate("() => Boolean(document.getElementById('btn-ogre-make')?.disabled)")
+            og_dock_orig = page.evaluate("""() => {
+                const dock = document.getElementById('hud-dock');
+                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: 
dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
+            }""")
+            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
+            og_split_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerOgreMake()")
+            og_split_dis = page.evaluate("() => Boolean(document.getElementById('btn-ogre-make')?.disabled)")
+            og_dock_split = page.evaluate("""() => {
+                const dock = document.getElementById('hud-dock');
+                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: 
dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
+            }""")
+            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); 
window.__ZIPPIELAND__.setTimeLens(true); }")
+            og_tl_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerOgreMake()")
+            og_tl_dis = page.evaluate("() => Boolean(document.getElementById('btn-ogre-make')?.disabled)")
+            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); }")
+            og_xray_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerOgreMake()")
+            og_xray_dis = page.evaluate("() => Boolean(document.getElementById('btn-ogre-make')?.disabled)")
+            page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")
+
+            og_chimes_before = page.evaluate("() => window.__ZIPPIELAND__.getChimeStarts()")
+            page.keyboard.press("g")
+            og_dock_active = page.evaluate("""() => {
+                const dock = document.getElementById('hud-dock');
+                const btn = document.getElementById('btn-ogre-make');
+                return { vrRight: document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: 
dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0, active: Boolean(btn?.classList.contains('active')) };
+            }""")
+
+            # 11b. PRISM Colonnade Survey @ 2.20s (vp 4)
+            page.click('[data-vp-index="4"]')
+            page.wait_for_timeout(150)
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.20)")
+            og_220 = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")
+            wait_frames(page, 2)
+            page.screenshot(path=str(OUT_DIR / "11b_ogre_prism_survey.png"))
+            print("Captured 11b_ogre_prism_survey.png")
+
+            # Assert pure Vertices @ 4.30s (no extra PNG)
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.10)")
+            og_430 = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")
+
+            # 11c. Sci-Fi Wing Living Wireframe @ 6.35s (vp 2)
+            page.click('[data-vp-index="2"]')
+            page.wait_for_timeout(150)
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.05)")
+            og_635 = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")
+            wait_frames(page, 2)
+            page.screenshot(path=str(OUT_DIR / "11c_ogre_living_wireframe.png"))
+            print("Captured 11c_ogre_living_wireframe.png")
+
+            # Assert peak Faces @ 8.65s (no extra PNG)
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.30)")
+            og_865 = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")
+
+            # 11d. Sculpture Courtyard Golden Exhibition @ 10.55s (vp 0)
+            page.click('[data-vp-index="0"]')
+            page.wait_for_timeout(150)
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.90)")
+            og_1055 = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")
+            wait_frames(page, 2)
+            page.screenshot(path=str(OUT_DIR / "11d_ogre_golden_exhibition.png"))
+            print("Captured 11d_ogre_golden_exhibition.png")
+
+            # Completion @ 12.90s
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.35)")
+            og_done = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")
+            og_chimes_after = page.evaluate("() => window.__ZIPPIELAND__.getChimeStarts()")
+
+            # Quat parity against deterministic VM-only control run & advance check
+            og_quat_diffs = {
+                "2.20": _max_quat_list_diff(og_220.get("turntableQuats"), ctrl_quats["2.20"]),
+                "4.30": _max_quat_list_diff(og_430.get("turntableQuats"), ctrl_quats["4.30"]),
+                "6.35": _max_quat_list_diff(og_635.get("turntableQuats"), ctrl_quats["6.35"]),
+                "8.65": _max_quat_list_diff(og_865.get("turntableQuats"), ctrl_quats["8.65"]),
+                "10.55": _max_quat_list_diff(og_1055.get("turntableQuats"), ctrl_quats["10.55"]),
+                "12.90": _max_quat_list_diff(og_done.get("turntableQuats"), ctrl_quats["12.90"]),
+            }
+            og_advanced_count = sum(
+                1 for a, b in zip(ctrl_quats["t0"], og_done.get("turntableQuats", []))
+                if (1.0 - min(1.0, abs(sum(x * y for x, y in zip(a, b))))) > 1e-4
+            )
+
+            # Persistent polish hides synchronously in all 4 incompatible modes and returns on Enhanced
+            og_polish_modes = {}
+            for lbl, js in [
+                ("orig", "window.__ZIPPIELAND__.setEdition('original', false)"),
+                ("split", "window.__ZIPPIELAND__.setEdition('enhanced', true)"),
+                ("timelens", "window.__ZIPPIELAND__.setTimeLens(true)"),
+                ("xray", "window.__ZIPPIELAND__.setXRay(true)"),
+            ]:
+                page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); 
window.__ZIPPIELAND__.setXRay(false); window.__ZIPPIELAND__.setEdition('enhanced', false); }")
+                page.evaluate(f"() => {{ {js}; }}")
+                og_polish_modes[lbl] = page.evaluate("() => 
Boolean(window.__ZIPPIELAND__.getOgreMakeState()?.polishVisible)")
+            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(false); 
window.__ZIPPIELAND__.setEdition('enhanced', false); }")
+            og_polish_restored = page.evaluate("() => 
Boolean(window.__ZIPPIELAND__.getOgreMakeState()?.polishVisible)")
+
+            # Real dock button toggle + mode interruptions
+            page.click('#btn-ogre-make')
+            og_btn_phase = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()?.phase")
+            page.click('#btn-ogre-make')
+            og_btn_cancel = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()?.phase")
+            og_interrupts = {}
+            for lbl, js in [
+                ("orig", "window.__ZIPPIELAND__.setEdition('original', false)"),
+                ("split", "window.__ZIPPIELAND__.setEdition('enhanced', true)"),
+                ("timelens", "window.__ZIPPIELAND__.setTimeLens(true)"),
+                ("xray", "window.__ZIPPIELAND__.setXRay(true)"),
+            ]:
+                page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); 
window.__ZIPPIELAND__.setXRay(false); window.__ZIPPIELAND__.setEdition('enhanced', false); 
window.__ZIPPIELAND__.triggerOgreMake(); window.__ZIPPIELAND__.stepSim(1.5); }")
+                page.evaluate(f"() => {{ {js}; }}")
+                si = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")
+                og_interrupts[lbl] = bool(si and si.get("phase") == "idle" and si.get("rootPresent") is False)
+            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(false); 
window.__ZIPPIELAND__.setEdition('enhanced', false); }")
+
+            # 10-cycle rendered stress test alternating completion & cancellation
+            wait_frames(page, 2)
+            og_mem_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
+            page.evaluate("""async () => {
+                const z = window.__ZIPPIELAND__;
+                for (let c = 0; c < 10; c++) {
+                    z.triggerOgreMake();
+                    if (c % 2 === 0) {
+                        z.stepSim(6.35); await new Promise((r) => requestAnimationFrame(() => 
requestAnimationFrame(r)));
+                        z.stepSim(4.20); await new Promise((r) => requestAnimationFrame(() => 
requestAnimationFrame(r)));
+                        z.stepSim(2.35);
+                    } else {
+                        z.stepSim(5.20); await new Promise((r) => requestAnimationFrame(() => 
requestAnimationFrame(r)));
+                        z.cancelOgreMake();
+                    }
+                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
+                }
+            }""")
+            wait_frames(page, 2)
+            og_stress = page.evaluate("() => window.__ZIPPIELAND__.getOgreMakeState()")
+            og_mem_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
+            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")
+
+            og_state_compact = {
+                "dock_enh": og_dock_enh,
+                "dock_orig": og_dock_orig,
+                "dock_split": og_dock_split,
+                "dock_active": og_dock_active,
+                "rejs": [og_orig_rej, og_split_rej, og_tl_rej, og_xray_rej],
+                "dis": [og_orig_dis, og_split_dis, og_tl_dis, og_xray_dis],
+                "p220": {k: v for k, v in og_220.items() if k != "turntableQuats"},
+                "p430": {k: v for k, v in og_430.items() if k != "turntableQuats"},
+                "p635": {k: v for k, v in og_635.items() if k != "turntableQuats"},
+                "p865": {k: v for k, v in og_865.items() if k != "turntableQuats"},
+                "p1055": {k: v for k, v in og_1055.items() if k != "turntableQuats"},
+                "done": {k: v for k, v in og_done.items() if k != "turntableQuats"},
+                "quat_diffs": og_quat_diffs,
+                "advanced_count": og_advanced_count,
+                "chimes_delta": og_chimes_after - og_chimes_before,
+                "polish_modes": og_polish_modes,
+                "polish_restored": og_polish_restored,
+                "btn_phase": og_btn_phase,
+                "btn_cancel": og_btn_cancel,
+                "interrupts": og_interrupts,
+                "mem_base": og_mem_base,
+                "mem_after": og_mem_after,
+                "stress_10": {k: v for k, v in og_stress.items() if k != "turntableQuats"},
+            }
+            assertions["ogre_make_state"] = og_state_compact
+            assertions["ogre_make_proven"] = bool(
+                og_dock_enh["vrRight"] <= 1438 and og_dock_enh["scrollW"] == og_dock_enh["clientW"] and 
og_dock_enh["vps"] == 5
+                and og_dock_orig["vrRight"] <= 1438 and og_dock_orig["scrollW"] == og_dock_orig["clientW"]
+                and og_dock_split["vrRight"] <= 1438 and og_dock_split["scrollW"] == og_dock_split["clientW"]
+                and og_dock_active["vrRight"] <= 1438 and og_dock_active["scrollW"] == og_dock_active["clientW"] and 
og_dock_active["active"] is True
+                and not any([og_orig_rej, og_split_rej, og_tl_rej, og_xray_rej])
+                and all([og_orig_dis, og_split_dis, og_tl_dis, og_xray_dis])
+                and og_220.get("meshCount") == 63 and og_220.get("totalVerts") == 11076 and og_220.get("totalTris") 
== 3764
+                and og_220.get("sculptureCount") == 16 and og_220.get("scMeshes") == 39
+                and og_220.get("pointCount") == 1821 and og_220.get("edgeCount") == 4671 and og_220.get("faceCount") 
== 3092
+                and og_220.get("columnCount") == 6 and og_220.get("hasLintel") is True and og_220.get("plinthCount") 
== 16
+                and og_220.get("phase") == "survey" and og_220.get("activeColumns") == 6 and og_220.get("maxSyncErr", 
99) <= 0.0001
+                and og_430.get("phase") == "vertices" and og_430.get("visiblePoints") == 1821 and 
og_430.get("visibleEdges") == 0 and og_430.get("visibleFaces") == 0 and og_430.get("maxSyncErr", 99) <= 0.0001
+                and og_635.get("phase") == "edges" and og_635.get("visibleEdges") == 4671 and 
og_635.get("visiblePoints") == 1821 and og_635.get("visibleFaces") == 0 and og_635.get("maxSyncErr", 99) <= 0.0001
+                and og_865.get("phase") == "faces" and og_865.get("visibleFaces") == 3092 and 
og_865.get("maxSyncErr", 99) <= 0.0001
+                and og_1055.get("phase") == "exhibition" and og_1055.get("activePlinths") == 16 and 
og_1055.get("visibleFaces", 0) > 0 and og_1055.get("maxSyncErr", 99) <= 0.0001
+                and og_done.get("phase") == "idle" and og_done.get("completedCount") == 1 and 
og_done.get("polishUnlocked") is True and og_done.get("polishVisible") is True
+                and og_done.get("rootPresent") is False and og_done.get("ownedGeos") == 0 and 
og_done.get("ownedMats") == 0 and og_done.get("ownedTexs") == 0 and og_done.get("ownedInstances") == 0
+                and og_done.get("duplicateDisposals") == 0 and og_done.get("disposals", 0) > 0
+                and all(v <= 1e-5 for v in og_quat_diffs.values()) and og_advanced_count == 16
+                and og_chimes_after == og_chimes_before
+                and not any(og_polish_modes.values()) and og_polish_restored is True
+                and og_btn_phase == "survey" and og_btn_cancel == "idle"
+                and all(og_interrupts.values())
+                and og_stress.get("ownedGeos") == 0 and og_stress.get("ownedMats") == 0 and 
og_stress.get("ownedTexs") == 0 and og_stress.get("ownedInstances") == 0
+                and og_stress.get("duplicateDisposals") == 0
+                and og_mem_after["geometries"] == og_mem_base["geometries"]
+                and og_mem_after["textures"] == og_mem_base["textures"]
+            )
 
             # 12. 1992 Virtual Hand (HANDSM.FIG, Dave Stampe) — preserve committed baseline byte-for-byte (40B)!
             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', viewpoint: 0 })")
             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'hand'")
             page.evaluate("() => { window.__ZIPPIELAND__.setHandPose('peace'); window.__ZIPPIELAND__.stepSim(1.2); }")
             wait_frames(page, 10)
-            p12_path = OUT_DIR / "12_virtual_hand_1992.png"
-            if not p12_path.exists():
-                page.screenshot(path=str(p12_path))
-                print("Captured 12_virtual_hand_1992.png")
-            else:
-                print("Preserved existing archival baseline 12_virtual_hand_1992.png")
+            print("Verified existing archival baseline 12_virtual_hand_1992.png (write path removed)")
 
             # 12b-12d. MILESTONE SPRINT 40: 1992 VIRTUAL HAND — "THE FIRST TOUCH" (0 cr, zero AI meshes!)
             page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
@@ -1016,12 +1267,7 @@ def main() -> int:
             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('castle', { edition: 'enhanced', viewpoint: 0 })")
             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'castle'")
             wait_frames(page, 10)
-            p14_path = OUT_DIR / "14_castle_1997.png"
-            if not p14_path.exists():
-                page.screenshot(path=str(p14_path))
-                print("Captured 14_castle_1997.png")
-            else:
-                print("Preserved existing archival baseline 14_castle_1997.png")
+            print("Verified existing archival baseline 14_castle_1997.png (write path removed)")
 
             # 14b-14d. SPRINT 41: 1997 FAIRY-TALE CASTLE — "THE KINGDOM DRAWS ITSELF" (0 cr, zero AI meshes!)
             page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
@@ -1214,12 +1460,7 @@ def main() -> int:
             assertions["temple_orig_ring_emissives"] = orig_rings_em
             assertions["temple_orig_rings_emissive"] = bool(len(orig_rings_em) == 4 and all(e[2] > 0.5 for e in 
orig_rings_em))
             cl_rim_active_count = page.evaluate("() => 
window.__ZIPPIELAND__.getCathedralLightState()?.rimVisibleCount ?? 0")
-            p15_path = OUT_DIR / "15_temple_orb_1997.png"
-            if not p15_path.exists():
-                page.screenshot(path=str(p15_path))
-                print("Captured 15_temple_orb_1997.png")
-            else:
-                print("Preserved existing archival baseline 15_temple_orb_1997.png")
+            print("Verified existing archival baseline 15_temple_orb_1997.png (write path removed)")
 
             # 15b. THE TEMPLE REMEMBERS — return-visit recognition (column ripple, eye alignment, heartbeat!)
             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('temple', { edition: 'enhanced', viewpoint: 0 })")
@@ -1241,12 +1482,7 @@ def main() -> int:
                 and tw.get("bannerOpacity", 0) > 0.85
             )
             assertions["temple_welcome_orig_untouched"] = bool(tw and tw.get("origOrbScale", 99) < 0.05)
-            p15b_path = OUT_DIR / "15b_temple_remembers.png"
-            if not p15b_path.exists():
-                page.screenshot(path=str(p15b_path))
-                print("Captured 15b_temple_remembers.png")
-            else:
-                print("Preserved existing archival baseline 15b_temple_remembers.png")
+            print("Verified existing archival baseline 15b_temple_remembers.png (write path removed)")
             page.evaluate("() => { for (let i = 0; i < 40; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
             tw_end = page.evaluate("() => window.__ZIPPIELAND__.getTempleWelcomeState()")
             assertions["temple_welcome_end_state"] = tw_end
@@ -1420,6 +1656,58 @@ def main() -> int:
                 and cl_mem_stress_after["textures"] == cl_mem_stress_base["textures"]
             )
 
+            # Carryover B (Astra #42/#42b): Explicit Temple Ritual interruption & pending-welcome regressions
+            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
+            page.evaluate("() => { window.__ZIPPIELAND__.triggerCathedralLight(); window.__ZIPPIELAND__.stepSim(1.5); 
}")
+            tr_partial = page.evaluate("() => window.__ZIPPIELAND__.chargeTempleRitual(0.2)")
+            tr_after_partial = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
+            tr_btn_disabled_partial = page.evaluate("() => 
Boolean(document.getElementById('btn-temple-light')?.disabled)")
+            tr_rej_partial = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
+            tr_full = page.evaluate("() => window.__ZIPPIELAND__.chargeTempleRitual(1.5)")
+            tr_after_full = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
+
+            # Pending welcome (orb_keeper already stamped): manual clock BEFORE enterExhibit('temple')
+            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('temple', { edition: 'enhanced', viewpoint: 0 })")
+            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'temple' && 
window.__ZIPPIELAND__.getTempleWelcomeState()?.knowsVisitor === true")
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.10)")
+            tw_pend = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
+            tw_pend_btn_dis = page.evaluate("() => Boolean(document.getElementById('btn-temple-light')?.disabled)")
+            tw_pend_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.35)")
+            tw_act = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
+            tw_act_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(6.50)")
+            tw_rec_state = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
+            tw_rec_ok = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
+            page.evaluate("() => { window.__ZIPPIELAND__.cancelCathedralLight(); 
window.__ZIPPIELAND__.setQaManualClock(false); }")
+
+            assertions["temple_regression_state"] = {
+                "tr_partial": tr_partial,
+                "tr_after_partial": tr_after_partial,
+                "tr_btn_disabled_partial": tr_btn_disabled_partial,
+                "tr_rej_partial": tr_rej_partial,
+                "tr_full": tr_full,
+                "tr_after_full": tr_after_full,
+                "tw_pend": tw_pend,
+                "tw_pend_btn_dis": tw_pend_btn_dis,
+                "tw_pend_rej": tw_pend_rej,
+                "tw_act": tw_act,
+                "tw_act_rej": tw_act_rej,
+                "tw_rec_state": tw_rec_state,
+                "tw_rec_ok": tw_rec_ok,
+            }
+            assertions["temple_regression_proven"] = bool(
+                tr_partial and tr_partial.get("charge", 0) > 0
+                and tr_after_partial and tr_after_partial.get("phase") == "idle" and 
tr_after_partial.get("rootPresent") is False
+                and tr_btn_disabled_partial is True and tr_rej_partial is False
+                and tr_full and tr_full.get("orbActive") is True
+                and tr_after_full and tr_after_full.get("phase") == "idle"
+                and tw_pend and tw_pend.get("welcomePending") is True and tw_pend_btn_dis is True and tw_pend_rej is 
False
+                and tw_act and tw_act.get("welcomeActive") is True and tw_act_rej is False
+                and tw_rec_state and tw_rec_state.get("welcomeActive") is False and 
tw_rec_state.get("welcomePending") is False
+                and tw_rec_ok is True
+            )
+
             # 16. 1997 The Stairway (stairwy.wrl — 2nd Festival Hub, Stairway of Secrets Six Seals!)
             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('stairway', { edition: 'enhanced', viewpoint: 0 
})")
             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'stairway'")
@@ -1855,12 +2143,7 @@ def main() -> int:
             page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setCastleMood(2); 
window.__ZIPPIELAND__.stepSim(1.0); }")
             wait_frames(page, 8)
             assertions["castle_aurora_captured"] = True
-            p19_path = OUT_DIR / "19_castle_aurora_night.png"
-            if not p19_path.exists():
-                page.screenshot(path=str(p19_path))
-                print("Captured 19_castle_aurora_night.png")
-            else:
-                print("Preserved existing archival baseline 19_castle_aurora_night.png")
+            print("Verified existing archival baseline 19_castle_aurora_night.png (write path removed)")
 
             # 20. THE MUSEUM IN THE GAP — Complete Triptych + "The Breath Between"!
             page.evaluate("() => window.__ZIPPIELAND__.enterGapChamber()")
@@ -2734,6 +3017,10 @@ def main() -> int:
     finally:
         kill_proc_tree(proc)
 
+    post_ok, post_hashes = verify_archival_hashes("post")
+    assertions["archival_sha256"] = post_hashes
+    assertions["archival_hashes_ok"] = bool(pre_ok and post_ok)
+
     report = {
         "console_errors": console_errors,
         "page_errors": page_errors,
@@ -2924,6 +3211,15 @@ def main() -> int:
     if not assertions.get("cathedral_light_proven"):
         print(f"FAIL: Sprint 42 Cathedral of Light failed: {assertions.get('cathedral_light_state')}")
         failed = True
+    if not assertions.get("temple_regression_proven"):
+        print(f"FAIL: Carryover B Temple Ritual/pending-welcome regression failed: 
{assertions.get('temple_regression_state')}")
+        failed = True
+    if not assertions.get("ogre_make_proven"):
+        print(f"FAIL: Sprint 43 OGRE Make failed: {assertions.get('ogre_make_state')}")
+        failed = True
+    if not assertions.get("archival_hashes_ok"):
+        print(f"FAIL: Carryover A Archival SHA-256 verification failed: {assertions.get('archival_sha256')}")
+        failed = True
     if not assertions.get("gap_high_five_proven"):
         print(f"FAIL: High Five Across Time failed: pair={assertions.get('gap_high_five_pair')} 
state={assertions.get('gap_high_five_state')}")
         failed = True


Count    : 81
Average  : 
Sum      : 
Maximum  : 
Minimum  : 
Property : 

LastWriteTime : 12/28/2026 6:57:47 AM
Length        : 331236
Name          : scene.glb

Path               : C:\Program Files\nodejs\node.exe
Extension          : .exe
Definition         : C:\Program Files\nodejs\node.exe
Source             : C:\Program Files\nodejs\node.exe
Version            : 25.9.0.0
Visibility         : Public
OutputType         : {System.String}
Name               : node.exe
CommandType        : Application
ModuleName         : 
Module             : 
RemotingCapability : PowerShell
Parameters         : 
ParameterSets      : 
HelpUri            : 
FileVersionInfo    : File:             C:\Program Files\nodejs\node.exe
                     InternalName:     node
                     OriginalFilename: node.exe
                     FileVersion:      25.9.0
                     FileDescription:  Node.js JavaScript Runtime
                     Product:          Node.js
                     ProductVersion:   25.9.0
                     Debug:            False
                     Patched:          False
                     PreRelease:       False
                     PrivateBuild:     False
                     SpecialBuild:     False
                     Language:         English (United States)
                     

Path               : C:\Users\jeffr\AppData\Local\Programs\Python\Python310\python.exe
Extension          : .exe
Definition         : C:\Users\jeffr\AppData\Local\Programs\Python\Python310\python.exe
Source             : C:\Users\jeffr\AppData\Local\Programs\Python\Python310\python.exe
Version            : 3.10.11150.1013
Visibility         : Public
OutputType         : {System.String}
Name               : python.exe
CommandType        : Application
ModuleName         : 
Module             : 
RemotingCapability : PowerShell
Parameters         : 
ParameterSets      : 
HelpUri            : 
FileVersionInfo    : File:             C:\Users\jeffr\AppData\Local\Programs\Python\Python310\python.exe
                     InternalName:     Python Console
                     OriginalFilename: python.exe
                     FileVersion:      3.10.11
                     FileDescription:  Python
                     Product:          Python
                     ProductVersion:   3.10.11
                     Debug:            False
                     Patched:          False
                     PreRelease:       False
                     PrivateBuild:     False
                     SpecialBuild:     False
                     Language:         Language Neutral
                     

IgnoreCase : True
LineNumber : 326
Line       :   // REND386 exhibits (SCUBA, Figures, Car Ride, Room, OGRE/PRISM Gallery)
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 340
Line       :   } else if (exhibitId === 'ogre_gallery' && fLower.includes('prism')) {
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 380
Line       :   if (exhibitId === 'ogre_gallery' && fLower.includes('prism')) {
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 561
Line       :     exhibitId === 'ogre_gallery' ? 'monolith' : 'studio';
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 697
Line       :   const enhancedExtrasGroup = new THREE.Group();
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 698
Line       :   enhancedExtrasGroup.name = `${exhibitId}_EnhancedExtras`;
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 708
Line       :     enhancedExtrasGroup.add(skyDome.mesh);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 712
Line       :     enhancedExtrasGroup.add(fxRefs.oceanSurface.mesh);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 714
Line       :     enhancedExtrasGroup.add(lightShafts.group);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 716
Line       :     enhancedExtrasGroup.add(microBubbles.points);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 731
Line       :     enhancedExtrasGroup.add(sonarRing);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 736
Line       :     enhancedExtrasGroup.add(carSky.mesh);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 754
Line       :     enhancedExtrasGroup.add(grass);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 755
Line       :   } else if (exhibitId === 'ogre_gallery' || exhibitId === 'castle') {
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 759
Line       :     enhancedExtrasGroup.add(gardenSky.mesh);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 787
Line       :         enhancedExtrasGroup.add(dm);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 796
Line       :       enhancedExtrasGroup.add(doorGlow);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 828
Line       :       enhancedExtrasGroup.add(haloSprite);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 834
Line       :     enhancedExtrasGroup.add(ritualLight);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 886
Line       :     enhancedExtrasGroup.add(sSky);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 921
Line       :     const sealOrder = ['temple', 'ogre_gallery', 'castle', 'monolith', 'slabs', 'figures'];
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 960
Line       :       enhancedExtrasGroup.add(sg);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 987
Line       :     bTex.colorSpace = THREE.SRGBColorSpace;
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 999
Line       :     enhancedExtrasGroup.add(bMesh);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1045
Line       :     enhancedExtrasGroup.add(floor);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1056
Line       :     enhancedExtrasGroup.add(ring);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1065
Line       :     enhancedExtrasGroup.add(stage);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1081
Line       :     enhancedExtrasGroup.add(plinth);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1088
Line       :     enhancedExtrasGroup.add(ring);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1100
Line       :     enhancedExtrasGroup.add(gridFloor);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1136
Line       :     enhancedExtrasGroup.add(sqDome);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1152
Line       :     enhancedExtrasGroup.add(stage);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1162
Line       :     enhancedExtrasGroup.add(ring);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1191
Line       :       enhancedExtrasGroup.add(m);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1207
Line       :     enhancedExtrasGroup.add(bar);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1215
Line       :     bdTex.colorSpace = THREE.SRGBColorSpace;
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1226
Line       :     enhancedExtrasGroup.add(bdMesh);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1284
Line       :     enhancedExtrasGroup.add(floor);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1288
Line       :     enhancedExtrasGroup.add(redGlow);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1291
Line       :     enhancedExtrasGroup.add(blueGlow);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1294
Line       :     enhancedExtrasGroup.add(magGlow);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1306
Line       :     enhancedExtrasGroup,
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1361
Line       :         enhancedExtrasGroup.visible = true;
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1366
Line       :         setGroupClipping(enhancedExtrasGroup, enhancedClipPlane);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1371
Line       :         enhancedExtrasGroup.visible = false;
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1379
Line       :         enhancedExtrasGroup.visible = true;
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1382
Line       :         setGroupClipping(enhancedExtrasGroup, null);
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1408
Line       :     dispose() {
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}

IgnoreCase : True
LineNumber : 1409
Line       :       envMap.dispose();
Filename   : edition-binder.js
Path       : D:\zippieland\player\src\visuals\edition-binder.js
Pattern    : srgb|ogre|dispose|enhancedExtrasGroup
Context    : 
Matches    : {0}




exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$q=Get-Content -Encoding UTF8 
tools/qa/capture_screenshots.py; $q[817..850]; Select-String tools/qa/capture_screenshots.py -Pattern 
'"'archival|temp.*regress|pending_welcome|reg_ritual|11_ogre|12_virtual|14_castle|15_temple|15b_temple|19_castle' | 
ForEach-Object {\""'$($_.LineNumber) $($_.Line)"}; $r=Get-Content -Raw -Encoding UTF8 qa_screenshots/qa_report.json| 
ConvertFrom-Json; $r.PSObject.Properties.Name; $r.assertions | Select-Object *ogre*,*regress*,*archival* | 
ConvertTo-Json -Depth 6; Get-ChildItem exhibits/ogre_gallery -Name' in D:\zippieland
 succeeded in 274ms:
                and all([og_orig_dis, og_split_dis, og_tl_dis, og_xray_dis])
                and og_220.get("meshCount") == 63 and og_220.get("totalVerts") == 11076 and og_220.get("totalTris") == 
3764
                and og_220.get("sculptureCount") == 16 and og_220.get("scMeshes") == 39
                and og_220.get("pointCount") == 1821 and og_220.get("edgeCount") == 4671 and og_220.get("faceCount") 
== 3092
                and og_220.get("columnCount") == 6 and og_220.get("hasLintel") is True and og_220.get("plinthCount") 
== 16
                and og_220.get("phase") == "survey" and og_220.get("activeColumns") == 6 and og_220.get("maxSyncErr", 
99) <= 0.0001
                and og_430.get("phase") == "vertices" and og_430.get("visiblePoints") == 1821 and 
og_430.get("visibleEdges") == 0 and og_430.get("visibleFaces") == 0 and og_430.get("maxSyncErr", 99) <= 0.0001
                and og_635.get("phase") == "edges" and og_635.get("visibleEdges") == 4671 and 
og_635.get("visiblePoints") == 1821 and og_635.get("visibleFaces") == 0 and og_635.get("maxSyncErr", 99) <= 0.0001
                and og_865.get("phase") == "faces" and og_865.get("visibleFaces") == 3092 and og_865.get("maxSyncErr", 
99) <= 0.0001
                and og_1055.get("phase") == "exhibition" and og_1055.get("activePlinths") == 16 and 
og_1055.get("visibleFaces", 0) > 0 and og_1055.get("maxSyncErr", 99) <= 0.0001
                and og_done.get("phase") == "idle" and og_done.get("completedCount") == 1 and 
og_done.get("polishUnlocked") is True and og_done.get("polishVisible") is True
                and og_done.get("rootPresent") is False and og_done.get("ownedGeos") == 0 and og_done.get("ownedMats") 
== 0 and og_done.get("ownedTexs") == 0 and og_done.get("ownedInstances") == 0
                and og_done.get("duplicateDisposals") == 0 and og_done.get("disposals", 0) > 0
                and all(v <= 1e-5 for v in og_quat_diffs.values()) and og_advanced_count == 16
                and og_chimes_after == og_chimes_before
                and not any(og_polish_modes.values()) and og_polish_restored is True
                and og_btn_phase == "survey" and og_btn_cancel == "idle"
                and all(og_interrupts.values())
                and og_stress.get("ownedGeos") == 0 and og_stress.get("ownedMats") == 0 and og_stress.get("ownedTexs") 
== 0 and og_stress.get("ownedInstances") == 0
                and og_stress.get("duplicateDisposals") == 0
                and og_mem_after["geometries"] == og_mem_base["geometries"]
                and og_mem_after["textures"] == og_mem_base["textures"]
            )

            # 12. 1992 Virtual Hand (HANDSM.FIG, Dave Stampe) - preserve committed baseline byte-for-byte (40B)!
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'hand'")
            page.evaluate("() => { window.__ZIPPIELAND__.setHandPose('peace'); window.__ZIPPIELAND__.stepSim(1.2); }")
            wait_frames(page, 10)
            print("Verified existing archival baseline 12_virtual_hand_1992.png (write path removed)")

            # 12b-12d. MILESTONE SPRINT 40: 1992 VIRTUAL HAND - "THE FIRST TOUCH" (0 cr, zero AI meshes!)
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
25 # Carryover A (Astra #42/#42b): Pinned SHA-256 archival baselines (never overwritten by QA)
26 ARCHIVAL_SHA256 = {
27     "11_ogre_gallery.png": "ec94337f1f01c57302fa9abcffb9ae6ea236ff4042e4aa9fe8b0263cdde4e506",
28     "12_virtual_hand_1992.png": "c2789474448b59858d0d8720a9ed39b09326aa08df19ff3244a6d074f306124d",
29     "14_castle_1997.png": "9a6fc45e8a7589e7dc9a702f46621134193d2e4d27ced8f5c5df8d3bd2b603b4",
30     "15_temple_orb_1997.png": "439bb093641d6e89f012db2071888a1c0a10764b95dc582919ca43a774406244",
31     "15b_temple_remembers.png": "7511f8cd92beda0f9c4a464d2da7026cafc8db91e7c36f6ef29bed0b6a8caaa3",
32     "19_castle_aurora_night.png": "3a64e5441ffb9060d34e5d5c68e0d3600c987213933d79e073150d8a38e7eb45",
36 def verify_archival_hashes(stage: str) -> tuple[bool, dict]:
39     for name, expected in ARCHIVAL_SHA256.items():
99     pre_ok, pre_hashes = verify_archival_hashes("pre")
101         print(f"FAIL: Pre-run archival SHA-256 check failed: {json.dumps(pre_hashes, indent=2)}")
103     print("Verified 6/6 archival PNG SHA-256 baselines (pre-run).")
612             # Archival baseline protected via pinned SHA-256 (never overwritten).
617             print("Verified existing archival baseline 11_ogre_gallery.png (write path removed)")
847             print("Verified existing archival baseline 12_virtual_hand_1992.png (write path removed)")
1270             print("Verified existing archival baseline 14_castle_1997.png (write path removed)")
1463             print("Verified existing archival baseline 15_temple_orb_1997.png (write path removed)")
1485             print("Verified existing archival baseline 15b_temple_remembers.png (write path removed)")
1659             # Carryover B (Astra #42/#42b): Explicit Temple Ritual interruption & pending-welcome regressions
1684             assertions["temple_regression_state"] = {
1699             assertions["temple_regression_proven"] = bool(
2146             print("Verified existing archival baseline 19_castle_aurora_night.png (write path removed)")
2221             # 20k/20l. WING 2 INTERACTIVE MOTION DEMOS (all 4 tested + mid-demo archival purity!)
2245             # Verify instant archival comparison mid-demo without stopping simulation!
2257                 "midDemoArchivalAlpha": mid_demo_housing.get("alpha") if mid_demo_housing else None,
2300                 and demo_metrics["first_body"]["midDemoArchivalAlpha"] == 0
2314             # Act V Dissolve into Archival Silence at t = 22.3s (chrome-free pure 1992-1997 relics!)
2410             # 20e. ARCHIVAL REVELATION + CHROME-FREE PHOTO MODE (bare 1992-1997 artifacts suspended in darkness!)
2421             assertions["gap_archival_fade_proven"] = bool(
2424             assertions["gap_archival_pure_chrome_free"] = bool(
2428             page.screenshot(path=str(OUT_DIR / "20e_gap_archival_revelation.png"))
2429             print("Captured 20e_gap_archival_revelation.png")
3020     post_ok, post_hashes = verify_archival_hashes("post")
3021     assertions["archival_sha256"] = post_hashes
3022     assertions["archival_hashes_ok"] = bool(pre_ok and post_ok)
3137     if not assertions.get("gap_archival_fade_proven"):
3138         print(f"FAIL: Archival fade reveal failed: mid={assertions.get('gap_housing_mid_alpha')} 
end={assertions.get('gap_housing_end_alpha')}")
3140     if not assertions.get("gap_archival_pure_chrome_free"):
3141         print(f"FAIL: Archival chrome-free/accent-light check failed: 
btn={assertions.get('gap_exit_btn_display_clean')} maxLight={assertions.get('gap_accent_lights_end_max')}")
3214     if not assertions.get("temple_regression_proven"):
3215         print(f"FAIL: Carryover B Temple Ritual/pending-welcome regression failed: 
{assertions.get('temple_regression_state')}")
3220     if not assertions.get("archival_hashes_ok"):
3221         print(f"FAIL: Carryover A Archival SHA-256 verification failed: {assertions.get('archival_sha256')}")
console_errors
page_errors
assertions
{
    "ogre_make_state":  {
                            "dock_enh":  {
                                             "vrRight":  1244.8125,
                                             "scrollW":  1072,
                                             "clientW":  1072,
                                             "vps":  5
                                         },
                            "dock_orig":  {
                                              "vrRight":  1244.8125,
                                              "scrollW":  1072,
                                              "clientW":  1072
                                          },
                            "dock_split":  {
                                               "vrRight":  1290.8125,
                                               "scrollW":  1164,
                                               "clientW":  1164
                                           },
                            "dock_active":  {
                                                "vrRight":  1244.8125,
                                                "scrollW":  1072,
                                                "clientW":  1072,
                                                "active":  true
                                            },
                            "rejs":  [
                                         false,
                                         false,
                                         false,
                                         false
                                     ],
                            "dis":  [
                                        true,
                                        true,
                                        true,
                                        true
                                    ],
                            "p220":  {
                                         "phase":  "survey",
                                         "elapsed":  2.2,
                                         "completedCount":  0,
                                         "polishUnlocked":  false,
                                         "polishVisible":  false,
                                         "rootPresent":  true,
                                         "meshCount":  63,
                                         "totalVerts":  11076,
                                         "totalTris":  3764,
                                         "sculptureCount":  16,
                                         "scMeshes":  39,
                                         "pointCount":  1821,
                                         "edgeCount":  4671,
                                         "faceCount":  3092,
                                         "columnCount":  6,
                                         "hasLintel":  true,
                                         "plinthCount":  16,
                                         "activeColumns":  6,
                                         "visiblePoints":  0,
                                         "visibleEdges":  0,
                                         "visibleFaces":  0,
                                         "activePlinths":  0,
                                         "maxSyncErr":  0,
                                         "ownedGeos":  86,
                                         "ownedMats":  118,
                                         "ownedTexs":  2,
                                         "ownedInstances":  0,
                                         "disposals":  12,
                                         "duplicateDisposals":  0,
                                         "btnDisabled":  false,
                                         "btnActive":  true
                                     },
                            "p430":  {
                                         "phase":  "vertices",
                                         "elapsed":  4.3,
                                         "completedCount":  0,
                                         "polishUnlocked":  false,
                                         "polishVisible":  false,
                                         "rootPresent":  true,
                                         "meshCount":  63,
                                         "totalVerts":  11076,
                                         "totalTris":  3764,
                                         "sculptureCount":  16,
                                         "scMeshes":  39,
                                         "pointCount":  1821,
                                         "edgeCount":  4671,
                                         "faceCount":  3092,
                                         "columnCount":  6,
                                         "hasLintel":  true,
                                         "plinthCount":  16,
                                         "activeColumns":  0,
                                         "visiblePoints":  1821,
                                         "visibleEdges":  0,
                                         "visibleFaces":  0,
                                         "activePlinths":  0,
                                         "maxSyncErr":  0,
                                         "ownedGeos":  86,
                                         "ownedMats":  118,
                                         "ownedTexs":  2,
                                         "ownedInstances":  0,
                                         "disposals":  12,
                                         "duplicateDisposals":  0,
                                         "btnDisabled":  false,
                                         "btnActive":  true
                                     },
                            "p635":  {
                                         "phase":  "edges",
                                         "elapsed":  6.35,
                                         "completedCount":  0,
                                         "polishUnlocked":  false,
                                         "polishVisible":  false,
                                         "rootPresent":  true,
                                         "meshCount":  63,
                                         "totalVerts":  11076,
                                         "totalTris":  3764,
                                         "sculptureCount":  16,
                                         "scMeshes":  39,
                                         "pointCount":  1821,
                                         "edgeCount":  4671,
                                         "faceCount":  3092,
                                         "columnCount":  6,
                                         "hasLintel":  true,
                                         "plinthCount":  16,
                                         "activeColumns":  0,
                                         "visiblePoints":  1821,
                                         "visibleEdges":  4671,
                                         "visibleFaces":  0,
                                         "activePlinths":  0,
                                         "maxSyncErr":  0,
                                         "ownedGeos":  86,
                                         "ownedMats":  118,
                                         "ownedTexs":  2,
                                         "ownedInstances":  0,
                                         "disposals":  12,
                                         "duplicateDisposals":  0,
                                         "btnDisabled":  false,
                                         "btnActive":  true
                                     },
                            "p865":  {
                                         "phase":  "faces",
                                         "elapsed":  8.65,
                                         "completedCount":  0,
                                         "polishUnlocked":  false,
                                         "polishVisible":  false,
                                         "rootPresent":  true,
                                         "meshCount":  63,
                                         "totalVerts":  11076,
                                         "totalTris":  3764,
                                         "sculptureCount":  16,
                                         "scMeshes":  39,
                                         "pointCount":  1821,
                                         "edgeCount":  4671,
                                         "faceCount":  3092,
                                         "columnCount":  6,
                                         "hasLintel":  true,
                                         "plinthCount":  16,
                                         "activeColumns":  0,
                                         "visiblePoints":  1821,
                                         "visibleEdges":  4671,
                                         "visibleFaces":  3092,
                                         "activePlinths":  0,
                                         "maxSyncErr":  0,
                                         "ownedGeos":  86,
                                         "ownedMats":  118,
                                         "ownedTexs":  2,
                                         "ownedInstances":  0,
                                         "disposals":  12,
                                         "duplicateDisposals":  0,
                                         "btnDisabled":  false,
                                         "btnActive":  true
                                     },
                            "p1055":  {
                                          "phase":  "exhibition",
                                          "elapsed":  10.55,
                                          "completedCount":  0,
                                          "polishUnlocked":  false,
                                          "polishVisible":  false,
                                          "rootPresent":  true,
                                          "meshCount":  63,
                                          "totalVerts":  11076,
                                          "totalTris":  3764,
                                          "sculptureCount":  16,
                                          "scMeshes":  39,
                                          "pointCount":  1821,
                                          "edgeCount":  4671,
                                          "faceCount":  3092,
                                          "columnCount":  6,
                                          "hasLintel":  true,
                                          "plinthCount":  16,
                                          "activeColumns":  0,
                                          "visiblePoints":  0,
                                          "visibleEdges":  0,
                                          "visibleFaces":  3092,
                                          "activePlinths":  16,
                                          "maxSyncErr":  0,
                                          "ownedGeos":  86,
                                          "ownedMats":  118,
                                          "ownedTexs":  2,
                                          "ownedInstances":  0,
                                          "disposals":  12,
                                          "duplicateDisposals":  0,
                                          "btnDisabled":  false,
                                          "btnActive":  true
                                      },
                            "done":  {
                                         "phase":  "idle",
                                         "elapsed":  0,
                                         "completedCount":  1,
                                         "polishUnlocked":  true,
                                         "polishVisible":  true,
                                         "rootPresent":  false,
                                         "meshCount":  63,
                                         "totalVerts":  11076,
                                         "totalTris":  3764,
                                         "sculptureCount":  16,
                                         "scMeshes":  39,
                                         "pointCount":  1821,
                                         "edgeCount":  4671,
                                         "faceCount":  3092,
                                         "columnCount":  6,
                                         "hasLintel":  true,
                                         "plinthCount":  16,
                                         "activeColumns":  0,
                                         "visiblePoints":  0,
                                         "visibleEdges":  0,
                                         "visibleFaces":  0,
                                         "activePlinths":  0,
                                         "maxSyncErr":  0,
                                         "ownedGeos":  0,
                                         "ownedMats":  0,
                                         "ownedTexs":  0,
                                         "ownedInstances":  0,
                                         "disposals":  218,
                                         "duplicateDisposals":  0,
                                         "btnDisabled":  false,
                                         "btnActive":  false
                                     },
                            "quat_diffs":  {
                                               "2.20":  0.0,
                                               "4.30":  0.0,
                                               "6.35":  0.0,
                                               "8.65":  0.0,
                                               "10.55":  0.0,
                                               "12.90":  0.0
                                           },
                            "advanced_count":  16,
                            "chimes_delta":  0,
                            "polish_modes":  {
                                                 "orig":  false,
                                                 "split":  false,
                                                 "timelens":  false,
                                                 "xray":  false
                                             },
                            "polish_restored":  true,
                            "btn_phase":  "survey",
                            "btn_cancel":  "idle",
                            "interrupts":  {
                                               "orig":  true,
                                               "split":  true,
                                               "timelens":  true,
                                               "xray":  true
                                           },
                            "mem_base":  {
                                             "geometries":  2133,
                                             "textures":  82,
                                             "calls":  66
                                         },
                            "mem_after":  {
                                              "geometries":  2133,
                                              "textures":  82,
                                              "calls":  66
                                          },
                            "stress_10":  {
                                              "phase":  "idle",
                                              "elapsed":  0,
                                              "completedCount":  6,
                                              "polishUnlocked":  true,
                                              "polishVisible":  true,
                                              "rootPresent":  false,
                                              "meshCount":  63,
                                              "totalVerts":  11076,
                                              "totalTris":  3764,
                                              "sculptureCount":  16,
                                              "scMeshes":  39,
                                              "pointCount":  1821,
                                              "edgeCount":  4671,
                                              "faceCount":  3092,
                                              "columnCount":  6,
                                              "hasLintel":  true,
                                              "plinthCount":  16,
                                              "activeColumns":  0,
                                              "visiblePoints":  0,
                                              "visibleEdges":  0,
                                              "visibleFaces":  0,
                                              "activePlinths":  0,
                                              "maxSyncErr":  0,
                                              "ownedGeos":  0,
                                              "ownedMats":  0,
                                              "ownedTexs":  0,
                                              "ownedInstances":  0,
                                              "disposals":  3308,
                                              "duplicateDisposals":  0,
                                              "btnDisabled":  false,
                                              "btnActive":  false
                                          }
                        },
    "ogre_make_proven":  true,
    "temple_regression_state":  {
                                    "tr_partial":  {
                                                       "charge":  0.15000000000000002,
                                                       "orbActive":  false,
                                                       "stamped":  true
                                                   },
                                    "tr_after_partial":  {
                                                             "phase":  "idle",
                                                             "elapsed":  0,
                                                             "completedCount":  6,
                                                             "rootPresent":  false,
                                                             "meshCount":  108,
                                                             "columnCount":  12,
                                                             "rowCounts":  [
                                                                               2,
                                                                               4,
                                                                               4,
                                                                               2
                                                                           ],
                                                             "ribCount":  20,
                                                             "diagCount":  20,
                                                             "bayCount":  5,
                                                             "ringCount":  4,
                                                             "maxAnchorErr":  0,
                                                             "pedestalTip":  [
                                                                                 0,
                                                                                 0.99,
                                                                                 0
                                                                             ],
                                                             "orbCenter":  [
                                                                               0,
                                                                               1.625,
                                                                               0
                                                                           ],
                                                             "sparkVisible":  false,
                                                             "floorHaloVisible":  false,
                                                             "waveRadii":  [

                                                                           ],
                                                             "completedColumns":  0,
                                                             "completedRibs":  0,
                                                             "completedDiags":  0,
                                                             "litApexes":  0,
                                                             "moteCount":  0,
                                                             "motesVisible":  false,
                                                             "rimVisibleCount":  0,
                                                             "ownedGeos":  0,
                                                             "ownedMats":  0,
                                                             "ownedTexs":  0,
                                                             "ownedInstances":  0,
                                                             "disposals":  3946,
                                                             "duplicateDisposals":  0,
                                                             "welcomeActive":  false,
                                                             "welcomePending":  false,
                                                             "orbActive":  false,
                                                             "camPos":  [
                                                                            0,
                                                                            1.75,
                                                                            7.6
                                                                        ],
                                                             "camTarget":  [
                                                                               0,
                                                                               1.75,
                                                                               0
                                                                           ]
                                                         },
                                    "tr_btn_disabled_partial":  true,
                                    "tr_rej_partial":  false,
                                    "tr_full":  {
                                                    "charge":  0,
                                                    "orbActive":  true,
                                                    "stamped":  true
                                                },
                                    "tr_after_full":  {
                                                          "phase":  "idle",
                                                          "elapsed":  0,
                                                          "completedCount":  6,
                                                          "rootPresent":  false,
                                                          "meshCount":  108,
                                                          "columnCount":  12,
                                                          "rowCounts":  [
                                                                            2,
                                                                            4,
                                                                            4,
                                                                            2
                                                                        ],
                                                          "ribCount":  20,
                                                          "diagCount":  20,
                                                          "bayCount":  5,
                                                          "ringCount":  4,
                                                          "maxAnchorErr":  0,
                                                          "pedestalTip":  [
                                                                              0,
                                                                              0.99,
                                                                              0
                                                                          ],
                                                          "orbCenter":  [
                                                                            0,
                                                                            1.625,
                                                                            0
                                                                        ],
                                                          "sparkVisible":  false,
                                                          "floorHaloVisible":  false,
                                                          "waveRadii":  [

                                                                        ],
                                                          "completedColumns":  0,
                                                          "completedRibs":  0,
                                                          "completedDiags":  0,
                                                          "litApexes":  0,
                                                          "moteCount":  0,
                                                          "motesVisible":  false,
                                                          "rimVisibleCount":  4,
                                                          "ownedGeos":  0,
                                                          "ownedMats":  0,
                                                          "ownedTexs":  0,
                                                          "ownedInstances":  0,
                                                          "disposals":  3946,
                                                          "duplicateDisposals":  0,
                                                          "welcomeActive":  false,
                                                          "welcomePending":  false,
                                                          "orbActive":  true,
                                                          "camPos":  [
                                                                         0,
                                                                         1.75,
                                                                         7.6
                                                                     ],
                                                          "camTarget":  [
                                                                            0,
                                                                            1.75,
                                                                            0
                                                                        ]
                                                      },
                                    "tw_pend":  {
                                                    "phase":  "idle",
                                                    "elapsed":  0,
                                                    "completedCount":  6,
                                                    "rootPresent":  false,
                                                    "meshCount":  108,
                                                    "columnCount":  12,
                                                    "rowCounts":  [
                                                                      2,
                                                                      4,
                                                                      4,
                                                                      2
                                                                  ],
                                                    "ribCount":  20,
                                                    "diagCount":  20,
                                                    "bayCount":  5,
                                                    "ringCount":  4,
                                                    "maxAnchorErr":  0,
                                                    "pedestalTip":  [
                                                                        0,
                                                                        0.99,
                                                                        0
                                                                    ],
                                                    "orbCenter":  [
                                                                      0,
                                                                      1.625,
                                                                      0
                                                                  ],
                                                    "sparkVisible":  false,
                                                    "floorHaloVisible":  false,
                                                    "waveRadii":  [

                                                                  ],
                                                    "completedColumns":  0,
                                                    "completedRibs":  0,
                                                    "completedDiags":  0,
                                                    "litApexes":  0,
                                                    "moteCount":  0,
                                                    "motesVisible":  false,
                                                    "rimVisibleCount":  0,
                                                    "ownedGeos":  0,
                                                    "ownedMats":  0,
                                                    "ownedTexs":  0,
                                                    "ownedInstances":  0,
                                                    "disposals":  3948,
                                                    "duplicateDisposals":  0,
                                                    "welcomeActive":  false,
                                                    "welcomePending":  true,
                                                    "orbActive":  false,
                                                    "camPos":  [
                                                                   0,
                                                                   1.75,
                                                                   7.6
                                                               ],
                                                    "camTarget":  [
                                                                      0,
                                                                      1.75,
                                                                      0
                                                                  ]
                                                },
                                    "tw_pend_btn_dis":  true,
                                    "tw_pend_rej":  false,
                                    "tw_act":  {
                                                   "phase":  "idle",
                                                   "elapsed":  0,
                                                   "completedCount":  6,
                                                   "rootPresent":  false,
                                                   "meshCount":  108,
                                                   "columnCount":  12,
                                                   "rowCounts":  [
                                                                     2,
                                                                     4,
                                                                     4,
                                                                     2
                                                                 ],
                                                   "ribCount":  20,
                                                   "diagCount":  20,
                                                   "bayCount":  5,
                                                   "ringCount":  4,
                                                   "maxAnchorErr":  0,
                                                   "pedestalTip":  [
                                                                       0,
                                                                       0.99,
                                                                       0
                                                                   ],
                                                   "orbCenter":  [
                                                                     0,
                                                                     1.625,
                                                                     0
                                                                 ],
                                                   "sparkVisible":  false,
                                                   "floorHaloVisible":  false,
                                                   "waveRadii":  [

                                                                 ],
                                                   "completedColumns":  0,
                                                   "completedRibs":  0,
                                                   "completedDiags":  0,
                                                   "litApexes":  0,
                                                   "moteCount":  0,
                                                   "motesVisible":  false,
                                                   "rimVisibleCount":  0,
                                                   "ownedGeos":  0,
                                                   "ownedMats":  0,
                                                   "ownedTexs":  0,
                                                   "ownedInstances":  0,
                                                   "disposals":  3948,
                                                   "duplicateDisposals":  0,
                                                   "welcomeActive":  true,
                                                   "welcomePending":  false,
                                                   "orbActive":  false,
                                                   "camPos":  [
                                                                  0,
                                                                  1.75,
                                                                  7.6
                                                              ],
                                                   "camTarget":  [
                                                                     0,
                                                                     1.75,
                                                                     0
                                                                 ]
                                               },
                                    "tw_act_rej":  false,
                                    "tw_rec_state":  {
                                                         "phase":  "idle",
                                                         "elapsed":  0,
                                                         "completedCount":  6,
                                                         "rootPresent":  false,
                                                         "meshCount":  108,
                                                         "columnCount":  12,
                                                         "rowCounts":  [
                                                                           2,
                                                                           4,
                                                                           4,
                                                                           2
                                                                       ],
                                                         "ribCount":  20,
                                                         "diagCount":  20,
                                                         "bayCount":  5,
                                                         "ringCount":  4,
                                                         "maxAnchorErr":  0,
                                                         "pedestalTip":  [
                                                                             0,
                                                                             0.99,
                                                                             0
                                                                         ],
                                                         "orbCenter":  [
                                                                           0,
                                                                           1.625,
                                                                           0
                                                                       ],
                                                         "sparkVisible":  false,
                                                         "floorHaloVisible":  false,
                                                         "waveRadii":  [

                                                                       ],
                                                         "completedColumns":  0,
                                                         "completedRibs":  0,
                                                         "completedDiags":  0,
                                                         "litApexes":  0,
                                                         "moteCount":  0,
                                                         "motesVisible":  false,
                                                         "rimVisibleCount":  0,
                                                         "ownedGeos":  0,
                                                         "ownedMats":  0,
                                                         "ownedTexs":  0,
                                                         "ownedInstances":  0,
                                                         "disposals":  3948,
                                                         "duplicateDisposals":  0,
                                                         "welcomeActive":  false,
                                                         "welcomePending":  false,
                                                         "orbActive":  false,
                                                         "camPos":  [
                                                                        0,
                                                                        1.75,
                                                                        7.6
                                                                    ],
                                                         "camTarget":  [
                                                                           0,
                                                                           1.75,
                                                                           0
                                                                       ]
                                                     },
                                    "tw_rec_ok":  true
                                },
    "temple_regression_proven":  true,
    "gap_wing2_gaze_regression":  {
                                      "beforeActive":  true,
                                      "afterFinishActive":  false,
                                      "preCount":  4,
                                      "midActive":  true,
                                      "midCount":  5,
                                      "endActive":  false,
                                      "endCount":  5,
                                      "latchedKey":  "first_body"
                                  },
    "gap_archival_fade_proven":  true,
    "gap_archival_pure_chrome_free":  true,
    "archival_sha256":  {
                            "11_ogre_gallery.png":  {
                                                        "expected":  
"ec94337f1f01c57302fa9abcffb9ae6ea236ff4042e4aa9fe8b0263cdde4e506",
                                                        "actual":  
"ec94337f1f01c57302fa9abcffb9ae6ea236ff4042e4aa9fe8b0263cdde4e506",
                                                        "ok":  true,
                                                        "stage":  "post"
                                                    },
                            "12_virtual_hand_1992.png":  {
                                                             "expected":  
"c2789474448b59858d0d8720a9ed39b09326aa08df19ff3244a6d074f306124d",
                                                             "actual":  
"c2789474448b59858d0d8720a9ed39b09326aa08df19ff3244a6d074f306124d",
                                                             "ok":  true,
                                                             "stage":  "post"
                                                         },
                            "14_castle_1997.png":  {
                                                       "expected":  
"9a6fc45e8a7589e7dc9a702f46621134193d2e4d27ced8f5c5df8d3bd2b603b4",
                                                       "actual":  
"9a6fc45e8a7589e7dc9a702f46621134193d2e4d27ced8f5c5df8d3bd2b603b4",
                                                       "ok":  true,
                                                       "stage":  "post"
                                                   },
                            "15_temple_orb_1997.png":  {
                                                           "expected":  
"439bb093641d6e89f012db2071888a1c0a10764b95dc582919ca43a774406244",
                                                           "actual":  
"439bb093641d6e89f012db2071888a1c0a10764b95dc582919ca43a774406244",
                                                           "ok":  true,
                                                           "stage":  "post"
                                                       },
                            "15b_temple_remembers.png":  {
                                                             "expected":  
"7511f8cd92beda0f9c4a464d2da7026cafc8db91e7c36f6ef29bed0b6a8caaa3",
                                                             "actual":  
"7511f8cd92beda0f9c4a464d2da7026cafc8db91e7c36f6ef29bed0b6a8caaa3",
                                                             "ok":  true,
                                                             "stage":  "post"
                                                         },
                            "19_castle_aurora_night.png":  {
                                                               "expected":  
"3a64e5441ffb9060d34e5d5c68e0d3600c987213933d79e073150d8a38e7eb45",
                                                               "actual":  
"3a64e5441ffb9060d34e5d5c68e0d3600c987213933d79e073150d8a38e7eb45",
                                                               "ok":  true,
                                                               "stage":  "post"
                                                           }
                        },
    "archival_hashes_ok":  true
}
credits
original
scene
manifest.json

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$m=Get-Content -Encoding UTF8 
player/src/main.js; $m[928..1018];$m[1054..1090];$m[5899..5929]; $m[6630..6698];$m[7054..7107]; $q=Get-Content 
tools/qa/capture_screenshots.py; $q[1658..1718]; $q[3014..3042]; Get-ChildItem exhibits/ogre_gallery/scene -Name; git 
grep -n -i -E '"'x18|×18|18 consecutive|18th consecutive|18 straight|purity streak' -- '*.md' | Select-Object -Last 
12" in D:\zippieland
 succeeded in 265ms:
function setXRay(enabled) {
  state.xrayActive = Boolean(enabled);
  if (state.xrayActive) {
    cancelSquisherFreeze();
    cancelStairwayMemory();
    cancelSlabLightMemory();
    cancelFirstTouch();
    cancelCastleDraw();
    cancelCathedralLight();
    cancelOgreMake();
  }
  syncFirstTouchBtn();
  syncCastleDrawBtn();
  syncCathedralLightBtn();
  syncOgreMakeBtn();
  if (state.bound) state.bound.setXRay(state.xrayActive);
  let pillHtml = '';
  if (state.xrayActive && state.bound) {
    const s = state.bound.manifest.stats || {};
    const extra = state.exhibitId === 'scuba'
      ? ` � BARREL.PLG: 24v/44t � WHEEL.PLG: 40v/56t � SAIL.PLG: 11vx3 
(userep=${state.vm?.nodes.get(state.bound.sceneData.placements.find((p) => 
p.plgFile?.toUpperCase().includes('SAIL.PLG'))?.id)?.activeRep ?? 1})`
      : '';
    pillHtml = `<b>X-RAY POLYGON ARCHAEOLOGY</b><br/>`
      + `GLB Geometry: ${state.bound.totalSceneVerts.toLocaleString()} verts � 
${state.bound.totalSceneTris.toLocaleString()} tris`
      + (s.plgFilesOnDisk ? ` � ${s.plgFilesOnDisk} PLGs` : '')
      + extra;
  }
  hud.updateArchaeologyUI(state.xrayActive, state.crtActive, pillHtml);
}

function setCRT(enabled) {
  state.crtActive = Boolean(enabled);
  hud.updateArchaeologyUI(state.xrayActive, state.crtActive, hud.elXrayPill.innerHTML);
}

function setEdition(mode, splitActive = false) {
  if (state.mode === 'gap') return;

  if (state.mode !== 'exhibit' || !state.bound) return;
  const t0 = performance.now();
  // Synchronous single-frame swap - NEVER resets simulation clocks, sail frames, or audio!
  state.timeLensActive = false;
  if (state.lookingGlass.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelWhaleLookingGlass();
  }
  if (state.dragonPuppet.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelDragonPuppets();
  }
  if (state.carWind.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelCarWind();
  }
  if (state.monolithBlink.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelMonolithBlink();
  }
  if (state.keyboardMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelKeyboardMemory();
  }
  if (state.squisherFreeze.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelSquisherFreeze();
  }
  if (state.stairwayMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelStairwayMemory();
  }
  if (state.slabLightMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
    cancelSlabLightMemory();
  }
  if (firstTouch.isActive() && (mode !== 'enhanced' || splitActive)) {
    cancelFirstTouch();
  }
  if (mode !== 'enhanced' || splitActive) {
    cancelCastleDraw();
    cancelCathedralLight();
  }
  const tlBtn = document.getElementById('btn-time-lens');
  if (tlBtn) tlBtn.classList.remove('active');
  state.edition = mode;
  state.splitActive = Boolean(splitActive);
  state.bound.setEditionMode(state.edition, state.splitActive);
  syncLightingAndBg();
  hud.updateEditionUI(state.edition, state.splitActive, state.splitRatio);
  syncFirstTouchBtn();
  syncCastleDrawBtn();
  syncCathedralLightBtn();
  cancelOgreMake();
  sculpturesRemember.syncPersistentPolish(isOgreMakeModeAllowed());
  syncOgreMakeBtn();
  updateAudioRouting();
  state.lastToggleElapsedMs = performance.now() - t0;
  if (state.inspectorOpen) refreshInspector();
}

  state.viewpointIndex = index;
  state.currentRideActive = false;
  camera.position.set(...vp.position);
  controls.target.set(...vp.target);
  controls.update();
  if (xrRig.inVR) xrRig.setRigPosition(vp.position[0], Math.max(0, vp.position[1] - 1.55), vp.position[2]);
  hud.setActiveViewpointButton(index);
}

function clearExhibit() {
  hud.hideToast?.();
  clearGroup(exhibitStage);
  clearGroup(state.highlightGroup);
  disposeLookingGlass();
  disposeDragonPuppets();
  disposeCarWind();
  disposeMonolithBlink();
  disposeKeyboardMemory();
  disposeSquisherFreeze();
  disposeStairwayMemory();
  disposeSlabLightMemory();
  firstTouch.dispose(state.bound, state.handSim);
  castleAwakens.dispose();
  cathedralLight.dispose();
  sculpturesRemember.dispose();
  document.body.classList.remove('exhibit-hand');
  document.body.classList.remove('exhibit-ogre_gallery');
  state.monolithFacadeMatsOrig.clear();
  state.monolithFacadeMatsEnh.clear();
  state.keyboardMeshesOrig.clear();
  state.keyboardMeshesEnh.clear();
  state.keyboardBaseY.clear();
  state.selectedBoneChain = [];
  if (state.bound) {
    state.bound.dispose();
    state.bound = null;
  }
timeLensScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), timeLensMat));

function setTimeLens(active) {
  state.timeLensActive = Boolean(active);
  if (state.timeLensActive) {
    state.splitActive = false;
    cancelWhaleLookingGlass();
    cancelMonolithBlink();
    cancelKeyboardMemory();
    cancelSquisherFreeze();
    cancelStairwayMemory();
    cancelSlabLightMemory();
    cancelFirstTouch();
    cancelCastleDraw();
    cancelCathedralLight();
    cancelOgreMake();
  }
  syncFirstTouchBtn();
  syncCastleDrawBtn();
  syncCathedralLightBtn();
  sculpturesRemember.syncPersistentPolish(isOgreMakeModeAllowed());
  syncOgreMakeBtn();
  const btn = document.getElementById('btn-time-lens');
  if (btn) btn.classList.toggle('active', state.timeLensActive);
  xrRig.setTimeLensVisible(state.timeLensActive);
  state.bound?.setEditionMode(state.edition, state.splitActive);
  syncLightingAndBg();
  if (state.timeLensActive) {
    xrRig.pulseHaptic('left', 0.35, 45);
    const era = state.bound?.manifest?.era || '1990s';
    hud.showToast(`Time Lens (${era}) active - sweep to peel back to the original!`);
        }
      } else if (symPhase === 'conducting_30') {
        const u = Math.max(0, Math.min(1, (pose.leftRelY + 0.55) / 0.90));
        state.hub.setSymphonyTempo?.(0.6 + u * 1.2);
        for (const { id, raycaster: xrRc } of xrRig.getControllerRays()) {
          if (id === 'left') continue;
          const portalHits = xrRc.intersectObjects(state.hub.portalTargets, false);
          const pFound = findHitUserData(portalHits, 'portalExhibitId');
          if (pFound) state.hub.queueSymphonyPortal?.(pFound.value);
        }
      }
      if (state.hub.getPortalConductorPhase?.() === 'conducting') {
        for (const { id, raycaster: xrRc } of xrRig.getControllerRays()) {
          const portalHits = xrRc.intersectObjects(state.hub.portalTargets, false);
          const pFound = findHitUserData(portalHits, 'portalExhibitId');
          state.hub.handleConductorRay?.(id, pFound ? pFound.value : null);
        }
      }
    }
  } else if (state.mode === 'gap' && state.gapChamber) {
    const ctrlPositions = [];
    if (xrRig.inVR && xrRig.controllers) {
      for (const c of xrRig.controllers) {
        c.updateMatrixWorld(true);
        ctrlPositions.push(new THREE.Vector3().setFromMatrixPosition(c.matrixWorld));
      }
    }
    state.gapChamber.update(dt, state.simTime, renderer.xr.isPresenting ? renderer.xr.getCamera() : camera, 
ctrlPositions);
  } else if (state.mode === 'exhibit' && state.bound) {
    const headPos = new THREE.Vector3();
    camera.getWorldPosition(headPos);
    if (state.vm) {
      state.vm.setProbePosMeters(headPos.x, headPos.y, headPos.z);
      state.vm.step(dt);
      applyVmToVisuals();
      if (state.vm.poptext) hud.showToast(state.vm.poptext, 1200);
    }
    if (state.exhibitId === 'ogre_gallery') {
      sculpturesRemember.step(dt, isOgreMakeModeAllowed());
      sculpturesRemember.syncTransforms();
    }
    if (state.monolithSim) {
      state.monolithSim.step(dt);
      applyMonolithToVisuals();
    }
    if (state.keyboardSim) {
      state.keyboardSim.step(dt);
      stepKeyboardMemory(dt);
      applyKeyboardToVisuals();
    }
    if (state.handSim) {
      stepHandSimulation(dt, xrFrame);
    }
    if (state.templeOrbSim) {
      state.templeOrbSim.step(dt);
      const aim = xrRig.getTwoHandedAimState(new THREE.Vector3(0, 1.8, 0));
      stepOrbRitual(dt, state.orbRitual.holdingDesktop || (aim.bothAiming && aim.separationMeters > 0.42));
      stepTempleWelcome(dt);
      cathedralLight.step(dt, isCathedralLightModeAllowed() && !state.templeWelcome.active && 
!state.templeOrbSim.active);
      applyTempleOrbToVisuals();
      syncCathedralLightBtn();
    }
    if (state.squisherSim) {
      state.squisherSim.step(dt);
      stepSquisherFreeze();
      applySquisherToVisuals();
    }
    if (state.exhibitId === 'stairway') {
      updateStairwaySeals();
  stepSim: (sec) => {
    let rem = Math.max(0, sec);
    while (rem > 1e-6) {
      const d = Math.min(0.1, rem);
      rem -= d;
      state.simTime += d;
      if (state.vm) state.vm.step(d);
      if (state.monolithSim) state.monolithSim.step(d);
      if (state.keyboardSim) {
        state.keyboardSim.step(d);
        stepKeyboardMemory(d);
      }
      if (state.handSim) stepHandSimulation(d, null);
      if (state.templeOrbSim) state.templeOrbSim.step(d);
      if (state.squisherSim) {
        state.squisherSim.step(d);
        stepSquisherFreeze();
      }
      if (state.whaleWhisper.cooldown > 0) state.whaleWhisper.cooldown = Math.max(0, state.whaleWhisper.cooldown - d);
      if (state.exhibitId === 'scuba') {
        stepWhaleWelcome(d);
        stepLookingGlass(d);
      }
      if (state.exhibitId === 'figures') applyDragonPuppets(d);
      if (state.exhibitId === 'car') stepCarWind(d);
      if (state.exhibitId === 'monolith') stepMonolithBlink(d);
      if (state.exhibitId === 'temple') {
        stepTempleWelcome(d);
        cathedralLight.step(d, isCathedralLightModeAllowed() && !state.templeWelcome.active && 
!(state.templeOrbSim?.active));
        syncCathedralLightBtn();
      }
      if (state.exhibitId === 'stairway') {
        updateStairwaySeals();
        stepStairwayMemory();
      }
      if (state.exhibitId === 'slabs') {
        stepSlabLightMemory(d);
      }
      if (state.exhibitId === 'castle') {
        castleAwakens.step(d, null, isCastleDrawEligible());
      }
      if (state.exhibitId === 'ogre_gallery') {
        sculpturesRemember.step(d, isOgreMakeModeAllowed());
      }
      if (state.mode === 'hub' && state.hub) state.hub.update(d, state.simTime, camera);
      if (state.mode === 'gap' && state.gapChamber) state.gapChamber.update(d, state.simTime, camera);
      state.bound?.updateFx(d, state.simTime);
    }
    if (state.vm) applyVmToVisuals();
    if (state.exhibitId === 'ogre_gallery') sculpturesRemember.syncTransforms();
    if (state.monolithSim) applyMonolithToVisuals();
    if (state.keyboardSim) applyKeyboardToVisuals();
    if (state.templeOrbSim) applyTempleOrbToVisuals();
    if (state.squisherSim) applySquisherToVisuals();
            # Carryover B (Astra #42/#42b): Explicit Temple Ritual interruption & pending-welcome regressions
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
            page.evaluate("() => { window.__ZIPPIELAND__.triggerCathedralLight(); window.__ZIPPIELAND__.stepSim(1.5); 
}")
            tr_partial = page.evaluate("() => window.__ZIPPIELAND__.chargeTempleRitual(0.2)")
            tr_after_partial = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            tr_btn_disabled_partial = page.evaluate("() => 
Boolean(document.getElementById('btn-temple-light')?.disabled)")
            tr_rej_partial = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            tr_full = page.evaluate("() => window.__ZIPPIELAND__.chargeTempleRitual(1.5)")
            tr_after_full = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")

            # Pending welcome (orb_keeper already stamped): manual clock BEFORE enterExhibit('temple')
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('temple', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'temple' && 
window.__ZIPPIELAND__.getTempleWelcomeState()?.knowsVisitor === true")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.10)")
            tw_pend = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            tw_pend_btn_dis = page.evaluate("() => Boolean(document.getElementById('btn-temple-light')?.disabled)")
            tw_pend_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.35)")
            tw_act = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            tw_act_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(6.50)")
            tw_rec_state = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            tw_rec_ok = page.evaluate("() => window.__ZIPPIELAND__.triggerCathedralLight()")
            page.evaluate("() => { window.__ZIPPIELAND__.cancelCathedralLight(); 
window.__ZIPPIELAND__.setQaManualClock(false); }")

            assertions["temple_regression_state"] = {
                "tr_partial": tr_partial,
                "tr_after_partial": tr_after_partial,
                "tr_btn_disabled_partial": tr_btn_disabled_partial,
                "tr_rej_partial": tr_rej_partial,
                "tr_full": tr_full,
                "tr_after_full": tr_after_full,
                "tw_pend": tw_pend,
                "tw_pend_btn_dis": tw_pend_btn_dis,
                "tw_pend_rej": tw_pend_rej,
                "tw_act": tw_act,
                "tw_act_rej": tw_act_rej,
                "tw_rec_state": tw_rec_state,
                "tw_rec_ok": tw_rec_ok,
            }
            assertions["temple_regression_proven"] = bool(
                tr_partial and tr_partial.get("charge", 0) > 0
                and tr_after_partial and tr_after_partial.get("phase") == "idle" and 
tr_after_partial.get("rootPresent") is False
                and tr_btn_disabled_partial is True and tr_rej_partial is False
                and tr_full and tr_full.get("orbActive") is True
                and tr_after_full and tr_after_full.get("phase") == "idle"
                and tw_pend and tw_pend.get("welcomePending") is True and tw_pend_btn_dis is True and tw_pend_rej is 
False
                and tw_act and tw_act.get("welcomeActive") is True and tw_act_rej is False
                and tw_rec_state and tw_rec_state.get("welcomeActive") is False and tw_rec_state.get("welcomePending") 
is False
                and tw_rec_ok is True
            )

            # 16. 1997 The Stairway (stairwy.wrl �?" 2nd Festival Hub, Stairway of Secrets Six Seals!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('stairway', { edition: 'enhanced', viewpoint: 0 
})")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'stairway'")
            page.evaluate("() => { 
window.__ZIPPIELAND__.setDiscoveredWorlds(['temple','ogre_gallery','castle','monolith','slabs','figures']); 
window.__ZIPPIELAND__.stepSim(3.5); }")
            wait_frames(page, 10)
            st_anchor_ids_before = page.evaluate("() => fetch('/exhibits/stairway/scene/scene.json').then(r => 
r.json()).then(d => d.anchors.map(a => a.targetExhibitId))")
            st_anchors = len(st_anchor_ids_before)
            st_seals = page.evaluate("() => window.__ZIPPIELAND__.getStairwaySealCount()")
            assertions["stairway_anchors_count"] = st_anchors

            browser.close()
    finally:
        kill_proc_tree(proc)

    post_ok, post_hashes = verify_archival_hashes("post")
    assertions["archival_sha256"] = post_hashes
    assertions["archival_hashes_ok"] = bool(pre_ok and post_ok)

    report = {
        "console_errors": console_errors,
        "page_errors": page_errors,
        "assertions": assertions,
    }
    (OUT_DIR / "qa_report.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")

    print("\n=== QA REPORT ===")
    print(json.dumps(report, indent=2))

    failed = False
    if console_errors:
        print(f"FAIL: {len(console_errors)} console error(s)")
        failed = True
    if page_errors:
        print(f"FAIL: {len(page_errors)} page error(s)")
        failed = True
    if not assertions.get("scuba_toggle_preserves_clock"):
        print("FAIL: SCUBA edition toggle did not preserve clock")
        failed = True
scene.json
research/Astra_Sprint36_KeyboardMemory_QA.md:39:mid-replay Shift+G cancel & 10-cycle stress cleanup (geometryCount: 
0), origUntouched: true (§6 Archival Purity streak 
research/Astra_Sprint36_KeyboardMemory_QA.md:1109:mid-replay Shift+G cancel & 10-cycle stress cleanup (geometryCount: 
0), origUntouched: true (6 Archival Purity streak 
research/Astra_Sprint42_Temple_QA.md:56:x18?).
research/Astra_Sprint42_Temple_QA.md:8059:| **Archival Purity** | **10/10 ×18** | Original assets preserved across 
Sprints 25–42 |
research/Astra_Sprint42_Temple_QA.md:8116:| **Archival Purity** | **10/10 ×18** | Original assets preserved across 
Sprints 25–42 |
research/Astra_Sprint42b_Signoff.md:46:- Updated scores (x/10): 15c, 15d, 15e, TempleRingRims, Craft & Disposal 
Safety, Overall, Archival Purity (10/10 x18)
research/Astra_Sprint42b_Signoff.md:218:x18?).
research/Astra_Sprint42b_Signoff.md:8221:| **Archival Purity** | **10/10 x18** | Original assets preserved across 
Sprints 25-42 |
research/Astra_Sprint42b_Signoff.md:8286:| **Archival Purity** | **10/10 x18** | Original assets preserved across 
Sprints 25-42 |
research/Astra_Sprint42b_Signoff.md:9328:| **Archival Purity** | **10/10 x18** | Original assets preserved across 
Sprints 25-42 |
research/Astra_Sprint42b_Signoff.md:11007:| **Archival Purity** | **10/10 ×18** |
research/Astra_Sprint42b_Signoff.md:11053:| **Archival Purity** | **10/10 ×18** |

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String player/src/main.js -Pattern 
'function clearGroup|chargeTempleRitual:|qaManualClock' -Context 0,7; "'$e=Get-Content 
player/src/visuals/edition-binder.js; $e[316..400];$e[570..620]; $t=Get-Content tools/qa/capture_screenshots.py; 
$t[1629..1657]; git log -1 --format="%s" -- exhibits/ogre_gallery; Get-ChildItem -Path research -Name -Filter 
'"'*42*'" in D:\zippieland
 succeeded in 257ms:

> player\src\main.js:165:  qaManualClock: false,
  player\src\main.js:166:  whaleWhisper: { aimSeconds: 0, callsAnswered: 0, completed: false, pulseFlash: 0, cooldown: 
0 },
  player\src\main.js:167:  whaleWelcome: { knowsVisitor: false, fired: false, active: false, elapsed: 0, bubbles: 
null, bubbleSeed: null, banner: null, bannerMat: null },
  player\src\main.js:168:  lookingGlass: {
  player\src\main.js:169:    phase: 'idle', // 'idle' | 'blowing' | 'drifting' | 'peering' | 'returning'
  player\src\main.js:170:    elapsed: 0,
  player\src\main.js:171:    worldPos: new THREE.Vector3(),
  player\src\main.js:172:    startPos: new THREE.Vector3(),
> player\src\main.js:621:function clearGroup(g) {
  player\src\main.js:622:  while (g.children.length > 0) g.remove(g.children[0]);
  player\src\main.js:623:}
  player\src\main.js:624:
  player\src\main.js:625:// Single source of truth for Original-mode background & exposure across ALL 13 exhibits!
  player\src\main.js:626:function getOriginalExhibitEnv(exhibitId, bound) {
  player\src\main.js:627:  switch (exhibitId) {
  player\src\main.js:628:    case 'scuba':
> player\src\main.js:6588:  const dt = state.qaManualClock ? 0 : Math.min(0.05, (now - lastTime) / 1000);
  player\src\main.js:6589:  lastTime = now;
  player\src\main.js:6590:  state.simTime += dt;
  player\src\main.js:6591:
  player\src\main.js:6592:  // Desktop WASD movement
  player\src\main.js:6593:  if (!xrRig.inVR && (pressedKeys.has('w') || pressedKeys.has('s') || pressedKeys.has('a') 
|| pressedKeys.has('d'))) {
  player\src\main.js:6594:    const speed = state.exhibitId === 'scuba' || state.exhibitId === 'car' ? 28 : 4.8;
  player\src\main.js:6595:    const fwd = new THREE.Vector3();
> player\src\main.js:7152:  setQaManualClock: (on) => {
> player\src\main.js:7153:    state.qaManualClock = Boolean(on);
  player\src\main.js:7154:    lastTime = performance.now();
  player\src\main.js:7155:  },
  player\src\main.js:7156:  getRendererMemoryInfo: () => ({
  player\src\main.js:7157:    geometries: renderer.info.memory.geometries,
  player\src\main.js:7158:    textures: renderer.info.memory.textures,
  player\src\main.js:7159:    calls: renderer.info.render.calls,
  player\src\main.js:7160:  }),
> player\src\main.js:7377:  chargeTempleRitual: (sec) => {
  player\src\main.js:7378:    for (let t = 0; t < sec; t += 0.1) stepOrbRitual(0.1, true);
  player\src\main.js:7379:    applyTempleOrbToVisuals();
  player\src\main.js:7380:    return {
  player\src\main.js:7381:      charge: state.orbRitual.charge,
  player\src\main.js:7382:      orbActive: Boolean(state.templeOrbSim?.active),
  player\src\main.js:7383:      stamped: state.earnedStamps.has('orb_keeper'),
  player\src\main.js:7384:    };
      roughness: 0.34,
      metalness: 0.28,
      envMap,
      envMapIntensity: 1.25,
      side: THREE.DoubleSide,
      clippingPlanes: [clipPlane],
    });
  }

  // REND386 exhibits (SCUBA, Figures, Car Ride, Room, OGRE/PRISM Gallery)
  const baseColor = origMat?.color ? origMat.color.clone() : new THREE.Color(0.7, 0.7, 0.7);
  const plgClass = classifyPlgMaterial(meshMeta?.plgFile || '', meshMeta?.name || '', exhibitId);

  // Enhance palette richness gently while keeping historical hue recognizable
  const isScubaWheel = exhibitId === 'scuba' && fLower.includes('wheel');
  const isScubaSail = exhibitId === 'scuba' && fLower.includes('sail');
  const isScubaBarrel = exhibitId === 'scuba' && fLower.includes('barrel');
  if (exhibitId === 'scuba' && plgClass === 'wood') {
    baseColor.multiply(isScubaWheel ? new THREE.Color(2.05, 1.55, 0.95) : isScubaBarrel ? new THREE.Color(1.95, 1.42, 
1.05) : new THREE.Color(1.9, 1.5, 1.15));
  } else if (exhibitId === 'scuba' && plgClass === 'canvas') {
    baseColor.set('#f5eedc');
  } else if (exhibitId === 'scuba' && plgClass === 'sand') {
    baseColor.multiply(new THREE.Color(1.08, 1.12, 0.98));
  } else if (exhibitId === 'ogre_gallery' && fLower.includes('prism')) {
    baseColor.set('#efe8da'); // classical pale limestone/marble column tone
  } else if (surfType === 'metallic') {
    baseColor.multiplyScalar(1.1);
  }

  const isCarRoad = exhibitId === 'car' && fLower.includes('road');
  const isCarBody = exhibitId === 'car' && (fLower.includes('frntend') || fLower.includes('rearend') || 
fLower.includes('door'));
  const isCarFloor = exhibitId === 'car' && fLower.includes('flrbrd');
  const isCarGlass = exhibitId === 'car' && fLower.includes('wndshld');
  const isRoomDoubleWall = exhibitId === 'room' && (fLower.includes('wall2') || fLower.includes('window'));
  const isScubaDoublePair = exhibitId === 'scuba' && (fLower.includes('planks') || fLower.includes('shelf') || 
fLower.includes('bubble') || fLower.includes('seaweed') || fLower.includes('manta'));

  // Avoid self-z-fighting on opposite-wound coplanar PLG pairs (CAR body, ROOM5 WALL2/WINDOWS, SCUBA pairs)
  const useFrontSide = isCarBody || isCarFloor || isRoomDoubleWall || isScubaDoublePair;

  const mat = new THREE.MeshStandardMaterial({
    color: baseColor,
    flatShading: false,
    side: useFrontSide ? THREE.FrontSide : (origMat?.side ?? THREE.DoubleSide),
    envMap,
    envMapIntensity: exhibitId === 'scuba' ? 0.95 : isCarBody ? 1.4 : 1.05,
    clippingPlanes: [clipPlane],
    roughness: isCarBody ? 0.18 : isCarRoad ? 0.88 : 0.65,
    metalness: isCarBody ? 0.52 : 0.05,
  });

  if (isCarRoad || isCarFloor) {
    mat.polygonOffset = true;
    mat.polygonOffsetFactor = isCarRoad ? 2 : 1;
    mat.polygonOffsetUnits = isCarRoad ? 2 : 1;
  }
  if (isCarGlass) {
    mat.transparent = true;
    mat.opacity = 0.42;
    mat.roughness = 0.08;
    mat.metalness = 0.15;
    mat.color.set('#b8e4ff');
  }

  if (exhibitId === 'ogre_gallery' && fLower.includes('prism')) {
    mat.normalMap = pbrLib.basalt.normalMap;
    mat.normalScale = new THREE.Vector2(0.24, 0.24);
    mat.roughness = 0.50;
    mat.metalness = 0.04;
  } else if (plgClass === 'wood') {
    if (exhibitId !== 'room') {
      mat.map = pbrLib.wood.map;
    }
    mat.normalMap = pbrLib.wood.normalMap;
    const woodNS = exhibitId === 'scuba' ? (isScubaBarrel || isScubaWheel ? 1.15 : 0.95) : exhibitId === 'room' ? 0.06 
: 0.6;
    mat.normalScale = new THREE.Vector2(woodNS, woodNS);
    mat.roughnessMap = pbrLib.wood.roughnessMap;
    mat.roughness = isScubaWheel ? 0.42 : exhibitId === 'scuba' ? 0.60 : exhibitId === 'room' ? 0.80 : 0.72;
    if (isScubaWheel) mat.metalness = 0.28; // warm wet-brass sheen on hero helm wheel!
  } else if (plgClass === 'canvas') {
    mat.map = pbrLib.canvas.map;
    mat.normalMap = pbrLib.canvas.normalMap;
    mat.normalScale = new THREE.Vector2(isScubaSail ? 0.88 : 0.75, isScubaSail ? 0.88 : 0.75);
    mat.roughnessMap = pbrLib.canvas.roughnessMap;
    mat.roughness = isScubaSail ? 0.78 : 0.88;
    if (isScubaSail) {
  enhancedRoot.name = `${exhibitId}_EnhancedLiteRoot`;
  const xrayRoot = gltf.scene.clone(true);
  xrayRoot.name = `${exhibitId}_XRayRoot`;
  xrayRoot.visible = false;

  const fxRefs = {
    monolithFireMats: new Map(),
    monolithDissolveUniforms: new Map(),
    animatedShaderMats: [],
    keyboardStageMat: null,
    oceanSurface: null,
  };

  const uwUniforms = exhibitId === 'scuba' ? createUnderwaterUniforms() : null;

  // Build Original materials
  originalRoot.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.userData.placementId = obj.parent?.userData?.placementId || obj.userData?.placementId || obj.name;
    obj.userData.plgFile = obj.userData?.plgFile || obj.parent?.userData?.plgFile || '';
    obj.userData.title = obj.userData?.title || obj.parent?.userData?.title || '';
    obj.userData.role = obj.userData?.role || obj.parent?.userData?.role;
    obj.userData.monolithId = obj.userData?.monolithId || obj.parent?.userData?.monolithId;
    obj.userData.keyId = obj.userData?.keyId || obj.parent?.userData?.keyId;
    const origMat = obj.material;
    obj.material = createOriginalMaterial(origMat, originalClipPlane);
    obj.material.userData = { ...(origMat.userData || {}) };
  });

  // Build X-Ray Polygon Archaeology Wireframe Overlay (synced live to VM!)
  const xrayMat = new THREE.MeshBasicMaterial({
    color: new THREE.Color('#2cf0ff'),
    wireframe: true,
    transparent: true,
    opacity: 0.58,
    depthWrite: false,
  });
  let totalSceneTris = 0;
  let totalSceneVerts = 0;
  xrayRoot.traverse((obj) => {
    if (!obj.isMesh) return;
    obj.material = xrayMat;
    const posAttr = obj.geometry.getAttribute('position');
    const idxAttr = obj.geometry.getIndex();
    if (posAttr) totalSceneVerts += posAttr.count;
    if (idxAttr) totalSceneTris += idxAttr.count / 3;
    else if (posAttr) totalSceneTris += posAttr.count / 3;
  });

  // Build Enhanced-Lite materials (exact same geometry!)
  enhancedRoot.traverse((obj) => {
                "mem_after": cl_mem_stress_after,
                "stress_10": cl_stress,
            }
            assertions["cathedral_light_proven"] = bool(
                cl_rim_active_count == 4 and cl_rim_during_welcome == 0 and cl_welcome_rej is False
                and cl_orig_rej is False and cl_split_rej is False and cl_tl_rej is False and cl_xray_rej is False
                and cl_dock_enh["vrRight"] <= 1438 and cl_dock_enh["scrollW"] == cl_dock_enh["clientW"]
                and cl_dock_split["vrRight"] <= 1438 and cl_dock_split["scrollW"] == cl_dock_split["clientW"]
                and cl_inv and cl_inv.get("phase") == "invocation" and cl_inv.get("sparkVisible") is True and 
cl_inv.get("floorHaloVisible") is True
                and cl_15c and cl_15c.get("meshCount") == 108 and cl_15c.get("columnCount") == 12 and 
cl_15c.get("rowCounts") == [2,4,4,2]
                and cl_15c.get("ribCount") == 20 and cl_15c.get("diagCount") == 20 and cl_15c.get("ringCount") == 4
                and cl_15c.get("maxAnchorErr", 99) <= 0.001
                and cl_radii_ok is True and cl_15c_toast_hidden is True
                and cl_proc and cl_proc.get("completedColumns") == 12
                and cl_15d and cl_15d.get("phase") == "vault" and cl_15d.get("completedRibs") == 20 and 
cl_15d.get("completedDiags") == 20 and cl_15d.get("litApexes") == 5
                and cl_15d_toast_hidden is True
                and cl_15e and cl_15e.get("phase") == "benediction" and cl_15e.get("moteCount") == 192 and 
cl_15e.get("motesVisible") is True
                and cl_15e_toast_hidden is True
                and cl_done and cl_done.get("phase") == "idle" and cl_done.get("completedCount") == 1 and 
cl_done.get("rootPresent") is False
                and cl_done.get("ownedGeos") == 0 and cl_done.get("ownedMats") == 0 and cl_done.get("ownedTexs") == 0
                and cl_chimes_after == cl_chimes_before
                and cl_btn_phase == "invocation" and cl_btn_cancel == "idle"
                and all(cl_interrupts.values())
                and cl_orb_prio and cl_orb_prio.get("phase") == "idle" and cl_orb_prio.get("orbActive") is True
                and cl_stress and cl_stress.get("ownedGeos") == 0 and cl_stress.get("ownedMats") == 0 and 
cl_stress.get("ownedTexs") == 0
                and cl_mem_stress_after["geometries"] == cl_mem_stress_base["geometries"]
                and cl_mem_stress_after["textures"] == cl_mem_stress_base["textures"]
            )

Milestone B1: fix .FIG scale+shift & instanceScale (Metalman), add 1992 Virtual Hand, 1996 Slab World & Domestic VR 
Cabinet (10/10 tests)
Astra_Sprint42b_Signoff.md
Astra_Sprint42_Design.md
Astra_Sprint42_Temple_QA.md



codex
The screenshots show three distinct stages, and the report records zero turntable drift. I also found a gap in the 
Temple test. It checks that Cathedral is idle after charging, but doesn’t assert that it was active first. I’ll 
cross-check the disposal counts and verify the six PNGs against Git.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
import ast, json, hashlib, subprocess
from pathlib import Path
d=Path(\"qa_screenshots\")
r=json.loads((d/\"qa_report.json\").read_bytes())
a=r[\"assertions\"]
print(r[\"console_errors\"],r[\"page_errors\"],[k for k in a if k.endswith(\"_proven\") and not a[k]])
q=ast.parse(Path(\"tools/qa/capture_screenshots.py\").read_bytes())
pins=next(ast.literal_eval(t.value) for t in q.body if isinstance(t,ast.Assign) and 
getattr(t.targets[0],\"id\",\"\")==\"ARCHIVAL_SHA256\")
for name,v in pins.items():
 p=d/name
 print(name, v==a[\"archival_sha256\"][name][\"actual\"]==hashlib.sha256(p.read_bytes()).hexdigest()==hashlib.sha256(su
bprocess.check_output([\"git\",\"show\",\"HEAD:\"+p.as_posix()])).hexdigest())
print(\"png\",len(list(d.glob(\"*.png\"))),\"screenshot calls\",sum(isinstance(n,ast.Call) and 
getattr(n.func,\"attr\",\"\")==\"screenshot\" for n in ast.walk(q)))
for k in [\"ogre_make_proven\",\"archival_hashes_ok\",\"temple_regression_proven\",\"cathedral_light_proven\"]: 
print(k,a[k])
for k,v in a[\"ogre_make_state\"].items():
 if isinstance(v,dict) and \"phase\" in v: print(k,*[v[x] for x in \"phase elapsed completedCount visiblePoints 
visibleEdges visibleFaces activeColumns activePlinths maxSyncErr polishUnlocked polishVisible rootPresent ownedGeos 
ownedMats ownedTexs ownedInstances disposals duplicateDisposals\".split()])
 else: print(k,v)
for k,v in a.items():
 if \"cathedral\" in k and isinstance(v,dict): print(k,v.get(\"stress_10\"))
for k,v in a[\"temple_regression_state\"].items():
 print(k,{x:v[x] for x in \"phase elapsed rootPresent disposals duplicateDisposals welcomeActive welcomePending 
orbActive\".split()} if isinstance(v,dict) and \"phase\" in v else v)
'@ | python -B -
Get-Content player/src/visuals/edition-binder.js | Select-Object -Skip 619 -First 34; Get-Content -Encoding UTF8 
research/Astra_Sprint42b_Signoff.md -Tail 27; Get-Content exhibits/ogre_gallery/scene/scene.json -TotalCount 22; 
Select-String -Path tools/converter/test/converter.test.js -Pattern 'write|mkdir|unlink|spawn'" in D:\zippieland
 succeeded in 400ms:
[] [] []
11_ogre_gallery.png True
12_virtual_hand_1992.png True
14_castle_1997.png True
15_temple_orb_1997.png True
15b_temple_remembers.png True
19_castle_aurora_night.png True
png 81 screenshot calls 78
ogre_make_proven True
archival_hashes_ok True
temple_regression_proven True
cathedral_light_proven True
dock_enh {'vrRight': 1244.8125, 'scrollW': 1072, 'clientW': 1072, 'vps': 5}
dock_orig {'vrRight': 1244.8125, 'scrollW': 1072, 'clientW': 1072}
dock_split {'vrRight': 1290.8125, 'scrollW': 1164, 'clientW': 1164}
dock_active {'vrRight': 1244.8125, 'scrollW': 1072, 'clientW': 1072, 'active': True}
rejs [False, False, False, False]
dis [True, True, True, True]
p220 survey 2.2 0 0 0 0 6 0 0 False False True 86 118 2 0 12 0
p430 vertices 4.3 0 1821 0 0 0 0 0 False False True 86 118 2 0 12 0
p635 edges 6.35 0 1821 4671 0 0 0 0 False False True 86 118 2 0 12 0
p865 faces 8.65 0 1821 4671 3092 0 0 0 False False True 86 118 2 0 12 0
p1055 exhibition 10.55 0 0 0 3092 0 16 0 False False True 86 118 2 0 12 0
done idle 0 1 0 0 0 0 0 0 True True False 0 0 0 0 218 0
quat_diffs {'2.20': 0.0, '4.30': 0.0, '6.35': 0.0, '8.65': 0.0, '10.55': 0.0, '12.90': 0.0}
advanced_count 16
chimes_delta 0
polish_modes {'orig': False, 'split': False, 'timelens': False, 'xray': False}
polish_restored True
btn_phase survey
btn_cancel idle
interrupts {'orig': True, 'split': True, 'timelens': True, 'xray': True}
mem_base {'geometries': 2133, 'textures': 82, 'calls': 66}
mem_after {'geometries': 2133, 'textures': 82, 'calls': 66}
stress_10 idle 0 6 0 0 0 0 0 0 True True False 0 0 0 0 3308 0
cathedral_light_state {'phase': 'idle', 'elapsed': 0, 'completedCount': 6, 'rootPresent': False, 'meshCount': 108, 
'columnCount': 12, 'rowCounts': [2, 4, 4, 2], 'ribCount': 20, 'diagCount': 20, 'bayCount': 5, 'ringCount': 4, 
'maxAnchorErr': 0, 'pedestalTip': [0, 0.99, 0], 'orbCenter': [0, 1.625, 0], 'sparkVisible': False, 'floorHaloVisible': 
False, 'waveRadii': [], 'completedColumns': 0, 'completedRibs': 0, 'completedDiags': 0, 'litApexes': 0, 'moteCount': 
0, 'motesVisible': False, 'rimVisibleCount': 0, 'ownedGeos': 0, 'ownedMats': 0, 'ownedTexs': 0, 'ownedInstances': 0, 
'disposals': 3727, 'duplicateDisposals': 0, 'welcomeActive': False, 'welcomePending': False, 'orbActive': False, 
'camPos': [0, 1.75, 7.6], 'camTarget': [0, 1.75, 0]}
tr_partial {'charge': 0.15000000000000002, 'orbActive': False, 'stamped': True}
tr_after_partial {'phase': 'idle', 'elapsed': 0, 'rootPresent': False, 'disposals': 3946, 'duplicateDisposals': 0, 
'welcomeActive': False, 'welcomePending': False, 'orbActive': False}
tr_btn_disabled_partial True
tr_rej_partial False
tr_full {'charge': 0, 'orbActive': True, 'stamped': True}
tr_after_full {'phase': 'idle', 'elapsed': 0, 'rootPresent': False, 'disposals': 3946, 'duplicateDisposals': 0, 
'welcomeActive': False, 'welcomePending': False, 'orbActive': True}
tw_pend {'phase': 'idle', 'elapsed': 0, 'rootPresent': False, 'disposals': 3948, 'duplicateDisposals': 0, 
'welcomeActive': False, 'welcomePending': True, 'orbActive': False}
tw_pend_btn_dis True
tw_pend_rej False
tw_act {'phase': 'idle', 'elapsed': 0, 'rootPresent': False, 'disposals': 3948, 'duplicateDisposals': 0, 
'welcomeActive': True, 'welcomePending': False, 'orbActive': False}
tw_act_rej False
tw_rec_state {'phase': 'idle', 'elapsed': 0, 'rootPresent': False, 'disposals': 3948, 'duplicateDisposals': 0, 
'welcomeActive': False, 'welcomePending': False, 'orbActive': False}
tw_rec_ok True
  // Build Enhanced-Lite materials (exact same geometry!)
  enhancedRoot.traverse((obj) => {
    if (!obj.isMesh) return;
    // Clone geometry only if we add box-projected UVs so Original stays untouched
    if (!obj.geometry.getAttribute('uv')) {
      obj.geometry = obj.geometry.clone();
      const uvScale = exhibitId === 'scuba' ? 0.14 : exhibitId === 'car' ? 0.08 : 0.6;
      ensureBoxProjectedUvs(obj.geometry, uvScale);
    }
    obj.userData.placementId = obj.parent?.userData?.placementId || obj.userData?.placementId || obj.name;
    obj.userData.plgFile = obj.userData?.plgFile || obj.parent?.userData?.plgFile || '';
    obj.userData.title = obj.userData?.title || obj.parent?.userData?.title || '';
    const origMat = obj.material;
    const meta = {
      name: obj.name,
      plgFile: obj.userData?.plgFile || obj.parent?.userData?.plgFile || '',
      role: origMat?.userData?.role || obj.userData?.role || '',
      monolithId: origMat?.userData?.monolithId || obj.userData?.monolithId || '',
    };
    obj.material = createEnhancedMaterial(exhibitId, origMat, meta, pbrLib, uwUniforms, enhancedClipPlane, envMap, 
fxRefs);
    obj.material.userData = { ...(origMat.userData || {}) };
    obj.castShadow = false;
    obj.receiveShadow = true;
  });

  // Index logical nodes + multi-rep children via glTF extras (IMMUNE to GLTFLoader name sanitization!)
  const origNodes = new Map();
  const enhNodes = new Map();
  const xrayNodes = new Map();
  const origReps = new Map(); // placementId -> Map<runtimeOrdinal, Object3D>
  const enhReps = new Map();
  const xrayReps = new Map();

  const origDefs = new Map();
|---|---:|
| 15c - Resonance Waves | **9.8/10** |
| 15d - Vault Tracery | **9.9/10** |
| 15e - Benediction | **9.7/10** |
| TempleRingRims | **9.9/10** |
| Craft & Disposal Safety | **9.9/10** |
| **Overall** | **9.8/10** |
| **Archival Purity** | **10/10 x18** |

The in-memory Vite build passed. The read-only environment permitted 12 converter tests but blocked the file-writing 
determinism test. I relied on your reported 13/13 result and reviewed the saved Playwright report without rerunning 
the browser suite.

### Sprint 43 - Three non-blocking carryovers

1. Automate archival hash verification.
2. Add explicit Ritual interruption and pending-welcome regression tests.
3. Instrument `duplicateDisposals` to measure actual disposal events.

### Formal sign-off

**GO - Commit Sprint 42 and proceed to Sprint 43.**

**1992-94 OGRE & PRISM Sculpture Garden**  
*"The Sculptures Remember Their Making"*

**0 Meshy credits � Zero AI meshes � Enhanced-only**

Remember to include the currently untracked controller and three new captures in the commit.
{
  "schemaVersion": "1.0.0",
  "exhibitId": "ogre_gallery",
  "format": "rend386",
  "coordinateBasis": {
    "source": "left-handed, Y-up, +Z into screen, degrees",
    "canonical": "right-handed, Y-up, +Z out of screen, meters",
    "worldScaleMetersPerUnit": 1
  },
  "globals": {
    "ambient": 85,
    "skyColorDecoded": {
      "hex": "#141c2c",
      "rgb": [
        20,
        28,
        44
      ]
    },
    "groundColorDecoded": {
      "hex": "#1f232e",
      "rgb": [

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-Content player/vite.config.js; 
Select-String tools/converter/test/converter.test.js -Pattern 'test\\(|convert' | ForEach-Object {"'$_.Line}; 
Get-Content player/package.json; Get-Content player/src/visuals/edition-binder.js | Select-Object -Skip 652 -First 37; 
$m=Get-Content player/src/main.js; $m[6500..6527]; Get-Content exhibits/room/manifest.json -TotalCount 36; git diff 
--stat -- exhibits sources shared tools/converter; git diff --check -- player/src tools/qa' in D:\zippieland
 succeeded in 329ms:
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const repoRoot = path.resolve(__dirname, '..');
const exhibitsRoot = path.join(repoRoot, 'exhibits');
const commissionsRoot = path.join(repoRoot, 'commissions');

const MIME_TYPES = {
  '.json': 'application/json; charset=utf-8',
  '.glb': 'model/gltf-binary',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.png': 'image/png',
  '.wav': 'audio/wav',
  '.txt': 'text/plain; charset=utf-8',
};

function copyDirRecursive(src, dest) {
  fs.mkdirSync(dest, { recursive: true });
  for (const entry of fs.readdirSync(src, { withFileTypes: true })) {
    const s = path.join(src, entry.name);
    const d = path.join(dest, entry.name);
    if (entry.isDirectory()) copyDirRecursive(s, d);
    else fs.copyFileSync(s, d);
  }
}

/**
 * Vite plugin serving canonical ../exhibits/* packages directly in dev
 * and copying them into dist/exhibits/* during production build.
 */
function serveCanonicalExhibits() {
  const serveRoot = (rootDir) => (req, res, next) => {
    const cleanUrl = decodeURIComponent((req.url || '/').split('?')[0]);
    const target = path.resolve(rootDir, '.' + cleanUrl);
    if (!target.startsWith(rootDir)) {
      res.statusCode = 403;
      res.end('Forbidden');
      return;
    }
    if (fs.existsSync(target) && fs.statSync(target).isFile()) {
      const ext = path.extname(target).toLowerCase();
      res.setHeader('Content-Type', MIME_TYPES[ext] || 'application/octet-stream');
      res.setHeader('Cache-Control', 'no-cache');
      fs.createReadStream(target).pipe(res);
      return;
    }
    next();
  };
  return {
    name: 'serve-canonical-exhibits',
    configureServer(server) {
      server.middlewares.use('/exhibits', serveRoot(exhibitsRoot));
      server.middlewares.use('/commissions', serveRoot(commissionsRoot));
    },
    closeBundle() {
      const distExhibits = path.join(__dirname, 'dist', 'exhibits');
      if (fs.existsSync(exhibitsRoot)) {
        copyDirRecursive(exhibitsRoot, distExhibits);
      }
      const gapRuntime = path.join(commissionsRoot, 'museum-in-the-gap', 'runtime');
      if (fs.existsSync(gapRuntime)) {
        copyDirRecursive(gapRuntime, path.join(__dirname, 'dist', 'commissions', 'museum-in-the-gap', 'runtime'));
      }
      const hubRuntime = path.join(commissionsRoot, 'festival-hub', 'runtime');
      if (fs.existsSync(hubRuntime)) {
        copyDirRecursive(hubRuntime, path.join(__dirname, 'dist', 'commissions', 'festival-hub', 'runtime'));
      }
    },
  };
}

export default defineConfig({
  plugins: [serveCanonicalExhibits()],
  resolve: {
    alias: {
      '@shared': path.join(repoRoot, 'shared'),
    },
  },
  server: {
    port: 5173,
    fs: {
      allow: [repoRoot],
    },
  },
  build: {
    outDir: 'dist',
    emptyOutDir: true,
    chunkSizeWarningLimit: 1200,
  },
});
 * Automated verification suite for Zippieland's clean-room converter & VR386 VM.
 * Run with: npm run test:converter
test('BARREL.PLG exact geometry & 0x1366 lit_flat color decode', () => {
test('WHEEL.PLG exact geometry (40 verts, 28 polys, 56 tris)', () => {
test('SAIL.PLG ##MULTI detection & reversed head-insertion userep(1..3) mapping', () => {
test('16-bit REND386 color/surface decoding across all SS types & truncation warning', () => {
test('SCUBA package counts, wh collision binding, reef1 scale isolation, hither10', () => {
test('VR386 VM: whale vs wheel independence, CURRENT.WLD overlaps, 72 vs 90 Hz determinism', () => {
test('Monolith, Keyboard, Figures & Car Ride packages + GLB validation', () => {
  assert.ok(ogreScene.plgCatalog.every((p) => /^[0-9a-f]{64}$/.test(p.sha256)));
test('Hierarchical .FIG joint registration (Metalman, Robot, 3DMan, Dragon & 1992 Virtual Hand)', () => {
test('1996 Slab World 7-material regression fixture & 9-exhibit GLB check', () => {
test('1997 Squish Machine (squisher.wrl) & glTF emissiveFactor serialization (Temple rings + Slabs)', () => {
test('1997 The Stairway second hub (stairwy.wrl) Transform.center & 6 Anchor doorways', () => {
test('1997 Fairy-tale Castle (castle.wrl) & Temple of the Orb (temple.wrl) VRML scene-graph', () => {
test('Byte-identical determinism across 2 consecutive converter runs', () => {
  assert.equal(run1.size, run2.size, 'File count differs between converter runs');
{
  "name": "zippieland-player",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite --host 127.0.0.1",
    "build": "vite build",
    "preview": "vite preview --host 127.0.0.1"
  },
  "dependencies": {
    "three": "^0.188.0"
  },
  "devDependencies": {
    "vite": "^8.4.6"
  }
}
  const origDefs = new Map();
  const enhDefs = new Map();
  const xrayDefs = new Map();

  function indexHierarchy(root, nodeMap, repMap, defMap = null) {
    root.traverse((obj) => {
      const u = obj.userData;
      if (u?.vrmlDef && defMap && !defMap.has(u.vrmlDef)) defMap.set(u.vrmlDef, obj);
      const id = u?.placementId;
      if (!id) return;

      if (Number.isInteger(u.runtimeOrdinal)) {
        // Multi-rep node (avoid duplicating multi-primitive child meshes under the same rep group)
        if (obj.parent?.userData?.runtimeOrdinal != null) return;
        if (!repMap.has(id)) repMap.set(id, new Map());
        repMap.get(id).set(u.runtimeOrdinal, obj);
        return;
      }

      if (obj.parent?.userData?.placementId !== id && !nodeMap.has(id)) {
        nodeMap.set(id, obj);
      }
    });
  }
  indexHierarchy(originalRoot, origNodes, origReps, origDefs);
  indexHierarchy(enhancedRoot, enhNodes, enhReps, enhDefs);
  indexHierarchy(xrayRoot, xrayNodes, xrayReps, xrayDefs);

  // Set initial visibility for ##MULTI representations (runtimeOrdinal = 1 visible)
  function applyRepVisibility(repMap, pId, activeOrd) {
    const map = repMap.get(pId);
    if (!map || map.size <= 1) return;
    const target = activeOrd <= 0 ? 1 : Math.min(map.size, activeOrd);
    for (const [ord, obj] of map.entries()) {
      obj.visible = ord === target;
    }
  }
    toggleCurrentRide();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'scuba') {
    triggerWhaleLookingGlass();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'figures') {
    triggerDragonPuppets();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'car') {
    triggerCarWind();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'monolith') {
    triggerMonolithBlink();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'squisher') {
    triggerSquisherFreeze({ manual: true });
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'stairway') {
    triggerStairwayMemory();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'slabs') {
    triggerSlabLightMemory();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'hand') {
    triggerFirstTouch();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'castle') {
    triggerCastleDraw();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'temple') {
    triggerCathedralLight();
  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'ogre_gallery') {
    triggerOgreMake();
  } else if (/^[1-5]$/.test(k) && state.mode === 'exhibit') {
    applyViewpoint(parseInt(k, 10) - 1);
  }
});
window.addEventListener('keyup', (e) => {
{
  "schemaVersion": "1.0.0",
  "exhibitId": "room",
  "title": "1992 REND386 Demo Room",
  "creator": "Bernie Roehl",
  "era": "June 1992",
  "description": "The iconic earliest REND386 demo suite featuring mapped brick/plaster/glass surfaces, Metalman 
figure, spinning sculptures, office desk, windows, and forest courtyard.",
  "format": "rend386",
  "units": "meters",
  "coordinateBasis": "right-handed, Y-up, +Z out of screen",
  "worldScaleMetersPerUnit": 0.001,
  "paths": {
    "scene": "scene/scene.json",
    "originalGlb": "original/scene.glb",
    "credits": "credits/credits.json"
  },
  "sourceHashes": {
    "archive": {
      "path": "sources/rend386/rend386_core/demo4.zip",
      "sha256": "548cac094e8572893408f62207e01fe27b34b2f5fb7a832aa25ff682965951ad",
      "bytes": 129462
    },
    "entryFile": {
      "path": "ROOM5.WLD",
      "sha256": "20656be160bf02f426988ef2ec29012593f2340e8e1f8df0ae6d774e50b0edfd"
    },
    "plgFilesHashed": 28
  },
  "stats": {
    "plgFilesOnDisk": 28,
    "plgFilesReferenced": 23,
    "multiRepPlgs": 0,
    "figFilesReferenced": 1,
    "aniFilesReferenced": 0,
    "uniquePlgVerts": 364,
    "uniquePlgPolys": 238,
warning: in the working copy of 'exhibits/car/credits/credits.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/car/manifest.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'exhibits/car/scene/scene.json', LF will be replaced by CRLF the next time Git touches 
it
warning: in the working copy of 'exhibits/castle/credits/credits.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/castle/manifest.json', LF will be replaced by CRLF the next time Git touches 
it
warning: in the working copy of 'exhibits/castle/scene/scene.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/catalog.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'exhibits/figures/credits/credits.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/figures/manifest.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/figures/scene/scene.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/hand/credits/credits.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/hand/manifest.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'exhibits/hand/scene/scene.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/keyboard/credits/credits.json', LF will be replaced by CRLF the next time 
Git touches it
warning: in the working copy of 'exhibits/keyboard/manifest.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/keyboard/scene/scene.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/monolith/credits/credits.json', LF will be replaced by CRLF the next time 
Git touches it
warning: in the working copy of 'exhibits/monolith/manifest.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/monolith/scene/scene.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/ogre_gallery/credits/credits.json', LF will be replaced by CRLF the next 
time Git touches it
warning: in the working copy of 'exhibits/ogre_gallery/manifest.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/ogre_gallery/scene/scene.json', LF will be replaced by CRLF the next time 
Git touches it
warning: in the working copy of 'exhibits/room/credits/credits.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/room/manifest.json', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'exhibits/room/scene/scene.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/scuba/credits/credits.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/scuba/manifest.json', LF will be replaced by CRLF the next time Git touches 
it
warning: in the working copy of 'exhibits/scuba/scene/scene.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/slabs/credits/credits.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/slabs/manifest.json', LF will be replaced by CRLF the next time Git touches 
it
warning: in the working copy of 'exhibits/slabs/scene/scene.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/squisher/credits/credits.json', LF will be replaced by CRLF the next time 
Git touches it
warning: in the working copy of 'exhibits/squisher/manifest.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/squisher/scene/scene.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/stairway/credits/credits.json', LF will be replaced by CRLF the next time 
Git touches it
warning: in the working copy of 'exhibits/stairway/manifest.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/stairway/scene/scene.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/temple/credits/credits.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'exhibits/temple/manifest.json', LF will be replaced by CRLF the next time Git touches 
it
warning: in the working copy of 'exhibits/temple/scene/scene.json', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'player/src/main.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'player/src/style.css', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'player/src/visuals/cathedral-of-light.js', LF will be replaced by CRLF the next time 
Git touches it
warning: in the working copy of 'tools/qa/capture_screenshots.py', LF will be replaced by CRLF the next time Git 
touches it

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "node --test 
--test-skip-pattern=\"Byte-identical determinism\" tools/converter/test/converter.test.js
Set-Location player
@'
import {build} from 'vite';
import config from './vite.config.js';
const result=await 
build({...config,configFile:false,plugins:[],build:{...config.build,write:false,emptyOutDir:false}});
console.log(result.output.map(x=>x.fileName))
'@ | node --input-type=module" in D:\zippieland
 succeeded in 536ms:
✖ tools\converter\test\converter.test.js (4.0343ms)
ℹ tests 1
ℹ suites 0
ℹ pass 0
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 8.189

✖ failing tests:

test at tools\converter\test\converter.test.js:1:1
✖ tools\converter\test\converter.test.js (4.0343ms)
  Error: spawn EPERM
      at ChildProcess.spawn (node:internal/child_process:440:11)
      at spawn (node:child_process:796:9)
      at TestContext.<anonymous> (node:internal/test_runner/runner:442:19)
      at FileTest.runInAsyncScope (node:async_hooks:226:14)
      at FileTest.run (node:internal/test_runner/test:1201:25)
      at FileTest.start (node:internal/test_runner/test:1096:17)
      at runTestFile (node:internal/test_runner/runner:524:32)
      at node:internal/test_runner/runner:856:25
      at node:internal/per_context/primordials:561:37
      at new Promise (<anonymous>) {
    errno: -4048,
    code: 'EPERM',
    syscall: 'spawn'
  }
vite v8.4.6 building client environment for production...
transforming...
✓ 27 modules transformed.
rendering chunks...
✓ built in 197ms
[
  'assets/index-C31pxSga.js',
  'assets/index-BLuQ4WCQ.css',
  'index.html'
]

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'node --test --test-isolation=none 
--test-skip-pattern="Byte-identical determinism" tools/converter/test/converter.test.js; Get-Content 
tools/converter/test/converter.test.js -Tail 49; Get-Content player/src/visuals/cathedral-of-light.js -TotalCount 14' 
in D:\zippieland
 succeeded in 205ms:
✔ BARREL.PLG exact geometry & 0x1366 lit_flat color decode (1.6122ms)
✔ WHEEL.PLG exact geometry (40 verts, 28 polys, 56 tris) (0.2761ms)
✔ SAIL.PLG ##MULTI detection & reversed head-insertion userep(1..3) mapping (0.2591ms)
✔ 16-bit REND386 color/surface decoding across all SS types & truncation warning (0.2341ms)
✔ SCUBA package counts, wh collision binding, reef1 scale isolation, hither10 (5.1141ms)
✔ VR386 VM: whale vs wheel independence, CURRENT.WLD overlaps, 72 vs 90 Hz determinism (18.0099ms)
✔ Monolith, Keyboard, Figures & Car Ride packages + GLB validation (10.0453ms)
✔ Hierarchical .FIG joint registration (Metalman, Robot, 3DMan, Dragon & 1992 Virtual Hand) (2.6609ms)
✔ 1996 Slab World 7-material regression fixture & 9-exhibit GLB check (0.5161ms)
✔ 1997 Squish Machine (squisher.wrl) & glTF emissiveFactor serialization (Temple rings + Slabs) (2.3734ms)
✔ 1997 The Stairway second hub (stairwy.wrl) Transform.center & 6 Anchor doorways (2.1501ms)
✔ 1997 Fairy-tale Castle (castle.wrl) & Temple of the Orb (temple.wrl) VRML scene-graph (2.5682ms)
ℹ tests 12
ℹ suites 0
ℹ pass 12
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 63.4141
  for (const req of ['Swingee1', 'Swingee2', 'Squishee']) {
    assert.ok(sqDefs.has(req), `squisher.glb missing vrmlDef "${req}"`);
  }
});

test('1997 The Stairway second hub (stairwy.wrl) Transform.center & 6 Anchor doorways', () => {
  const manifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'stairway', 'manifest.json'), 'utf8'));
  const scene = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'stairway', 'scene', 'scene.json'), 
'utf8'));
  assert.equal(manifest.stats.texturesEmbedded, 4);
  assert.equal(manifest.stats.anchors, 6);
  assert.equal(scene.anchors.length, 6);
  assert.ok(scene.anchors.every((a) => Boolean(a.targetExhibitId)));
  assert.equal(fs.existsSync(path.join(repoRoot, 'exhibits', 'stairway', 'original', 'media', '.htaccess')), false);
  const gltf = validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'stairway', 'original', 
'scene.glb')), 'stairway');
  assert.ok(gltf.nodes.some((n) => n.name.includes('_invCenter')), 'Transform.center decomposition node missing');
  assert.ok(gltf.nodes.some((n) => n.extras?.targetExhibitId === 'temple'));
});

test('1997 Fairy-tale Castle (castle.wrl) & Temple of the Orb (temple.wrl) VRML scene-graph', () => {
  const castleManifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'castle', 'manifest.json'), 
'utf8'));
  assert.ok(castleManifest.stats.meshes >= 15, `expected >=15 castle meshes, got ${castleManifest.stats.meshes}`);
  const castleGltf = validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'castle', 'original', 
'scene.glb')), 'castle');
  assert.ok(castleGltf.nodes.length >= 20);

  const templeManifest = JSON.parse(fs.readFileSync(path.join(repoRoot, 'exhibits', 'temple', 'manifest.json'), 
'utf8'));
  assert.ok(templeManifest.stats.meshes >= 20, `expected >=20 temple meshes, got ${templeManifest.stats.meshes}`);
  assert.equal(templeManifest.stats.texturesEmbedded, 5);
  assert.equal(fs.existsSync(path.join(repoRoot, 'exhibits', 'temple', 'original', 'media', '.htaccess')), false);
  assert.equal(fs.existsSync(path.join(repoRoot, 'exhibits', 'temple', 'original', 'media', 'willow1.wav')), true);
  const templeGltf = validateGlbBuffer(fs.readFileSync(path.join(repoRoot, 'exhibits', 'temple', 'original', 
'scene.glb')), 'temple');
  assert.ok(templeGltf.extensionsUsed?.includes('KHR_materials_unlit'));
  const defs = new Set(templeGltf.nodes.map((n) => n.extras?.vrmlDef).filter(Boolean));
  for (const req of ['OrbAll', 'Orb', 'RingSet1', 'RingSet2']) {
    assert.ok(defs.has(req), `temple.glb missing vrmlDef "${req}"`);
  }
});

test('Byte-identical determinism across 2 consecutive converter runs', () => {
  const exhibitsDir = path.join(repoRoot, 'exhibits');
  buildAllExhibits(repoRoot, { includeCar: true });
  const run1 = hashTree(exhibitsDir);
  buildAllExhibits(repoRoot, { includeCar: true });
  const run2 = hashTree(exhibitsDir);

  assert.equal(run1.size, run2.size, 'File count differs between converter runs');
  for (const [rel, h1] of run1.entries()) {
    assert.equal(run2.get(rel), h1, `Non-deterministic output detected in exhibits/${rel}`);
  }
});
/**
 * Sprint 42: 1997 Temple of the Orb �?" "The Cathedral of Light"
 * (0 Meshy credits, zero AI meshes, Enhanced-only procedural layer inside enhancedExtrasGroup).
 * Preserves source GLB geometry, materials, Orb Keeper ritual, willow1.wav, templeWelcome, and camera untouched.
 */

import * as THREE from 'three';

const TOTAL_DURATION = 12.00;
const ORB_CENTER = new THREE.Vector3(0, 1.625, 0);
const PEDESTAL_TIP = new THREE.Vector3(0, 0.990, 0);
const RING_FULL_SCALE = 3.25;
const MOTES_COUNT = 192;


exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player
@'
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {SculpturesRememberController as S} from './src/visuals/sculptures-remember.js';
import {CathedralOfLightController as C} from './src/visuals/cathedral-of-light.js';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const dir='../exhibits/ogre_gallery/';
const buf=readFileSync(dir+'original/scene.glb');
const {scene:enhancedRoot}=await new 
GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');
const sceneData=JSON.parse(readFileSync(dir+'scene/scene.json'));
const enhancedExtrasGroup=new THREE.Group(),enhNodes=new Map();
enhancedRoot.traverse(o=>{const id=o.userData.placementId;if(id&&"'!enhNodes.has(id))enhNodes.set(id,o)});
const bound={enhancedRoot,enhancedExtrasGroup,enhNodes,sceneData};
globalThis.document={getElementById:()=>null,createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorSt
op(){}}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),clearRect(){},putImageData(){},fillRect(){}})})};
for (const cls of [S,C]) {
 const x=new cls();let n=0;const res={dispose(){n++}};
 x._disposeOnce(res);x._disposeOnce(res);
 assert.deepEqual([n,x.disposals,x.duplicateDisposals],[1,1,1]);
 console.log(cls.name,n,x.disposals,x.duplicateDisposals);
}
const s=new S();s.bind(bound);assert(s.topo.valid);
assert.equal(new Set(s.topo.sculptures.map(o=>o.node)).size,16);
console.log(s.topo.sculptures.map(o=>[o.id,o.data.pointCount,o.data.edgeCount,o.data.faceCount]));
for(const sc of s.topo.sculptures){const a=sc.data.edgeArr;for(let 
i=0;i<a.length;i+=6)assert(a[i]!=a[i+3]||a[i+1]!=a[i+4]||a[i+2]!=a[i+5])}
assert(s.trigger());assert(s.followers.every(f=>!f.carrier.matrixAutoUpdate));
let prev=0;
for(const t of [2.20,4.30,6.35,8.65,10.55,12.90]){
 for(const [i,o] of s.topo.sculptures.entries())o.node.rotation.y=t*(i+1)/11;
 s.step(t-prev);s.syncTransforms();prev=t;
 const a=s.getDebugState();assert.equal(a.maxSyncErr,0);console.log(t,a.phase,a.activeColumns,a.visiblePoints,a.visible
Edges,a.visibleFaces,a.activePlinths,a.polishVisible,a.disposals);
}
assert(s.polishGroup.visible);s.step(0,false);assert(!s.polishGroup.visible);s.step(0,true);assert(s.polishGroup.visibl
e);
assert(s.trigger());s.step(5);s.step(0,false);assert(!s.root&&!s.polishGroup.visible);s.dispose();s.dispose();
assert.equal(s.duplicateDisposals,0);assert.equal(enhancedExtrasGroup.children.length,0);console.log('"'cleanup',s.disp
osals,s.duplicateDisposals);
const 
p=enhancedRoot.getObjectByName('plinth_1');p.name='missing';s.bind(bound);assert("'!s.trigger());p.name='"'plinth_1';
s.bind({...bound,sceneData:{animations:sceneData.animations.slice(1)}});assert("'!s.trigger());console.log('"'missing 
plinth or track rejected');
'@ | node --input-type=module" in D:\zippieland
 exited 1 in 215ms:
SculpturesRememberController 1 1 1
file:///D:/zippieland/player/src/visuals/cathedral-of-light.js:105
  constructor({ hud, onStateChange }) {
                ^

TypeError: Cannot destructure property 'hud' of 'undefined' as it is undefined.
    at new CathedralOfLightController (file:///D:/zippieland/player/src/visuals/cathedral-of-light.js:105:17)
    at file:///D:/zippieland/player/[eval1]:16:10
    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)

Node.js v25.9.0

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player
@'
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {SculpturesRememberController as S} from './src/visuals/sculptures-remember.js';
import {CathedralOfLightController as C} from './src/visuals/cathedral-of-light.js';
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
const dir='../exhibits/ogre_gallery/';
const buf=readFileSync(dir+'original/scene.glb');
const {scene:enhancedRoot}=await new 
GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.byteLength),'');
const sceneData=JSON.parse(readFileSync(dir+'scene/scene.json'));
const enhancedExtrasGroup=new THREE.Group(),enhNodes=new Map();
enhancedRoot.traverse(o=>{const id=o.userData.placementId;if(id&&"'!enhNodes.has(id))enhNodes.set(id,o)});
const bound={enhancedRoot,enhancedExtrasGroup,enhNodes,sceneData};
globalThis.document={getElementById:()=>null,createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorSt
op(){}}),createImageData:(w,h)=>({data:new Uint8ClampedArray(w*h*4)}),clearRect(){},putImageData(){},fillRect(){}})})};
for (const cls of [S,C]) {
 const x=new cls({});let n=0;const res={dispose(){n++}};
 x._disposeOnce(res);x._disposeOnce(res);
 assert.deepEqual([n,x.disposals,x.duplicateDisposals],[1,1,1]);
 console.log(cls.name,n,x.disposals,x.duplicateDisposals);
}
const s=new S();s.bind(bound);assert(s.topo.valid);
assert.equal(new Set(s.topo.sculptures.map(o=>o.node)).size,16);
console.log(s.topo.sculptures.map(o=>[o.id,o.data.pointCount,o.data.edgeCount,o.data.faceCount]));
for(const sc of s.topo.sculptures){const a=sc.data.edgeArr;for(let 
i=0;i<a.length;i+=6)assert(a[i]!=a[i+3]||a[i+1]!=a[i+4]||a[i+2]!=a[i+5])}
assert(s.trigger());assert(s.followers.every(f=>!f.carrier.matrixAutoUpdate));
let prev=0;
for(const t of [2.20,4.30,6.35,8.65,10.55,12.90]){
 for(const [i,o] of s.topo.sculptures.entries())o.node.rotation.y=t*(i+1)/11;
 s.step(t-prev);s.syncTransforms();prev=t;
 const a=s.getDebugState();assert.equal(a.maxSyncErr,0);console.log(t,a.phase,a.activeColumns,a.visiblePoints,a.visible
Edges,a.visibleFaces,a.activePlinths,a.polishVisible,a.disposals);
}
assert(s.polishGroup.visible);s.step(0,false);assert(!s.polishGroup.visible);s.step(0,true);assert(s.polishGroup.visibl
e);
assert(s.trigger());s.step(5);s.step(0,false);assert(!s.root&&!s.polishGroup.visible);s.dispose();s.dispose();
assert.equal(s.duplicateDisposals,0);assert.equal(enhancedExtrasGroup.children.length,0);console.log('"'cleanup',s.disp
osals,s.duplicateDisposals);
const 
p=enhancedRoot.getObjectByName('plinth_1');p.name='missing';s.bind(bound);assert("'!s.trigger());p.name='"'plinth_1';
s.bind({...bound,sceneData:{animations:sceneData.animations.slice(1)}});assert("'!s.trigger());console.log('"'missing 
plinth or track rejected');
'@ | node --input-type=module" in D:\zippieland
 succeeded in 280ms:
SculpturesRememberController 1 1 1
CathedralOfLightController 1 1 1
[
  [ 'ogre_tiki_1', 83, 137, 86 ],
  [ 'ogre_tiki_2', 87, 161, 102 ],
  [ 'ogre_buoy', 116, 330, 220 ],
  [ 'ogre_shark2', 64, 151, 104 ],
  [ 'ogre_kingfish', 102, 219, 134 ],
  [ 'ogre_genie', 144, 426, 284 ],
  [ 'ogre_spaceshp', 156, 428, 280 ],
  [ 'ogre_sstation', 304, 886, 596 ],
  [ 'ogre_cog', 48, 138, 92 ],
  [ 'ogre_spider', 346, 834, 556 ],
  [ 'ogre_the_eye', 26, 46, 28 ],
  [ 'ogre_sword', 93, 249, 166 ],
  [ 'ogre_chair', 48, 108, 72 ],
  [ 'ogre_table', 40, 90, 60 ],
  [ 'ogre_lamp1', 44, 114, 76 ],
  [ 'ogre_vase', 120, 354, 236 ]
]
2.2 survey 6 0 0 0 0 false 0
4.3 vertices 0 1821 0 0 0 false 0
6.35 edges 0 1821 4671 0 0 false 0
8.65 faces 0 1821 4671 3092 0 false 0
10.55 exhibition 0 0 0 3092 16 false 0
12.9 idle 0 0 0 0 0 true 206
cleanup 418 0
missing plinth or track rejected

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
from pathlib import Path
import ast,collections
src=Path(\"tools/qa/capture_screenshots.py\").read_bytes()
t=ast.parse(src)
names=[]
for n in ast.walk(t):
 if isinstance(n,ast.Call) and getattr(n.func,\"attr\",\"\")==\"screenshot\":
  files=[c.value for c in ast.walk(n) if isinstance(c,ast.Constant) and str(c.value).endswith(\".png\")]
  if not files:print(n.lineno,ast.unparse(n))
  names+=files
print(\"literal names\",len(names),\"duplicate\",[p for p,n in collections.Counter(names).items() if n>1])
print(\"unlisted\",sorted({p.name for p in Path(\"qa_screenshots\").glob(\"*.png\")}-set(names)))
'@ | python -B -
Select-String player/src/main.js -Pattern 'setEdition\\(|setXRay\\(' | ForEach-Object {\""'$($_.LineNumber) 
$($_.Line)"}; $q=Get-Content tools/qa/capture_screenshots.py; $q[1576..1618]; $m=Get-Content player/src/main.js; 
$m[5714..5746] ' in D:\zippieland
 succeeded in 280ms:
2007 page.screenshot(path=str(tl_path))
2026 page.screenshot()
2035 page.screenshot()
literal names 75 duplicate ['01_hub.png']
unlisted ['11_ogre_gallery.png', '12_virtual_hand_1992.png', '14_castle_1997.png', '15_temple_orb_1997.png', 
'15b_temple_remembers.png', '18_time_lens_scuba.png', '19_castle_aurora_night.png']
380   onSetEdition: (ed) => setEdition(ed, false),
381   onToggleSplit: () => setEdition(state.edition, !state.splitActive),
388   onToggleXRay: () => setXRay(!state.xrayActive),
402   onToggleEdition: () => setEdition(state.edition === 'original' ? 'enhanced' : 'original', false),
403   onToggleSplit: () => setEdition(state.edition, !state.splitActive),
929 function setXRay(enabled) {
944   if (state.bound) state.bound.setXRay(state.xrayActive);
964 function setEdition(mode, splitActive = false) {
1407   bound.setXRay(state.xrayActive);
1704   if (state.xrayActive) setXRay(true);
5238   if (state.splitActive) setEdition('enhanced', false);
6482       setEdition(state.edition === 'original' ? 'enhanced' : 'original', false);
6485     if (state.mode === 'exhibit') setEdition(state.edition, !state.splitActive);
6487     if (state.mode === 'exhibit') setXRay(!state.xrayActive);
7044   setEdition: (ed, split) => setEdition(ed, split),
7150   setXRay: (v) => setXRay(v),
            cl_orb_prio = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            # Wait out orb or re-enter clean temple for 10-cycle rendered stress test
            page.evaluate("async () => { await window.__ZIPPIELAND__.enterExhibit('temple', { edition: 'enhanced', 
viewpoint: 0 }); window.__ZIPPIELAND__.stepSim(6.5); }")
            wait_frames(page, 2)
            cl_mem_stress_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("""async () => {
                const z = window.__ZIPPIELAND__;
                for (let c = 0; c < 10; c++) {
                    z.triggerCathedralLight();
                    if (c % 2 === 0) {
                        z.stepSim(6.5); await new Promise((r) => requestAnimationFrame(() => 
requestAnimationFrame(r)));
                        z.stepSim(2.7); await new Promise((r) => requestAnimationFrame(() => 
requestAnimationFrame(r)));
                        z.stepSim(2.9);
                    } else {
                        z.stepSim(5.5); await new Promise((r) => requestAnimationFrame(() => 
requestAnimationFrame(r)));
                        z.cancelCathedralLight();
                    }
                    await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
                }
            }""")
            wait_frames(page, 2)
            cl_stress = page.evaluate("() => window.__ZIPPIELAND__.getCathedralLightState()")
            cl_mem_stress_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")

            expected_radii = [3.02, 2.30, 1.58, 0.86]
            cl_radii_ok = bool(cl_15c and len(cl_15c.get("waveRadii", [])) == 4 and all(abs(cl_15c["waveRadii"][i] - 
expected_radii[i]) <= 0.015 for i in range(4)))
            assertions["cathedral_light_state"] = {
                "rim_active_count": cl_rim_active_count,
                "rim_during_welcome": cl_rim_during_welcome,
                "welcome_rej": cl_welcome_rej,
                "orig_rej": cl_orig_rej,
                "split_rej": cl_split_rej,
                "tl_rej": cl_tl_rej,
                "xray_rej": cl_xray_rej,
                "dock_enh": cl_dock_enh,
                "dock_split": cl_dock_split,
                "inv": cl_inv,
                "p15c": cl_15c,
                "p15c_toast_hidden": cl_15c_toast_hidden,
                "radii_ok": cl_radii_ok,
                "proc": cl_proc,
                "p15d": cl_15d,
function stepOrbRitual(dt, isCharging) {
  if (state.exhibitId !== 'temple' || !state.templeOrbSim) return;
  const r = state.orbRitual;
  const fx = state.bound?.fxRefs;
  if (isCharging && !state.templeOrbSim.active) {
    if (cathedralLight.isActive()) cancelCathedralLight();
    r.charge = Math.min(1.0, r.charge + dt * 0.75);
    xrRig.pulseHaptic('both', 0.15 + r.charge * 0.4, 25);
    if (r.charge >= 1.0) {
      state.templeOrbSim.trigger();
      r.charge = 0;
      r.completed = true;
      state.earnedStamps.add('orb_keeper');
      state.pendingHomecomingStamp = 'orb_keeper';
      savePassport();
      spatialAudio.playChime(523.25, [0, 2, 0], 0.45);
      setTimeout(() => spatialAudio.playChime(659.25, [0, 2.2, 0], 0.4), 120);
      setTimeout(() => spatialAudio.playChime(783.99, [0, 2.4, 0], 0.35), 240);
      xrRig.pulseHaptic('both', 0.85, 110);
      const b = document.getElementById('btn-temple-ritual');
      if (b) { b.textContent = 'Orb Keeper �~.'; b.classList.add('active'); }
      hud.showToast('�~. ORB KEEPER STAMP EARNED �?" Temple Resonance Ritual awakened! �~.', 3800);
    }
  } else {
    r.charge = Math.max(0, r.charge - dt * 0.6);
  }
  if (fx?.templeRitualLight) fx.templeRitualLight.intensity = r.charge * 32.0;
  if (fx?.templeHaloMat && !state.templeOrbSim.active) {
    fx.templeHaloMat.opacity = Math.max(fx.templeHaloMat.opacity, r.charge * 0.65);
  }
  syncCathedralLightBtn();
}


codex
# Astra Formal QA Review #43 — GO

**Sprint 43 · OGRE & PRISM Sculpture Garden**  
*“The Sculptures Remember Their Making”*

**No blocking code, disposal, archival, or isolation defects found.** All three Sprint 42 carryovers are accepted.

## Scores

| Category | Score |
|---|---:|
| 11b — PRISM Survey | **9.8/10** |
| 11c — Living Wireframe | **9.9/10** |
| 11d — Golden Exhibition | **9.7/10** |
| Carryover A — Archival SHA-256 protection | **10/10** |
| Carryover B — Temple regressions | **9.8/10** |
| Carryover C — Disposal instrumentation | **10/10** |
| Craft & Disposal Safety | **9.9/10** |
| **Overall** | **9.8/10** |
| **Archival Purity** | **10/10 ×19** |

**11c is the standout.** The illuminated spider topology makes the recovered polygon construction immediately legible. 
The architectural drafting in 11b and restrained golden resolution in 11d give the choreography a convincing beginning 
and ending.

## Verification

- **Geometry** — Independently reproduced all topology counts against the actual GLB, including 1,821 points, 4,671 
nonzero edges and 3,092 faces.
- **Synchronization** — Confirmed zero carrier error across all five phases. Saved QA confirms 16/16 advancing 
turntables with zero quaternion divergence.
- **Disposal** — Independently exercised both WeakSet guards. Each duplicate attempt produced exactly one disposal and 
one duplicate detection. Rendered stress results show unchanged memory.
- **Archival** — Independently matched all six pinned SHA-256 digests against both working files and committed Git 
blobs. All six capture write paths are absent.
- **Isolation** — Enhanced-only eligibility, interruption, persistent polish gating, silent playback and scoped dock 
styling pass review.

The in-memory Vite build and 12 read-only converter tests passed independently. I relied on your successful full 
converter run and saved Playwright report for the file-writing and browser tests.

## Sprint 44 carryovers — non-blocking

1. Remove the redundant second `syncTransforms()` call during normal rendered playback.
2. Restore courtyard polish synchronously when disabling X-Ray, avoiding the current one-frame dependency.
3. Strengthen Temple QA by asserting Cathedral is active immediately before Ritual interruption and explicitly gating 
zero duplicate disposals.

## Sprint 44 — Design seed approved

**1992 REND386 Demo Room**  
*“The Room Remembers Its Inhabitant”*

Threshold → Footsteps → Work → Presence → Departure.

Preserve the existing Museum in the Gap entrance and authentic animation tracks. This completes **13-of-13 individual 
exhibit showcases**, with **0 Meshy credits and zero AI meshes**.

**Formal sign-off — GO. Commit Sprint 43 and proceed to Sprint 44.** Include the currently untracked controller and 
three new screenshots in the commit.
tokens used
78,396
# Astra Formal QA Review #43 — GO

**Sprint 43 · OGRE & PRISM Sculpture Garden**  
*“The Sculptures Remember Their Making”*

**No blocking code, disposal, archival, or isolation defects found.** All three Sprint 42 carryovers are accepted.

## Scores

| Category | Score |
|---|---:|
| 11b — PRISM Survey | **9.8/10** |
| 11c — Living Wireframe | **9.9/10** |
| 11d — Golden Exhibition | **9.7/10** |
| Carryover A — Archival SHA-256 protection | **10/10** |
| Carryover B — Temple regressions | **9.8/10** |
| Carryover C — Disposal instrumentation | **10/10** |
| Craft & Disposal Safety | **9.9/10** |
| **Overall** | **9.8/10** |
| **Archival Purity** | **10/10 ×19** |

**11c is the standout.** The illuminated spider topology makes the recovered polygon construction immediately legible. The architectural drafting in 11b and restrained golden resolution in 11d give the choreography a convincing beginning and ending.

## Verification

- **Geometry** — Independently reproduced all topology counts against the actual GLB, including 1,821 points, 4,671 nonzero edges and 3,092 faces.
- **Synchronization** — Confirmed zero carrier error across all five phases. Saved QA confirms 16/16 advancing turntables with zero quaternion divergence.
- **Disposal** — Independently exercised both WeakSet guards. Each duplicate attempt produced exactly one disposal and one duplicate detection. Rendered stress results show unchanged memory.
- **Archival** — Independently matched all six pinned SHA-256 digests against both working files and committed Git blobs. All six capture write paths are absent.
- **Isolation** — Enhanced-only eligibility, interruption, persistent polish gating, silent playback and scoped dock styling pass review.

The in-memory Vite build and 12 read-only converter tests passed independently. I relied on your successful full converter run and saved Playwright report for the file-writing and browser tests.

## Sprint 44 carryovers — non-blocking

1. Remove the redundant second `syncTransforms()` call during normal rendered playback.
2. Restore courtyard polish synchronously when disabling X-Ray, avoiding the current one-frame dependency.
3. Strengthen Temple QA by asserting Cathedral is active immediately before Ritual interruption and explicitly gating zero duplicate disposals.

## Sprint 44 — Design seed approved

**1992 REND386 Demo Room**  
*“The Room Remembers Its Inhabitant”*

Threshold → Footsteps → Work → Presence → Departure.

Preserve the existing Museum in the Gap entrance and authentic animation tracks. This completes **13-of-13 individual exhibit showcases**, with **0 Meshy credits and zero AI meshes**.

**Formal sign-off — GO. Commit Sprint 43 and proceed to Sprint 44.** Include the currently untracked controller and three new screenshots in the commit.
