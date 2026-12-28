codex : OpenAI Codex v0.180.0-alpha.5.1
At line:23 char:18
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
session id: 01a2bcd2-869f-7e82-ba5a-0d5d784ed4b6
--------
user
You are Codex Astra performing final targeted sign-off QA Review #40c on Zippieland (D:\zippieland), branch 
feat/overnight-webxr-vertical-slice, Milestone Sprint 40: 1992 Virtual Hand — "The First Touch" (0 cr, zero AI meshes) 
+ Sprint 39 Slab World carryover.

Both remaining 40A lines from your Review #40b have been fixed:
1. player/src/visuals/first-touch.js (pollXrGestures):
   - Sets 	his.xrRearmed = false; this.xrHasSeenPinch = true; ONLY AFTER const ok = onTrigger ? onTrigger() : false; 
if (ok) succeeds (so trigger()'s internal dispose() no longer clears xrHasSeenPinch!).
2. player/src/main.js (stepHandSimulation):
   - Changed } else if (!xrFrame && firstTouch.xrTrackingActive) to } else if (firstTouch.xrTrackingActive) so missing 
refSpace OR missing inputSources (even when xrFrame is present) resets tracking & clears sim.xrActive.

Verified results:
- End-to-end synthetic Node XR test executing REAL t.trigger(bound, baseSim):
  {"hasSeenPinchAfterTrigger":true,"phaseAfterTrigger":"awakening","heldElapsed":4.9,"heldPhase":"pinch_universe","open
Elapsed":5,"openPhase":"palm_constellation","pendingConsumed":true,"trackingCleared":true,"xrActiveCleared":true} -> 
PASS!
- 
pm run test:converter: 13/13 PASS (423 ms).
- 
pm run build: clean (209 ms).
- 12_virtual_hand_1992.png: 174,854 bytes, git diff --name-only HEAD -- qa_screenshots/12_virtual_hand_1992.png is 
empty.
- Existing 72/72 Playwright QA report from the immediately preceding identical-visuals run: exit 0, console_errors=[], 
page_errors=[], first_touch_proven=true (wave_orig_diff_20fps=0.0, wave_xray_diff_20fps=0.0), 
slab_carryover_proven=true (cyan_shadow_active=true, magenta_emissive_active=true), slab_light_memory_proven=true.

Please verify both lines directly in the repo and give a brief final sign-off:
- Verdict: GO or HOLD
- Final scorecard (12b, 12c, 12d, 13c/13d Slab carryover, Craft & Isolation/Disposal Safety, Overall, Archival Purity 
10/10 x16).
- Confirm Sprint 41 ("The Kingdom Draws Itself", 0 cr, zero AI meshes) + 3 non-blocking polish items.

codex
I’ll check both XR fixes on the requested branch, then compare the QA evidence with the previous review’s scorecard 
and Sprint 41 handoff.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git branch --show-current
git status --short
git log -3 --oneline
rg -n -C 12 'const ok = onTrigger|else if \\(firstTouch.xrTrackingActive\\)' player/src/visuals/first-touch.js 
player/src/main.js
rg --files -g '*40*' -g '*[Qq][Aa]*' -g '*[Rr][Ee][Vv][Ii][Ee][Ww]*' -g '*[Ss][Pp][Rr][Ii][Nn][Tt]*' | Select-Object 
-First 100" in D:\zippieland
 exited 1 in 250ms:
feat/overnight-webxr-vertical-slice
 M player/src/audio/spatial-audio.js
 M player/src/main.js
 M player/src/sim/hand-rig.js
 M player/src/style.css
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
 M qa_screenshots/11_ogre_gallery.png
 M qa_screenshots/13_slab_world_1996.png
 M qa_screenshots/13b_slabs_green_transmission.png
 M qa_screenshots/13c_slabs_seven_gathering.png
 M qa_screenshots/13d_slabs_white_unity.png
 M qa_screenshots/14_castle_1997.png
 M qa_screenshots/15_temple_orb_1997.png
 M qa_screenshots/15b_temple_remembers.png
 M qa_screenshots/16_stairway_hub_1997.png
 M qa_screenshots/16b_stairway_trails.png
 M qa_screenshots/16c_stairway_silver_constellations.png
 M qa_screenshots/16d_stairway_six_doors_harmony.png
 M qa_screenshots/17_squisher_1997.png
 M qa_screenshots/17b_squisher_unfolding.png
 M qa_screenshots/17c_squisher_marey_37.png
 M qa_screenshots/17d_squisher_collapse.png
 M qa_screenshots/18_time_lens_scuba.png
 M qa_screenshots/19_castle_aurora_night.png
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
?? player/src/visuals/first-touch.js
?? qa_screenshots/12b_hand_pinch_universe.png
?? qa_screenshots/12c_hand_palm_constellation.png
?? qa_screenshots/12d_hand_1992_silhouette.png
?? research/Astra_Sprint40_Design.md
?? research/Astra_Sprint40_FirstTouch_QA.md
?? research/Astra_Sprint40b_Signoff.md
df18b85 feat(slabs): Sprint 39 The Seven Ways Light Remembers (Astra #39 GO 9.8/10, 69 PNGs, 0 cr)
bba0205 feat(stairway): Sprint 38 'The Six Doors Remember' + Squisher polish (9.8/10 GO, 0 cr)
3cf7faa feat(squisher): Sprint 37 'The Moment Before Impact' Marey 37 (9.8/10 GO, 0 cr)
rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:5 char:1
+ rg -n -C 12 'const ok = onTrigger|else if \(firstTouch.xrTrackingActi ...
+ ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 
rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:6 char:1
+ rg --files -g '*40*' -g '*[Qq][Aa]*' -g '*[Rr][Ee][Vv][Ii][Ee][Ww]*'  ...
+ ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-Content -Encoding utf8 
research/Astra_Sprint40b_Signoff.md
Select-String -Path player/src/visuals/first-touch.js,player/src/main.js -Pattern 'const ok = onTrigger|else if 
\\(firstTouch.xrTrackingActive\\)' -Context 15,14
(Get-Item qa_screenshots/12_virtual_hand_1992.png).Length
git diff --name-only HEAD -- qa_screenshots/12_virtual_hand_1992.png
node -e \"let q=require('./qa_screenshots/qa_report.json');console.log(Object.keys(q));for(let k of 
Object.keys(q))if(/slab|first_touch|errors/.test(k))console.log(k,JSON.stringify(q[k]).slice(0,1300))\"" in 
D:\zippieland
 succeeded in 784ms:
codex : OpenAI Codex v0.180.0-alpha.5.1
At line:25 char:18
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
session id: 01a2bccf-81d1-7cf3-9784-25d3a7807dcb
--------
user
You are Codex Astra performing targeted sign-off QA Review #40b on Zippieland (D:\zippieland), branch 
feat/overnight-webxr-vertical-slice, Milestone Sprint 40: 1992 Virtual Hand - "The First Touch" (0 cr, zero AI meshes) 
+ Sprint 39 Slab World carryover.

All 3 blockers from your Review #40 (40A, 40B, 40C) have been fixed. Please verify directly in the repo:
1. **40A - XR pinch-to-open sequencing** (player/src/main.js stepHandSimulation + player/src/visuals/first-touch.js 
pollXrGestures/stepSubstep/dispose):
   - pollXrGestures now runs BOTH while idle AND during active playback (and resets timers + clears sim.xrActive on 
missing xrFrame/refSpace/inputSources/hand/joints).
   - stepSubstep holds elapsed <= 4.90 inside pinch_universe while XR pinch is held without xrPendingOpen; consumes 
buffered xrPendingOpen once t >= 5.00; clears sim.xrActive when xrApplied is false.
   - dispose() clears palmObj = null and resets XR timers/latches.
   - Synthetic Node XR test PASSED: heldElapsed=4.9, openHoldAfter=0.3, pendingOpen=true, afterOpenElapsed=5.05, 
afterOpenPhase='palm_constellation', pendingConsumed=true, trackingAfterLoss=false, xrActiveAfterLoss=false, 
xrOpenHoldAfterLoss=0.
2. **40B - Archival screenshot preservation** (tools/qa/capture_screenshots.py + 
qa_screenshots/12_virtual_hand_1992.png):
   - Restored committed 12_virtual_hand_1992.png (174,854 bytes, git diff --name-only HEAD -- 
qa_screenshots/12_virtual_hand_1992.png is empty!).
   - capture_screenshots.py only writes 12_virtual_hand_1992.png if missing ("Preserved existing archival baseline 
12_virtual_hand_1992.png").
3. **40C - Animated Wave isolation at 20 FPS** (player/src/main.js stepHandSimulation + 
tools/qa/capture_screenshots.py):
   - state.handSim.step(dt) now runs ONCE with full dt identically whether First Touch is active or idle; only 
firstTouch.stepSubstep substeps <= 1/60s!
   - Full 72/72 Playwright QA rerun exited 0 (console_errors: [], page_errors: []):
     - first_touch_proven: true (wave_orig_diff_20fps=0.0, wave_xray_diff_20fps=0.0)
     - slab_carryover_proven: true (cyan_shadow_active=true, magenta_emissive_active=true explicitly gated)
     - slab_light_memory_proven: true

Give a concise final sign-off:
- Verdict: GO or HOLD
- Final updated scores (12b, 12c, 12d, 13c/13d Slab carryover, Craft & Isolation/Disposal Safety, Overall, and 
Archival Purity 10/10 x16?).
- Note confirmation of Sprint 41 ("The Kingdom Draws Itself", 0 cr, zero AI meshes) + the 3 tiny non-blocking polish 
items.

codex
I'll check the branch, the three fixes, and the saved QA evidence, then look up the previous scorecard and Sprint 41 
notes so the sign-off uses the same criteria.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git branch --show-current; git log -4 
--oneline; git status --short | Select-Object -First 100; Get-ChildItem -Name; rg -l -i 'Review #40|Kingdom Draws 
Itself|Archival Purity|40A -' -g '*.md' -g '*.txt' -g '*.json' | Select-Object -First 60" in D:\zippieland
 exited 1 in 336ms:
feat/overnight-webxr-vertical-slice
df18b85 feat(slabs): Sprint 39 The Seven Ways Light Remembers (Astra #39 GO 9.8/10, 69 PNGs, 0 cr)
bba0205 feat(stairway): Sprint 38 'The Six Doors Remember' + Squisher polish (9.8/10 GO, 0 cr)
3cf7faa feat(squisher): Sprint 37 'The Moment Before Impact' Marey 37 (9.8/10 GO, 0 cr)
f3d0c12 feat(keyboard): Sprint 36 'The Keys Remember' + audio/XR safety (9.7/10 GO, 0 cr)
 M player/src/audio/spatial-audio.js
 M player/src/main.js
 M player/src/sim/hand-rig.js
 M player/src/style.css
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
 M qa_screenshots/11_ogre_gallery.png
 M qa_screenshots/13_slab_world_1996.png
 M qa_screenshots/13b_slabs_green_transmission.png
 M qa_screenshots/13c_slabs_seven_gathering.png
 M qa_screenshots/13d_slabs_white_unity.png
 M qa_screenshots/14_castle_1997.png
 M qa_screenshots/15_temple_orb_1997.png
 M qa_screenshots/15b_temple_remembers.png
 M qa_screenshots/16_stairway_hub_1997.png
 M qa_screenshots/16b_stairway_trails.png
 M qa_screenshots/16c_stairway_silver_constellations.png
 M qa_screenshots/16d_stairway_six_doors_harmony.png
 M qa_screenshots/17_squisher_1997.png
 M qa_screenshots/17b_squisher_unfolding.png
 M qa_screenshots/17c_squisher_marey_37.png
 M qa_screenshots/17d_squisher_collapse.png
 M qa_screenshots/18_time_lens_scuba.png
 M qa_screenshots/19_castle_aurora_night.png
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
?? player/src/visuals/first-touch.js
?? qa_screenshots/12b_hand_pinch_universe.png
?? qa_screenshots/12c_hand_palm_constellation.png
?? qa_screenshots/12d_hand_1992_silhouette.png
?? research/Astra_Sprint40_Design.md
?? research/Astra_Sprint40_FirstTouch_QA.md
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
At line:2 char:118
+ ... s --short | Select-Object -First 100; Get-ChildItem -Name; rg -l -i ' ...
+                                                                ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-Content -Encoding UTF8 
research/Astra_Sprint40_FirstTouch_QA.md; Get-Content -Encoding UTF8 research/Astra_Sprint40_Design.md | Select-Object 
-Last 55; Get-ChildItem research -Name | Select-Object -Last 40; Select-String -Path research/*.md,*.md -Pattern 
'Kingdom Draws Itself|Review #40|Sprint 41' | Select-Object -Last 20; git diff --name-only HEAD -- 
qa_screenshots/12_virtual_hand_1992.png; git rev-parse HEAD:qa_screenshots/12_virtual_hand_1992.png; git hash-object 
qa_screenshots/12_virtual_hand_1992.png; (Get-Item qa_screenshots/12_virtual_hand_1992.png).Length; (Get-ChildItem 
qa_screenshots/*.png).Count" in D:\zippieland
 succeeded in 912ms:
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
session id: 01a2bcc7-6e0f-7142-a82f-ed06ce4985a4
--------
user
You are Codex Astra performing formal QA Review #40 on Zippieland (D:\zippieland), branch 
feat/overnight-webxr-vertical-slice, Milestone Sprint 40: 1992 Virtual Hand - "The First Touch" (0 Meshy credits, zero 
AI meshes) + ALL 3 Astra #39 Slab World carryover fixes.

Please inspect directly in the repo:
1. player/src/visuals/first-touch.js (FirstTouchController, own-mesh tip extraction, 5 dynamic ribbons, calibrated 
pinch universe, 6 procedural miniature landmarks, welded 11-segment silhouette echo with tip-to-wrist shader fade, 
XRHand gesture detector, deduplicated ownedGeos/Mats/Texs disposal).
2. player/src/sim/hand-rig.js (FIRST_TOUCH_PINCH, copyStateFrom, setCustomTargets, blendToward, 
getSegmentAnglesSnapshot; POSES.pinch untouched).
3. player/src/audio/spatial-audio.js (chimeStarts counter).
4. player/src/main.js (stepHandSimulation shared substep helper, QA manual clock, btn-first-touch, 
Edition/XRay/TimeLens/pose cancellations, Slab carryover Fixes 39A/39B/39C + dtA >= -1e-6 float guard).
5. player/src/style.css (Hand-only compact padding + disabled btn-first-touch).
6. tools/qa/capture_screenshots.py (first_touch_proven + slab_carryover_proven suites; 12_virtual_hand_1992.png 
preserved).

Verified 72/72 Playwright WebGL2 QA results (console_errors: [], page_errors: [], exit code 0):
- first_touch_proven: true
  - Edition guards: orig/split/timelens/xray all false.
  - Dock: Enhanced vrRight=1243.51 (scrollW 1061 === clientW 1061); Split vrRight=1290.01 (scrollW 1154 === clientW 
1154).
  - Real DOM 'g' trigger & dock 'Touch (G)' start/cancel; Audio Off chimes_delta=0.
  - Distal tips resolved: thumb [-0.05,0.2,-0.049], index [0.002,0.25,-0.049], middle [0.002,0.3,-0.049], ring 
[0.002,0.25,-0.049], pinky [0.002,0.2,-0.049].
  - Trails at t=1.65s: 5 moving trails, minTrailSamples>=20, maxTrailHeadError=0.
  - 12b_hand_pinch_universe.png (t=3.85s): pinchGapMeters=0.285, pinchMidErr=0, 3 rings, 2 polyhedra, 24 stars, toast 
hidden.
  - 12c_hand_palm_constellation.png (t=6.60s): all 6 landmarks [whale,monolith,prism,stairway,keyboard,castle] 
inView=true, minCenterSepPx=219.5, toast hidden (widened rx 0.78->0.90 so pink keyboard clears thumb completely!).
  - 12d_hand_1992_silhouette.png (t=9.65s): echoUniqueSegs=11, constellation/universe/trails all hidden, toast hidden.
  - Isolation: orig_max_diff=0.0, xray_max_diff=0.0, enh_restore_diff=0.0.
  - Mid-universe cancels: orig/split/timelens/xray/pose/exit ALL true (awaited enterExhibit in QA loop).
  - Disposal & 10-cycle mixed stress: ownedGeo/Mat/Tex=0, mem_stress_base (2598 geos, 88 texs) === mem_stress_after 
(2598 geos, 88 texs).
- slab_carryover_proven: true & slab_light_memory_proven: true
  - drawU monotonically increasing [0.03668, 0.03762, 0.03907] at 0.39/0.40/0.41s.
  - All 7 contact errors = 0.0 m; Cyan 6th arrived w/ shadow active; Magenta 7th arrived w/ emissive active.
  - 13c (t=6.9s): core/halo/spark opacities all 0, 7 filaments growing cleanly.
  - Beam base Y errors at 7.45/7.60/7.80s = all 0.0 m.

Give a concise formal QA verdict covering:
- Verdict: GO or HOLD (list any blocking code/disposal/archival/XR defects!)
- Scores (x/10): 12b, 12c, 12d, 13c/13d Slab carryover, Craft & Isolation/Disposal Safety, Overall, and Archival 
Purity (10/10?).
- Up to 3 small non-blocking polish items to fold into Sprint 41.
- Confirmation of Sprint 41 design seed: 1997 Fairy-tale Castle - "The Kingdom Draws Itself" (0 cr, zero AI meshes).

codex
I'll inspect the six files, the QA assertions, and the saved captures, then separate any release blockers from Sprint 
41 polish.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Get-Location; git branch --show-current; 
git status --short; git log -3 --oneline; Get-Item player/src/visuals/first-touch.js,player/src/sim/hand-rig.js,player/
src/audio/spatial-audio.js,player/src/main.js,player/src/style.css,tools/qa/capture_screenshots.py | Select-Object 
Name,Length; rg --files --hidden --no-ignore -g "12*.png" -g "13*.png" -g "*report*.json" -g "!**/node_modules/**" -g 
"!**/.git/**" | Select-Object -First 80' in D:\zippieland
 exited 1 in 322ms:

feat/overnight-webxr-vertical-slice
 M player/src/audio/spatial-audio.js
 M player/src/main.js
 M player/src/sim/hand-rig.js
 M player/src/style.css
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
 M qa_screenshots/09b_car_wind_airplane.png
 M qa_screenshots/09c_car_wind_landing.png
 M qa_screenshots/11_ogre_gallery.png
 M qa_screenshots/12_virtual_hand_1992.png
 M qa_screenshots/13_slab_world_1996.png
 M qa_screenshots/13b_slabs_green_transmission.png
 M qa_screenshots/13c_slabs_seven_gathering.png
 M qa_screenshots/13d_slabs_white_unity.png
 M qa_screenshots/14_castle_1997.png
 M qa_screenshots/15_temple_orb_1997.png
 M qa_screenshots/15b_temple_remembers.png
 M qa_screenshots/16_stairway_hub_1997.png
 M qa_screenshots/16b_stairway_trails.png
 M qa_screenshots/16c_stairway_silver_constellations.png
 M qa_screenshots/16d_stairway_six_doors_harmony.png
 M qa_screenshots/17_squisher_1997.png
 M qa_screenshots/17b_squisher_unfolding.png
 M qa_screenshots/17c_squisher_marey_37.png
 M qa_screenshots/17d_squisher_collapse.png
 M qa_screenshots/18_time_lens_scuba.png
 M qa_screenshots/19_castle_aurora_night.png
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
?? player/src/visuals/first-touch.js
?? qa_screenshots/12b_hand_pinch_universe.png
?? qa_screenshots/12c_hand_palm_constellation.png
?? qa_screenshots/12d_hand_1992_silhouette.png
?? research/Astra_Sprint40_Design.md
df18b85 feat(slabs): Sprint 39 The Seven Ways Light Remembers (Astra #39 GO 9.8/10, 69 PNGs, 0 cr)
bba0205 feat(stairway): Sprint 38 'The Six Doors Remember' + Squisher polish (9.8/10 GO, 0 cr)
3cf7faa feat(squisher): Sprint 37 'The Moment Before Impact' Marey 37 (9.8/10 GO, 0 cr)
Path         
----         
D:\zippieland

Name   : first-touch.js
Length : 47402


Name   : hand-rig.js
Length : 8476


Name   : spatial-audio.js
Length : 6741


Name   : main.js
Length : 282540


Name   : style.css
Length : 12083


Name   : capture_screenshots.py
Length : 163348

rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:2 char:289
+ ... ols/qa/capture_screenshots.py | Select-Object Name,Length; rg --files ...
+                                                                ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Get-Content 
player/src/visuals/first-touch.js -Encoding UTF8 -TotalCount 450' in D:\zippieland
 succeeded in 128ms:
/**
 * Milestone Sprint 40: 1992 Virtual Hand - "The First Touch" (Enhanced-only, 0 Meshy credits, zero AI meshes).
 * Layers a temporary VirtualHandSim choreography strictly inside enhancedExtrasGroup without ever touching
 * state.handSim, origNodes, xrayNodes, or source GLB geometry/materials.
 */

import * as THREE from 'three';
import { VirtualHandSim, FIRST_TOUCH_PINCH } from '../sim/hand-rig.js';

const TRAIL_SAMPLES = 40;
const DISTAL_SPECS = [
  { segnum: 2,  role: 'thumb_distal',  name: 'thumb',  color: '#FFBE55', hz: 261.63 },
  { segnum: 4,  role: 'index_distal',  name: 'index',  color: '#42F5FF', hz: 293.66 },
  { segnum: 6,  role: 'middle_distal', name: 'middle', color: '#F5FAFF', hz: 329.63 },
  { segnum: 8,  role: 'ring_distal',   name: 'ring',   color: '#B994FF', hz: 392.00 },
  { segnum: 10, role: 'pinky_distal',  name: 'pinky',  color: '#FF72BE', hz: 440.00 },
];

const LANDMARK_SPECS = [
  { id: 'whale',    color: '#38F2FF' },
  { id: 'monolith', color: '#B98BFF' },
  { id: 'prism',    color: '#FFF4D2' },
  { id: 'stairway', color: '#FFB84D' },
  { id: 'keyboard', color: '#FF6EB4' },
  { id: 'castle',   color: '#5FFFD0' },
];

const PHASE_DURATION = 11.2;

function smoothstep(edge0, edge1, x) {
  const t = THREE.MathUtils.clamp((x - edge0) / (edge1 - edge0), 0, 1);
  return t * t * (3 - 2 * t);
}

function makeRadialTex(hex = '#ffffff') {
  const c = document.createElement('canvas');
  c.width = c.height = 64;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 31);
  g.addColorStop(0.0, '#ffffff');
  g.addColorStop(0.32, hex);
  g.addColorStop(0.68, hex + '66');
  g.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 64, 64);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function pushSeg(arr, x0, y0, z0, x1, y1, z1) {
  arr.push(x0, y0, z0, x1, y1, z1);
}

function pushBox(arr, cx, cy, cz, w, h, d) {
  const hx = w * 0.5;
  const hy = h * 0.5;
  const hz = d * 0.5;
  const x0 = cx - hx, x1 = cx + hx;
  const y0 = cy - hy, y1 = cy + hy;
  const z0 = cz - hz, z1 = cz + hz;
  pushSeg(arr, x0, y0, z0, x1, y0, z0);
  pushSeg(arr, x1, y0, z0, x1, y0, z1);
  pushSeg(arr, x1, y0, z1, x0, y0, z1);
  pushSeg(arr, x0, y0, z1, x0, y0, z0);
  pushSeg(arr, x0, y1, z0, x1, y1, z0);
  pushSeg(arr, x1, y1, z0, x1, y1, z1);
  pushSeg(arr, x1, y1, z1, x0, y1, z1);
  pushSeg(arr, x0, y1, z1, x0, y1, z0);
  pushSeg(arr, x0, y0, z0, x0, y1, z0);
  pushSeg(arr, x1, y0, z0, x1, y1, z0);
  pushSeg(arr, x1, y0, z1, x1, y1, z1);
  pushSeg(arr, x0, y0, z1, x0, y1, z1);
}

function pushRingXY(arr, cx, cy, cz, r, segs = 12) {
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    pushSeg(
      arr,
      cx + Math.cos(a0) * r, cy + Math.sin(a0) * r, cz,
      cx + Math.cos(a1) * r, cy + Math.sin(a1) * r, cz
    );
  }
}

function pushCylinderY(arr, cx, y0, y1, cz, r, segs = 8) {
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    const x0 = cx + Math.cos(a0) * r, z0 = cz + Math.sin(a0) * r;
    const x1 = cx + Math.cos(a1) * r, z1 = cz + Math.sin(a1) * r;
    pushSeg(arr, x0, y0, z0, x1, y0, z1);
    pushSeg(arr, x0, y1, z0, x1, y1, z1);
    if (i % 2 === 0) pushSeg(arr, x0, y0, z0, x0, y1, z0);
  }
}

function pushConeY(arr, cx, y0, y1, cz, r, segs = 8) {
  for (let i = 0; i < segs; i++) {
    const a0 = (i / segs) * Math.PI * 2;
    const a1 = ((i + 1) / segs) * Math.PI * 2;
    const x0 = cx + Math.cos(a0) * r, z0 = cz + Math.sin(a0) * r;
    const x1 = cx + Math.cos(a1) * r, z1 = cz + Math.sin(a1) * r;
    pushSeg(arr, x0, y0, z0, x1, y0, z1);
    pushSeg(arr, x0, y0, z0, cx, y1, cz);
  }
}

function buildLandmarkGeometry(id) {
  const v = [];
  if (id === 'whale') {
    // Tapered body outline + dorsal fin + pectoral fin + forked flukes + eye
    const top = [[-0.095, 0.008], [-0.062, 0.036], [-0.012, 0.044], [0.042, 0.028], [0.088, 0.008]];
    const bot = [[-0.095, 0.008], [-0.065, -0.026], [-0.010, -0.028], [0.044, -0.014], [0.088, 0.008]];
    for (let i = 0; i < top.length - 1; i++) {
      pushSeg(v, top[i][0], top[i][1], 0.012, top[i + 1][0], top[i + 1][1], 0.012);
      pushSeg(v, bot[i][0], bot[i][1], 0.012, bot[i + 1][0], bot[i + 1][1], 0.012);
      pushSeg(v, top[i][0], top[i][1], -0.012, top[i + 1][0], top[i + 1][1], -0.012);
      pushSeg(v, bot[i][0], bot[i][1], -0.012, bot[i + 1][0], bot[i + 1][1], -0.012);
    }
    pushSeg(v, -0.095, 0.008, -0.012, -0.095, 0.008, 0.012);
    pushSeg(v, 0.088, 0.008, -0.012, 0.088, 0.008, 0.012);
    // Dorsal & pec fins
    pushSeg(v, -0.004, 0.041, 0, 0.012, 0.068, 0);
    pushSeg(v, 0.012, 0.068, 0, 0.022, 0.036, 0);
    pushSeg(v, -0.035, -0.020, 0.012, -0.012, -0.052, 0.030);
    pushSeg(v, -0.012, -0.052, 0.030, 0.005, -0.024, 0.012);
    // Forked tail fluke
    pushSeg(v, 0.088, 0.008, 0, 0.118, 0.038, 0.018);
    pushSeg(v, 0.088, 0.008, 0, 0.118, -0.022, 0.018);
    pushSeg(v, 0.118, 0.038, 0.018, 0.104, 0.008, 0);
    pushSeg(v, 0.118, -0.022, 0.018, 0.104, 0.008, 0);
    pushSeg(v, 0.088, 0.008, 0, 0.118, 0.038, -0.018);
    pushSeg(v, 0.088, 0.008, 0, 0.118, -0.022, -0.018);
    // Eye
    pushRingXY(v, -0.058, 0.010, 0.016, 0.006, 8);
  } else if (id === 'monolith') {
    // Tall rectangular monolith + inset glowing doorway/fire rectangle
    pushBox(v, 0, 0, 0, 0.084, 0.165, 0.044);
    pushBox(v, 0, -0.005, 0.024, 0.042, 0.102, 0.002);
    pushSeg(v, -0.018, -0.048, 0.024, 0.0, 0.036, 0.024);
    pushSeg(v, 0.0, 0.036, 0.024, 0.018, -0.048, 0.024);
    pushSeg(v, -0.068, -0.084, 0, 0.068, -0.084, 0);
  } else if (id === 'prism') {
    // Triangular prism + 3 spectral rays fanning out
    const r = 0.062, d = 0.032;
    const tri = [
      [0, r],
      [-r * 0.866, -r * 0.5],
      [r * 0.866, -r * 0.5],
    ];
    for (let i = 0; i < 3; i++) {
      const a = tri[i], b = tri[(i + 1) % 3];
      pushSeg(v, a[0], a[1], d, b[0], b[1], d);
      pushSeg(v, a[0], a[1], -d, b[0], b[1], -d);
      pushSeg(v, a[0], a[1], -d, a[0], a[1], d);
    }
    // Incoming white ray + 3 outgoing spectral rays
    pushSeg(v, -0.108, 0.006, 0, -0.026, 0.006, 0);
    pushSeg(v, 0.028, 0.012, 0, 0.112, 0.042, 0);
    pushSeg(v, 0.032, 0.0, 0, 0.116, 0.0, 0);
    pushSeg(v, 0.028, -0.012, 0, 0.112, -0.042, 0);
  } else if (id === 'stairway') {
    // 7 stepped treads ascending diagonally + top doorway arch
    for (let i = 0; i < 7; i++) {
      const x = -0.078 + i * 0.022;
      const y = -0.068 + i * 0.019;
      pushBox(v, x, y, 0, 0.030, 0.010, 0.048);
    }
    // Door arch at landing
    pushBox(v, 0.074, 0.078, 0, 0.042, 0.062, 0.010);
    pushSeg(v, 0.056, 0.047, 0.006, 0.056, 0.095, 0.006);
    pushSeg(v, 0.092, 0.047, 0.006, 0.092, 0.095, 0.006);
    pushSeg(v, 0.056, 0.095, 0.006, 0.074, 0.108, 0.006);
    pushSeg(v, 0.074, 0.108, 0.006, 0.092, 0.095, 0.006);
  } else if (id === 'keyboard') {
    // Slanted chassis + 7 white keys + 5 raised black keys
    pushBox(v, 0, -0.022, 0, 0.195, 0.028, 0.095);
    for (let i = 0; i < 7; i++) {
      const kx = -0.078 + i * 0.026;
      pushBox(v, kx, -0.002, 0.008, 0.023, 0.012, 0.072);
    }
    const blacks = [-0.065, -0.039, 0.013, 0.039, 0.065];
    for (const bx of blacks) {
      pushBox(v, bx, 0.012, -0.014, 0.013, 0.016, 0.040);
    }
  } else {
    // Fairy-tale Castle: gatehouse + twin cylindrical towers + conical roofs
    pushBox(v, 0, -0.028, 0, 0.098, 0.074, 0.056);
    // Gate arch
    pushSeg(v, -0.016, -0.065, 0.029, -0.016, -0.030, 0.029);
    pushSeg(v, 0.016, -0.065, 0.029, 0.016, -0.030, 0.029);
    pushSeg(v, -0.016, -0.030, 0.029, 0.0, -0.018, 0.029);
    pushSeg(v, 0.0, -0.018, 0.029, 0.016, -0.030, 0.029);
    // Twin towers & spires
    pushCylinderY(v, -0.064, -0.065, 0.048, 0, 0.024, 8);
    pushConeY(v, -0.064, 0.048, 0.104, 0, 0.029, 8);
    pushCylinderY(v, 0.064, -0.065, 0.048, 0, 0.024, 8);
    pushConeY(v, 0.064, 0.048, 0.104, 0, 0.029, 8);
    // Keep turret behind gatehouse
    pushCylinderY(v, 0, 0.008, 0.068, -0.014, 0.019, 8);
    pushConeY(v, 0, 0.068, 0.118, -0.014, 0.023, 8);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
  return geo;
}

function makeOrbitRingGeo(rx, ry, segs = 64) {
  const pts = [];
  for (let i = 0; i < segs; i++) {
    const a = (i / segs) * Math.PI * 2;
    pts.push(Math.cos(a) * rx, Math.sin(a) * ry, 0);
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3));
  return geo;
}

function makeRibbonGeometry(sampleCount) {
  const vertCount = sampleCount * 2;
  const positions = new Float32Array(vertCount * 3);
  const colors = new Float32Array(vertCount * 3);
  const indices = [];
  for (let i = 0; i < sampleCount - 1; i++) {
    const a = i * 2;
    const b = a + 1;
    const c = a + 2;
    const d = a + 3;
    indices.push(a, b, c, b, d, c);
  }
  const geo = new THREE.BufferGeometry();
  const posAttr = new THREE.BufferAttribute(positions, 3);
  posAttr.setUsage(THREE.DynamicDrawUsage);
  const colAttr = new THREE.BufferAttribute(colors, 3);
  colAttr.setUsage(THREE.DynamicDrawUsage);
  geo.setAttribute('position', posAttr);
  geo.setAttribute('color', colAttr);
  geo.setIndex(indices);
  return geo;
}

export class FirstTouchController {
  constructor({ spatialAudio, hud, onStateChange }) {
    this.spatialAudio = spatialAudio;
    this.hud = hud;
    this.onStateChange = onStateChange;

    this.phase = 'idle'; // idle | awakening | trails | pinch_universe | palm_constellation | recollection | 
silhouette | fade
    this.elapsed = 0;
    this.completedCount = 0;
    this.sim = null;
    this.bound = null;
    this.root = null;

    this.ownedGeos = new Set();
    this.ownedMats = new Set();
    this.ownedTexs = new Set();

    // Scene sub-groups
    this.trailsGroup = null;
    this.universeGroup = null;
    this.constellationGroup = null;
    this.echoGroup = null;

    // Distal anchors & trails
    this.anchors = []; // [{ segnum, role, name, color, threeColor, obj, localTip, history[], coreGeo, coreMat, 
haloGeo, haloMat, bead, beadMat, headErr, awakened }]
    this.palmObj = null;
    this.palmCenterLocal = new THREE.Vector3();
    this.trailsVisible = false;

    // Universe parts
    this.uSeed = null;
    this.uIco = null;
    this.uDodeca = null;
    this.uRings = [];
    this.uStars = null;
    this.uSatellite = null;
    this.pinchMidLocal = new THREE.Vector3();
    this.pinchGapMeters = 0;
    this.pinchMidErr = 0;

    // Constellation parts
    this.landmarks = []; // [{ id, line, mat, spark, sparkMat, basePos, startPos }]
    this.arcLines = [];
    this.arcMats = [];

    // Silhouette echo
    this.echoUniqueSegs = 0;
    this.echoCoreMat = null;
    this.echoHaloMat = null;
    this.echoMinY = 0;
    this.echoMaxY = 1;

    // Audio one-shot tracking
    this.firedUniverseCue = false;
    this.firedConstellationCue = false;
    this.firedSilhouetteCue = false;
    this.toastHidden = false;

    // Quest 3 XR hand gesture state machine
    this.xrPinchHold = 0;
    this.xrOpenHold = 0;
    this.xrRearmHold = 0;
    this.xrRearmed = true;
    this.xrTrackingActive = false;
    this.xrPendingOpen = false;
    this.xrHasSeenPinch = false;

    // Reusable scratch vectors/matrices (zero per-frame allocations!)
    this._v0 = new THREE.Vector3();
    this._v1 = new THREE.Vector3();
    this._v2 = new THREE.Vector3();
    this._tan = new THREE.Vector3();
    this._perp = new THREE.Vector3();
    this._m0 = new THREE.Matrix4();
    this._m1 = new THREE.Matrix4();
  }

  _regGeo(g) { this.ownedGeos.add(g); return g; }
  _regMat(m) { this.ownedMats.add(m); return m; }
  _regTex(t) { this.ownedTexs.add(t); return t; }

  isActive() {
    return this.phase !== 'idle';
  }

  /** Collect ONLY direct/own meshes of a segment node, skipping descendant placement subtrees. */
  _collectOwnMeshes(segObj, placementObjSet) {
    const meshes = [];
    const walk = (node) => {
      if (node !== segObj && placementObjSet.has(node)) return;
      if (node.isMesh && node.geometry) meshes.push(node);
      for (const ch of node.children || []) walk(ch);
    };
    walk(segObj);
    return meshes;
  }

  /** Compute segment-local Box3 across own primitive meshes only. */
  _computeOwnLocalBox(segObj, placementObjSet) {
    segObj.updateWorldMatrix(true, true);
    const inv = this._m0.copy(segObj.matrixWorld).invert();
    const box = new THREE.Box3();
    const corner = new THREE.Vector3();
    const meshes = this._collectOwnMeshes(segObj, placementObjSet);
    for (const mesh of meshes) {
      if (!mesh.geometry.boundingBox) mesh.geometry.computeBoundingBox();
      const bb = mesh.geometry.boundingBox;
      if (!bb) continue;
      const toSeg = this._m1.multiplyMatrices(inv, mesh.matrixWorld);
      for (let ix = 0; ix <= 1; ix++) {
        for (let iy = 0; iy <= 1; iy++) {
          for (let iz = 0; iz <= 1; iz++) {
            corner.set(
              ix ? bb.max.x : bb.min.x,
              iy ? bb.max.y : bb.min.y,
              iz ? bb.max.z : bb.min.z
            ).applyMatrix4(toSeg);
            box.expandByPoint(corner);
          }
        }
      }
    }
    return { box, meshes };
  }

  trigger(bound, baseHandSim) {
    if (!bound || !baseHandSim) return false;
    if (this.isActive()) {
      this.cancel(bound, baseHandSim);
      return true;
    }

    this.dispose(bound, baseHandSim);
    this.bound = bound;
    this.sim = new VirtualHandSim(bound.sceneData);
    this.sim.copyStateFrom(baseHandSim);
    // Start smoothly from wave for the luminous fingertip sweep
    this.sim.setPose('wave');

    const root = new THREE.Group();
    root.name = 'FirstTouchRoot';
    bound.enhancedExtrasGroup.add(root);
    this.root = root;
    this.root.updateWorldMatrix(true, false);

    // Build placement lookup set from ENHANCED node map
    const placementObjSet = new Set(bound.enhNodes.values());
    const segs = bound.sceneData?.handSegments || [];
    const segByNum = new Map(segs.map((s) => [s.segnum, s]));

    // Palm anchor
    const palmSeg = segByNum.get(0);
    if (palmSeg) {
      this.palmObj = bound.enhNodes.get(palmSeg.placementId) || null;
      if (this.palmObj) {
        const { box } = this._computeOwnLocalBox(this.palmObj, placementObjSet);
        if (!box.isEmpty()) box.getCenter(this.palmCenterLocal);
      }
    }

    // Sub-groups
    this.trailsGroup = new THREE.Group();
    this.trailsGroup.name = 'FingertipTrails';
    this.universeGroup = new THREE.Group();
    this.universeGroup.name = 'PinchUniverse';
    this.universeGroup.visible = false;
    this.constellationGroup = new THREE.Group();
    this.constellationGroup.name = 'PalmConstellation';
    this.constellationGroup.visible = false;
    this.echoGroup = new THREE.Group();
    this.echoGroup.name = 'HandEcho';
    this.echoGroup.visible = false;
    root.add(this.trailsGroup, this.universeGroup, this.constellationGroup, this.echoGroup);

    // Shared radial texture (owned once!)
    const beadTex = this._regTex(makeRadialTex('#ffffff'));

    // Apply initial pose to enhNodes before sampling initial trail positions
    this.sim.applyToNodeMap(bound.enhNodes);
    bound.enhancedRoot.updateWorldMatrix(true, true);

    // A. Five luminous fingertip trails
    this.anchors = [];
    for (const sp of DISTAL_SPECS) {
      const seg = segByNum.get(sp.segnum);
      const obj = seg ? bound.enhNodes.get(seg.placementId) : null;
      if (!obj) continue;
      const { box } = this._computeOwnLocalBox(obj, placementObjSet);
      const localTip = new THREE.Vector3();
      if (!box.isEmpty()) {
        localTip.set(
          (box.min.x + box.max.x) * 0.5,
          box.max.y,
          (box.min.z + box.max.z) * 0.5
        );
      }

      const initTip = localTip.clone().applyMatrix4(obj.matrixWorld);
      this.root.worldToLocal(initTip);
      const history = Array.from({ length: TRAIL_SAMPLES }, () => initTip.clone());

      const coreGeo = this._regGeo(makeRibbonGeometry(TRAIL_SAMPLES));
      const haloGeo = this._regGeo(makeRibbonGeometry(TRAIL_SAMPLES));
      const coreMat = this._regMat(new THREE.MeshBasicMaterial({
        vertexColors: true,
        transparent: true,

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function 
Read-Range($path,$start,$end){$i=0; Get-Content -LiteralPath $path -Encoding UTF8 | ForEach-Object { $i++; if($i -ge 
$start -and $i -le $end){'"'{0,4} {1}' -f "'$i,$_} } }
Read-Range player/src/visuals/first-touch.js 451 1400' in D:\zippieland
 succeeded in 200ms:
 451         opacity: 0,
 452         side: THREE.DoubleSide,
 453         depthTest: true,
 454         depthWrite: false,
 455         toneMapped: false,
 456       }));
 457       const haloMat = this._regMat(new THREE.MeshBasicMaterial({
 458         vertexColors: true,
 459         transparent: true,
 460         opacity: 0,
 461         blending: THREE.AdditiveBlending,
 462         side: THREE.DoubleSide,
 463         depthTest: true,
 464         depthWrite: false,
 465         toneMapped: false,
 466       }));
 467       const coreMesh = new THREE.Mesh(coreGeo, coreMat);
 468       const haloMesh = new THREE.Mesh(haloGeo, haloMat);
 469       coreMesh.frustumCulled = false;
 470       haloMesh.frustumCulled = false;
 471 
 472       const beadMat = this._regMat(new THREE.SpriteMaterial({
 473         map: beadTex,
 474         color: sp.color,
 475         transparent: true,
 476         opacity: 0,
 477         blending: THREE.AdditiveBlending,
 478         depthTest: true,
 479         depthWrite: false,
 480         toneMapped: false,
 481       }));
 482       const bead = new THREE.Sprite(beadMat);
 483       bead.scale.setScalar(0.055);
 484       bead.position.copy(initTip);
 485 
 486       this.trailsGroup.add(haloMesh, coreMesh, bead);
 487       this.anchors.push({
 488         segnum: sp.segnum,
 489         role: sp.role,
 490         name: sp.name,
 491         placementId: seg.placementId,
 492         color: sp.color,
 493         threeColor: new THREE.Color(sp.color),
 494         hz: sp.hz,
 495         obj,
 496         localTip,
 497         history,
 498         sampleCount: 1,
 499         coreGeo,
 500         coreMat,
 501         haloGeo,
 502         haloMat,
 503         bead,
 504         beadMat,
 505         headErr: 0,
 506         awakened: false,
 507       });
 508     }
 509 
 510     // B. Pinch universe
 511     this._buildPinchUniverse(beadTex);
 512 
 513     // C. Palm constellation (6 miniature museum landmarks)
 514     this._buildPalmConstellation(beadTex);
 515 
 516     // State init
 517     this.phase = 'awakening';
 518     this.elapsed = 0;
 519     this.firedUniverseCue = false;
 520     this.firedConstellationCue = false;
 521     this.firedSilhouetteCue = false;
 522     this.toastHidden = false;
 523     this.xrPendingOpen = false;
 524     this.xrHasSeenPinch = false;
 525 
 526     const btn = document.getElementById('btn-first-touch');
 527     if (btn) btn.classList.add('active');
 528     this.hud?.showToast('The First Touch - 1992 reaches across time. (G to cancel)', 1600);
 529     this.onStateChange?.('awakening');
 530     return true;
 531   }
 532 
 533   _buildPinchUniverse(beadTex) {
 534     const seedGeo = this._regGeo(new THREE.OctahedronGeometry(0.016, 0));
 535     const seedMat = this._regMat(new THREE.MeshBasicMaterial({
 536       color: '#ffffff',
 537       transparent: true,
 538       opacity: 0,
 539       depthWrite: false,
 540       toneMapped: false,
 541     }));
 542     this.uSeed = new THREE.Mesh(seedGeo, seedMat);
 543 
 544     const tmpIco = new THREE.IcosahedronGeometry(0.045, 0);
 545     const icoEdges = this._regGeo(new THREE.EdgesGeometry(tmpIco));
 546     tmpIco.dispose();
 547     const icoMat = this._regMat(new THREE.LineBasicMaterial({
 548       color: '#42F5FF',
 549       transparent: true,
 550       opacity: 0,
 551       depthWrite: false,
 552       toneMapped: false,
 553     }));
 554     this.uIco = new THREE.LineSegments(icoEdges, icoMat);
 555 
 556     const tmpDod = new THREE.DodecahedronGeometry(0.070, 0);
 557     const dodEdges = this._regGeo(new THREE.EdgesGeometry(tmpDod));
 558     tmpDod.dispose();
 559     const dodMat = this._regMat(new THREE.LineBasicMaterial({
 560       color: '#B994FF',
 561       transparent: true,
 562       opacity: 0,
 563       depthWrite: false,
 564       toneMapped: false,
 565     }));
 566     this.uDodeca = new THREE.LineSegments(dodEdges, dodMat);
 567 
 568     const ringConfigs = [
 569       { rx: 0.068, ry: 0.056, rot: [0.35, 0.0, 0.0],   color: '#42F5FF' },
 570       { rx: 0.092, ry: 0.074, rot: [1.05, 0.72, 0.30], color: '#B994FF' },
 571       { rx: 0.114, ry: 0.092, rot: [-0.65, 1.18, -0.50], color: '#FFE49B' },
 572     ];
 573     this.uRings = [];
 574     for (const rc of ringConfigs) {
 575       const rg = this._regGeo(makeOrbitRingGeo(rc.rx, rc.ry, 64));
 576       const rm = this._regMat(new THREE.LineBasicMaterial({
 577         color: rc.color,
 578         transparent: true,
 579         opacity: 0,
 580         depthWrite: false,
 581         toneMapped: false,
 582       }));
 583       const rl = new THREE.LineLoop(rg, rm);
 584       rl.rotation.set(rc.rot[0], rc.rot[1], rc.rot[2]);
 585       this.universeGroup.add(rl);
 586       this.uRings.push({ mesh: rl, mat: rm, baseRot: rc.rot });
 587     }
 588 
 589     // 24 deterministic stars on outer 0.114m shell
 590     const starPos = new Float32Array(24 * 3);
 591     const golden = Math.PI * (3 - Math.sqrt(5));
 592     for (let i = 0; i < 24; i++) {
 593       const y = 1 - (i / 23) * 2;
 594       const rad = Math.sqrt(Math.max(0, 1 - y * y));
 595       const th = golden * i;
 596       starPos[i * 3] = Math.cos(th) * rad * 0.114;
 597       starPos[i * 3 + 1] = y * 0.114;
 598       starPos[i * 3 + 2] = Math.sin(th) * rad * 0.114;
 599     }
 600     const starGeo = this._regGeo(new THREE.BufferGeometry());
 601     starGeo.setAttribute('position', new THREE.BufferAttribute(starPos, 3));
 602     const starMat = this._regMat(new THREE.PointsMaterial({
 603       map: beadTex,
 604       color: '#F5FAFF',
 605       size: 0.022,
 606       sizeAttenuation: true,
 607       transparent: true,
 608       opacity: 0,
 609       blending: THREE.AdditiveBlending,
 610       depthWrite: false,
 611       toneMapped: false,
 612     }));
 613     this.uStars = new THREE.Points(starGeo, starMat);
 614 
 615     // One warm gold satellite orbiting cyan equator
 616     const satGeo = this._regGeo(new THREE.SphereGeometry(0.008, 8, 6));
 617     const satMat = this._regMat(new THREE.MeshBasicMaterial({
 618       color: '#FFD166',
 619       transparent: true,
 620       opacity: 0,
 621       depthWrite: false,
 622       toneMapped: false,
 623     }));
 624     this.uSatellite = new THREE.Mesh(satGeo, satMat);
 625 
 626     this.universeGroup.add(this.uSeed, this.uIco, this.uDodeca, this.uStars, this.uSatellite);
 627   }
 628 
 629   _buildPalmConstellation(beadTex) {
 630     this.landmarks = [];
 631     this.arcLines = [];
 632     this.arcMats = [];
 633 
 634     for (const sp of LANDMARK_SPECS) {
 635       const lg = this._regGeo(buildLandmarkGeometry(sp.id));
 636       const lm = this._regMat(new THREE.LineBasicMaterial({
 637         color: sp.color,
 638         transparent: true,
 639         opacity: 0,
 640         depthWrite: false,
 641         toneMapped: false,
 642       }));
 643       const line = new THREE.LineSegments(lg, lm);
 644 
 645       const spMat = this._regMat(new THREE.SpriteMaterial({
 646         map: beadTex,
 647         color: sp.color,
 648         transparent: true,
 649         opacity: 0,
 650         blending: THREE.AdditiveBlending,
 651         depthWrite: false,
 652         toneMapped: false,
 653       }));
 654       const spark = new THREE.Sprite(spMat);
 655       spark.scale.setScalar(0.055);
 656       line.add(spark);
 657 
 658       this.constellationGroup.add(line);
 659       this.landmarks.push({
 660         id: sp.id,
 661         color: sp.color,
 662         line,
 663         mat: lm,
 664         spark,
 665         sparkMat: spMat,
 666         startPos: new THREE.Vector3(),
 667       });
 668     }
 669 
 670     // 6 thin dim dashed cyan connecting arcs between adjacent landmarks
 671     for (let i = 0; i < LANDMARK_SPECS.length; i++) {
 672       const ag = this._regGeo(new THREE.BufferGeometry());
 673       ag.setAttribute('position', new THREE.BufferAttribute(new Float32Array(13 * 3), 3));
 674       const am = this._regMat(new THREE.LineDashedMaterial({
 675         color: '#42F5FF',
 676         transparent: true,
 677         opacity: 0,
 678         dashSize: 0.032,
 679         gapSize: 0.026,
 680         depthWrite: false,
 681         toneMapped: false,
 682       }));
 683       const al = new THREE.Line(ag, am);
 684       al.frustumCulled = false;
 685       this.constellationGroup.add(al);
 686       this.arcLines.push(al);
 687       this.arcMats.push(am);
 688     }
 689   }
 690 
 691   /** Build welded 11-segment Hand Silhouette Echo ONCE upon entering silhouette phase. */
 692   _buildHandEcho() {
 693     if (this.echoGroup.children.length > 0 || !this.bound || !this.root) return;
 694     this.bound.enhancedRoot.updateWorldMatrix(true, true);
 695     this.root.updateWorldMatrix(true, false);
 696     const invRoot = this._m0.copy(this.root.matrixWorld).invert();
 697     const placementObjSet = new Set(this.bound.enhNodes.values());
 698     const segs = this.bound.sceneData?.handSegments || [];
 699 
 700     const quantMap = new Map();
 701     const weldedVerts = [];
 702     const weldedIndices = [];
 703     const vTmp = new THREE.Vector3();
 704     let minY = Infinity;
 705     let maxY = -Infinity;
 706     let uniqueCount = 0;
 707 
 708     for (const seg of segs) {
 709       const obj = this.bound.enhNodes.get(seg.placementId);
 710       if (!obj) continue;
 711       const ownMeshes = this._collectOwnMeshes(obj, placementObjSet);
 712       if (ownMeshes.length === 0) continue;
 713       uniqueCount += 1;
 714       for (const mesh of ownMeshes) {
 715         const posAttr = mesh.geometry.getAttribute('position');
 716         if (!posAttr) continue;
 717         const toRoot = this._m1.multiplyMatrices(invRoot, mesh.matrixWorld);
 718         const idx = mesh.geometry.index;
 719         const count = idx ? idx.count : posAttr.count;
 720         for (let k = 0; k < count; k++) {
 721           const vi = idx ? idx.getX(k) : k;
 722           vTmp.set(posAttr.getX(vi), posAttr.getY(vi), posAttr.getZ(vi)).applyMatrix4(toRoot);
 723           const qx = Math.round(vTmp.x * 10000);
 724           const qy = Math.round(vTmp.y * 10000);
 725           const qz = Math.round(vTmp.z * 10000);
 726           const key = `${qx},${qy},${qz}`;
 727           let wi = quantMap.get(key);
 728           if (wi === undefined) {
 729             wi = weldedVerts.length / 3;
 730             quantMap.set(key, wi);
 731             weldedVerts.push(vTmp.x, vTmp.y, vTmp.z);
 732             if (vTmp.y < minY) minY = vTmp.y;
 733             if (vTmp.y > maxY) maxY = vTmp.y;
 734           }
 735           weldedIndices.push(wi);
 736         }
 737       }
 738     }
 739 
 740     const tmpMerged = new THREE.BufferGeometry();
 741     tmpMerged.setAttribute('position', new THREE.Float32BufferAttribute(weldedVerts, 3));
 742     tmpMerged.setIndex(weldedIndices);
 743     const edgesGeo = this._regGeo(new THREE.EdgesGeometry(tmpMerged, 18));
 744     tmpMerged.dispose();
 745 
 746     // Scale 1.025x about current palm center in root space
 747     const palmLocal = this._getPalmRootPos(new THREE.Vector3());
 748     const pos = edgesGeo.getAttribute('position');
 749     for (let i = 0; i < pos.count; i++) {
 750       pos.setXYZ(
 751         i,
 752         palmLocal.x + (pos.getX(i) - palmLocal.x) * 1.025,
 753         palmLocal.y + (pos.getY(i) - palmLocal.y) * 1.025,
 754         palmLocal.z + (pos.getZ(i) - palmLocal.z) * 1.025
 755       );
 756     }
 757     pos.needsUpdate = true;
 758     this.echoMinY = minY;
 759     this.echoMaxY = maxY;
 760     this.echoUniqueSegs = uniqueCount;
 761 
 762     const makeEchoMat = (colorHex, additive) => this._regMat(new THREE.ShaderMaterial({
 763       transparent: true,
 764       depthWrite: false,
 765       blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
 766       uniforms: {
 767         uColor: { value: new THREE.Color(colorHex) },
 768         uOpacity: { value: 0 },
 769         uWipeY: { value: maxY + 0.1 },
 770         uFeather: { value: 0.14 },
 771       },
 772       vertexShader: `
 773         varying float vY;
 774         void main() {
 775           vY = position.y;
 776           gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
 777         }
 778       `,
 779       fragmentShader: `
 780         uniform vec3 uColor;
 781         uniform float uOpacity;
 782         uniform float uWipeY;
 783         uniform float uFeather;
 784         varying float vY;
 785         void main() {
 786           float mask = 1.0 - smoothstep(uWipeY - uFeather, uWipeY, vY);
 787           float a = uOpacity * mask;
 788           if (a < 0.004) discard;
 789           gl_FragColor = vec4(uColor, a);
 790         }
 791       `,
 792     }));
 793 
 794     this.echoCoreMat = makeEchoMat('#DCF9FF', false);
 795     this.echoHaloMat = makeEchoMat('#42F5FF', true);
 796     const coreLines = new THREE.LineSegments(edgesGeo, this.echoCoreMat);
 797     const haloLines = new THREE.LineSegments(edgesGeo, this.echoHaloMat);
 798     // Offset halo slightly larger about palm center for soft glow
 799     haloLines.scale.setScalar(1.008);
 800     haloLines.position.copy(palmLocal).multiplyScalar(-0.008);
 801     this.echoGroup.add(haloLines, coreLines);
 802   }
 803 
 804   _getPalmRootPos(out) {
 805     if (!this.palmObj || !this.root) return out.set(0, 0.614, 0);
 806     out.copy(this.palmCenterLocal).applyMatrix4(this.palmObj.matrixWorld);
 807     this.root.worldToLocal(out);
 808     return out;
 809   }
 810 
 811   /** Detect real Quest 3 XRHand gestures independently of museum scale. */
 812   pollXrGestures(xrFrame, referenceSpace, inputSources, dt, onTrigger) {
 813     if (!xrFrame || !referenceSpace || !inputSources) {
 814       this.xrTrackingActive = false;
 815       return null;
 816     }
 817     const src = [...inputSources].find((s) => s.hand && s.handedness === 'right')
 818       || [...inputSources].find((s) => s.hand);
 819     if (!src) {
 820       this.xrTrackingActive = false;
 821       return null;
 822     }
 823     this.xrTrackingActive = true;
 824     const hand = src.hand;
 825     const getPos = (name) => {
 826       const j = hand.get(name);
 827       if (!j) return null;
 828       const p = xrFrame.getJointPose(j, referenceSpace);
 829       if (!p) return null;
 830       const v = p.transform.position;
 831       return new THREE.Vector3(v.x, v.y, v.z);
 832     };
 833     const thumbTip = getPos('thumb-tip');
 834     const indexTip = getPos('index-finger-tip');
 835     const wrist = getPos('wrist');
 836     if (!thumbTip || !indexTip || !wrist) return { src, pinch: false, openPalm: false };
 837 
 838     const gap = thumbTip.distanceTo(indexTip);
 839     const fingers = ['index', 'middle', 'ring', 'pinky'];
 840     let extended = 0;
 841     for (const f of fingers) {
 842       const mcp = getPos(`${f}-finger-metacarpal`);
 843       const tip = getPos(`${f}-finger-tip`);
 844       if (mcp && tip && tip.distanceTo(wrist) > mcp.distanceTo(wrist) * 1.48) extended += 1;
 845     }
 846     const isPinch = gap <= 0.025;
 847     const isReleased = gap >= 0.055;
 848     const isOpen = isReleased && extended >= 3;
 849 
 850     if (isPinch) this.xrPinchHold += dt; else this.xrPinchHold = 0;
 851     if (isOpen) {
 852       this.xrOpenHold += dt;
 853       this.xrRearmHold += dt;
 854       if (this.xrRearmHold >= 0.35) this.xrRearmed = true;
 855     } else {
 856       this.xrOpenHold = 0;
 857       this.xrRearmHold = 0;
 858     }
 859 
 860     if (!this.isActive() && this.xrRearmed && this.xrPinchHold >= 0.18) {
 861       this.xrRearmed = false;
 862       this.xrHasSeenPinch = true;
 863       onTrigger?.();
 864     } else if (this.isActive() && isOpen && this.xrOpenHold >= 0.20) {
 865       this.xrPendingOpen = true;
 866     }
 867     return { src, pinch: isPinch, openPalm: isOpen };
 868   }
 869 
 870   /** Advance one substep (<= 1/60s), updating temporary sim, enhNodes, and all visuals. */
 871   stepSubstep(dt, baseHandSim, xrFrame = null, referenceSpace = null, inputSources = null) {
 872     if (!this.isActive() || !this.bound || !this.root || !this.sim) return;
 873 
 874     this.elapsed += dt;
 875     const t = this.elapsed;
 876 
 877     // Auto-hide startup toast by 1.6s (strictly hidden on 12b, 12c, 12d!)
 878     if (!this.toastHidden && t >= 1.6) {
 879       this.toastHidden = true;
 880       this.hud?.hideToast?.();
 881     }
 882 
 883     // Complete cleanly at 11.20s
 884     if (t >= PHASE_DURATION) {
 885       this.completedCount += 1;
 886       this.dispose(this.bound, baseHandSim);
 887       this.onStateChange?.('idle');
 888       return;
 889     }
 890 
 891     // Determine phase
 892     if (t >= 10.40) this.phase = 'fade';
 893     else if (t >= 9.00) this.phase = 'silhouette';
 894     else if (t >= 8.20) this.phase = 'recollection';
 895     else if (t >= 5.00) this.phase = 'palm_constellation';
 896     else if (t >= 2.80) this.phase = 'pinch_universe';
 897     else if (t >= 0.80) this.phase = 'trails';
 898     else this.phase = 'awakening';
 899 
 900     // Drive temporary sim (live XRHand if tracked, otherwise smooth desktop choreography!)
 901     const xrApplied = xrFrame && referenceSpace && inputSources
 902       ? this.sim.applyXrHand(xrFrame, referenceSpace, inputSources)
 903       : false;
 904     if (!xrApplied) {
 905       if (t >= 5.00) {
 906         if (this.sim.poseName !== 'open') this.sim.setPose('open');
 907       } else if (t >= 1.85) {
 908         if (this.sim.poseName !== 'custom') this.sim.setCustomTargets(FIRST_TOUCH_PINCH, 'pinch');
 909       } else if (this.sim.poseName !== 'wave') {
 910         this.sim.setPose('wave');
 911       }
 912     }
 913     this.sim.step(dt);
 914     if (this.phase === 'fade') {
 915       const b = smoothstep(10.40, 11.20, t);
 916       this.sim.blendToward(baseHandSim, b);
 917     }
 918 
 919     // Apply ONLY to Enhanced nodes & refresh world matrices before sampling fingertips!
 920     this.sim.applyToNodeMap(this.bound.enhNodes);
 921     this.bound.enhancedRoot.updateWorldMatrix(true, true);
 922     this.root.updateWorldMatrix(true, false);
 923 
 924     // Update trails & fingertip beads
 925     const trailFadeOut = this.phase === 'silhouette' || this.phase === 'fade'
 926       ? 0
 927       : (t < 2.80
 928         ? smoothstep(0.0, 0.35, t)
 929         : (t < 5.00
 930           ? 0.22 * (1 - smoothstep(2.80, 3.60, t))
 931           : (t < 5.80
 932             ? smoothstep(5.00, 5.20, t) * (1 - smoothstep(5.45, 5.85, t)) * 0.85
 933             : 0)));
 934     const beadVisible = t < 8.20;
 935     this.trailsVisible = trailFadeOut > 0.01;
 936     this.trailsGroup.visible = beadVisible;
 937 
 938     for (let i = 0; i < this.anchors.length; i++) {
 939       const a = this.anchors[i];
 940       const awakenAt = i * 0.14;
 941       if (t >= awakenAt && !a.awakened) {
 942         a.awakened = true;
 943         this.spatialAudio?.playChime(a.hz, [0, 0.9, 0], 0.22);
 944       }
 945 
 946       this._v0.copy(a.localTip).applyMatrix4(a.obj.matrixWorld);
 947       this.root.worldToLocal(this._v0);
 948       // Shift history buffer in-place (zero allocations)
 949       for (let s = TRAIL_SAMPLES - 1; s > 0; s--) {
 950         a.history[s].copy(a.history[s - 1]);
 951       }
 952       a.history[0].copy(this._v0);
 953       a.sampleCount = Math.min(TRAIL_SAMPLES, a.sampleCount + 1);
 954       a.headErr = 0;
 955 
 956       a.bead.position.copy(this._v0);
 957       const beadAlpha = a.awakened && beadVisible
 958         ? (smoothstep(awakenAt, awakenAt + 0.18, t) * (t < 8.0 ? 1 : 1 - smoothstep(8.0, 8.2, t)))
 959         : 0;
 960       a.beadMat.opacity = beadAlpha * (this.phase === 'palm_constellation' ? 0.55 : 0.95);
 961       a.bead.scale.setScalar(0.048 + Math.sin(t * 7 + i) * 0.008);
 962 
 963       this._writeRibbon(a.coreGeo, a.history, a.color, a.threeColor, 0.009, 1.0);
 964       this._writeRibbon(a.haloGeo, a.history, a.color, a.threeColor, 0.024, 0.55);
 965       a.coreMat.opacity = a.awakened ? trailFadeOut * 0.96 : 0;
 966       a.haloMat.opacity = a.awakened ? trailFadeOut * 0.42 : 0;
 967     }
 968 
 969     // Update Pinch Universe (2.80-5.00 s)
 970     const uShow = t >= 2.80 && t < 5.00;
 971     this.universeGroup.visible = uShow;
 972     if (uShow) {
 973       if (!this.firedUniverseCue) {
 974         this.firedUniverseCue = true;
 975         this.spatialAudio?.playChime(523.25, [0, 0.92, 0.25], 0.36);
 976         this.spatialAudio?.playChime(783.99, [0, 0.92, 0.25], 0.44);
 977       }
 978       const thumb = this.anchors[0];
 979       const index = this.anchors[1];
 980       if (thumb && index) {
 981         this._v0.copy(thumb.localTip).applyMatrix4(thumb.obj.matrixWorld);
 982         this._v1.copy(index.localTip).applyMatrix4(index.obj.matrixWorld);
 983         this.pinchGapMeters = this._v0.distanceTo(this._v1);
 984         this._v2.copy(this._v0).lerp(this._v1, 0.5);
 985         this.root.worldToLocal(this._v2);
 986         this.pinchMidLocal.copy(this._v2);
 987         this.universeGroup.position.copy(this._v2);
 988         this.pinchMidErr = this.universeGroup.position.distanceTo(this._v2);
 989         const radScale = Math.min(0.114, this.pinchGapMeters * 0.40) / 0.114;
 990         this.universeGroup.scale.setScalar(radScale);
 991       }
 992 
 993       const ut = t - 2.80;
 994       const seedGrow = smoothstep(0.0, 0.22, ut);
 995       const polyUnfold = smoothstep(0.18, 0.63, ut);
 996       const starsOn = smoothstep(0.55, 0.95, ut);
 997       const endFade = 1.0;
 998 
 999       this.uSeed.scale.setScalar(Math.max(0.01, seedGrow));
1000       this.uSeed.material.opacity = seedGrow * endFade;
1001       this.uIco.scale.setScalar(Math.max(0.01, polyUnfold));
1002       this.uIco.rotation.set(ut * 0.85, ut * 1.25, 0);
1003       this.uIco.material.opacity = polyUnfold * 0.96 * endFade;
1004       this.uDodeca.scale.setScalar(Math.max(0.01, polyUnfold));
1005       this.uDodeca.rotation.set(-ut * 0.62, -ut * 0.92, ut * 0.35);
1006       this.uDodeca.material.opacity = polyUnfold * 0.90 * endFade;
1007 
1008       for (let i = 0; i < this.uRings.length; i++) {
1009         const r = this.uRings[i];
1010         r.mesh.scale.setScalar(Math.max(0.01, polyUnfold));
1011         r.mesh.rotation.z = r.baseRot[2] + ut * (0.55 + i * 0.22) * (i % 2 === 0 ? 1 : -1);
1012         r.mat.opacity = polyUnfold * 0.88 * endFade;
1013       }
1014       this.uStars.material.opacity = starsOn * 0.95 * endFade;
1015       this.uStars.rotation.y = ut * 0.32;
1016       this.uSatellite.position.set(Math.cos(ut * 2.4) * 0.048, Math.sin(ut * 2.4) * 0.012, Math.sin(ut * 2.4) * 
0.048);
1017       this.uSatellite.material.opacity = polyUnfold * 0.98 * endFade;
1018     }
1019 
1020     // Update Palm Constellation & Recollection (5.00-9.00 s)
1021     const cShow = t >= 5.00 && t < 9.00;
1022     this.constellationGroup.visible = cShow;
1023     if (cShow) {
1024       if (!this.firedConstellationCue) {
1025         this.firedConstellationCue = true;
1026         [523.25, 587.33, 659.25, 783.99, 880.0].forEach((f, idx) => {
1027           this.spatialAudio?.playChime(f, [(idx - 2) * 0.2, 1.0, 0.2], 0.28 + idx * 0.04);
1028         });
1029         for (const lm of this.landmarks) lm.startPos.copy(this.pinchMidLocal);
1030       }
1031 
1032       const palmPos = this._getPalmRootPos(this._v0);
1033       const expandU = smoothstep(5.00, 6.15, t);
1034       const recolU = t >= 8.20 ? smoothstep(8.20, 8.95, t) : 0;
1035       const lineAlpha = t < 8.20 ? smoothstep(5.00, 5.45, t) : (1 - smoothstep(8.20, 8.70, t));
1036       const arcAlpha = t < 8.20 ? smoothstep(5.75, 6.35, t) * 0.38 : (1 - smoothstep(8.20, 8.42, t)) * 0.38;
1037 
1038       for (let i = 0; i < this.landmarks.length; i++) {
1039         const lm = this.landmarks[i];
1040         const a = (i * Math.PI) / 3 + (t - 6.6) * 0.16;
1041         const tx = palmPos.x + 0.90 * Math.cos(a) + (i === 4 ? -0.11 : (i === 5 ? 0.08 : 0));
1042         const ty = palmPos.y + 0.51 + 0.40 * Math.sin(a) + Math.sin(t * 1.9 + i) * 0.012;
1043         const tz = palmPos.z + 0.25 + 0.05 * Math.sin(a);
1044 
1045         this._v1.set(tx, ty, tz);
1046         if (recolU > 0) {
1047           lm.line.position.lerpVectors(this._v1, palmPos, recolU);
1048           lm.line.scale.setScalar(Math.max(0.05, 1.0 - recolU * 0.92));
1049         } else {
1050           lm.line.position.lerpVectors(lm.startPos, this._v1, expandU);
1051           lm.line.scale.setScalar(0.18 + expandU * 0.82);
1052         }
1053         lm.line.rotation.y = Math.sin(t * 0.85 + i * 1.1) * 0.32;
1054         lm.line.rotation.x = Math.sin(t * 0.55 + i) * 0.08;
1055         lm.mat.opacity = lineAlpha * 0.96;
1056         lm.sparkMat.opacity = recolU > 0
1057           ? (1 - smoothstep(8.75, 8.98, t)) * 0.95
1058           : (0.28 + 0.14 * Math.sin(t * 4.0 + i)) * expandU;
1059       }
1060 
1061       for (let i = 0; i < this.arcLines.length; i++) {
1062         const al = this.arcLines[i];
1063         const pA = this.landmarks[i].line.position;
1064         const pB = this.landmarks[(i + 1) % this.landmarks.length].line.position;
1065         const attr = al.geometry.getAttribute('position');
1066         for (let k = 0; k <= 12; k++) {
1067           const u = k / 12;
1068           const x = THREE.MathUtils.lerp(pA.x, pB.x, u);
1069           const y = THREE.MathUtils.lerp(pA.y, pB.y, u) + Math.sin(u * Math.PI) * 0.045;
1070           const z = THREE.MathUtils.lerp(pA.z, pB.z, u) + Math.sin(u * Math.PI) * 0.02;
1071           attr.setXYZ(k, x, y, z);
1072         }
1073         attr.needsUpdate = true;
1074         al.computeLineDistances();
1075         this.arcMats[i].opacity = arcAlpha;
1076       }
1077     }
1078 
1079     // Update 1992 Silhouette Echo (9.00-11.20 s)
1080     const eShow = t >= 9.00;
1081     this.echoGroup.visible = eShow;
1082     if (eShow) {
1083       if (!this.firedSilhouetteCue) {
1084         this.firedSilhouetteCue = true;
1085         this._buildHandEcho();
1086         this.spatialAudio?.playChime(261.63, [0, 0.85, 0], 0.95);
1087         this.spatialAudio?.playChime(392.00, [0, 0.85, 0], 0.95);
1088         this.spatialAudio?.playChime(523.25, [0, 0.85, 0], 1.10);
1089       }
1090       const appear = smoothstep(9.00, 9.42, t);
1091       const wipeU = this.phase === 'fade' ? smoothstep(10.40, 11.20, t) : 0;
1092       const wipeY = THREE.MathUtils.lerp(this.echoMaxY + 0.14, this.echoMinY - 0.08, wipeU);
1093       const fadeOp = this.phase === 'fade' ? (1 - wipeU * 0.65) : 1.0;
1094       if (this.echoCoreMat && this.echoHaloMat) {
1095         this.echoCoreMat.uniforms.uOpacity.value = appear * 0.96 * fadeOp;
1096         this.echoCoreMat.uniforms.uWipeY.value = wipeY;
1097         this.echoHaloMat.uniforms.uOpacity.value = appear * 0.36 * fadeOp;
1098         this.echoHaloMat.uniforms.uWipeY.value = wipeY;
1099       }
1100     }
1101   }
1102 
1103   _writeRibbon(geo, history, _hex, threeColor, halfWidth, brightness) {
1104     const posAttr = geo.getAttribute('position');
1105     const colAttr = geo.getAttribute('color');
1106     for (let i = 0; i < TRAIL_SAMPLES; i++) {
1107       const p = history[i];
1108       const pPrev = history[Math.max(0, i - 1)];
1109       const pNext = history[Math.min(TRAIL_SAMPLES - 1, i + 1)];
1110       this._tan.subVectors(pNext, pPrev);
1111       if (this._tan.lengthSq() < 1e-10) {
1112         this._perp.set(1, 0, 0);
1113       } else {
1114         this._tan.normalize();
1115         this._perp.set(-this._tan.y, this._tan.x, 0);
1116         if (this._perp.lengthSq() < 1e-6) this._perp.set(1, 0, 0);
1117         else this._perp.normalize();
1118       }
1119       const s = i / (TRAIL_SAMPLES - 1);
1120       const w = halfWidth * Math.pow(1 - s, 1.15);
1121       const c = Math.pow(1 - s, 2.0) * brightness;
1122       const v0 = i * 2;
1123       const v1 = v0 + 1;
1124       posAttr.setXYZ(v0, p.x + this._perp.x * w, p.y + this._perp.y * w, p.z + this._perp.z * w);
1125       posAttr.setXYZ(v1, p.x - this._perp.x * w, p.y - this._perp.y * w, p.z - this._perp.z * w);
1126       colAttr.setXYZ(v0, threeColor.r * c, threeColor.g * c, threeColor.b * c);
1127       colAttr.setXYZ(v1, threeColor.r * c, threeColor.g * c, threeColor.b * c);
1128     }
1129     posAttr.needsUpdate = true;
1130     colAttr.needsUpdate = true;
1131   }
1132 
1133   cancel(bound, baseHandSim) {
1134     if (!this.isActive() && !this.root) return false;
1135     this.dispose(bound, baseHandSim);
1136     this.onStateChange?.('idle');
1137     return true;
1138   }
1139 
1140   dispose(bound = this.bound, baseHandSim = null) {
1141     if (this.root) {
1142       this.root.parent?.remove(this.root);
1143       this.root = null;
1144     }
1145     for (const g of this.ownedGeos) g.dispose?.();
1146     for (const m of this.ownedMats) m.dispose?.();
1147     for (const t of this.ownedTexs) t.dispose?.();
1148     this.ownedGeos.clear();
1149     this.ownedMats.clear();
1150     this.ownedTexs.clear();
1151 
1152     this.trailsGroup = null;
1153     this.universeGroup = null;
1154     this.constellationGroup = null;
1155     this.echoGroup = null;
1156     this.anchors = [];
1157     this.uSeed = null;
1158     this.uIco = null;
1159     this.uDodeca = null;
1160     this.uRings = [];
1161     this.uStars = null;
1162     this.uSatellite = null;
1163     this.landmarks = [];
1164     this.arcLines = [];
1165     this.arcMats = [];
1166     this.echoCoreMat = null;
1167     this.echoHaloMat = null;
1168     this.echoUniqueSegs = 0;
1169     this.sim = null;
1170     this.phase = 'idle';
1171     this.elapsed = 0;
1172     this.trailsVisible = false;
1173     this.pinchGapMeters = 0;
1174     this.pinchMidErr = 0;
1175     this.toastHidden = false;
1176     this.xrPendingOpen = false;
1177 
1178     if (bound && baseHandSim) {
1179       baseHandSim.applyToNodeMap(bound.enhNodes);
1180       bound.enhancedRoot?.updateWorldMatrix(true, true);
1181     }
1182     this.bound = null;
1183 
1184     const btn = document.getElementById('btn-first-touch');
1185     if (btn) btn.classList.remove('active');
1186     this.hud?.hideToast?.();
1187   }
1188 
1189   getDebugState(camera = null, viewportW = 1440, viewportH = 900) {
1190     const landmarkBounds = [];
1191     let minCenterSepPx = Infinity;
1192     let allLandmarksInViewport = false;
1193 
1194     if (this.constellationGroup?.visible && camera && this.landmarks.length > 0) {
1195       camera.updateMatrixWorld(true);
1196       this.root?.updateWorldMatrix(true, true);
1197       const box = new THREE.Box3();
1198       const corner = new THREE.Vector3();
1199       const centers = [];
1200       allLandmarksInViewport = true;
1201 
1202       for (const lm of this.landmarks) {
1203         lm.line.updateWorldMatrix(true, true);
1204         box.setFromObject(lm.line);
1205         let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
1206         for (let ix = 0; ix <= 1; ix++) {
1207           for (let iy = 0; iy <= 1; iy++) {
1208             for (let iz = 0; iz <= 1; iz++) {
1209               corner.set(
1210                 ix ? box.max.x : box.min.x,
1211                 iy ? box.max.y : box.min.y,
1212                 iz ? box.max.z : box.min.z
1213               ).project(camera);
1214               const sx = (corner.x * 0.5 + 0.5) * viewportW;
1215               const sy = (-corner.y * 0.5 + 0.5) * viewportH;
1216               if (sx < minX) minX = sx;
1217               if (sx > maxX) maxX = sx;
1218               if (sy < minY) minY = sy;
1219               if (sy > maxY) maxY = sy;
1220             }
1221           }
1222         }
1223         const cx = (minX + maxX) * 0.5;
1224         const cy = (minY + maxY) * 0.5;
1225         centers.push([cx, cy]);
1226         const inView = minX >= 0 && maxX <= viewportW && minY >= 0 && maxY <= viewportH;
1227         if (!inView) allLandmarksInViewport = false;
1228         landmarkBounds.push({
1229           id: lm.id,
1230           minX: Number(minX.toFixed(1)),
1231           maxX: Number(maxX.toFixed(1)),
1232           minY: Number(minY.toFixed(1)),
1233           maxY: Number(maxY.toFixed(1)),
1234           inView,
1235         });
1236       }
1237       for (let i = 0; i < centers.length; i++) {
1238         for (let j = i + 1; j < centers.length; j++) {
1239           const d = Math.hypot(centers[i][0] - centers[j][0], centers[i][1] - centers[j][1]);
1240           if (d < minCenterSepPx) minCenterSepPx = d;
1241         }
1242       }
1243     }
1244 
1245     let maxTrailHeadError = 0;
1246     const minTrailSamples = this.anchors.length > 0
1247       ? Math.min(...this.anchors.map((a) => a.sampleCount))
1248       : 0;
1249     if (this.root && this.anchors.length > 0) {
1250       for (const a of this.anchors) {
1251         this._v0.copy(a.localTip).applyMatrix4(a.obj.matrixWorld);
1252         this.root.worldToLocal(this._v0);
1253         const err = this._v0.distanceTo(a.history[0]);
1254         if (err > maxTrailHeadError) maxTrailHeadError = err;
1255       }
1256     }
1257 
1258     const starCount = this.uStars?.geometry?.getAttribute('position')?.count ?? 0;
1259 
1260     return {
1261       phase: this.phase,
1262       elapsed: Number(this.elapsed.toFixed(4)),
1263       completedCount: this.completedCount,
1264       rootPresent: Boolean(this.root && this.root.parent),
1265       anchorCount: this.anchors.length,
1266       anchorLocalTips: this.anchors.map((a) => ({
1267         name: a.name,
1268         tip: [
1269           Number(a.localTip.x.toFixed(3)),
1270           Number(a.localTip.y.toFixed(3)),
1271           Number(a.localTip.z.toFixed(3)),
1272         ],
1273       })),
1274       trailsVisible: Boolean(this.trailsVisible),
1275       minTrailSamples,
1276       maxTrailHeadError: Number(maxTrailHeadError.toFixed(6)),
1277       universeVisible: Boolean(this.universeGroup?.visible),
1278       ringCount: this.uRings.length,
1279       polyhedraCount: (this.uIco ? 1 : 0) + (this.uDodeca ? 1 : 0),
1280       starCount,
1281       pinchGapMeters: Number(this.pinchGapMeters.toFixed(4)),
1282       pinchMidErr: Number(this.pinchMidErr.toFixed(6)),
1283       constellationVisible: Boolean(this.constellationGroup?.visible),
1284       landmarkIds: this.landmarks.map((l) => l.id),
1285       landmarkBounds,
1286       allLandmarksInViewport,
1287       minCenterSepPx: Number.isFinite(minCenterSepPx) ? Number(minCenterSepPx.toFixed(1)) : 0,
1288       echoVisible: Boolean(this.echoGroup?.visible),
1289       echoUniqueSegs: this.echoUniqueSegs,
1290       ownedGeoCount: this.ownedGeos.size,
1291       ownedMatCount: this.ownedMats.size,
1292       ownedTexCount: this.ownedTexs.size,
1293     };
1294   }
1295 }

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'git diff -- player/src/main.js 
player/src/style.css player/src/audio/spatial-audio.js; Get-Content player/src/sim/hand-rig.js -Encoding utf8' in 
D:\zippieland
 succeeded in 148ms:
warning: in the working copy of 'player/src/audio/spatial-audio.js', LF will be replaced by CRLF the next time Git 
touches it
warning: in the working copy of 'player/src/main.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'player/src/style.css', LF will be replaced by CRLF the next time Git touches it
diff --git a/player/src/audio/spatial-audio.js b/player/src/audio/spatial-audio.js
index 088dde6..4d3a3cb 100644
--- a/player/src/audio/spatial-audio.js
+++ b/player/src/audio/spatial-audio.js
@@ -14,6 +14,7 @@ export class SpatialAudioEngine {
     this.exhibitId = null;
     this.masterGain = null;
     this.emitters = new Map(); // id -> { panner, gain, oscs[], stop() }
+    this.chimeStarts = 0;
     this._fwd = new THREE.Vector3();
     this._up = new THREE.Vector3();
   }
@@ -145,6 +146,7 @@ export class SpatialAudioEngine {
     g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
     o.connect(g).connect(p);
     o.start();
+    this.chimeStarts += 1;
     o.stop(ctx.currentTime + duration + 0.02);
     o.onended = () => {
       try { p.disconnect(); g.disconnect(); } catch {}
diff --git a/player/src/main.js b/player/src/main.js
index a5470ef..b66cc50 100644
--- a/player/src/main.js
+++ b/player/src/main.js
@@ -18,6 +18,7 @@ import { VirtualHandSim } from './sim/hand-rig.js';
 import { KeyboardSim, MonolithSim, SquisherSim, TempleOrbSim } from './sim/vrml-sim.js';
 import { MuseumHUD } from './ui/hud.js';
 import { loadBoundExhibit } from './visuals/edition-binder.js';
+import { FirstTouchController } from './visuals/first-touch.js';
 import { buildProceduralEnvMap } from './visuals/procedural-pbr.js';
 import { UnderwaterAmbience } from './visuals/underwater-fx.js';
 import { XrRig } from './xr/xr-rig.js';
@@ -158,6 +159,7 @@ const state = {
   gapHousingVisible: true,
   gapDescentTimer: 0,
   photoMode: false,
+  qaManualClock: false,
   whaleWhisper: { aimSeconds: 0, callsAnswered: 0, completed: false, pulseFlash: 0, cooldown: 0 },
   whaleWelcome: { knowsVisitor: false, fired: false, active: false, elapsed: 0, bubbles: null, bubbleSeed: null, 
banner: null, bannerMat: null },
   lookingGlass: {
@@ -303,7 +305,10 @@ const state = {
     ribbonHalo: null,
     ribbonSpark: null,
     ribbonCurve: null,
+    ribbonKeys: [],
     ribbonCurves: [],   // 6 Bezier arch segments between the 7 contact X coords
+    shaftH: 2.45,
+    lastDrawU: 0,
     prismGroup: null,
     unityShaft: null,
     unityHalo: null,
@@ -398,6 +403,83 @@ const xrRig = new XrRig(renderer, scene, camera, {
   onRaySelect: (rc) => handleRayInteraction(rc, 'click'),
 });
 
+const firstTouch = new FirstTouchController({
+  spatialAudio,
+  hud,
+  onStateChange: () => syncFirstTouchBtn(),
+});
+
+function isFirstTouchEligible() {
+  return (
+    state.mode === 'exhibit' &&
+    state.exhibitId === 'hand' &&
+    state.edition === 'enhanced' &&
+    !state.splitActive &&
+    !state.timeLensActive &&
+    !state.xrayActive &&
+    Boolean(state.bound)
+  );
+}
+
+function syncFirstTouchBtn() {
+  const btn = document.getElementById('btn-first-touch');
+  if (!btn) return;
+  btn.disabled = !isFirstTouchEligible();
+  btn.classList.toggle('active', firstTouch.isActive());
+}
+
+function triggerFirstTouch() {
+  if (!isFirstTouchEligible() || !state.handSim) return false;
+  const ok = firstTouch.trigger(state.bound, state.handSim);
+  syncFirstTouchBtn();
+  return ok;
+}
+
+function cancelFirstTouch() {
+  if (!firstTouch.isActive()) return false;
+  const ok = firstTouch.cancel(state.bound, state.handSim);
+  syncFirstTouchBtn();
+  return ok;
+}
+
+function stepHandSimulation(dt, xrFrame = null) {
+  if (!state.handSim || !state.bound) return;
+  const refSpace = xrFrame ? renderer.xr.getReferenceSpace?.() : null;
+  const inputSources = xrFrame ? renderer.xr.getSession?.()?.inputSources : null;
+
+  if (!firstTouch.isActive()) {
+    if (xrFrame && refSpace && inputSources && isFirstTouchEligible()) {
+      firstTouch.pollXrGestures(xrFrame, refSpace, inputSources, dt, () => triggerFirstTouch());
+    }
+    state.handSim.step(dt);
+    state.handSim.applyToNodeMap(state.bound.origNodes);
+    state.handSim.applyToNodeMap(state.bound.enhNodes);
+    state.handSim.applyToNodeMap(state.bound.xrayNodes);
+    return;
+  }
+
+  let rem = Math.max(0, dt);
+  if (rem === 0) {
+    state.handSim.applyToNodeMap(state.bound.origNodes);
+    state.handSim.applyToNodeMap(state.bound.xrayNodes);
+    firstTouch.sim?.applyToNodeMap(state.bound.enhNodes);
+    state.bound.enhancedRoot?.updateWorldMatrix(true, true);
+    return;
+  }
+  while (rem > 1e-6) {
+    const d = Math.min(1 / 60, rem);
+    rem -= d;
+    state.handSim.step(d);
+    state.handSim.applyToNodeMap(state.bound.origNodes);
+    state.handSim.applyToNodeMap(state.bound.xrayNodes);
+    if (firstTouch.isActive()) {
+      firstTouch.stepSubstep(d, state.handSim, xrFrame, refSpace, inputSources);
+    } else {
+      state.handSim.applyToNodeMap(state.bound.enhNodes);
+    }
+  }
+}
+
 function clearGroup(g) {
   while (g.children.length > 0) g.remove(g.children[0]);
 }
@@ -712,7 +794,9 @@ function setXRay(enabled) {
     cancelSquisherFreeze();
     cancelStairwayMemory();
     cancelSlabLightMemory();
+    cancelFirstTouch();
   }
+  syncFirstTouchBtn();
   if (state.bound) state.bound.setXRay(state.xrayActive);
   let pillHtml = '';
   if (state.xrayActive && state.bound) {
@@ -764,6 +848,9 @@ function setEdition(mode, splitActive = false) {
   if (state.slabLightMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
     cancelSlabLightMemory();
   }
+  if (firstTouch.isActive() && (mode !== 'enhanced' || splitActive)) {
+    cancelFirstTouch();
+  }
   const tlBtn = document.getElementById('btn-time-lens');
   if (tlBtn) tlBtn.classList.remove('active');
   state.edition = mode;
@@ -771,6 +858,7 @@ function setEdition(mode, splitActive = false) {
   state.bound.setEditionMode(state.edition, state.splitActive);
   syncLightingAndBg();
   hud.updateEditionUI(state.edition, state.splitActive, state.splitRatio);
+  syncFirstTouchBtn();
   updateAudioRouting();
   state.lastToggleElapsedMs = performance.now() - t0;
   if (state.inspectorOpen) refreshInspector();
@@ -832,6 +920,8 @@ function clearExhibit() {
   disposeSquisherFreeze();
   disposeStairwayMemory();
   disposeSlabLightMemory();
+  firstTouch.dispose(state.bound, state.handSim);
+  document.body.classList.remove('exhibit-hand');
   state.monolithFacadeMatsOrig.clear();
   state.monolithFacadeMatsEnh.clear();
   state.keyboardMeshesOrig.clear();
@@ -1164,12 +1254,14 @@ async function enterExhibit(exhibitId, opts = {}) {
   // Set up exhibit-specific decoupled simulation
   const actionButtons = [];
   if (exhibitId === 'hand') {
+    document.body.classList.add('exhibit-hand');
     state.handSim = new VirtualHandSim(bound.sceneData);
     for (const poseName of state.handSim.getPoseNames()) {
       actionButtons.push({
         id: `btn-hand-${poseName}`,
         label: poseName[0].toUpperCase() + poseName.slice(1),
         onClick: () => {
+          cancelFirstTouch();
           state.handSim?.setPose(poseName);
           document.querySelectorAll('[id^="btn-hand-"]').forEach((el) => {
             el.classList.toggle('active', el.id === `btn-hand-${poseName}`);
@@ -1179,6 +1271,11 @@ async function enterExhibit(exhibitId, opts = {}) {
         },
       });
     }
+    actionButtons.push({
+      id: 'btn-first-touch',
+      label: 'Touch (G)',
+      onClick: () => triggerFirstTouch(),
+    });
   } else if (bound.manifest.format === 'rend386') {
     state.vm = new Vr386VM(bound.sceneData, { enableSensors: true });
     if (exhibitId === 'scuba') {
@@ -1421,6 +1518,7 @@ async function enterExhibit(exhibitId, opts = {}) {
   bound.setEditionMode(state.edition, state.splitActive);
   syncLightingAndBg();
   hud.setExhibitMode(bound.manifest, bound.sceneData.viewpoints || [], state.edition, state.splitActive, 
state.splitRatio, actionButtons);
+  syncFirstTouchBtn();
   if (state.xrayActive) setXRay(true);
   else hud.updateArchaeologyUI(false, state.crtActive, '');
   applyViewpoint(opts.viewpoint ?? 0);
@@ -1764,7 +1862,9 @@ function disposeSlabLightMemory() {
   sl.ribbonHalo = null;
   sl.ribbonSpark = null;
   sl.ribbonCurve = null;
+  sl.ribbonKeys = [];
   sl.ribbonCurves = [];
+  sl.lastDrawU = 0;
   sl.prismGroup = null;
   sl.unityShaft = null;
   sl.unityHalo = null;
@@ -1859,6 +1959,16 @@ function buildSlabLightMemoryFx(bound) {
     ribbonWaypoints.push(hitPt);
   }
   const fullCurve = new THREE.CatmullRomCurve3(ribbonWaypoints);
+  fullCurve.arcLengthDivisions = 1300;
+  const lengths = fullCurve.getLengths();
+  const totalLen = lengths[lengths.length - 1] || 1;
+  sl.ribbonKeys = [
+    { t: 0, u: 0 },
+    ...SLAB_LIGHT_SPECS.map((sp, i) => ({
+      t: 0.4 + i * 0.8,
+      u: lengths[(2 * i + 1) * 100] / totalLen,
+    })),
+  ];
   const coreGeo = new THREE.TubeGeometry(fullCurve, 140, 0.028, 8, false);
   const haloGeo = new THREE.TubeGeometry(fullCurve, 140, 0.078, 8, false);
   const coreMat = new THREE.MeshBasicMaterial({
@@ -2076,6 +2186,7 @@ function buildSlabLightMemoryFx(bound) {
   const beamTex = _makeSlabBeamTex();
   sl.ownedTexs.push(beamTex);
   const shaftH = 2.45;
+  sl.shaftH = shaftH;
   const shaftGeo = new THREE.CylinderGeometry(0.18, 0.045, shaftH, 16, 1, true);
   const shaftMat = new THREE.MeshBasicMaterial({
     map: beamTex,
@@ -2196,22 +2307,57 @@ function stepSlabLightMemory(dt = 0) {
 
   const fadeMul = sl.phase === 'fade' ? Math.max(0.0, 1.0 - (t - 8.8) / 0.8) : 1.0;
 
-  // Sweep progress across main white travelling ribbon (0..1 over 0.4..6.0s), softly dissolving as filaments gather!
-  const sweepU = THREE.MathUtils.clamp((t - 0.4) / 5.6, 0, 1);
+  // Fix 39A: Piecewise-linear timed contact waypoints (0.4, 1.2, 2.0, 2.8, 3.6, 4.4, 5.2s) - zero reset!
+  let drawU = 1.0;
+  const keys = sl.ribbonKeys;
+  if (keys && keys.length >= 2) {
+    if (t <= keys[0].t) {
+      drawU = keys[0].u;
+    } else if (t >= keys[keys.length - 1].t) {
+      drawU = keys[keys.length - 1].u;
+    } else {
+      for (let k = 0; k < keys.length - 1; k++) {
+        if (t >= keys[k].t && t <= keys[k + 1].t) {
+          const span = Math.max(1e-6, keys[k + 1].t - keys[k].t);
+          const f = (t - keys[k].t) / span;
+          drawU = THREE.MathUtils.lerp(keys[k].u, keys[k + 1].u, f);
+          break;
+        }
+      }
+    }
+  } else {
+    drawU = THREE.MathUtils.clamp(t / 5.2, 0, 1);
+  }
+  drawU = THREE.MathUtils.clamp(drawU, 0, 1);
+  sl.lastDrawU = drawU;
+
+  // Fix 39B: Complete ribbon & spark dissolve cleanly BEFORE 13c (6.9s)!
   const gatherU = THREE.MathUtils.clamp((t - 6.0) / 1.4, 0, 1);
-  const ribbonFade = sl.phase === 'unity' || sl.phase === 'fade' ? 0.0 : (1.0 - gatherU * 0.86);
+  const ribbonFade = 1 - THREE.MathUtils.smoothstep(t, 5.85, 6.45);
+  const sparkFade = 1 - THREE.MathUtils.smoothstep(t, 5.35, 5.95);
   if (t >= 6.0) hud.hideToast?.();
   if (sl.ribbonCore && sl.ribbonHalo) {
     const cCount = sl.ribbonCore.geometry.index?.count ?? 0;
     const hCount = sl.ribbonHalo.geometry.index?.count ?? 0;
-    const drawU = sl.phase === 'ignite' ? (t / 0.4) * 0.05 : sweepU;
-    sl.ribbonCore.geometry.setDrawRange(0, Math.floor((cCount * drawU) / 3) * 3);
-    sl.ribbonHalo.geometry.setDrawRange(0, Math.floor((hCount * drawU) / 3) * 3);
-    sl.ribbonCore.material.opacity = 0.90 * fadeMul * ribbonFade;
-    sl.ribbonHalo.material.opacity = 0.28 * fadeMul * ribbonFade;
+    const showRibbon = t < 6.45 && ribbonFade > 0.0005;
+    sl.ribbonCore.visible = showRibbon;
+    sl.ribbonHalo.visible = showRibbon;
+    if (showRibbon) {
+      sl.ribbonCore.geometry.setDrawRange(0, Math.floor((cCount * drawU) / 3) * 3);
+      sl.ribbonHalo.geometry.setDrawRange(0, Math.floor((hCount * drawU) / 3) * 3);
+      sl.ribbonCore.material.opacity = 0.90 * fadeMul * ribbonFade;
+      sl.ribbonHalo.material.opacity = 0.28 * fadeMul * ribbonFade;
+    } else {
+      sl.ribbonCore.geometry.setDrawRange(0, 0);
+      sl.ribbonHalo.geometry.setDrawRange(0, 0);
+      sl.ribbonCore.material.opacity = 0;
+      sl.ribbonHalo.material.opacity = 0;
+    }
     if (sl.ribbonSpark && sl.ribbonCurve) {
-      sl.ribbonCurve.getPointAt(THREE.MathUtils.clamp(drawU, 0, 1), sl.ribbonSpark.position);
-      sl.ribbonSpark.material.opacity = (t < 6.0 ? 0.95 : Math.max(0, 1 - (t - 6.0) / 0.4)) * fadeMul;
+      sl.ribbonCurve.getPointAt(drawU, sl.ribbonSpark.position);
+      const showSpark = sparkFade > 0.0005;
+      sl.ribbonSpark.visible = showSpark;
+      sl.ribbonSpark.material.opacity = showSpark ? 0.95 * sparkFade * fadeMul : 0;
       sl.ribbonSpark.scale.setScalar(1.0 + Math.sin(t * 14.0) * 0.18);
     }
   }
@@ -2219,14 +2365,14 @@ function stepSlabLightMemory(dt = 0) {
   // Per-slab optical reactions & return filaments
   for (const node of sl.slabNodes) {
     const dtA = t - node.arriveAt;
-    if (dtA >= 0) {
+    if (dtA >= -1e-6) {
       if (!sl.arrivedIds.includes(node.id)) {
         sl.arrivedIds.push(node.id);
         if (node.hasEmissive) sl.emissiveReactionCount += 1;
         if (node.trans > 0) sl.transparentReactionCount += 1;
         spatialAudio.playChime(node.hz, [node.hitPos.x, node.hitPos.y, node.hitPos.z], 0.16);
       }
-      const bloom = Math.min(1.0, dtA / 0.35);
+      const bloom = Math.min(1.0, Math.max(0.08, Math.max(0, dtA) / 0.35));
       const decay = sl.phase === 'unity' ? 0.85 : (dtA < 1.2 ? 1.0 : 0.62);
       node.markMat.opacity = bloom * decay * fadeMul;
       node.mark.scale.setScalar(1.0 + Math.sin(dtA * 5.0) * 0.15 * Math.exp(-dtA));
@@ -2266,9 +2412,15 @@ function stepSlabLightMemory(dt = 0) {
     if (core) core.material.opacity = THREE.MathUtils.clamp((t - 7.1) / 0.4, 0, 1) * fadeMul;
   }
   if (sl.unityShaft && sl.unityHalo) {
-    const uShow = THREE.MathUtils.clamp((t - 7.3) / 0.45, 0, 1);
-    sl.unityShaft.scale.y = Math.max(0.01, uShow);
-    sl.unityHalo.scale.y = Math.max(0.01, uShow);
+    // Fix 39C: Base-anchored beam growth from prism apex (y = SLAB_PRISM_POS.y)!
+    const uShow = THREE.MathUtils.smoothstep(t, 7.4, 7.85);
+    const sy = Math.max(0.001, uShow);
+    const baseY = SLAB_PRISM_POS.y;
+    const beamH = sl.shaftH || 2.45;
+    for (const beam of [sl.unityShaft, sl.unityHalo]) {
+      beam.scale.y = sy;
+      beam.position.y = baseY + beamH * sy * 0.5;
+    }
     sl.unityShaft.material.opacity = uShow * fadeMul;
     sl.unityHalo.material.opacity = uShow * 0.45 * fadeMul;
   }
@@ -5435,6 +5587,7 @@ function triggerPrimaryExhibitAction() {
   else if (state.exhibitId === 'slabs') setSlabsHeadlight(!state.slabsHeadlightOn);
   else if (state.exhibitId === 'monolith') state.monolithSim?.resetAll();
   else if (state.exhibitId === 'stairway') triggerStairwayMemory();
+  else if (state.exhibitId === 'hand') triggerFirstTouch();
 }
 
 // 1992 Handheld Time Lens: renders Original 1990s pass into offscreen linear target,
@@ -5571,7 +5724,9 @@ function setTimeLens(active) {
     cancelSquisherFreeze();
     cancelStairwayMemory();
     cancelSlabLightMemory();
+    cancelFirstTouch();
   }
+  syncFirstTouchBtn();
   const btn = document.getElementById('btn-time-lens');
   if (btn) btn.classList.toggle('active', state.timeLensActive);
   xrRig.setTimeLensVisible(state.timeLensActive);
@@ -6156,6 +6311,8 @@ window.addEventListener('keydown', (e) => {
     triggerStairwayMemory();
   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'slabs') {
     triggerSlabLightMemory();
+  } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'hand') {
+    triggerFirstTouch();
   } else if (/^[1-5]$/.test(k) && state.mode === 'exhibit') {
     applyViewpoint(parseInt(k, 10) - 1);
   }
@@ -6218,9 +6375,9 @@ function refreshInspector() {
 
 // Animation Loop
 let lastTime = performance.now();
-renderer.setAnimationLoop(() => {
+renderer.setAnimationLoop((_timestamp, xrFrame) => {
   const now = performance.now();
-  const dt = Math.min(0.05, (now - lastTime) / 1000);
+  const dt = state.qaManualClock ? 0 : Math.min(0.05, (now - lastTime) / 1000);
   lastTime = now;
   state.simTime += dt;
 
@@ -6310,10 +6467,7 @@ renderer.setAnimationLoop(() => {
       applyKeyboardToVisuals();
     }
     if (state.handSim) {
-      state.handSim.step(dt);
-      state.handSim.applyToNodeMap(state.bound.origNodes);
-      state.handSim.applyToNodeMap(state.bound.enhNodes);
-      state.handSim.applyToNodeMap(state.bound.xrayNodes);
+      stepHandSimulation(dt, xrFrame);
     }
     if (state.templeOrbSim) {
       state.templeOrbSim.step(dt);
@@ -6693,7 +6847,7 @@ window.__ZIPPIELAND__ = {
         state.keyboardSim.step(d);
         stepKeyboardMemory(d);
       }
-      if (state.handSim) state.handSim.step(d);
+      if (state.handSim) stepHandSimulation(d, null);
       if (state.templeOrbSim) state.templeOrbSim.step(d);
       if (state.squisherSim) {
         state.squisherSim.step(d);
@@ -6724,7 +6878,7 @@ window.__ZIPPIELAND__ = {
     if (state.keyboardSim) applyKeyboardToVisuals();
     if (state.templeOrbSim) applyTempleOrbToVisuals();
     if (state.squisherSim) applySquisherToVisuals();
-    if (state.handSim && state.bound) {
+    if (state.handSim && state.bound && !firstTouch.isActive()) {
       state.handSim.applyToNodeMap(state.bound.origNodes);
       state.handSim.applyToNodeMap(state.bound.enhNodes);
       state.handSim.applyToNodeMap(state.bound.xrayNodes);
@@ -6767,7 +6921,43 @@ window.__ZIPPIELAND__ = {
   },
   setXRay: (v) => setXRay(v),
   setCRT: (v) => setCRT(v),
+  setQaManualClock: (on) => {
+    state.qaManualClock = Boolean(on);
+    lastTime = performance.now();
+  },
+  getRendererMemoryInfo: () => ({
+    geometries: renderer.info.memory.geometries,
+    textures: renderer.info.memory.textures,
+    calls: renderer.info.render.calls,
+  }),
+  getChimeStarts: () => spatialAudio.chimeStarts,
+  triggerFirstTouch: () => triggerFirstTouch(),
+  cancelFirstTouch: () => cancelFirstTouch(),
+  getFirstTouchState: () => firstTouch.getDebugState(camera, window.innerWidth, window.innerHeight),
+  getHandIsolationSnapshot: () => {
+    const pick = (map) => {
+      const out = {};
+      if (!map) return out;
+      for (const [id, obj] of map.entries()) {
+        out[id] = [
+          Number(obj.quaternion.x.toFixed(6)),
+          Number(obj.quaternion.y.toFixed(6)),
+          Number(obj.quaternion.z.toFixed(6)),
+          Number(obj.quaternion.w.toFixed(6)),
+        ];
+      }
+      return out;
+    };
+    return {
+      poseName: state.handSim?.poseName ?? null,
+      angles: state.handSim?.getSegmentAnglesSnapshot?.() ?? {},
+      orig: pick(state.bound?.origNodes),
+      xray: pick(state.bound?.xrayNodes),
+      enh: pick(state.bound?.enhNodes),
+    };
+  },
   setHandPose: (pose) => {
+    cancelFirstTouch();
     const ok = state.handSim?.setPose(pose) ?? false;
     if (ok) {
       document.querySelectorAll('[id^="btn-hand-"]').forEach((el) => {
@@ -6781,8 +6971,40 @@ window.__ZIPPIELAND__ = {
   cancelSlabLightMemory: () => cancelSlabLightMemory(),
   getSlabLightMemoryState: () => {
     const sl = state.slabLightMemory;
+    const beamH = sl.shaftH || 2.45;
+    const beamBaseY = sl.unityShaft ? sl.unityShaft.position.y - beamH * sl.unityShaft.scale.y * 0.5 : null;
+    const haloBaseY = sl.unityHalo ? sl.unityHalo.position.y - beamH * sl.unityHalo.scale.y * 0.5 : null;
+    const reactions = {};
+    for (const node of sl.slabNodes) {
+      reactions[node.id] = {
+        shadow: Boolean(node.shadowMat && node.shadowMat.opacity > 0),
+        emissive: Boolean(node.poolMat && node.poolMat.opacity > 0),
+        transparent: Boolean(node.exitMat && node.exitMat.opacity > 0),
+        filamentOpacity: Number((node.fMat?.opacity ?? 0).toFixed(4)),
+        filamentDrawCount: node.fGeo?.drawRange?.count ?? 0,
+      };
+    }
     return {
       phase: sl.phase,
+      t: sl.phase === 'idle' ? 0 : Number((state.simTime - sl.startSimTime).toFixed(4)),
+      drawU: Number((sl.lastDrawU ?? 0).toFixed(6)),
+      sparkPos: sl.ribbonSpark ? [
+        Number(sl.ribbonSpark.position.x.toFixed(4)),
+        Number(sl.ribbonSpark.position.y.toFixed(4)),
+        Number(sl.ribbonSpark.position.z.toFixed(4)),
+      ] : null,
+      contactPositions: Object.fromEntries(sl.slabNodes.map((n) => [n.id, [
+        Number(n.hitPos.x.toFixed(4)),
+        Number(n.hitPos.y.toFixed(4)),
+        Number(n.hitPos.z.toFixed(4)),
+      ]])),
+      ribbonCoreOpacity: Number((sl.ribbonCore?.material?.opacity ?? 0).toFixed(4)),
+      ribbonHaloOpacity: Number((sl.ribbonHalo?.material?.opacity ?? 0).toFixed(4)),
+      sparkOpacity: Number((sl.ribbonSpark?.material?.opacity ?? 0).toFixed(4)),
+      beamBaseY: beamBaseY !== null ? Number(beamBaseY.toFixed(5)) : null,
+      haloBaseY: haloBaseY !== null ? Number(haloBaseY.toFixed(5)) : null,
+      prismY: SLAB_PRISM_POS.y,
+      reactions,
       arrivedIds: [...sl.arrivedIds],
       uniqueArrivals: new Set(sl.arrivedIds).size,
       emissiveReactionCount: sl.emissiveReactionCount,
diff --git a/player/src/style.css b/player/src/style.css
index f76922e..dffdc29 100644
--- a/player/src/style.css
+++ b/player/src/style.css
@@ -540,6 +540,16 @@ body.photo-mode-clean #btn-exit-photo {
   background: rgba(255, 71, 194, 0.34);
 }
 
+/* Hand-only compact padding so all 5 poses + Touch (G) fit comfortably at 1440px */
+body.exhibit-hand #hud-dock .dock-btn {
+  padding: 5px 6px;
+}
+
+#btn-first-touch:disabled {
+  opacity: 0.42;
+  cursor: not-allowed;
+}
+
 #split-slider {
   width: 90px;
   accent-color: var(--cyan);
/**
 * Interactive Pose & WebXR XRHand Mapper for Dave Stampe's 1992 Virtual Hand (HANDSM.FIG).
 * Drives segnum 0..10 using exact REND386 rest rotations and right-handed Euler curls.
 */

import * as THREE from 'three';

const POSES = {
  open: {
    palm: [0, 0, 0],
    thumb_proximal: [0, 28, -10],
    thumb_distal: [0, 12, 0],
    index_proximal: [4, 0, 0],
    index_distal: [4, 0, 0],
    middle_proximal: [2, 0, 0],
    middle_distal: [2, 0, 0],
    ring_proximal: [4, 0, 0],
    ring_distal: [4, 0, 0],
    pinky_proximal: [6, 0, 0],
    pinky_distal: [6, 0, 0],
  },
  wave: {
    palm: [0, 0, 0],
    thumb_proximal: [-8, 30, -14],
    thumb_distal: [-6, 18, 0],
    index_proximal: [-14, 0, 0],
    index_distal: [-18, 0, 0],
    middle_proximal: [-18, 0, 0],
    middle_distal: [-22, 0, 0],
    ring_proximal: [-24, 0, 0],
    ring_distal: [-28, 0, 0],
    pinky_proximal: [-30, 0, 0],
    pinky_distal: [-32, 0, 0],
  },
  pinch: {
    palm: [8, 12, 0],
    thumb_proximal: [-36, 48, 22],
    thumb_distal: [-42, 24, 0],
    index_proximal: [-54, 0, -6],
    index_distal: [-66, 0, 0],
    middle_proximal: [-12, 0, 0],
    middle_distal: [-10, 0, 0],
    ring_proximal: [-16, 0, 0],
    ring_distal: [-14, 0, 0],
    pinky_proximal: [-20, 0, 0],
    pinky_distal: [-18, 0, 0],
  },
  peace: {
    palm: [0, -6, 0],
    thumb_proximal: [30, 32, -26],
    thumb_distal: [36, 16, 0],
    index_proximal: [-4, 0, 14],
    index_distal: [0, 0, 0],
    middle_proximal: [-4, 0, -14],
    middle_distal: [0, 0, 0],
    ring_proximal: [-82, 0, 0],
    ring_distal: [-86, 0, 0],
    pinky_proximal: [-84, 0, 0],
    pinky_distal: [-88, 0, 0],
  },
  fist: {
    palm: [-6, 0, 0],
    thumb_proximal: [28, 36, -24],
    thumb_distal: [36, 16, 0],
    index_proximal: [-82, 0, 0],
    index_distal: [-88, 0, 0],
    middle_proximal: [-84, 0, 0],
    middle_distal: [-90, 0, 0],
    ring_proximal: [-85, 0, 0],
    ring_distal: [-90, 0, 0],
    pinky_proximal: [-86, 0, 0],
    pinky_distal: [-90, 0, 0],
  },
};

export const FIRST_TOUCH_PINCH = {
  palm: [0, 0, 0],
  thumb_proximal: [-30, 5, -8],
  thumb_distal: [-18, 12, -5],
  index_proximal: [-20, 16, 18],
  index_distal: [-90, 0, 0],
};

function degToQuat(rx, ry, rz) {
  const e = new THREE.Euler(
    THREE.MathUtils.degToRad(rx),
    THREE.MathUtils.degToRad(ry),
    THREE.MathUtils.degToRad(rz),
    'YXZ'
  );
  return new THREE.Quaternion().setFromEuler(e);
}

export class VirtualHandSim {
  constructor(sceneData) {
    this.segments = (sceneData?.handSegments || []).map((s) => ({
      ...s,
      curDeg: [...(s.restRotDeg || [0, 0, 0])],
      targetDeg: [...(s.restRotDeg || [0, 0, 0])],
    }));
    this.poseName = 'wave';
    this.time = 0;
    this.xrActive = false;
    this._setTargetsFromPose('wave');
  }

  getPoseNames() {
    return Object.keys(POSES);
  }

  setPose(name) {
    if (!POSES[name]) return false;
    this.poseName = name;
    this.xrActive = false;
    this._setTargetsFromPose(name);
    return true;
  }

  copyStateFrom(other) {
    if (!other) return;
    this.poseName = other.poseName;
    this.time = other.time;
    this.xrActive = other.xrActive;
    for (let i = 0; i < this.segments.length; i++) {
      const src = other.segments[i];
      if (!src) continue;
      this.segments[i].curDeg = [...src.curDeg];
      this.segments[i].targetDeg = [...src.targetDeg];
    }
  }

  setCustomTargets(overrideMap, basePoseName = 'pinch') {
    const base = POSES[basePoseName] || POSES.open;
    this.poseName = 'custom';
    this.xrActive = false;
    for (const seg of this.segments) {
      const target = overrideMap?.[seg.role] || base[seg.role] || seg.restRotDeg || [0, 0, 0];
      seg.targetDeg = [...target];
    }
  }

  blendToward(other, alpha) {
    if (!other) return;
    const a = THREE.MathUtils.clamp(alpha, 0, 1);
    for (let i = 0; i < this.segments.length; i++) {
      const dst = this.segments[i];
      const src = other.segments[i];
      if (!src) continue;
      dst.curDeg[0] += (src.curDeg[0] - dst.curDeg[0]) * a;
      dst.curDeg[1] += (src.curDeg[1] - dst.curDeg[1]) * a;
      dst.curDeg[2] += (src.curDeg[2] - dst.curDeg[2]) * a;
    }
  }

  getSegmentAnglesSnapshot() {
    const out = {};
    for (const seg of this.segments) {
      out[seg.placementId] = [
        Number(seg.curDeg[0].toFixed(4)),
        Number(seg.curDeg[1].toFixed(4)),
        Number(seg.curDeg[2].toFixed(4)),
      ];
    }
    return out;
  }

  _setTargetsFromPose(name) {
    const table = POSES[name] || POSES.open;
    for (const seg of this.segments) {
      const target = table[seg.role] || seg.restRotDeg || [0, 0, 0];
      seg.targetDeg = [...target];
    }
  }

  step(dt) {
    this.time += dt;
    const lerp = 1 - Math.exp(-dt * 8.5);
    for (const seg of this.segments) {
      let tx = seg.targetDeg[0];
      let ty = seg.targetDeg[1];
      let tz = seg.targetDeg[2];

      if (!this.xrActive && this.poseName === 'wave') {
        const phase = this.time * 2.1 + seg.segnum * 0.42;
        if (seg.role === 'palm') {
          tz += Math.sin(this.time * 1.45) * 14;
          ty += Math.cos(this.time * 0.85) * 10;
        } else if (seg.role.endsWith('proximal') || seg.role.endsWith('distal')) {
          tx += Math.sin(phase) * 16;
        }
      }
      seg.curDeg[0] += (tx - seg.curDeg[0]) * lerp;
      seg.curDeg[1] += (ty - seg.curDeg[1]) * lerp;
      seg.curDeg[2] += (tz - seg.curDeg[2]) * lerp;
    }
  }

  /**
   * Optional live WebXR XRHand joint-curl mapper (Meta Quest 3 hand tracking).
   * Projects tracked wrist -> knuckle -> tip curl ratios onto Dave Stampe's 11 pivots.
   */
  applyXrHand(xrFrame, referenceSpace, inputSources) {
    if (!xrFrame || !referenceSpace || !inputSources) return false;
    const handSource = [...inputSources].find((s) => s.hand && s.handedness === 'right')
      || [...inputSources].find((s) => s.hand);
    if (!handSource) return false;

    const hand = handSource.hand;
    const getPos = (jointName) => {
      const joint = hand.get(jointName);
      if (!joint) return null;
      const pose = xrFrame.getJointPose(joint, referenceSpace);
      if (!pose) return null;
      const p = pose.transform.position;
      return new THREE.Vector3(p.x, p.y, p.z);
    };

    const curlAngle = (a, b, c) => {
      const pA = getPos(a);
      const pB = getPos(b);
      const pC = getPos(c);
      if (!pA || !pB || !pC) return null;
      const v1 = pA.sub(pB).normalize();
      const v2 = pC.sub(pB).normalize();
      const ang = THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(v1.dot(v2), -1, 1)));
      return -Math.max(0, 180 - ang);
    };

    const map = {
      index_proximal: curlAngle('wrist', 'index-finger-metacarpal', 'index-finger-phalanx-intermediate'),
      index_distal: curlAngle('index-finger-phalanx-proximal', 'index-finger-phalanx-intermediate', 
'index-finger-tip'),
      middle_proximal: curlAngle('wrist', 'middle-finger-metacarpal', 'middle-finger-phalanx-intermediate'),
      middle_distal: curlAngle('middle-finger-phalanx-proximal', 'middle-finger-phalanx-intermediate', 
'middle-finger-tip'),
      ring_proximal: curlAngle('wrist', 'ring-finger-metacarpal', 'ring-finger-phalanx-intermediate'),
      ring_distal: curlAngle('ring-finger-phalanx-proximal', 'ring-finger-phalanx-intermediate', 'ring-finger-tip'),
      pinky_proximal: curlAngle('wrist', 'pinky-finger-metacarpal', 'pinky-finger-phalanx-intermediate'),
      pinky_distal: curlAngle('pinky-finger-phalanx-proximal', 'pinky-finger-phalanx-intermediate', 
'pinky-finger-tip'),
      thumb_proximal: curlAngle('wrist', 'thumb-metacarpal', 'thumb-phalanx-distal'),
      thumb_distal: curlAngle('thumb-metacarpal', 'thumb-phalanx-distal', 'thumb-tip'),
    };

    this.xrActive = true;
    for (const seg of this.segments) {
      if (map[seg.role] !== null && map[seg.role] !== undefined) {
        seg.targetDeg[0] = map[seg.role];
      }
    }
    return true;
  }

  applyToNodeMap(nodeMap) {
    if (!nodeMap) return;
    for (const seg of this.segments) {
      const obj = nodeMap.get(seg.placementId);
      if (!obj) continue;
      // Preserve REND386 LH->RH rotation conjugation sign convention: (-rx, -ry, +rz)
      obj.quaternion.copy(degToQuat(-seg.curDeg[0], -seg.curDeg[1], seg.curDeg[2]));
    }
  }

  getState() {
    return {
      poseName: this.poseName,
      xrActive: this.xrActive,
      segmentCount: this.segments.length,
    };
  }
}

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Get-Content 
research/Astra_Sprint40_Design.md -Encoding UTF8; Select-String -Path player/src/main.js,player/src/xr/xr-rig.js 
-Pattern 
"applyXrHand|xrPendingOpen|pollXrGestures|hand-tracking|onRaySelect|triggerPrimaryExhibitAction|handSim|selectstart" ; 
Get-Content player/package.json; Get-Command node,python | Select-Object Name,Source' in D:\zippieland
 succeeded in 462ms:
codex : OpenAI Codex v0.180.0-alpha.5.1
At line:31 char:18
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
session id: 01a2bcb2-56d3-7ad1-b123-2cc0cf4a0e6e
--------
user
You are Codex Astra designing Milestone Sprint 40 for Zippieland (D:\zippieland), branch 
feat/overnight-webxr-vertical-slice:
**1992 Virtual Hand - "The First Touch"** (0 Meshy credits, zero AI meshes, Enhanced-only procedural layer inside 
enhancedExtrasGroup, Original/Split/Time Lens/X-Ray untouched!).

Also inspect player/src/sim/hand-rig.js, exhibits/hand/scene/scene.json, and player/src/main.js (Slab World 
buildSlabLightMemoryFx/stepSlabLightMemory for the 3 Astra #39 carryover fixes!).

Key verified facts:
- 11 exact segments in HANDSM.FIG (segnum 0..10):
  palm (0), thumb_proximal (1), thumb_distal (2), index_proximal (3), index_distal (4), middle_proximal (5), 
middle_distal (6), ring_proximal (7), ring_distal (8), pinky_proximal (9), pinky_distal (10).
- Distal segment IDs:
  handsm.palm.thumb.thumb_distal, handsm.palm.index_finger.index_distal, handsm.palm.middle_finger.middle_distal, 
handsm.palm.ring_finger.ring_distal, handsm.palm.pinky.pinky_distal.
- Poses in VirtualHandSim: open, wave, pinch, peace, fist (default: wave). Note: applyXrHand() exists for real Quest 3 
XRHand tracking!
- Camera Front Palm viewpoint: pos [0.05, 1.02, 2.25], target [0, 0.85, 0]. Plinth top sits around y=0.53 (verify from 
scene/edition-binder.js).
- Dock buttons at 1440px currently include 3 viewpoints + 5 pose buttons - very wide!

Give a crisp, concrete implementation spec for Sprint 40:
1. **Exact visual choreography & phases** (e.g. awakening -> trails -> pinch_universe -> palm_constellation -> 
silhouette -> fade -> idle, triggered by G / Touch (G) / live XR pinch-then-open OR auto-driven smoothly on desktop so 
Playwright sees every beat cleanly without mutating the 1992 hand in Original!):
   - 5 luminous fingertip trails attached to the real world-space distal tip offsets (computed from each distal 
segment's Box3 or local +Y tip!)
   - Pinch birthing a tiny rotating wireframe universe (nested wireframe orbits/polyhedra/star ring!) right between 
thumb & index fingertips
   - Open palm releasing a constellation of miniature procedural museum landmarks (distinct iconic tiny wireframe 
miniatures: whale, monolith, prism, stairway, keyboard, hand/castle!) orbiting gently above the palm
   - Resolving into a single luminous 1992 hand silhouette halo/wireframe echo (derived read-only from the real 
HANDSM.FIG meshes!)
   - Clean audio (muted-safe harmonic scale), crisp toast/banner hygiene, single-disposed GPU ownership, and 10-cycle 
stress safety.
2. **Exact 3 Astra #39 Slab World carryover fixes** in player/src/main.js (concise code approach):
   - Timed contact waypoints syncing spark & Cyan/Magenta reactions (no 0.4s reset!)
   - Earlier ribbon dissolve during gather so 13c belongs purely to the 7 filaments
   - Base-anchored unity beam Y position alongside scaling during ignition.
3. **Dock layout** keeping Enter VR right edge <= 1438px at 1440px.
4. **QA shots (12b, 12c, 12d - keeping 12_virtual_hand_1992.png untouched)** and exact assertions (irst_touch_proven 
+ Slab carryover checks).
5. **Design seed for Sprint 41** (next world, 0 cr, zero AI meshes).

codex
I'll trace the hand rig, edition controls, Slab timing, and Playwright checks so the spec uses the repo's actual 
geometry and test hooks.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git branch --show-current; git status 
--short; Get-ChildItem -Name; Get-Content player/src/sim/hand-rig.js; rg -n 
'SlabLightMemory|[Hh]andSim|enhancedExtrasGroup|[Ss]lab[Mm]emory|[Hh]andPose|[Hh]andRig' player/src/main.js" in 
D:\zippieland
 exited 1 in 284ms:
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
/**
 * Interactive Pose & WebXR XRHand Mapper for Dave Stampe's 1992 Virtual Hand (HANDSM.FIG).
 * Drives segnum 0..10 using exact REND386 rest rotations and right-handed Euler curls.
 */

import * as THREE from 'three';

const POSES = {
  open: {
    palm: [0, 0, 0],
    thumb_proximal: [0, 28, -10],
    thumb_distal: [0, 12, 0],
    index_proximal: [4, 0, 0],
    index_distal: [4, 0, 0],
    middle_proximal: [2, 0, 0],
    middle_distal: [2, 0, 0],
    ring_proximal: [4, 0, 0],
    ring_distal: [4, 0, 0],
    pinky_proximal: [6, 0, 0],
    pinky_distal: [6, 0, 0],
  },
  wave: {
    palm: [0, 0, 0],
    thumb_proximal: [-8, 30, -14],
    thumb_distal: [-6, 18, 0],
    index_proximal: [-14, 0, 0],
    index_distal: [-18, 0, 0],
    middle_proximal: [-18, 0, 0],
    middle_distal: [-22, 0, 0],
    ring_proximal: [-24, 0, 0],
    ring_distal: [-28, 0, 0],
    pinky_proximal: [-30, 0, 0],
    pinky_distal: [-32, 0, 0],
  },
  pinch: {
    palm: [8, 12, 0],
    thumb_proximal: [-36, 48, 22],
    thumb_distal: [-42, 24, 0],
    index_proximal: [-54, 0, -6],
    index_distal: [-66, 0, 0],
    middle_proximal: [-12, 0, 0],
    middle_distal: [-10, 0, 0],
    ring_proximal: [-16, 0, 0],
    ring_distal: [-14, 0, 0],
    pinky_proximal: [-20, 0, 0],
    pinky_distal: [-18, 0, 0],
  },
  peace: {
    palm: [0, -6, 0],
    thumb_proximal: [30, 32, -26],
    thumb_distal: [36, 16, 0],
    index_proximal: [-4, 0, 14],
    index_distal: [0, 0, 0],
    middle_proximal: [-4, 0, -14],
    middle_distal: [0, 0, 0],
    ring_proximal: [-82, 0, 0],
    ring_distal: [-86, 0, 0],
    pinky_proximal: [-84, 0, 0],
    pinky_distal: [-88, 0, 0],
  },
  fist: {
    palm: [-6, 0, 0],
    thumb_proximal: [28, 36, -24],
    thumb_distal: [36, 16, 0],
    index_proximal: [-82, 0, 0],
    index_distal: [-88, 0, 0],
    middle_proximal: [-84, 0, 0],
    middle_distal: [-90, 0, 0],
    ring_proximal: [-85, 0, 0],
    ring_distal: [-90, 0, 0],
    pinky_proximal: [-86, 0, 0],
    pinky_distal: [-90, 0, 0],
  },
};

function degToQuat(rx, ry, rz) {
  const e = new THREE.Euler(
    THREE.MathUtils.degToRad(rx),
    THREE.MathUtils.degToRad(ry),
    THREE.MathUtils.degToRad(rz),
    'YXZ'
  );
  return new THREE.Quaternion().setFromEuler(e);
}

export class VirtualHandSim {
  constructor(sceneData) {
    this.segments = (sceneData?.handSegments || []).map((s) => ({
      ...s,
      curDeg: [...(s.restRotDeg || [0, 0, 0])],
      targetDeg: [...(s.restRotDeg || [0, 0, 0])],
    }));
    this.poseName = 'wave';
    this.time = 0;
    this.xrActive = false;
    this._setTargetsFromPose('wave');
  }

  getPoseNames() {
    return Object.keys(POSES);
  }

  setPose(name) {
    if (!POSES[name]) return false;
    this.poseName = name;
    this.xrActive = false;
    this._setTargetsFromPose(name);
    return true;
  }

  _setTargetsFromPose(name) {
    const table = POSES[name] || POSES.open;
    for (const seg of this.segments) {
      const target = table[seg.role] || seg.restRotDeg || [0, 0, 0];
      seg.targetDeg = [...target];
    }
  }

  step(dt) {
    this.time += dt;
    const lerp = 1 - Math.exp(-dt * 8.5);
    for (const seg of this.segments) {
      let tx = seg.targetDeg[0];
      let ty = seg.targetDeg[1];
      let tz = seg.targetDeg[2];

      if (!this.xrActive && this.poseName === 'wave') {
        const phase = this.time * 2.1 + seg.segnum * 0.42;
        if (seg.role === 'palm') {
          tz += Math.sin(this.time * 1.45) * 14;
          ty += Math.cos(this.time * 0.85) * 10;
        } else if (seg.role.endsWith('proximal') || seg.role.endsWith('distal')) {
          tx += Math.sin(phase) * 16;
        }
      }
      seg.curDeg[0] += (tx - seg.curDeg[0]) * lerp;
      seg.curDeg[1] += (ty - seg.curDeg[1]) * lerp;
      seg.curDeg[2] += (tz - seg.curDeg[2]) * lerp;
    }
  }

  /**
   * Optional live WebXR XRHand joint-curl mapper (Meta Quest 3 hand tracking).
   * Projects tracked wrist -> knuckle -> tip curl ratios onto Dave Stampe's 11 pivots.
   */
  applyXrHand(xrFrame, referenceSpace, inputSources) {
    if (!xrFrame || !referenceSpace || !inputSources) return false;
    const handSource = [...inputSources].find((s) => s.hand && s.handedness === 'right')
      || [...inputSources].find((s) => s.hand);
    if (!handSource) return false;

    const hand = handSource.hand;
    const getPos = (jointName) => {
      const joint = hand.get(jointName);
      if (!joint) return null;
      const pose = xrFrame.getJointPose(joint, referenceSpace);
      if (!pose) return null;
      const p = pose.transform.position;
      return new THREE.Vector3(p.x, p.y, p.z);
    };

    const curlAngle = (a, b, c) => {
      const pA = getPos(a);
      const pB = getPos(b);
      const pC = getPos(c);
      if (!pA || !pB || !pC) return null;
      const v1 = pA.sub(pB).normalize();
      const v2 = pC.sub(pB).normalize();
      const ang = THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(v1.dot(v2), -1, 1)));
      return -Math.max(0, 180 - ang);
    };

    const map = {
      index_proximal: curlAngle('wrist', 'index-finger-metacarpal', 'index-finger-phalanx-intermediate'),
      index_distal: curlAngle('index-finger-phalanx-proximal', 'index-finger-phalanx-intermediate', 
'index-finger-tip'),
      middle_proximal: curlAngle('wrist', 'middle-finger-metacarpal', 'middle-finger-phalanx-intermediate'),
      middle_distal: curlAngle('middle-finger-phalanx-proximal', 'middle-finger-phalanx-intermediate', 
'middle-finger-tip'),
      ring_proximal: curlAngle('wrist', 'ring-finger-metacarpal', 'ring-finger-phalanx-intermediate'),
      ring_distal: curlAngle('ring-finger-phalanx-proximal', 'ring-finger-phalanx-intermediate', 'ring-finger-tip'),
      pinky_proximal: curlAngle('wrist', 'pinky-finger-metacarpal', 'pinky-finger-phalanx-intermediate'),
      pinky_distal: curlAngle('pinky-finger-phalanx-proximal', 'pinky-finger-phalanx-intermediate', 
'pinky-finger-tip'),
      thumb_proximal: curlAngle('wrist', 'thumb-metacarpal', 'thumb-phalanx-distal'),
      thumb_distal: curlAngle('thumb-metacarpal', 'thumb-phalanx-distal', 'thumb-tip'),
    };

    this.xrActive = true;
    for (const seg of this.segments) {
      if (map[seg.role] !== null && map[seg.role] !== undefined) {
        seg.targetDeg[0] = map[seg.role];
      }
    }
    return true;
  }

  applyToNodeMap(nodeMap) {
    if (!nodeMap) return;
    for (const seg of this.segments) {
      const obj = nodeMap.get(seg.placementId);
      if (!obj) continue;
      // Preserve REND386 LH->RH rotation conjugation sign convention: (-rx, -ry, +rz)
      obj.quaternion.copy(degToQuat(-seg.curDeg[0], -seg.curDeg[1], seg.curDeg[2]));
    }
  }

  getState() {
    return {
      poseName: this.poseName,
      xrActive: this.xrActive,
      segmentCount: this.segments.length,
    };
  }
}
rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:2 char:109
+ ... t-ChildItem -Name; Get-Content player/src/sim/hand-rig.js; rg -n 'Sla ...
+                                                                ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path player/src/main.js 
-Pattern 'SlabLightMemory|handSim|enhancedExtrasGroup|slabMemory|handPose|handRig|\\bhand\\b' | ForEach-Object { 
\""'$($_.LineNumber) $($_.Line.Trim())" }; Select-String -Path player/src/scene/edition-binder.js -Pattern 
'"'hand|plinth|extras' ; Get-ChildItem player -Name; Get-ChildItem tools -Name; "'$s=Get-Content -Raw 
exhibits/hand/scene/scene.json|ConvertFrom-Json; $s.PSObject.Properties.Name; $s.handSegments | Format-Table; 
$s.placements[0] | ConvertTo-Json -Depth 5' in D:\zippieland
 succeeded in 311ms:
17 import { VirtualHandSim } from './sim/hand-rig.js';
294 slabLightMemory: {
340 handSim: null,
416 case 'hand': return { bgHex: '#0b1020', exposure: 1.0 };
482 } else if (id === 'hand') {
617 } else if (exhibitId === 'hand') {
714 cancelSlabLightMemory();
764 if (state.slabLightMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
765 cancelSlabLightMemory();
834 disposeSlabLightMemory();
881 state.handSim = null;
1001 hud.showToast('1992 REMEMBERS YOU. ? The hand waves back.', 3400);
1157 exhibitStage.add(bound.enhancedExtrasGroup);
1166 if (exhibitId === 'hand') {
1167 state.handSim = new VirtualHandSim(bound.sceneData);
1168 for (const poseName of state.handSim.getPoseNames()) {
1170 id: `btn-hand-${poseName}`,
1173 state.handSim?.setPose(poseName);
1174 document.querySelectorAll('[id^="btn-hand-"]').forEach((el) => {
1175 el.classList.toggle('active', el.id === `btn-hand-${poseName}`);
1178 hud.showToast(`1992 Virtual Hand pose: ${poseName}`);
1209 label: 'Highlight Robot Hand Chain',
1313 onClick: () => triggerSlabLightMemory(),
1649 bound.enhancedExtrasGroup.add(bubbles);
1674 bound.enhancedExtrasGroup.add(banner);
1749 function disposeSlabLightMemory() {
1750 const sl = state.slabLightMemory;
1781 function cancelSlabLightMemory() {
1782 const sl = state.slabLightMemory;
1784 disposeSlabLightMemory();
1822 function buildSlabLightMemoryFx(bound) {
1823 const sl = state.slabLightMemory;
1824 disposeSlabLightMemory();
1828 root.name = 'SlabLightMemoryRoot';
1829 bound.enhancedExtrasGroup.add(root);
1835 // Shared geometries disposed ONCE in disposeSlabLightMemory()!
2115 function triggerSlabLightMemory() {
2127 const sl = state.slabLightMemory;
2129 cancelSlabLightMemory();
2132 buildSlabLightMemoryFx(state.bound);
2144 function stepSlabLightMemory(dt = 0) {
2145 const sl = state.slabLightMemory;
2166 triggerSlabLightMemory();
2180 cancelSlabLightMemory();
2187 disposeSlabLightMemory();
2289 { id: 'time_traveler',    color: '#ff6ad5', ox: 0.59,  oy: 0.12,  kind: 'hand' },
2398 } else if (kind === 'hand') {
2444 bound.enhancedExtrasGroup.add(root);
2841 bound.enhancedExtrasGroup.add(root);
3194 state.bound.enhancedExtrasGroup.add(root);
3566 bound.enhancedExtrasGroup.add(root);
3569 // Soft additive hand-echo spark texture (shared across sprites, disposed cleanly on root exit)
3827 // Record circular hand pose history (48 entries) for 0-680ms delayed echoes
3909 // Sweeping cyan-white wave with 3 fading afterimages on desktop, or delayed VR hand echo
4124 bound.enhancedExtrasGroup.add(rg);
4155 bound.enhancedExtrasGroup.add(pg);
4189 bound.enhancedExtrasGroup.add(banner);
4432 bound.enhancedExtrasGroup.add(fg);
4513 bound.enhancedExtrasGroup.add(banner);
4802 bound.enhancedExtrasGroup.add(ringMesh);
4826 bound.enhancedExtrasGroup.add(trailPoints);
4860 bound.enhancedExtrasGroup.add(banner);
5111 bound.enhancedExtrasGroup.add(ring);
5117 bound.enhancedExtrasGroup.add(aisleLight);
5178 bound.enhancedExtrasGroup.add(banner);
5573 cancelSlabLightMemory();
5914 if (k === 'hand') triggerGapHighFive();
6158 triggerSlabLightMemory();
6312 if (state.handSim) {
6313 state.handSim.step(dt);
6314 state.handSim.applyToNodeMap(state.bound.origNodes);
6315 state.handSim.applyToNodeMap(state.bound.enhNodes);
6316 state.handSim.applyToNodeMap(state.bound.xrayNodes);
6335 stepSlabLightMemory(dt);
6459 state.bound.enhancedExtrasGroup.visible = false;
6472 state.bound.enhancedExtrasGroup.visible = true;
6489 state.bound.enhancedExtrasGroup.visible = false;
6499 state.bound.enhancedExtrasGroup.visible = true;
6525 state.bound.enhancedExtrasGroup.visible = true;
6543 state.bound.enhancedExtrasGroup.visible = false;
6604 state.bound.enhancedExtrasGroup.visible = false;
6619 state.bound.enhancedExtrasGroup.visible = true;
6696 if (state.handSim) state.handSim.step(d);
6716 stepSlabLightMemory(d);
6727 if (state.handSim && state.bound) {
6728 state.handSim.applyToNodeMap(state.bound.origNodes);
6729 state.handSim.applyToNodeMap(state.bound.enhNodes);
6730 state.handSim.applyToNodeMap(state.bound.xrayNodes);
6770 setHandPose: (pose) => {
6771 const ok = state.handSim?.setPose(pose) ?? false;
6773 document.querySelectorAll('[id^="btn-hand-"]').forEach((el) => {
6774 el.classList.toggle('active', el.id === `btn-hand-${pose}`);
6780 triggerSlabLightMemory: () => triggerSlabLightMemory(),
6781 cancelSlabLightMemory: () => cancelSlabLightMemory(),
6782 getSlabLightMemoryState: () => {
6783 const sl = state.slabLightMemory;
6930 hand: Boolean(state.gapChamber?.slots.get('hand')?.loadedCommission),
Select-String : Cannot find path 'D:\zippieland\player\src\scene\edition-binder.js' because it does not exist.
At line:2 char:191
+ ... Trim())" }; Select-String -Path player/src/scene/edition-binder.js -P ...
+                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : ObjectNotFound: (D:\zippieland\p...ition-binder.js:String) [Select-String], ItemNotFound 
   Exception
    + FullyQualifiedErrorId : PathNotFound,Microsoft.PowerShell.Commands.SelectStringCommand
 
dist
node_modules
src
index.html
package-lock.json
package.json
studio-ref.html
vite.config.js
assembly
converter
qa
schemaVersion
exhibitId
format
coordinateBasis
globals
viewpoints
placements
handSegments
animations
plgCatalog
diagnostics
uncertaintyLog

segnum role            placementId                             plgFile     restPosRaw      restRotDeg
------ ----            -----------                             -------     ----------      ----------
     0 palm            handsm.palm                             PALM.PLG    {0, -49, 0}     {0, 0, 0} 
     1 thumb_proximal  handsm.palm.thumb                       THUMB.PLG   {-64, 0, -12}   {0, 30, 0}
     2 thumb_distal    handsm.palm.thumb.thumb_distal          THTIP.PLG   {-40, 64, 0}    {0, 90, 0}
     3 index_proximal  handsm.palm.index_finger                FINGER1.PLG {-52, 129, -12} {0, 0, 0} 
     4 index_distal    handsm.palm.index_finger.index_distal   FINGER2.PLG {0, 62, 0}      {0, 0, 0} 
     5 middle_proximal handsm.palm.middle_finger               FINGER1.PLG {-17, 129, -12} {0, 0, 0} 
     6 middle_distal   handsm.palm.middle_finger.middle_distal FINGER2.PLG {0, 74, 0}      {0, 0, 0} 
     7 ring_proximal   handsm.palm.ring_finger                 FINGER1.PLG {17, 129, -12}  {0, 0, 0} 
     8 ring_distal     handsm.palm.ring_finger.ring_distal     FINGER2.PLG {0, 74, 0}      {0, 0, 0} 
     9 pinky_proximal  handsm.palm.pinky                       FINGER1.PLG {52, 129, -12}  {0, 0, 0} 
    10 pinky_distal    handsm.palm.pinky.pinky_distal          FINGER2.PLG {0, 49, 0}      {0, 0, 0} 


{
    "id":  "handsm.palm",
    "recordIndex":  1,
    "kind":  "fig_segment",
    "alias":  "handsm.palm",
    "parentId":  null,
    "plgFile":  "PALM.PLG",
    "segnum":  0,
    "role":  "palm",
    "geometryScale":  [
                          0.25,
                          0.325,
                          0.25
                      ],
    "geometryShift":  [
                          0,
                          0,
                          0
                      ],
    "rawTransform":  {
                         "pos":  [
                                     0,
                                     -49,
                                     0
                                 ],
                         "rotDeg":  [
                                        0,
                                        0,
                                        0
                                    ]
                     },
    "transform":  {
                      "translation":  [
                                          0,
                                          -0.196,
                                          0
                                      ],
                      "rotationQuat":  [
                                           0,
                                           0,
                                           0,
                                           1
                                       ],
                      "scale":  [
                                    1,
                                    1,
                                    1
                                ]
                  },
    "representations":  [
                            {
                                "nodeName":  "handsm.palm::mesh",
                                "runtimeOrdinal":  1,
                                "fileOrdinal":  1,
                                "threshold":  0
                            }
                        ],
    "isMulti":  false
}

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Get-ChildItem player/src -Recurse -File 
-Name; Get-ChildItem tools/qa -Name; $s=Get-Content -Raw exhibits/hand/scene/scene.json|ConvertFrom-Json; 
$s.viewpoints|ConvertTo-Json -Depth 4; $s.placements | Format-Table 
role,geometryScale,geometryShift,@{n="pos";e={$_.transform.translation}}; Get-Content player/src/main.js | 
Select-Object -Skip 1748 -First 533' in D:\zippieland
 succeeded in 247ms:
main.js
studio-ref.js
style.css
audio\spatial-audio.js
gap\museum-in-the-gap.js
hub\festival-hub.js
sim\hand-rig.js
sim\vrml-sim.js
ui\hud.js
visuals\advanced-shaders.js
visuals\edition-binder.js
visuals\procedural-pbr.js
visuals\underwater-fx.js
xr\xr-rig.js
capture_screenshots.py
[
    {
        "id":  "front",
        "label":  "Front Palm",
        "position":  [
                         0.05,
                         1.02,
                         2.25
                     ],
        "target":  [
                       0,
                       0.85,
                       0
                   ]
    },
    {
        "id":  "side",
        "label":  "Profile Curl",
        "position":  [
                         1.85,
                         1.05,
                         1.1
                     ],
        "target":  [
                       0,
                       0.85,
                       0
                   ]
    },
    {
        "id":  "palmClose",
        "label":  "Finger Pivots",
        "position":  [
                         -0.45,
                         1.25,
                         1.38
                     ],
        "target":  [
                       0,
                       0.92,
                       0
                   ]
    }
]

role            geometryScale       geometryShift pos                                 
----            -------------       ------------- ---                                 
palm            {0.25, 0.325, 0.25} {0, 0, 0}     {0, -0.196, 0}                      
thumb_proximal  {0.25, 0.25, 0.25}  {0, 0, 12}    {-0.256, 0, 0.048}                  
thumb_distal    {0.25, 0.5, 0.25}   {-25, 0, 0}   {-0.16, 0.256, 0}                   
index_proximal  {0.25, 0.625, 0.25} {-12, 0, 0}   {-0.20800000000000002, 0.516, 0.048}
index_distal    {0.25, 0.625, 0.25} {-12, 0, 0}   {0, 0.248, 0}                       
middle_proximal {0.25, 0.75, 0.25}  {-12, 0, 0}   {-0.068, 0.516, 0.048}              
middle_distal   {0.25, 0.75, 0.25}  {-12, 0, 0}   {0, 0.296, 0}                       
ring_proximal   {0.25, 0.75, 0.25}  {-12, 0, 0}   {0.068, 0.516, 0.048}               
ring_distal     {0.25, 0.625, 0.25} {-12, 0, 0}   {0, 0.296, 0}                       
pinky_proximal  {0.25, 0.5, 0.25}   {-12, 0, 0}   {0.20800000000000002, 0.516, 0.048} 
pinky_distal    {0.25, 0.5, 0.25}   {-12, 0, 0}   {0, 0.196, 0}                       


function disposeSlabLightMemory() {
  const sl = state.slabLightMemory;
  if (!sl) return;
  if (sl.root) {
    sl.root.parent?.remove(sl.root);
    sl.root = null;
  }
  for (const g of sl.ownedGeos) g.dispose?.();
  for (const m of sl.ownedMats) m.dispose?.();
  for (const t of sl.ownedTexs) t.dispose?.();
  sl.ownedGeos = [];
  sl.ownedMats = [];
  sl.ownedTexs = [];
  sl.slabNodes = [];
  sl.ribbonCore = null;
  sl.ribbonHalo = null;
  sl.ribbonSpark = null;
  sl.ribbonCurve = null;
  sl.ribbonCurves = [];
  sl.prismGroup = null;
  sl.unityShaft = null;
  sl.unityHalo = null;
  sl.arrivedIds = [];
  sl.emissiveReactionCount = 0;
  sl.transparentReactionCount = 0;
  sl.phase = 'idle';
  sl.startSimTime = 0;
  sl.vrHold = 0;
  const btn = document.getElementById('btn-slabs-light');
  if (btn) btn.classList.remove('active');
}

function cancelSlabLightMemory() {
  const sl = state.slabLightMemory;
  if (!sl || sl.phase === 'idle') return false;
  disposeSlabLightMemory();
  hud.hideToast?.();
  return true;
}

function _makeSlabPoolTex(hexColor) {
  const c = document.createElement('canvas');
  c.width = c.height = 128;
  const ctx = c.getContext('2d');
  const g = ctx.createRadialGradient(64, 64, 2, 64, 64, 62);
  g.addColorStop(0.0, hexColor);
  g.addColorStop(0.42, hexColor + '99');
  g.addColorStop(1.0, 'rgba(0,0,0,0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 128, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function _makeSlabBeamTex() {
  const c = document.createElement('canvas');
  c.width = 16;
  c.height = 128;
  const ctx = c.getContext('2d');
  // Top (y=0) fades to transparent; bottom (y=128) is pure white core at prism apex!
  const g = ctx.createLinearGradient(0, 0, 0, 128);
  g.addColorStop(0.0, 'rgba(255,255,255,0)');
  g.addColorStop(0.28, 'rgba(224,246,255,0.22)');
  g.addColorStop(0.68, 'rgba(255,255,255,0.78)');
  g.addColorStop(1.0, 'rgba(255,255,255,1.0)');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, 16, 128);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function buildSlabLightMemoryFx(bound) {
  const sl = state.slabLightMemory;
  disposeSlabLightMemory();
  sl.origExtrasBaseline = bound.originalExtrasGroup?.children?.length ?? 0;

  const root = new THREE.Group();
  root.name = 'SlabLightMemoryRoot';
  bound.enhancedExtrasGroup.add(root);
  sl.root = root;

  const slabDataList = bound.sceneData?.slabs || [];
  const slabById = new Map(slabDataList.map((s) => [s.id, s]));

  // Shared geometries disposed ONCE in disposeSlabLightMemory()!
  const markGeo = new THREE.SphereGeometry(0.11, 14, 10);
  const poolGeo = new THREE.PlaneGeometry(2.8, 2.2);
  poolGeo.rotateX(-Math.PI * 0.5);
  const exitGeo = new THREE.BoxGeometry(0.42, 0.24, 1.35);
  const glintGeo = new THREE.PlaneGeometry(1.96, 3.96);
  const shadowGeo = new THREE.PlaneGeometry(2.3, 2.6);
  shadowGeo.rotateX(-Math.PI * 0.5);
  sl.ownedGeos.push(markGeo, poolGeo, exitGeo, glintGeo, shadowGeo);

  // Build smooth sweeping ribbon curve across all 7 visible contact points at y=3.75 with arches above y=4.6!
  const ribbonWaypoints = [];
  for (let i = 0; i < SLAB_LIGHT_SPECS.length; i++) {
    const sp = SLAB_LIGHT_SPECS[i];
    const sd = slabById.get(sp.id);
    const sz = sd?.translation?.[2] ?? sp.z;
    const hitPt = new THREE.Vector3(sp.cx, 3.75, sz + 0.18);
    if (i === 0) {
      ribbonWaypoints.push(new THREE.Vector3(-0.9, 4.35, sz + 1.4));
    } else {
      const prev = SLAB_LIGHT_SPECS[i - 1];
      const prevZ = slabById.get(prev.id)?.translation?.[2] ?? prev.z;
      ribbonWaypoints.push(new THREE.Vector3((prev.cx + sp.cx) * 0.5, 4.82 + (i % 2) * 0.35, (prevZ + sz) * 0.5 + 
0.35));
    }
    ribbonWaypoints.push(hitPt);
  }
  const fullCurve = new THREE.CatmullRomCurve3(ribbonWaypoints);
  const coreGeo = new THREE.TubeGeometry(fullCurve, 140, 0.028, 8, false);
  const haloGeo = new THREE.TubeGeometry(fullCurve, 140, 0.078, 8, false);
  const coreMat = new THREE.MeshBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0.92,
    depthTest: true,
    depthWrite: false,
    toneMapped: false,
  });
  const haloMat = new THREE.MeshBasicMaterial({
    color: '#bff2ff',
    transparent: true,
    opacity: 0.30,
    blending: THREE.AdditiveBlending,
    depthTest: true,
    depthWrite: false,
    toneMapped: false,
  });
  const coreMesh = new THREE.Mesh(coreGeo, coreMat);
  const haloMesh = new THREE.Mesh(haloGeo, haloMat);
  coreGeo.setDrawRange(0, 0);
  haloGeo.setDrawRange(0, 0);
  root.add(haloMesh);
  root.add(coreMesh);
  const sparkGeo = new THREE.SphereGeometry(0.11, 12, 10);
  const sparkMat = new THREE.MeshBasicMaterial({
    color: '#e8fbff',
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    toneMapped: false,
  });
  const sparkMesh = new THREE.Mesh(sparkGeo, sparkMat);
  root.add(sparkMesh);
  sl.ribbonCore = coreMesh;
  sl.ribbonHalo = haloMesh;
  sl.ribbonSpark = sparkMesh;
  sl.ribbonCurve = fullCurve;
  sl.ownedGeos.push(coreGeo, haloGeo, sparkGeo);
  sl.ownedMats.push(coreMat, haloMat, sparkMat);

  // Per-slab optical reaction elements + return filaments converging to prism (0.7, 5.5, 1)!
  for (let i = 0; i < SLAB_LIGHT_SPECS.length; i++) {
    const sp = SLAB_LIGHT_SPECS[i];
    const sd = slabById.get(sp.id);
    const sx = sd?.translation?.[0] ?? sp.cx;
    const sz = sd?.translation?.[2] ?? sp.z;
    const hitPos = new THREE.Vector3(sp.cx, 3.75, sz + 0.18);
    const arriveAt = 0.4 + i * 0.8;

    // Dormant luminous arrival mark on front upper face
    const markMat = new THREE.MeshBasicMaterial({
      color: sp.color,
      transparent: true,
      opacity: 0,
      depthTest: true,
      depthWrite: false,
      toneMapped: false,
    });
    const mark = new THREE.Mesh(markGeo, markMat);
    mark.position.copy(hitPos);
    root.add(mark);
    sl.ownedMats.push(markMat);

    // Thin Fresnel-like face glint overlay on Enhanced slab front
    const glintMat = new THREE.MeshBasicMaterial({
      color: sp.color,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      toneMapped: false,
    });
    const glint = new THREE.Mesh(glintGeo, glintMat);
    glint.position.set(sx, 2.0, sz + 0.175);
    root.add(glint);
    sl.ownedMats.push(glintMat);

    // Expanding additive floor emission pool (for emissive slabs: Red, Blue, Magenta!)
    let pool = null;
    let poolMat = null;
    if (sp.hasEmissive) {
      const pTex = _makeSlabPoolTex(sp.color);
      sl.ownedTexs.push(pTex);
      poolMat = new THREE.MeshBasicMaterial({
        map: pTex,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthWrite: false,
        toneMapped: false,
      });
      pool = new THREE.Mesh(poolGeo, poolMat);
      pool.position.set(sx, 0.012, sz + 0.4);
      root.add(pool);
      sl.ownedMats.push(poolMat);
    }

    // Tinted transmitted exit strip emerging behind transparent slabs (Green, Blue, Yellow!)
    let exitStrip = null;
    let exitMat = null;
    if (sp.trans > 0) {
      exitMat = new THREE.MeshBasicMaterial({
        color: sp.color,
        transparent: true,
        opacity: 0,
        blending: THREE.AdditiveBlending,
        depthTest: true,
        depthWrite: false,
        toneMapped: false,
      });
      exitStrip = new THREE.Mesh(exitGeo, exitMat);
      exitStrip.position.set(sp.cx, 3.05, sz - 0.85);
      root.add(exitStrip);
      sl.ownedMats.push(exitMat);
    }

    // Procedural floor shadow silhouette polygon (for opaque shaded slabs: White, Cyan!)
    let shadowMesh = null;
    let shadowMat = null;
    if (sp.hasShadow) {
      shadowMat = new THREE.MeshBasicMaterial({
        color: '#02050f',
        transparent: true,
        opacity: 0,
        depthWrite: false,
      });
      shadowMesh = new THREE.Mesh(shadowGeo, shadowMat);
      shadowMesh.position.set(sx - 0.35, 0.008, sz - 1.15);
      root.add(shadowMesh);
      sl.ownedMats.push(shadowMat);
    }

    // Curved colored return filament rising from mark -> triangular prism (0.7, 5.5, 1)!
    const midPt = new THREE.Vector3(
      THREE.MathUtils.lerp(hitPos.x, SLAB_PRISM_POS.x, 0.5) + (i === 5 ? -0.45 : 0),
      Math.max(hitPos.y, SLAB_PRISM_POS.y) + 0.45 + (i % 3) * 0.14,
      THREE.MathUtils.lerp(hitPos.z, SLAB_PRISM_POS.z, 0.5)
    );
    const fCurve = new THREE.QuadraticBezierCurve3(hitPos, midPt, SLAB_PRISM_POS);
    const fGeo = new THREE.TubeGeometry(fCurve, 32, 0.032, 6, false);
    const fMat = new THREE.MeshBasicMaterial({
      color: sp.color,
      transparent: true,
      opacity: 0,
      blending: THREE.AdditiveBlending,
      depthTest: true,
      depthWrite: false,
      toneMapped: false,
    });
    const fMesh = new THREE.Mesh(fGeo, fMat);
    fGeo.setDrawRange(0, 0);
    root.add(fMesh);
    sl.ownedGeos.push(fGeo);
    sl.ownedMats.push(fMat);

    sl.slabNodes.push({
      id: sp.id,
      color: sp.color,
      hasEmissive: sp.hasEmissive,
      trans: sp.trans,
      hasShadow: sp.hasShadow,
      hz: sp.hz,
      arriveAt,
      hitPos,
      mark,
      markMat,
      glint,
      glintMat,
      pool,
      poolMat,
      exitStrip,
      exitMat,
      shadowMesh,
      shadowMat,
      fGeo,
      fMat,
    });
  }

  // Floating triangular wireframe prism at (0.7, 5.5, 1.0)
  const prismGroup = new THREE.Group();
  prismGroup.position.copy(SLAB_PRISM_POS);
  const pGeo = new THREE.CylinderGeometry(0.62, 0.62, 0.66, 3);
  const pEdges = new THREE.EdgesGeometry(pGeo, 10);
  pGeo.dispose();
  const pMat = new THREE.LineBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
  });
  const prismLines = new THREE.LineSegments(pEdges, pMat);
  prismGroup.add(prismLines);
  const pCoreGeo = new THREE.OctahedronGeometry(0.18, 0);
  const pCoreMat = new THREE.MeshBasicMaterial({
    color: '#ffffff',
    transparent: true,
    opacity: 0,
    depthWrite: false,
    toneMapped: false,
  });
  prismGroup.add(new THREE.Mesh(pCoreGeo, pCoreMat));
  root.add(prismGroup);
  sl.prismGroup = prismGroup;
  sl.ownedGeos.push(pEdges, pCoreGeo);
  sl.ownedMats.push(pMat, pCoreMat);

  // Feathered pure-white prism unity beam rising seamlessly from (0.7, 5.5, 1.0) into the void!
  const beamTex = _makeSlabBeamTex();
  sl.ownedTexs.push(beamTex);
  const shaftH = 2.45;
  const shaftGeo = new THREE.CylinderGeometry(0.18, 0.045, shaftH, 16, 1, true);
  const shaftMat = new THREE.MeshBasicMaterial({
    map: beamTex,
    color: '#ffffff',
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
  shaftMesh.position.set(SLAB_PRISM_POS.x, SLAB_PRISM_POS.y + shaftH * 0.5, SLAB_PRISM_POS.z);
  root.add(shaftMesh);

  const uHaloGeo = new THREE.CylinderGeometry(0.46, 0.13, shaftH, 16, 1, true);
  const uHaloMat = new THREE.MeshBasicMaterial({
    map: beamTex,
    color: '#d8f4ff',
    transparent: true,
    opacity: 0,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
    side: THREE.DoubleSide,
    toneMapped: false,
  });
  const uHaloMesh = new THREE.Mesh(uHaloGeo, uHaloMat);
  uHaloMesh.position.copy(shaftMesh.position);
  root.add(uHaloMesh);

  sl.unityShaft = shaftMesh;
  sl.unityHalo = uHaloMesh;
  sl.ownedGeos.push(shaftGeo, uHaloGeo);
  sl.ownedMats.push(shaftMat, uHaloMat);
}

function triggerSlabLightMemory() {
  if (
    state.mode !== 'exhibit' ||
    state.exhibitId !== 'slabs' ||
    state.edition !== 'enhanced' ||
    state.splitActive ||
    state.timeLensActive ||
    state.xrayActive ||
    !state.bound
  ) {
    return false;
  }
  const sl = state.slabLightMemory;
  if (sl.phase !== 'idle') {
    cancelSlabLightMemory();
    return false;
  }
  buildSlabLightMemoryFx(state.bound);
  sl.startSimTime = state.simTime;
  sl.phase = 'ignite';
  sl.arrivedIds = [];
  sl.emissiveReactionCount = 0;
  sl.transparentReactionCount = 0;
  const btn = document.getElementById('btn-slabs-light');
  if (btn) btn.classList.add('active');
  hud.showToast('The Seven Ways Light Remembers ??" sweeping 7 VRML materials! (G to cancel)', 3200);
  return true;
}

function stepSlabLightMemory(dt = 0) {
  const sl = state.slabLightMemory;
  if (!sl || state.exhibitId !== 'slabs') return;
  if (sl.phase === 'idle') {
    if (
      state.edition === 'enhanced'
      && !state.splitActive
      && !state.timeLensActive
      && !state.xrayActive
      && xrRig.inVR
      && xrRig.leftController?.visible
      && xrRig.rightController?.visible
      && xrRig.leftController?.userData?.inputSource
      && xrRig.rightController?.userData?.inputSource
    ) {
      const aim = xrRig.getTwoHandedAimState(SLAB_PRISM_POS);
      if (aim.bothAiming && aim.separationMeters > 0.42) {
        if (!sl.vrLatched) {
          sl.vrHold += dt;
          if (sl.vrHold >= 0.6) {
            sl.vrHold = 0;
            sl.vrLatched = true;
            triggerSlabLightMemory();
          }
        }
      } else {
        sl.vrHold = 0;
        sl.vrLatched = false;
      }
    } else {
      sl.vrHold = 0;
      sl.vrLatched = false;
    }
    return;
  }
  if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive || state.xrayActive || !sl.root) {
    cancelSlabLightMemory();
    return;
  }

  const t = state.simTime - sl.startSimTime;
  if (t >= 9.6) {
    sl.memoriesCompleted += 1;
    disposeSlabLightMemory();
    return;
  }

  if (t >= 8.8) sl.phase = 'fade';
  else if (t >= 7.4) sl.phase = 'unity';
  else if (t >= 6.0) sl.phase = 'gather';
  else if (t >= 0.4) sl.phase = 'sweep';
  else sl.phase = 'ignite';

  const fadeMul = sl.phase === 'fade' ? Math.max(0.0, 1.0 - (t - 8.8) / 0.8) : 1.0;

  // Sweep progress across main white travelling ribbon (0..1 over 0.4..6.0s), softly dissolving as filaments gather!
  const sweepU = THREE.MathUtils.clamp((t - 0.4) / 5.6, 0, 1);
  const gatherU = THREE.MathUtils.clamp((t - 6.0) / 1.4, 0, 1);
  const ribbonFade = sl.phase === 'unity' || sl.phase === 'fade' ? 0.0 : (1.0 - gatherU * 0.86);
  if (t >= 6.0) hud.hideToast?.();
  if (sl.ribbonCore && sl.ribbonHalo) {
    const cCount = sl.ribbonCore.geometry.index?.count ?? 0;
    const hCount = sl.ribbonHalo.geometry.index?.count ?? 0;
    const drawU = sl.phase === 'ignite' ? (t / 0.4) * 0.05 : sweepU;
    sl.ribbonCore.geometry.setDrawRange(0, Math.floor((cCount * drawU) / 3) * 3);
    sl.ribbonHalo.geometry.setDrawRange(0, Math.floor((hCount * drawU) / 3) * 3);
    sl.ribbonCore.material.opacity = 0.90 * fadeMul * ribbonFade;
    sl.ribbonHalo.material.opacity = 0.28 * fadeMul * ribbonFade;
    if (sl.ribbonSpark && sl.ribbonCurve) {
      sl.ribbonCurve.getPointAt(THREE.MathUtils.clamp(drawU, 0, 1), sl.ribbonSpark.position);
      sl.ribbonSpark.material.opacity = (t < 6.0 ? 0.95 : Math.max(0, 1 - (t - 6.0) / 0.4)) * fadeMul;
      sl.ribbonSpark.scale.setScalar(1.0 + Math.sin(t * 14.0) * 0.18);
    }
  }

  // Per-slab optical reactions & return filaments
  for (const node of sl.slabNodes) {
    const dtA = t - node.arriveAt;
    if (dtA >= 0) {
      if (!sl.arrivedIds.includes(node.id)) {
        sl.arrivedIds.push(node.id);
        if (node.hasEmissive) sl.emissiveReactionCount += 1;
        if (node.trans > 0) sl.transparentReactionCount += 1;
        spatialAudio.playChime(node.hz, [node.hitPos.x, node.hitPos.y, node.hitPos.z], 0.16);
      }
      const bloom = Math.min(1.0, dtA / 0.35);
      const decay = sl.phase === 'unity' ? 0.85 : (dtA < 1.2 ? 1.0 : 0.62);
      node.markMat.opacity = bloom * decay * fadeMul;
      node.mark.scale.setScalar(1.0 + Math.sin(dtA * 5.0) * 0.15 * Math.exp(-dtA));
      node.glintMat.opacity = bloom * (node.trans > 0 ? 0.24 : 0.14) * decay * fadeMul;
      if (node.poolMat && node.pool) {
        const ps = 0.6 + bloom * 0.65;
        node.pool.scale.set(ps, ps, 1);
        node.poolMat.opacity = bloom * 0.52 * decay * fadeMul;
      }
      if (node.exitMat && node.exitStrip) {
        node.exitMat.opacity = bloom * (0.45 + node.trans * 0.8) * fadeMul;
        node.exitStrip.scale.z = 0.5 + bloom * 0.9;
      }
      if (node.shadowMat) {
        node.shadowMat.opacity = bloom * 0.52 * fadeMul;
      }
    } else {
      node.markMat.opacity = 0;
      node.glintMat.opacity = 0;
      if (node.poolMat) node.poolMat.opacity = 0;
      if (node.exitMat) node.exitMat.opacity = 0;
      if (node.shadowMat) node.shadowMat.opacity = 0;
    }

    const fCount = node.fGeo.index?.count ?? 0;
    node.fGeo.setDrawRange(0, Math.floor((fCount * gatherU) / 3) * 3);
    node.fMat.opacity = (gatherU > 0 ? (0.85 + 0.15 * Math.sin(t * 4.0)) : 0) * fadeMul;
  }

  // Triangular prism & pure white unity shaft!
  if (sl.prismGroup) {
    const pShow = THREE.MathUtils.clamp((t - 5.9) / 0.8, 0, 1);
    sl.prismGroup.rotation.y = (t - 5.9) * 1.1;
    sl.prismGroup.rotation.x = Math.sin(t * 1.6) * 0.18;
    const [lines, core] = sl.prismGroup.children;
    if (lines) lines.material.opacity = pShow * 0.95 * fadeMul;
    if (core) core.material.opacity = THREE.MathUtils.clamp((t - 7.1) / 0.4, 0, 1) * fadeMul;
  }
  if (sl.unityShaft && sl.unityHalo) {
    const uShow = THREE.MathUtils.clamp((t - 7.3) / 0.45, 0, 1);
    sl.unityShaft.scale.y = Math.max(0.01, uShow);
    sl.unityHalo.scale.y = Math.max(0.01, uShow);
    sl.unityShaft.material.opacity = uShow * fadeMul;
    sl.unityHalo.material.opacity = uShow * 0.45 * fadeMul;
  }
}

// Sprint 38: "The Six Doors Remember" ??" 1997 Stairway luminous trails & stamp constellations (Enhanced only, 0 cr!)
const STAIRWAY_ROUTES = [
  { id: 'temple',       color: '#38e8ff', indices: [0, 1,2,3,4,5,6, 7, 8,9,10],                     sharedCut: 7,  
sharedLane: 0.0,   hz: 523.25 },
  { id: 'ogre_gallery', color: '#fb7185', indices: [0, 1,2,3,4,5,6, 7, 13,14,15,16,17,18,19,20,21], sharedCut: 7,  
sharedLane: -0.38, hz: 587.33 },
  { id: 'castle',       color: '#f97316', indices: [0, 1,2,3,4,5,6, 7, 24,25,26,27,28,29],          sharedCut: 7,  
sharedLane: 0.38,  hz: 659.25 },

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function Find-SourceLines($file,$pattern){ 
Select-String -Path $file -Pattern $pattern | ForEach-Object { "$($_.LineNumber) $($_.Line.Trim())" } }
function Read-Section($file,$start,$end){(Get-Content -Encoding utf8 $file)[($start-1)..($end-1)]}
$m='"'player/src/main.js';"'$b='"'player/src/visuals/edition-binder.js';"'$q='"'tools/qa/capture_screenshots.py';"'$h='
"'player/src/ui/hud.js';"'$c='"'player/src/style.css'
Find-SourceLines "'$b '"'hand|plinth|extras|origNodes|enhNodes|clon[e]|nodeMap'; Find-SourceLines "'$q 
'"'hand|slab|13[bcd]|1438|dock|freeze|advance|pause'; Find-SourceLines "'$c 
'"'dock|hand|slabs|stairway|vr-btn|enter-vr'; Find-SourceLines "'$h '"'dock|pose|viewpoint|vr|toast'" in D:\zippieland
 succeeded in 176ms:
2 * EditionBinder: loads an exhibit's canonical `original/scene.glb`, clones it into
166 color: origMat?.color ? origMat.color.clone() : new THREE.Color('#ffffff'),
185 const col = origMat?.color ? origMat.color.clone() : new THREE.Color('#cccccc');
190 const gMap = pbrLib.sand.map ? pbrLib.sand.map.clone() : null;
196 const gNorm = pbrLib.sand.normalMap ? pbrLib.sand.normalMap.clone() : null;
245 color: origMat?.color ? origMat.color.clone() : new THREE.Color('#e6e2dc'),
260 const col = origMat?.color ? origMat.color.clone() : new THREE.Color('#cccccc');
299 color: origMat?.color ? origMat.color.clone() : new THREE.Color('#d8d2c6'),
310 // 1992 Virtual Hand: cyber-ceramic metallic finish preserving authentic skin/hue tint!
311 if (exhibitId === 'hand') {
312 const col = origMat?.color ? origMat.color.clone().multiplyScalar(1.12) : new THREE.Color('#e0b89c');
327 const baseColor = origMat?.color ? origMat.color.clone() : new THREE.Color(0.7, 0.7, 0.7);
456 color: origMat.color ? origMat.color.clone() : new THREE.Color('#ffffff'),
463 color: origMat.color ? origMat.color.clone() : new THREE.Color(0.2, 0.2, 0.2),
471 const m = origMat.clone();
478 color: origMat.color ? origMat.color.clone() : new THREE.Color('#cccccc'),
489 color: origMat.color ? origMat.color.clone() : new THREE.Color('#ffffff'),
503 color: origMat.color ? origMat.color.clone() : new THREE.Color('#cccccc'),
513 const origEm = origMat?.emissive ? origMat.emissive.clone() : new THREE.Color(0x000000);
516 color: origMat.color ? origMat.color.clone() : new THREE.Color('#cccccc'),
570 const enhancedRoot = gltf.scene.clone(true);
572 const xrayRoot = gltf.scene.clone(true);
623 // Clone geometry only if we add box-projected UVs so Original stays untouched
625 obj.geometry = obj.geometry.clone();
645 // Index logical nodes + multi-rep children via glTF extras (IMMUNE to GLTFLoader name sanitization!)
646 const origNodes = new Map();
647 const enhNodes = new Map();
657 function indexHierarchy(root, nodeMap, repMap, defMap = null) {
672 if (obj.parent?.userData?.placementId !== id && !nodeMap.has(id)) {
673 nodeMap.set(id, obj);
677 indexHierarchy(originalRoot, origNodes, origReps, origDefs);
678 indexHierarchy(enhancedRoot, enhNodes, enhReps, enhDefs);
696 // Enhanced-Lite extras (clearly tagged NEW; never mutate source geometry)
697 const enhancedExtrasGroup = new THREE.Group();
698 enhancedExtrasGroup.name = `${exhibitId}_EnhancedExtras`;
699 const originalExtrasGroup = new THREE.Group();
700 originalExtrasGroup.name = `${exhibitId}_OriginalExtras`;
708 enhancedExtrasGroup.add(skyDome.mesh);
710 originalExtrasGroup.add(origSkyDome.mesh);
712 enhancedExtrasGroup.add(fxRefs.oceanSurface.mesh);
714 enhancedExtrasGroup.add(lightShafts.group);
716 enhancedExtrasGroup.add(microBubbles.points);
731 enhancedExtrasGroup.add(sonarRing);
736 enhancedExtrasGroup.add(carSky.mesh);
754 enhancedExtrasGroup.add(grass);
759 enhancedExtrasGroup.add(gardenSky.mesh);
787 enhancedExtrasGroup.add(dm);
796 enhancedExtrasGroup.add(doorGlow);
828 enhancedExtrasGroup.add(haloSprite);
834 enhancedExtrasGroup.add(ritualLight);
886 enhancedExtrasGroup.add(sSky);
904 if (!doorBoxes.has(tid)) doorBoxes.set(tid, b.clone());
960 enhancedExtrasGroup.add(sg);
976 box: b.isEmpty() ? null : b.clone(),
999 enhancedExtrasGroup.add(bMesh);
1045 enhancedExtrasGroup.add(floor);
1056 enhancedExtrasGroup.add(ring);
1065 enhancedExtrasGroup.add(stage);
1066 } else if (exhibitId === 'hand') {
1067 // Cyber-calibration pedestal for Dave Stampe's 1992 Virtual Hand (NEW staging)
1068 const plinth = new THREE.Mesh(
1080 plinth.position.set(0, 0.17, 0);
1081 enhancedExtrasGroup.add(plinth);
1088 enhancedExtrasGroup.add(ring);
1100 enhancedExtrasGroup.add(gridFloor);
1136 enhancedExtrasGroup.add(sqDome);
1152 enhancedExtrasGroup.add(stage);
1162 enhancedExtrasGroup.add(ring);
1191 enhancedExtrasGroup.add(m);
1207 enhancedExtrasGroup.add(bar);
1226 enhancedExtrasGroup.add(bdMesh);
1284 enhancedExtrasGroup.add(floor);
1288 enhancedExtrasGroup.add(redGlow);
1291 enhancedExtrasGroup.add(blueGlow);
1294 enhancedExtrasGroup.add(magGlow);
1304 originalExtrasGroup,
1306 enhancedExtrasGroup,
1308 origNodes,
1309 enhNodes,
1320 boundNodeCount: origNodes.size,
1354 apply(originalExtrasGroup);
1359 originalExtrasGroup.visible = true;
1361 enhancedExtrasGroup.visible = true;
1364 setGroupClipping(originalExtrasGroup, originalClipPlane);
1366 setGroupClipping(enhancedExtrasGroup, enhancedClipPlane);
1369 originalExtrasGroup.visible = true;
1371 enhancedExtrasGroup.visible = false;
1374 setGroupClipping(originalExtrasGroup, null);
1377 originalExtrasGroup.visible = false;
1379 enhancedExtrasGroup.visible = true;
1382 setGroupClipping(enhancedExtrasGroup, null);
1387 const origin = camera.position.clone();
1393 originalClipPlane.setFromNormalAndCoplanarPoint(right.clone().negate(), origin);
279 and monolith_vr_right <= 1438
431 and kbd_vr_right <= 1438
554 and car_vr_right <= 1438
586 # 12. 1992 Virtual Hand (HANDSM.FIG, Dave Stampe) in live interactive pinch pose!
587 page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', viewpoint: 0 })")
588 page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'hand'")
589 page.evaluate("() => { window.__ZIPPIELAND__.setHandPose('peace'); window.__ZIPPIELAND__.stepSim(1.2); }")
591 page.screenshot(path=str(OUT_DIR / "12_virtual_hand_1992.png"))
592 print("Captured 12_virtual_hand_1992.png")
594 # 13. 1996 Slab World (slabs.wrl, David R. Nadeau - diffuse/emissive/transparency regression!)
595 page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('slabs', { edition: 'enhanced', viewpoint: 0 })")
596 page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'slabs'")
598 page.screenshot(path=str(OUT_DIR / "13_slab_world_1996.png"))
599 print("Captured 13_slab_world_1996.png")
601 # 13b-13d. SPRINT 39: 1996 SLAB WORLD - "THE SEVEN WAYS LIGHT REMEMBERS" (0 cr!)
603 sl_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
605 sl_split_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
607 sl_tl_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
609 sl_xray_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
612 slabs_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999")
613 # Real DOM 'g' trigger -> 13b at t=2.6s (Green arrived at 2.0s!)
616 sl_green = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
618 page.screenshot(path=str(OUT_DIR / "13b_slabs_green_transmission.png"))
619 print("Captured 13b_slabs_green_transmission.png")
621 # Continue to t=6.9s -> 13c (all 7 arrived & gathering to prism!)
623 sl_gather = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
625 page.screenshot(path=str(OUT_DIR / "13c_slabs_seven_gathering.png"))
626 print("Captured 13c_slabs_seven_gathering.png")
628 # Continue to t=8.0s -> 13d HERO SHOT (pure white unity shaft!)
630 sl_unity = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
632 page.screenshot(path=str(OUT_DIR / "13d_slabs_white_unity.png"))
633 print("Captured 13d_slabs_white_unity.png")
637 sl_done = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
642 sl_mid_phase = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()?.phase")
644 sl_cancelled = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
647 window.__ZIPPIELAND__.triggerSlabLightMemory();
648 window.__ZIPPIELAND__.cancelSlabLightMemory();
651 sl_stress = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
652 sl_hl_off = page.evaluate("() => { window.__ZIPPIELAND__.setSlabsHeadlight(false); return 
window.__ZIPPIELAND__.getSlabLightMemoryState()?.headlightOn; }")
653 sl_hl_on = page.evaluate("() => { window.__ZIPPIELAND__.setSlabsHeadlight(true); return 
window.__ZIPPIELAND__.getSlabLightMemoryState()?.headlightOn; }")
655 expected_slab_order = ['slab_white','slab_red','slab_green','slab_blue','slab_yellow','slab_cyan','slab_magenta']
656 assertions["slab_light_memory_state"] = {
670 "slabs_vr_right_px": slabs_vr_right,
672 assertions["slab_light_memory_proven"] = bool(
677 and sl_green and sl_green.get("phase") == "sweep" and 'slab_green' in sl_green.get("arrivedIds", [])
678 and sl_gather and sl_gather.get("phase") == "gather" and sl_gather.get("arrivedIds") == expected_slab_order
680 and sl_unity.get("arrivedIds") == expected_slab_order
700 and slabs_vr_right <= 1438
756 page.evaluate("() => { 
window.__ZIPPIELAND__.setDiscoveredWorlds(['temple','ogre_gallery','castle','monolith','slabs','figures']); 
window.__ZIPPIELAND__.stepSim(3.5); }")
830 expected_stairway_anchors = ['temple','ogre_gallery','castle','monolith','slabs','figures']
873 and stairway_vr_right <= 1438
880 boing1 = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing({ suppressFreeze: true })")
881 boing2 = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing({ suppressFreeze: true })")
894 page.evaluate("() => { window.__ZIPPIELAND__.stepSim(1.0); window.__ZIPPIELAND__.attemptSquishBoing({ 
suppressFreeze: true }); }")
905 sf_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
907 sf_split_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
909 sf_tl_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
911 sf_xray_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
921 sf_unfold = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
927 # 17c hero shot: select Pendulum Angle via dock button so active highlight follows camera! (Astra #37 polish)
931 sf_susp = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
940 # 17d mid-collapse from Squish Front via dock button right before targetImpactTime!
945 const cur = window.__ZIPPIELAND__.getSquisherFreezeState();
951 sf_collapse = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
957 sf_done = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
959 # Non-perfect Boings produce NO freeze; manual G bypasses scoring & cancels silently!
964 sf_after_good = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
967 sf_after_miss = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
970 sf_manual_on = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
973 sf_manual_cancel = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
976 window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true });
977 window.__ZIPPIELAND__.cancelSquisherFreeze();
980 sf_stress = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
989 assertions["squisher_freeze_state"] = {
1007 assertions["squisher_freeze_proven"] = bool(
1027 and sf_done.get("freezesCompleted", 0) >= 1
1039 and squisher_vr_right <= 1438
1164 assertions["scuba_dock_fits_1440"] = bool(scuba_vr_right <= 1438)
1206 gap_status and gap_status.get("crown") and gap_status.get("hand") and gap_status.get("eye")
1216 br2 = page.evaluate("() => window.__ZIPPIELAND__.triggerGapBreath('hand')")
1228 # 20b. THE FIRST CROWN - Close-up (viewpoint 2 after Hand moved to 1)
1234 # 20c. HAND ORACLE - Close-up (viewpoint 1)
1237 page.screenshot(path=str(OUT_DIR / "20c_hand_oracle_closeup.png"))
1238 print("Captured 20c_hand_oracle_closeup.png")
1394 assertions["gap_dock_vr_right_px"] = vr_btn_right
1395 assertions["gap_dock_fits_1440"] = bool(vr_btn_right <= 1440)
1415 # Finish recording -> enters replaying automatically, advance into mid-replay climax!
1499 # 20g. THE HAND THAT WAVES BACK - return visit recognition (already holds ? ONE TOUCH!)
1513 page.screenshot(path=str(OUT_DIR / "20g_hand_waves_back.png"))
1514 print("Captured 20g_hand_waves_back.png")
1666 # Advance into curator_reversing (~11.9s global -> right after 2nd reversed note fires so golden trail & fill 
glow!)
2084 print("FAIL: Monolith slabs did not fade mid-range")
2188 if not assertions.get("midnight_encore_proven") or not assertions.get("gap_dock_fits_1440") or not 
assertions.get("hub_maestro_bow_proven"):
2192 f"vr_right={assertions.get('gap_dock_vr_right_px')} "
2232 if not assertions.get("squisher_freeze_proven"):
2233 print(f"FAIL: Sprint 37 Squisher Marey 37 failed: {assertions.get('squisher_freeze_state')}")
2238 if not assertions.get("slab_light_memory_proven"):
2239 print(f"FAIL: Sprint 39 Slab World Light Remembers failed: {assertions.get('slab_light_memory_state')}")
2245 print(f"FAIL: The Hand That Waves Back failed: state={assertions.get('gap_wave_back_state')}")
375 /* Bottom Dock */
376 #hud-dock {
396 .dock-group {
404 .dock-group:last-child {
409 .dock-btn {
488 body.photo-mode #hud-dock,
522 .dock-btn:hover {
527 .dock-btn.active {
533 .dock-btn-vr {
539 .dock-btn-vr:hover {
20 this.elViewControls = document.getElementById('viewpoint-controls');
34 this.elBtnVr = document.getElementById('btn-vr');
37 this.elToast = document.getElementById('toast-banner');
43 this._toastTimer = null;
51 this.elBtnVr.addEventListener('click', () => this.cb.onToggleVR());
79 setExhibitMode(manifest, viewpoints, edition, splitActive, splitRatio, actionButtons = []) {
94 // Viewpoint buttons
96 if (viewpoints && viewpoints.length > 0) {
98 viewpoints.forEach((vp, i) => {
100 b.className = 'dock-btn' + (i === 0 ? ' active' : '');
104 this.setActiveViewpointButton(i);
105 this.cb.onSelectViewpoint(i);
119 b.className = 'dock-btn';
136 setActiveViewpointButton(index) {
137 this.elViewControls.querySelectorAll('.dock-btn').forEach((btn) => {
180 showToast(text, durationMs = 2600) {
181 this.elToast.textContent = text;
182 this.elToast.classList.remove('hidden');
183 if (this._toastTimer) clearTimeout(this._toastTimer);
184 this._toastTimer = setTimeout(() => {
185 this.elToast.classList.add('hidden');
189 hideToast() {
190 if (this._toastTimer) {
191 clearTimeout(this._toastTimer);
192 this._toastTimer = null;
194 this.elToast?.classList.add('hidden');

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function Find-SourceLines($file,$pattern){ 
Select-String -Path $file -Pattern $pattern | ForEach-Object { "$($_.LineNumber) $($_.Line.Trim())" } }
function Read-Section($file,$start,$end){(Get-Content -Encoding utf8 $file)[($start-1)..($end-1)]}
$m='"'player/src/main.js';"'$b='"'player/src/visuals/edition-binder.js';"'$q='"'tools/qa/capture_screenshots.py';"'$h='
"'player/src/ui/hud.js';"'$c='"'player/src/style.css'
Read-Section "'$b 1066 1101; Read-Section $b 657 679; Read-Section $m 1148 1186; Read-Section $m 6128 6175; 
Read-Section $m 6255 6340; Read-Section $m 6663 6740; Read-Section $m 6782 6812; Read-Section $h 79 136; Read-Section 
$c 375 445; Find-SourceLines $m '"'setAnimationLoop|applyXrHand|onXR|xrFrame|simTime 
\\+=|[fF]reeze|exhibitStage.position|PerspectiveCamera|setEdition\\(|timeLensActive =|xrayActive =' | Select-Object 
-Last 45; Find-SourceLines 'player/src/xr/xr-rig.js' 'hand|frame|referenceSpace'; Find-SourceLines 
'player/src/audio/spatial-audio.js' 'playChime|mute|suspend'; Get-ChildItem exhibits/hand -Recurse -Name | 
Select-Object -First 35" in D:\zippieland
 succeeded in 414ms:
  } else if (exhibitId === 'hand') {
    // Cyber-calibration pedestal for Dave Stampe's 1992 Virtual Hand (NEW staging)
    const plinth = new THREE.Mesh(
      new THREE.CylinderGeometry(0.46, 0.56, 0.34, 48),
      new THREE.MeshStandardMaterial({
        color: '#11182c',
        normalMap: pbrLib.metal.normalMap,
        normalScale: new THREE.Vector2(0.18, 0.18),
        roughness: 0.38,
        metalness: 0.65,
        envMap,
        clippingPlanes: [enhancedClipPlane],
      })
    );
    plinth.position.set(0, 0.17, 0);
    enhancedExtrasGroup.add(plinth);
    const ring = new THREE.Mesh(
      new THREE.RingGeometry(0.49, 0.54, 64),
      new THREE.MeshBasicMaterial({ color: '#38bdf8', side: THREE.DoubleSide, clippingPlanes: [enhancedClipPlane] })
    );
    ring.rotation.x = -Math.PI / 2;
    ring.position.set(0, 0.345, 0);
    enhancedExtrasGroup.add(ring);
    const gridFloor = new THREE.Mesh(
      new THREE.CircleGeometry(4.5, 48),
      new THREE.MeshStandardMaterial({
        color: '#0c1222',
        roughness: 0.55,
        metalness: 0.25,
        clippingPlanes: [enhancedClipPlane],
      })
    );
    gridFloor.rotation.x = -Math.PI / 2;
    gridFloor.position.y = -0.01;
    enhancedExtrasGroup.add(gridFloor);
  } else if (exhibitId === 'squisher') {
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
  state.splitRatio = opts.splitRatio ?? 0.5;
  state.simTime = 0;

  const bound = await loadBoundExhibit(exhibitId, renderer);
  state.bound = bound;

  exhibitStage.add(bound.originalRoot);
  exhibitStage.add(bound.originalExtrasGroup);
  exhibitStage.add(bound.enhancedRoot);
  exhibitStage.add(bound.enhancedExtrasGroup);
  exhibitStage.add(bound.xrayRoot);
  state.xrayActive = Boolean(opts.xray);
  bound.setXRay(state.xrayActive);

  buildExhibitLights(exhibitId, bound.sceneData);

  // Set up exhibit-specific decoupled simulation
  const actionButtons = [];
  if (exhibitId === 'hand') {
    state.handSim = new VirtualHandSim(bound.sceneData);
    for (const poseName of state.handSim.getPoseNames()) {
      actionButtons.push({
        id: `btn-hand-${poseName}`,
        label: poseName[0].toUpperCase() + poseName.slice(1),
        onClick: () => {
          state.handSim?.setPose(poseName);
          document.querySelectorAll('[id^="btn-hand-"]').forEach((el) => {
            el.classList.toggle('active', el.id === `btn-hand-${poseName}`);
          });
          spatialAudio.playChime(poseName === 'pinch' ? 660 : 523.25, [0, 0.9, 0], 0.22);
          hud.showToast(`1992 Virtual Hand pose: ${poseName}`);
        },
      });
    }
  } else if (bound.manifest.format === 'rend386') {
    state.vm = new Vr386VM(bound.sceneData, { enableSensors: true });
    if (exhibitId === 'scuba') {
      actionButtons.push({
        id: 'btn-current-ride',
    if (state.mode === 'exhibit') setEdition(state.edition, !state.splitActive);
  } else if (k === 'x') {
    if (state.mode === 'exhibit') setXRay(!state.xrayActive);
  } else if (k === 'o') {
    if (state.mode === 'exhibit') setTimeLens(!state.timeLensActive);
  } else if (k === 'v') {
    setCRT(!state.crtActive);
  } else if (k === 'p') {
    setPhotoMode(!state.photoMode);
  } else if (k === 't') {
    if (state.mode === 'gap') triggerGapHighFive();
  } else if (k === 'm') {
    toggleAudio();
  } else if (k === 'r' && state.exhibitId === 'temple') {
    state.orbRitual.holdingDesktop = true;
  } else if (k === 'c' && state.exhibitId === 'scuba') {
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
  } else if (/^[1-5]$/.test(k) && state.mode === 'exhibit') {
    applyViewpoint(parseInt(k, 10) - 1);
  }
});
window.addEventListener('keyup', (e) => {
  const k = e.key.toLowerCase();
  pressedKeys.delete(k);
  if (k === 'r') state.orbRitual.holdingDesktop = false;
});

window.addEventListener('resize', () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
});

function refreshInspector() {
      const pose = xrRig.getConductPoseState(activeCam);
      if (symPhase === 'idle') {
        if (pose.bothRaisedAboveHead && !state.symphonyVrLatched) {
          state.symphonyVrHold += dt;
          if (state.symphonyVrHold >= 0.6) {
            state.hub.triggerSymphonyOfThirty?.();
            state.symphonyVrLatched = true;
          }
        } else if (!pose.bothRaisedAboveHead) {
          state.symphonyVrHold = 0;
          state.symphonyVrLatched = false;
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
      state.handSim.step(dt);
      state.handSim.applyToNodeMap(state.bound.origNodes);
      state.handSim.applyToNodeMap(state.bound.enhNodes);
      state.handSim.applyToNodeMap(state.bound.xrayNodes);
    }
    if (state.templeOrbSim) {
      state.templeOrbSim.step(dt);
      const aim = xrRig.getTwoHandedAimState(new THREE.Vector3(0, 1.8, 0));
      stepOrbRitual(dt, state.orbRitual.holdingDesktop || (aim.bothAiming && aim.separationMeters > 0.42));
      stepTempleWelcome(dt);
      applyTempleOrbToVisuals();
    }
    if (state.squisherSim) {
      state.squisherSim.step(dt);
      stepSquisherFreeze();
      applySquisherToVisuals();
    }
    if (state.exhibitId === 'stairway') {
      updateStairwaySeals();
      stepStairwayMemory();
    }
    if (state.exhibitId === 'slabs') {
      stepSlabLightMemory(dt);
    }
    if (state.exhibitId === 'scuba') {
      const ww = state.whaleWhisper;
      if (ww.cooldown > 0) ww.cooldown = Math.max(0, ww.cooldown - dt);
      stepWhaleWelcome(dt);
    monoliths: state.monolithSim?.getState() ?? null,
    lastPlayedKey: state.keyboardSim?.lastPlayedKey ?? null,
    lastToggleElapsedMs: state.lastToggleElapsedMs,
    boundNodeCount: state.bound?.boundNodeCount ?? 0,
    boundRepGroupCount: state.bound?.boundRepGroupCount ?? 0,
    cameraPos: camera.position.toArray(),
    cameraTarget: controls.target.toArray(),
  }),
  enterHub: () => enterHub(),
  enterExhibit: (id, opts) => enterExhibit(id, opts),
  setEdition: (ed, split) => setEdition(ed, split),
  setSplitRatio: (r) => {
    state.splitRatio = r;
    hud.updateEditionUI(state.edition, state.splitActive, state.splitRatio);
  },
  setCamera: (pos, target) => {
    camera.position.set(...pos);
    controls.target.set(...target);
    controls.update();
  },
  triggerMonolith: (id) => state.monolithSim?.trigger(id),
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
      if (state.handSim) state.handSim.step(d);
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
      if (state.exhibitId === 'temple') stepTempleWelcome(d);
      if (state.exhibitId === 'stairway') {
        updateStairwaySeals();
        stepStairwayMemory();
      }
      if (state.exhibitId === 'slabs') {
        stepSlabLightMemory(d);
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
    if (state.handSim && state.bound) {
      state.handSim.applyToNodeMap(state.bound.origNodes);
      state.handSim.applyToNodeMap(state.bound.enhNodes);
      state.handSim.applyToNodeMap(state.bound.xrayNodes);
    }
  },
  triggerKey: (keyId) => playVisitorKeyboardNote(keyId),
  triggerKeyboardMemory: () => triggerKeyboardMemory(),
  cancelKeyboardMemory: () => cancelKeyboardMemory(),
  getKeyboardMemoryState: () => {
    const km = state.keyboardMemory;
    let uniqueTargets = new Set();
    let allPrismsInFrustum = false;
    let geometryCount = 0;
  getSlabLightMemoryState: () => {
    const sl = state.slabLightMemory;
    return {
      phase: sl.phase,
      arrivedIds: [...sl.arrivedIds],
      uniqueArrivals: new Set(sl.arrivedIds).size,
      emissiveReactionCount: sl.emissiveReactionCount,
      transparentReactionCount: sl.transparentReactionCount,
      returnFilamentCount: sl.slabNodes.length,
      unityVisible: Boolean(sl.unityShaft && sl.unityShaft.material.opacity > 0.5),
      memoriesCompleted: sl.memoriesCompleted,
      geometryCount: sl.ownedGeos.length,
      textureCount: sl.ownedTexs.length,
      headlightOn: state.slabsHeadlightOn,
      origUntouched: Boolean((state.bound?.originalExtrasGroup?.children?.length ?? 0) === (sl.origExtrasBaseline ?? 
0)),
    };
  },
  triggerTempleOrb: () => state.templeOrbSim?.trigger() ?? false,
  getTempleOrbState: () => state.templeOrbSim?.getState() ?? null,
  getSquisherState: () => state.squisherSim?.getState() ?? null,
  attemptSquishBoing: (opts) => triggerSquishBoing(opts),
  triggerSquisherFreeze: (opts) => triggerSquisherFreeze(opts),
  cancelSquisherFreeze: () => cancelSquisherFreeze(),
  getSquisherFreezeState: () => {
    const sf = state.squisherFreeze;
    const uniqueTargets = new Set();
    let leftCount = 0;
    let rightCount = 0;
    let centerCount = 0;
    let allEchoesInFrustum = false;
    let minProjectedSepPx = 9999;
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
/* Bottom Dock */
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

.gap-seam-line {
992 state.timeLensActive = false;
1159 state.xrayActive = Boolean(opts.xray);
1404 id: 'btn-squisher-freeze',
1405 label: 'Freeze (G)',
1406 onClick: () => triggerSquisherFreeze({ manual: true }),
2784 function disposeSquisherFreeze() {
2785 const sf = state.squisherFreeze;
2811 const btn = document.getElementById('btn-squisher-freeze');
2815 function cancelSquisherFreeze() {
2816 const sf = state.squisherFreeze;
2818 disposeSquisherFreeze();
2834 function buildSquisherFreezeSculpture(bound) {
2835 const sf = state.squisherFreeze;
2836 disposeSquisherFreeze();
2840 root.name = 'SquisherFreezeRoot';
2844 // Shared geometries disposed ONCE in disposeSquisherFreeze()!
3031 function triggerSquisherFreeze({ manual = false } = {}) {
3044 const sf = state.squisherFreeze;
3046 if (manual) cancelSquisherFreeze();
3049 buildSquisherFreezeSculpture(state.bound);
3057 const btn = document.getElementById('btn-squisher-freeze');
3068 function stepSquisherFreeze() {
3069 const sf = state.squisherFreeze;
3072 cancelSquisherFreeze();
3082 sf.freezesCompleted += 1;
3086 disposeSquisherFreeze();
4904 if (state.splitActive) setEdition('enhanced', false);
5418 if (res.hit === 'perfect' && !opts.suppressFreeze && state.squisherFreeze.phase === 'idle') {
5419 triggerSquisherFreeze({ manual: false });
5565 state.timeLensActive = Boolean(active);
5571 cancelSquisherFreeze();
6125 setEdition(state.edition === 'original' ? 'enhanced' : 'original', false);
6128 if (state.mode === 'exhibit') setEdition(state.edition, !state.splitActive);
6154 triggerSquisherFreeze({ manual: true });
6221 renderer.setAnimationLoop(() => {
6225 state.simTime += dt;
6327 stepSquisherFreeze();
6673 setEdition: (ed, split) => setEdition(ed, split),
6689 state.simTime += d;
6700 stepSquisherFreeze();
6803 triggerSquisherFreeze: (opts) => triggerSquisherFreeze(opts),
6804 cancelSquisherFreeze: () => cancelSquisherFreeze(),
6805 getSquisherFreezeState: () => {
6806 const sf = state.squisherFreeze;
6852 freezesCompleted: sf.freezesCompleted,
5 * - Touch Plus / Hand Tracking ray pointers & pinch/trigger selection
44 // Controllers - dynamically track real inputSource.handedness!
49 ctrl.userData.handedness = null;
61 ctrl.userData.handedness = e.data?.handedness || (i === 0 ? 'right' : 'left');
62 this._rebindHandedness();
66 ctrl.userData.handedness = null;
67 this._rebindHandedness();
138 _rebindHandedness() {
139 const left = this.controllers.find((c) => c.userData.handedness === 'left') || this.controllers[1];
140 const right = this.controllers.find((c) => c.userData.handedness === 'right') || this.controllers[0];
159 pulseHaptic(handedness = 'both', intensity = 0.4, durationMs = 40) {
161 const h = c.userData.handedness;
162 if (handedness !== 'both' && h !== handedness) continue;
182 entry.id = c.userData.handedness || `xr-${i}`;
224 getTwoHandedAimState(targetWorldPos) {
342 // Forward to scene interaction handler (portals, monoliths, keyboard, figures)
364 optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'],
387 // Right hand snap turn (30? or 45?)
388 if (source.handedness === 'right' && Math.abs(axX) > 0.65 && this._snapCooldown <= 0) {
394 // Left hand smooth comfort teleport step along look direction
395 if (source.handedness === 'left' && Math.abs(axY) > 0.3) {
5 * Car Roadsters, etc.) and remain strictly muted until the visitor enables Audio.
30 if (this.ctx.state === 'suspended') {
134 playChime(freq = 523.25, pos = [0, 1.5, 0], duration = 0.28) {
credits
original
scene
manifest.json
credits\credits.json
original\scene.glb
scene\scene.json

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function Find-SourceLines($file,$pattern){ 
Select-String -Path $file -Pattern $pattern | ForEach-Object { "$($_.LineNumber) $($_.Line.Trim())" } }
function Read-Section($file,$start,$end){(Get-Content -Encoding utf8 $file)[($start-1)..($end-1)]}
$m='"'player/src/main.js';"'$b='"'player/src/visuals/edition-binder.js';"'$q='"'tools/qa/capture_screenshots.py';"'$h='
"'player/src/ui/hud.js';"'$c='"'player/src/style.css'
Get-Command node,python -ErrorAction SilentlyContinue; Read-Section "'$m 6220 6237; Read-Section $m 6684 6704; 
Read-Section $m 1734 1748; Read-Section $m 698 729; Read-Section $q 600 641; Read-Section 
'"'player/src/audio/spatial-audio.js' 130 167; Find-SourceLines "'$m 
'"'PerspectiveCamera|exhibitStage\\.|\\.enhancedRoot\\.(position|scale)|applyViewpoint\\(|viewpoints\\.map'; 
Find-SourceLines 'player/index.html' 'dock|btn-vr'; Find-SourceLines "'$q 
'"'viewport|width|height|14\\.|15\\.|16\\.|OUT_DIR ='|Select-Object -First 20; Get-ChildItem exhibits -Name; 
Get-Content exhibits/hand/manifest.json -TotalCount 45; Get-Content SPRINT_IMPROVEMENT_PLAN.md -Tail 25" in 
D:\zippieland
 succeeded in 326ms:

CommandType     Name                                               Version    Source                                   
-----------     ----                                               -------    ------                                   
Application     node.exe                                           25.9.0.0   C:\Program Files\nodejs\node.exe         
Application     python.exe                                         3.10.11... C:\Users\jeffr\AppData\Local\Programs\...
let lastTime = performance.now();
renderer.setAnimationLoop(() => {
  const now = performance.now();
  const dt = Math.min(0.05, (now - lastTime) / 1000);
  lastTime = now;
  state.simTime += dt;

  // Desktop WASD movement
  if (!xrRig.inVR && (pressedKeys.has('w') || pressedKeys.has('s') || pressedKeys.has('a') || pressedKeys.has('d'))) {
    const speed = state.exhibitId === 'scuba' || state.exhibitId === 'car' ? 28 : 4.8;
    const fwd = new THREE.Vector3();
    camera.getWorldDirection(fwd);
    fwd.y = 0;
    fwd.normalize();
    const right = new THREE.Vector3().crossVectors(fwd, camera.up).normalize();
    const delta = new THREE.Vector3();
    if (pressedKeys.has('w')) delta.add(fwd);
    if (pressedKeys.has('s')) delta.sub(fwd);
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
      if (state.handSim) state.handSim.step(d);
      if (state.templeOrbSim) state.templeOrbSim.step(d);
      if (state.squisherSim) {
        state.squisherSim.step(d);
        stepSquisherFreeze();
      }
      if (state.whaleWhisper.cooldown > 0) state.whaleWhisper.cooldown = Math.max(0, state.whaleWhisper.cooldown - d);
      if (state.exhibitId === 'scuba') {
        stepWhaleWelcome(d);
}

// Sprint 39: "The Seven Ways Light Remembers" - 1996 Slab World optical ribbon & prism unity (Enhanced only, 0 cr!)
const SLAB_LIGHT_SPECS = [
  { id: 'slab_white',   name: 'White',   cx: 0.0,   y: 2, z: 4,  color: '#f8fafc', hasEmissive: false, trans: 0.0,  
hasShadow: true,  hz: 261.63 },
  { id: 'slab_red',     name: 'Red',     cx: 0.88,  y: 2, z: 0,  color: '#ff3b3b', hasEmissive: true,  trans: 0.0,  
hasShadow: false, hz: 293.66 },
  { id: 'slab_green',   name: 'Green',   cx: -2.25, y: 2, z: 2,  color: '#22ff66', hasEmissive: false, trans: 0.50, 
hasShadow: false, hz: 329.63 },
  { id: 'slab_blue',    name: 'Blue',    cx: 3.28,  y: 2, z: -2, color: '#3b82ff', hasEmissive: true,  trans: 0.25, 
hasShadow: false, hz: 349.23 },
  { id: 'slab_yellow',  name: 'Yellow',  cx: 4.95,  y: 2, z: 3,  color: '#ffe135', hasEmissive: false, trans: 0.50, 
hasShadow: false, hz: 392.00 },
  { id: 'slab_cyan',    name: 'Cyan',    cx: -4.28, y: 2, z: -5, color: '#22f2ff', hasEmissive: false, trans: 0.0,  
hasShadow: true,  hz: 440.00 },
  { id: 'slab_magenta', name: 'Magenta', cx: 2.0,   y: 2, z: -6, color: '#ff42d8', hasEmissive: true,  trans: 0.0,  
hasShadow: false, hz: 493.88 },
];
const SLAB_PRISM_POS = new THREE.Vector3(0.7, 5.5, 1.0);
const SLAB_UNITY_TOP = new THREE.Vector3(0.7, 6.85, 1.0);

    const dO = new THREE.DirectionalLight('#ffffff', 1.45);
    dO.position.set(150, 200, 150);
    state.origLightsGroup.add(dO);

    state.enhLightsGroup.add(new THREE.HemisphereLight('#b5dcff', '#3a4a2e', 1.35));
    const sun = new THREE.DirectionalLight('#fff6dc', 2.35);
    sun.position.set(180, 280, 160);
    state.enhLightsGroup.add(sun);
  }
}

function setXRay(enabled) {
  state.xrayActive = Boolean(enabled);
  if (state.xrayActive) {
    cancelSquisherFreeze();
    cancelStairwayMemory();
    cancelSlabLightMemory();
  }
  if (state.bound) state.bound.setXRay(state.xrayActive);
  let pillHtml = '';
  if (state.xrayActive && state.bound) {
    const s = state.bound.manifest.stats || {};
    const extra = state.exhibitId === 'scuba'
      ? ` ? BARREL.PLG: 24v/44t ? WHEEL.PLG: 40v/56t ? SAIL.PLG: 11vx3 
(userep=${state.vm?.nodes.get(state.bound.sceneData.placements.find((p) => 
p.plgFile?.toUpperCase().includes('SAIL.PLG'))?.id)?.activeRep ?? 1})`
      : '';
    pillHtml = `<b>X-RAY POLYGON ARCHAEOLOGY</b><br/>`
      + `GLB Geometry: ${state.bound.totalSceneVerts.toLocaleString()} verts ? 
${state.bound.totalSceneTris.toLocaleString()} tris`
      + (s.plgFilesOnDisk ? ` ? ${s.plgFilesOnDisk} PLGs` : '')
      + extra;
  }
  hud.updateArchaeologyUI(state.xrayActive, state.crtActive, pillHtml);
}

            # 13b-13d. SPRINT 39: 1996 SLAB WORLD - "THE SEVEN WAYS LIGHT REMEMBERS" (0 cr!)
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
            sl_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
            sl_split_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); 
window.__ZIPPIELAND__.setTimeLens(true); }")
            sl_tl_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); }")
            sl_xray_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
            page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")

            slabs_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 
9999")
            # Real DOM 'g' trigger -> 13b at t=2.6s (Green arrived at 2.0s!)
            page.keyboard.press("g")
            page.evaluate("() => { for (let i = 0; i < 26; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_green = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13b_slabs_green_transmission.png"))
            print("Captured 13b_slabs_green_transmission.png")

            # Continue to t=6.9s -> 13c (all 7 arrived & gathering to prism!)
            page.evaluate("() => { for (let i = 0; i < 43; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_gather = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13c_slabs_seven_gathering.png"))
            print("Captured 13c_slabs_seven_gathering.png")

            # Continue to t=8.0s -> 13d HERO SHOT (pure white unity shaft!)
            page.evaluate("() => { for (let i = 0; i < 11; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_unity = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13d_slabs_white_unity.png"))
            print("Captured 13d_slabs_white_unity.png")

            # Finish past 9.6s -> clean idle disposal
            page.evaluate("() => { for (let i = 0; i < 20; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_done = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")

            # Mid-flight 'g' cancel + 10-cycle stress rebuild + Headlight toggle check
            page.keyboard.press("g")
            page.evaluate("() => { for (let i = 0; i < 12; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
      this.emitters.set('car', { panner: cp, gain: cg, osc: co, filter: cf, nodes: [co] });
    }
  }

  playChime(freq = 523.25, pos = [0, 1.5, 0], duration = 0.28) {
    if (!this.enabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const p = this._makePanner(pos[0], pos[1], pos[2], 1.8, 36);
    const g = ctx.createGain();
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq, ctx.currentTime);
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    o.connect(g).connect(p);
    o.start();
    o.stop(ctx.currentTime + duration + 0.02);
    o.onended = () => {
      try { p.disconnect(); g.disconnect(); } catch {}
    };
  }

  setEmitterPosition(id, x, y, z) {
    const em = this.emitters.get(id);
    if (!em || !this.ctx) return;
    const t = this.ctx.currentTime;
    em.panner.positionX.setValueAtTime(x, t);
    em.panner.positionY.setValueAtTime(y, t);
    em.panner.positionZ.setValueAtTime(z, t);
  }

  setCarRev(revActive) {
    const em = this.emitters.get('car');
    if (!em || !em.osc || !this.ctx) return;
    const t = this.ctx.currentTime;
    em.osc.frequency.setTargetAtTime(revActive ? 92 : 46, t, 0.25);
39 const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.08, 1200);
367 exhibitStage.name = 'ExhibitStage';
378 onSelectViewpoint: (idx) => applyViewpoint(idx),
807 function applyViewpoint(index) {
1073 exhibitStage.add(gc.group);
1135 applyViewpoint(0);
1154 exhibitStage.add(bound.originalRoot);
1155 exhibitStage.add(bound.originalExtrasGroup);
1156 exhibitStage.add(bound.enhancedRoot);
1157 exhibitStage.add(bound.enhancedExtrasGroup);
1158 exhibitStage.add(bound.xrayRoot);
1194 applyViewpoint(4);
1426 applyViewpoint(opts.viewpoint ?? 0);
6160 applyViewpoint(parseInt(k, 10) - 1);
6918 setGapViewpoint: (idx) => applyViewpoint(idx),
78 <!-- Bottom Control Dock -->
79 <nav id="hud-dock">
80 <div class="dock-group">
81 <button id="btn-hub" class="dock-btn active" title="Return to Festival Hub (H)">Hub</button>
84 <div id="edition-controls" class="dock-group hidden">
85 <button id="btn-original" class="dock-btn" data-edition="original" title="1990s Source-Faithful 
(E)">Original</button>
86 <button id="btn-enhanced" class="dock-btn" data-edition="enhanced" title="Procedural PBR / Lighting / Shader 
Preview - Same Source Geometry (E)">Enhanced-Lite</button>
87 <button id="btn-split" class="dock-btn" title="Archaeologist's Split-View Clip-Plane Lens (L)">Split Lens</button>
91 <div id="viewpoint-controls" class="dock-group hidden"></div>
93 <div id="exhibit-action-controls" class="dock-group hidden"></div>
95 <div id="archaeology-controls" class="dock-group hidden">
96 <button id="btn-xray" class="dock-btn" title="X-Ray Polygon Archaeology Wireframe (X)">X-Ray</button>
97 <button id="btn-crt" class="dock-btn" title="1995 VGA CRT Scanline Lens (V)">CRT</button>
100 <div class="dock-group">
101 <button id="btn-audio" class="dock-btn" title="Toggle Audio (M)">Audio Off</button>
102 <button id="btn-vr" class="dock-btn dock-btn-vr" title="Enter WebXR VR">Enter VR</button>
20 OUT_DIR = REPO_ROOT / "qa_screenshots"
103 context = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
703 # 14. 1997 Fairy-tale Castle (castle.wrl, David R. Nadeau - golden hour!)
710 # 15. 1997 Temple of the Orb (temple.wrl - Resonance Ritual + Orb Keeper stamp!)
753 # 16. 1997 The Stairway (stairwy.wrl - 2nd Festival Hub, Stairway of Secrets Six Seals!)
1313 page.evaluate("() => window.__ZIPPIELAND__.setCamera([-0.88, 2.34, 14.15], [-2.2, 2.25, 19.2])")
1350 # Act IV Full Cathedral Crescendo at t = 16.4s (dead-on 2.0s Heartbeat peak squish!)
1672 # Finish reverse replay (to 17.2s > 16.0s)
1689 expected_times = [round(16.0 - x["t"], 3) for x in reversed(cond_rec.get("recorded", []))] if cond_rec else []
1819 # Step 141 * 0.1 = 14.1s -> ~0.77s into crown_finale (exact Astra #30 shot!)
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
{
  "schemaVersion": "1.0.0",
  "exhibitId": "hand",
  "title": "1992 Virtual Hand",
  "creator": "Dave Stampe",
  "era": "July 1992",
  "description": "Dave Stampe??Ts iconic 11-segment REND386 polygon hand (HANDSM.FIG) restored with exact 
sub-millimeter pivots and live WebXR hand-tracking pose binding.",
  "format": "rend386",
  "units": "meters",
  "coordinateBasis": "right-handed, Y-up, +Z out of screen",
  "worldScaleMetersPerUnit": 0.004,
  "paths": {
    "scene": "scene/scene.json",
    "originalGlb": "original/scene.glb",
    "credits": "credits/credits.json"
  },
  "sourceHashes": {
    "entryFile": {
      "path": "HANDSM.FIG",
      "sha256": "82c9358ae8be7c033fbeba0241059bc0668bfd3470b7611592b0a8325ea33e22"
    },
    "plgFilesHashed": 5
  },
  "stats": {
    "plgFilesOnDisk": 5,
    "segments": 11,
    "uniquePlgVerts": 66,
    "uniquePlgPolys": 30,
    "uniquePlgTris": 62,
    "glbBytes": 44832
  },
  "editionBindings": {
    "original": {
      "label": "Original (1992 Source-Faithful)",
      "source": "original/scene.glb",
      "notes": "Exact 5 PLGs and 11-segment hierarchy using authentic v * scale + shift pivots."
    },
    "enhancedLite": {
      "label": "Enhanced-Lite (Procedural PBR / Lighting / Shader Preview ??" Same Source Geometry)",
      "source": "original/scene.glb",
      "aiGeneratedMeshes": false,
      "notes": "Same 1992 polygon hand with cyber-ceramic PBR finish and pedestal lighting."
    }
  },
  "provenanceClaims": [
---

## 3. Earlier Priority Backlog (Quest 3 & Phase 2)

### Priority 1: Real Meta Quest 3 Headset Validation
- Test live stereo rendering (confirm clip-plane Split Lens eye parity & no eye-swap artifacts)
- Verify `XRHand` curl mapping driving Dave Stampe's 1992 `HANDSM.FIG` in VR
- Listen to 3D HRTF `PannerNode` emitters (Whale, Wheel, Dragon, Car engine, Keyboard) inside headset
- Profile sustained **72 Hz (13.9 ms/frame)** across all 11 exhibits

### Priority 2: `stairwy.wrl` Second Festival Hub (Relieving Hub Crowding)
- Convert `sources/web3d_vrml2sourcebook/Siggraph98Course/originals/stairwy.wrl` (*The Stairway*, David R. Nadeau, 
1997) into a monumental vertical second Hub wing with 6 branching doorways (`temple`, `castle`, `monolith`, 
`keyboard`, `slabs`, `atorch.wrl`!)
- Add teleport-pad navigation along the marble stairs so Quest 3 visitors stay 100% comfortable

### Priority 3: Astra Sprint C Defect Polish
1. **Castle (`14_castle_1997.png`):** Add soft contact shadows under towers/entryway + richer multi-scale meadow grass 
variation.
2. **Hub (`01_hub.png`):** Upgrade small descriptive plaques to MSDF / distance-simplified typography for crisp Quest 
3 readability from spawn.
3. **Temple (`15_temple_orb_1997.png`):** Brighten `RingSet1`/`RingSet2` orbital rings (`emissive` rim glow / thicker 
visual contrast) against the dark nave backdrop.
4. **Demo Room (`10_room_1992.png` / `10b_room_hall_desk.png`):** Fix red/gray crosshatching z-fighting on the right 
wall of `10b` and dial back procedural wood-grain repetition competing with Metalman.

### Priority 4: Next-Gen Graphics & Phase 2 Foundations
- **Blender Hand-Authored SCUBA Gold Benchmark (A6 compliant, zero AI meshes):** `BARREL.PLG`, `PLANKS.PLG`, 
`WHEEL.PLG`, `SAIL.PLG` A- 3 constrained to ?% 1 mm registration deviation from original pivots.
- **WebGPU / TSL Node Material Upgrade Path:** Optional compute-generated caustics & GPU-instanced ambient reef boids 
(tagged `NEW`, keeping WebGL2 automatic fallback).
- **Cleared Additional Worlds Queue:** `atorch.wrl`, `PORTICO.FIG` exact authored colonnade layout, VR Archaeology Lab 
(live PLG hex-color & `##MULTI` workbench), Megatripolis Ambient Chillout Tent.
- **Phase 2 Native Quest 3 Port:** Unity 6 LTS + OpenXR reusing the exact same deterministic `exhibits/<id>/` GLBs + 
C# port of `shared/vr386-vm.js`.



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function Find-SourceLines($file,$pattern){ 
Select-String -Path $file -Pattern $pattern | ForEach-Object { "$($_.LineNumber) $($_.Line.Trim())" } }
function Read-Section($file,$start,$end){(Get-Content -Encoding utf8 $file)[($start-1)..($end-1)]}
$m='"'player/src/main.js';"'$b='"'player/src/visuals/edition-binder.js';"'$q='"'tools/qa/capture_screenshots.py';"'$h='
"'player/src/ui/hud.js';"'$c='"'player/src/style.css'
Find-SourceLines "'$m '"'PerspectiveCamera|exhibitStage\\.|\\.enhancedRoot\\.(position|scale)|applyViewpoint\\(|viewpoi
nts\\.map|setExhibitMode'; Read-Section 'player/src/audio/spatial-audio.js' 130 159; Read-Section "'$q 612 636; 
Get-ChildItem qa_screenshots -Name | Where-Object {$_ -match '"'"'^1[234]|json'"'}; @'
const fs=require('fs'),b=fs.readFileSync('exhibits/hand/original/scene.glb'),g=JSON.parse(b.toString('utf8',20,20+b.rea
dUInt32LE(12)));
for(let n of g.nodes){let 
p=g.meshes[n.mesh]?.primitives;console.log(n.name,n.translation||'',p?.length||'',p?.map(k=>{let 
a=g.accessors[k.attributes.POSITION];return [a.min,a.max].flat().map(x=>+x.toFixed(4)).join(',')}).join(' ')||'')}
'@ | node" in D:\zippieland
 succeeded in 254ms:
39 const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.08, 1200);
367 exhibitStage.name = 'ExhibitStage';
378 onSelectViewpoint: (idx) => applyViewpoint(idx),
807 function applyViewpoint(index) {
1073 exhibitStage.add(gc.group);
1076 hud.setExhibitMode(
1135 applyViewpoint(0);
1154 exhibitStage.add(bound.originalRoot);
1155 exhibitStage.add(bound.originalExtrasGroup);
1156 exhibitStage.add(bound.enhancedRoot);
1157 exhibitStage.add(bound.enhancedExtrasGroup);
1158 exhibitStage.add(bound.xrayRoot);
1194 applyViewpoint(4);
1423 hud.setExhibitMode(bound.manifest, bound.sceneData.viewpoints || [], state.edition, state.splitActive, 
state.splitRatio, actionButtons);
1426 applyViewpoint(opts.viewpoint ?? 0);
6160 applyViewpoint(parseInt(k, 10) - 1);
6918 setGapViewpoint: (idx) => applyViewpoint(idx),
      this.emitters.set('car', { panner: cp, gain: cg, osc: co, filter: cf, nodes: [co] });
    }
  }

  playChime(freq = 523.25, pos = [0, 1.5, 0], duration = 0.28) {
    if (!this.enabled) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    const p = this._makePanner(pos[0], pos[1], pos[2], 1.8, 36);
    const g = ctx.createGain();
    const o = ctx.createOscillator();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq, ctx.currentTime);
    g.gain.setValueAtTime(0.0001, ctx.currentTime);
    g.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
    o.connect(g).connect(p);
    o.start();
    o.stop(ctx.currentTime + duration + 0.02);
    o.onended = () => {
      try { p.disconnect(); g.disconnect(); } catch {}
    };
  }

  setEmitterPosition(id, x, y, z) {
    const em = this.emitters.get(id);
    if (!em || !this.ctx) return;
    const t = this.ctx.currentTime;
    em.panner.positionX.setValueAtTime(x, t);
    em.panner.positionY.setValueAtTime(y, t);
            slabs_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 
9999")
            # Real DOM 'g' trigger -> 13b at t=2.6s (Green arrived at 2.0s!)
            page.keyboard.press("g")
            page.evaluate("() => { for (let i = 0; i < 26; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_green = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13b_slabs_green_transmission.png"))
            print("Captured 13b_slabs_green_transmission.png")

            # Continue to t=6.9s -> 13c (all 7 arrived & gathering to prism!)
            page.evaluate("() => { for (let i = 0; i < 43; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_gather = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13c_slabs_seven_gathering.png"))
            print("Captured 13c_slabs_seven_gathering.png")

            # Continue to t=8.0s -> 13d HERO SHOT (pure white unity shaft!)
            page.evaluate("() => { for (let i = 0; i < 11; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            sl_unity = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "13d_slabs_white_unity.png"))
            print("Captured 13d_slabs_white_unity.png")

            # Finish past 9.6s -> clean idle disposal
            page.evaluate("() => { for (let i = 0; i < 20; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
12_virtual_hand_1992.png
13b_slabs_green_transmission.png
13c_slabs_seven_gathering.png
13d_slabs_white_unity.png
13_slab_world_1996.png
14_castle_1997.png
qa_report.json
handsm_mount [ 0, 0.55, 0 ]  
handsm.palm [ 0, -0.196, 0 ]  
handsm.palm::mesh  2 -0.26,0,-0.05,0.26,0.52,0.05 -0.26,0,-0.05,0.26,0.52,0.05
handsm.palm.thumb [ -0.256, 0, 0.048 ]  
handsm.palm.thumb::mesh  2 -0.16,0,-0.133,0.05,0.32,0.002 -0.16,0,-0.133,0.05,0.32,0.002
handsm.palm.thumb.thumb_distal [ -0.16, 0.256, 0 ]  
handsm.palm.thumb.thumb_distal::mesh  5 -0.01,0,-0.1,0,0.2,0 -0.1,0,-0.1,-0.09,0.2,0 -0.1,0,-0.09,0,0.2,0 
-0.1,0,-0.1,0,0.2,-0.09 -0.08,0.15,0.002,-0.02,0.2,0.002
handsm.palm.index_finger [ -0.20800000000000002, 0.516, 0.048 ]  
handsm.palm.index_finger::mesh  4 0.052,0,-0.1,0.052,0.25,0 -0.048,0,0,0.052,0.25,0 -0.048,0,-0.1,-0.048,0.25,0 
-0.048,0,-0.1,0.052,0.25,-0.1
handsm.palm.index_finger.index_distal [ 0, 0.248, 0 ]  
handsm.palm.index_finger.index_distal::mesh  5 0.042,0,-0.1,0.052,0.25,0 -0.048,0,-0.1,-0.038,0.25,0 
-0.048,0,-0.09,0.052,0.25,0 -0.048,0,-0.1,0.052,0.25,-0.09 -0.028,0.1875,0.002,0.032,0.25,0.002
handsm.palm.middle_finger [ -0.068, 0.516, 0.048 ]  
handsm.palm.middle_finger::mesh  4 0.052,0,-0.1,0.052,0.3,0 -0.048,0,0,0.052,0.3,0 -0.048,0,-0.1,-0.048,0.3,0 
-0.048,0,-0.1,0.052,0.3,-0.1
handsm.palm.middle_finger.middle_distal [ 0, 0.296, 0 ]  
handsm.palm.middle_finger.middle_distal::mesh  5 0.042,0,-0.1,0.052,0.3,0 -0.048,0,-0.1,-0.038,0.3,0 
-0.048,0,-0.09,0.052,0.3,0 -0.048,0,-0.1,0.052,0.3,-0.09 -0.028,0.225,0.002,0.032,0.3,0.002
handsm.palm.ring_finger [ 0.068, 0.516, 0.048 ]  
handsm.palm.ring_finger::mesh  4 0.052,0,-0.1,0.052,0.3,0 -0.048,0,0,0.052,0.3,0 -0.048,0,-0.1,-0.048,0.3,0 
-0.048,0,-0.1,0.052,0.3,-0.1
handsm.palm.ring_finger.ring_distal [ 0, 0.296, 0 ]  
handsm.palm.ring_finger.ring_distal::mesh  5 0.042,0,-0.1,0.052,0.25,0 -0.048,0,-0.1,-0.038,0.25,0 
-0.048,0,-0.09,0.052,0.25,0 -0.048,0,-0.1,0.052,0.25,-0.09 -0.028,0.1875,0.002,0.032,0.25,0.002
handsm.palm.pinky [ 0.20800000000000002, 0.516, 0.048 ]  
handsm.palm.pinky::mesh  4 0.052,0,-0.1,0.052,0.2,0 -0.048,0,0,0.052,0.2,0 -0.048,0,-0.1,-0.048,0.2,0 
-0.048,0,-0.1,0.052,0.2,-0.1
handsm.palm.pinky.pinky_distal [ 0, 0.196, 0 ]  
handsm.palm.pinky.pinky_distal::mesh  5 0.042,0,-0.1,0.052,0.2,0 -0.048,0,-0.1,-0.038,0.2,0 -0.048,0,-0.09,0.052,0.2,0 
-0.048,0,-0.1,0.052,0.2,-0.09 -0.028,0.15,0.002,0.032,0.2,0.002

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function Find-SourceLines($file,$pattern){ 
Select-String -Path $file -Pattern $pattern | ForEach-Object { "$($_.LineNumber) $($_.Line.Trim())" } }
function Read-Section($file,$start,$end){(Get-Content -Encoding utf8 $file)[($start-1)..($end-1)]}
$m='"'player/src/main.js';"'$b='"'player/src/visuals/edition-binder.js';"'$q='"'tools/qa/capture_screenshots.py';"'$h='
"'player/src/ui/hud.js';"'$c='"'player/src/style.css'
@'
import * as T from './player/node_modules/three/build/three.module.js';
import {VirtualHandSim} from './player/src/sim/hand-rig.js';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('exhibits/hand/scene/scene.json')),sim=new VirtualHandSim(d), map=new Map,root=new 
T.Group;root.position.y=.55;
for(let p of d.placements){let o=new 
T.Group;o.position.fromArray(p.transform.translation);(map.get(p.parentId)||root).add(o);map.set(p.id,o)}
const cam=new T.PerspectiveCamera(56,1.6,.08,1200);cam.position.fromArray(d.viewpoints[0].position);cam.lookAt(...d.vie
wpoints[0].target);cam.updateMatrixWorld();
const pix=v=>{let p=v.clone().project(cam);return [Math.round(720+720*p.x),Math.round(450-450*p.y)]}
function measure(name){sim.applyToNodeMap(map);root.updateMatrixWorld(true);const a=[2,4,6,8,10,0].map((i,j)=>new T.Vec
tor3(i===2?-.05:i?.002:0,[.2,.25,.3,.25,.2,.26][j],i?-.049:0).applyMatrix4(map.get(d.handSegments[i].placementId).matri
xWorld)); console.log(name,'gap',a[0].distanceTo(a[1]),'tips,palm,mid',a.concat([a[0].clone().lerp(a[1],.5)]).map(v=>[.
..v.toArray().map(x=>+x.toFixed(4)),...pix(v)]));}

for(let p of ['open','pinch']){sim.setPose(p);sim.step(10);measure(p)}
'@ | node --input-type=module; Read-Section "'$m 806 831; Read-Section $m 1421 1448; Read-Section $b 1300 1322; 
Get-Content exhibits/castle/manifest.json -TotalCount 38; Get-Content 
player/node_modules/three/src/geometries/TubeGeometry.js | Select-String '"'getPoint|generateSegment'" in D:\zippieland
 succeeded in 312ms:
open gap 0.5355065155336303 tips,palm,mid [
  [ -0.3315, 0.8376, -0.0582, 600, 453 ],
  [ -0.206, 1.3581, -0.0526, 644, 260 ],
  [ -0.066, 1.4617, -0.0321, 695, 219 ],
  [ 0.07, 1.406, -0.056, 747, 242 ],
  [ 0.21, 1.2504, -0.062, 798, 300 ],
  [ 0, 0.614, 0, 720, 538 ],
  [ -0.2687, 1.0979, -0.0554, 622, 357 ]
]
pinch gap 0.8602238915504677 tips,palm,mid [
  [ -0.6578, 0.5539, -0.2535, 503, 541 ],
  [ -0.2449, 0.9941, 0.3595, 607, 398 ],
  [ -0.069, 1.4699, 0.0072, 693, 213 ],
  [ 0.0549, 1.4149, 0.0783, 741, 229 ],
  [ 0.19, 1.2611, 0.1161, 795, 289 ],
  [ 0.0075, 0.6115, -0.0354, 723, 536 ],
  [ -0.4513, 0.774, 0.053, 548, 480 ]
]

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
  hud.hideToast?.();
  clearGroup(exhibitStage);
  clearGroup(state.highlightGroup);
  disposeLookingGlass();
  disposeDragonPuppets();
  disposeCarWind();
  disposeMonolithBlink();
  disposeKeyboardMemory();
  bound.setEditionMode(state.edition, state.splitActive);
  syncLightingAndBg();
  hud.setExhibitMode(bound.manifest, bound.sceneData.viewpoints || [], state.edition, state.splitActive, 
state.splitRatio, actionButtons);
  if (state.xrayActive) setXRay(true);
  else hud.updateArchaeologyUI(false, state.crtActive, '');
  applyViewpoint(opts.viewpoint ?? 0);
  updateAudioRouting();

  // Pre-warm both edition shader programs on exhibit entry so subsequent toggles have 0 compile hitch!
  renderer.compile(scene, camera);

  // Advance VM a tiny beat so initial poses (e.g., 3DMan running pose, dragon flight) look alive immediately
  if (state.vm) {
    state.vm.step(exhibitId === 'figures' ? 0.65 : 0.05);
    applyVmToVisuals();
  }

  if (state.inspectorOpen) refreshInspector();
}

function toggleCurrentRide() {
  if (state.exhibitId !== 'scuba') return;
  state.currentRideActive = !state.currentRideActive;
  const btn = document.getElementById('btn-current-ride');
  if (btn) {
    btn.textContent = state.currentRideActive ? `Current: L${state.currentRideIndex + 1}` : 'Current: Off';
    btn.classList.toggle('active', state.currentRideActive);
  }
    sceneData,
    credits,
    envMap,
    originalRoot,
    originalExtrasGroup,
    enhancedRoot,
    enhancedExtrasGroup,
    xrayRoot,
    origNodes,
    enhNodes,
    xrayNodes,
    origDefs,
    enhDefs,
    xrayDefs,
    origReps,
    enhReps,
    xrayReps,
    fxRefs,
    totalSceneTris: Math.round(totalSceneTris),
    totalSceneVerts,
    boundNodeCount: origNodes.size,
    boundRepGroupCount: origReps.size,
    originalClipPlane,
{
  "schemaVersion": "1.0.0",
  "exhibitId": "castle",
  "title": "Fairy-tale Castle",
  "creator": "David R. Nadeau",
  "era": "1997",
  "description": "Monumental primitive-built VRML 2.0 citadel assembled from Boxes, Cones, and Cylinders ??" elevated 
with golden-hour sky & masonry PBR in Enhanced-Lite.",
  "format": "vrml2",
  "units": "meters",
  "coordinateBasis": "right-handed, Y-up, +Z out of screen",
  "paths": {
    "scene": "scene/scene.json",
    "originalGlb": "original/scene.glb",
    "credits": "credits/credits.json"
  },
  "sourceHashes": {
    "entryFile": {
      "path": "castle.wrl",
      "sha256": "4d25d392ef6986d904cec356784bb464fbacf047b050e21a7e0019c383c49e0d"
    }
  },
  "stats": {
    "meshes": 34,
    "glbBytes": 103760
  },
  "editionBindings": {
    "original": {
      "label": "Original (1997 Source-Faithful)",
      "source": "original/scene.glb",
      "notes": "Exact VRML 2.0 primitive cylinders, cones, boxes, and flat colors."
    },
    "enhancedLite": {
      "label": "Enhanced-Lite (Procedural PBR / Lighting / Shader Preview ??" Same Source Geometry)",
      "source": "original/scene.glb",
      "aiGeneratedMeshes": false,
      "notes": "Same castle geometry with limestone masonry, crimson slate spires, meadow grass, and golden-hour 
Rayleigh sky."
    }
  },

 * 	getPoint( t, optionalTarget = new THREE.Vector3() ) {
				generateSegment( i );
			generateSegment( ( closed === false ) ? tubularSegments : 0 );
		function generateSegment( i ) {
			// we use getPointAt to sample evenly distributed points from the given path
			P = path.getPointAt( i / tubularSegments, P );



codex
I found two details that change the choreography. The plinth top is at y = 0.34 m, and the stock `pinch` pose leaves 
the displayed tips about 0.86 m apart. I'll test an Enhanced-only pose that frames the universe while preserving the 
five existing pose buttons.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function Find-SourceLines($file,$pattern){ 
Select-String -Path $file -Pattern $pattern | ForEach-Object { "$($_.LineNumber) $($_.Line.Trim())" } }
function Read-Section($file,$start,$end){(Get-Content -Encoding utf8 $file)[($start-1)..($end-1)]}
$m='"'player/src/main.js';"'$b='"'player/src/visuals/edition-binder.js';"'$q='"'tools/qa/capture_screenshots.py';"'$h='
"'player/src/ui/hud.js';"'$c='"'player/src/style.css'
@'
import * as T from './player/node_modules/three/build/three.module.js';
import {VirtualHandSim} from './player/src/sim/hand-rig.js';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('exhibits/hand/scene/scene.json')),sim=new VirtualHandSim(d), map=new Map,root=new 
T.Group;root.position.y=.55;
for(let p of d.placements){let o=new 
T.Group;o.position.fromArray(p.transform.translation);(map.get(p.parentId)||root).add(o);map.set(p.id,o)}
const cam=new T.PerspectiveCamera(56,1.6,.08,1200);cam.position.fromArray(d.viewpoints[0].position);cam.lookAt(...d.vie
wpoints[0].target);cam.updateMatrixWorld();
const pix=v=>{let p=v.clone().project(cam);return [Math.round(720+720*p.x),Math.round(450-450*p.y)]}
function measure(name){sim.applyToNodeMap(map);root.updateMatrixWorld(true);const a=[2,4,6,8,10,0].map((i,j)=>new T.Vec
tor3(i===2?-.05:i?.002:0,[.2,.25,.3,.25,.2,.26][j],i?-.049:0).applyMatrix4(map.get(d.handSegments[i].placementId).matri
xWorld)); console.log(name,'gap',a[0].distanceTo(a[1]),'tips,palm,mid',a.concat([a[0].clone().lerp(a[1],.5)]).map(v=>[.
..v.toArray().map(x=>+x.toFixed(4)),...pix(v)]));}

const b=fs.readFileSync('exhibits/hand/original/scene.glb'),g=JSON.parse(b.toString('utf8',20,20+b.readUInt32LE(12)));
console.log(g.nodes.slice(0,6))
'@ | node --input-type=module; Find-SourceLines "'$m '"'clearGroup\\(|\\.dispose\\(\\)|setEdition\\(' | Select-Object 
-First 18; Read-Section "'$q 672 701; Get-Content player/index.html |Select-Object -Skip 78 -First 26; Get-Content 
player/src/ui/hud.js | Select-Object -Skip 139 -First 22; Get-Content exhibits/castle/scene/scene.json -TotalCount 44' 
in D:\zippieland
 succeeded in 276ms:
[
  {
    name: 'handsm_mount',
    translation: [ 0, 0.55, 0 ],
    rotation: [ 0, 0, 0, 1 ],
    scale: [ 1, 1, 1 ],
    extras: { placementId: 'handsm_mount', role: 'mount' },
    children: [ 1 ]
  },
  {
    name: 'handsm.palm',
    translation: [ 0, -0.196, 0 ],
    rotation: [ 0, 0, 0, 1 ],
    scale: [ 1, 1, 1 ],
    extras: {
      placementId: 'handsm.palm',
      segnum: 0,
      role: 'palm',
      plgFile: 'palm.plg'
    },
    children: [ 2, 3, 7, 11, 15, 19 ]
  },
  {
    name: 'handsm.palm::mesh',
    mesh: 0,
    extras: {
      placementId: 'handsm.palm',
      segnum: 0,
      role: 'palm',
      plgFile: 'PALM.PLG'
    }
  },
  {
    name: 'handsm.palm.thumb',
    translation: [ -0.256, 0, 0.048 ],
    rotation: [ 0, -0.2588190451025208, 0, 0.9659258262890684 ],
    scale: [ 1, 1, 1 ],
    extras: {
      placementId: 'handsm.palm.thumb',
      segnum: 1,
      role: 'thumb_proximal',
      plgFile: 'thumb.plg'
    },
    children: [ 4, 5 ]
  },
  {
    name: 'handsm.palm.thumb::mesh',
    mesh: 1,
    extras: {
      placementId: 'handsm.palm.thumb',
      segnum: 1,
      role: 'thumb_proximal',
      plgFile: 'THUMB.PLG'
    }
  },
  {
    name: 'handsm.palm.thumb.thumb_distal',
    translation: [ -0.16, 0.256, 0 ],
    rotation: [ 0, -0.7071067811865475, 0, 0.7071067811865476 ],
    scale: [ 1, 1, 1 ],
    extras: {
      placementId: 'handsm.palm.thumb.thumb_distal',
      segnum: 2,
      role: 'thumb_distal',
      plgFile: 'thtip.plg'
    },
    children: [ 6 ]
  }
]
372 onSetEdition: (ed) => setEdition(ed, false),
373 onToggleSplit: () => setEdition(state.edition, !state.splitActive),
394 onToggleEdition: () => setEdition(state.edition === 'original' ? 'enhanced' : 'original', false),
395 onToggleSplit: () => setEdition(state.edition, !state.splitActive),
401 function clearGroup(g) {
511 clearGroup(state.origLightsGroup);
512 clearGroup(state.enhLightsGroup);
736 function setEdition(mode, splitActive = false) {
825 clearGroup(exhibitStage);
826 clearGroup(state.highlightGroup);
842 state.bound.dispose();
2051 pGeo.dispose();
2795 sf.sharedSphereGeo.dispose();
2799 sf.sharedContourGeo.dispose();
2803 sf.sharedStemGeo.dispose();
3159 km.sharedPrismGeo.dispose();
3163 km.sharedEdgeGeo.dispose();
3499 if (o.geometry && !o.isSprite) o.geometry.dispose();
            assertions["slab_light_memory_proven"] = bool(
                sl_orig_rejected is False
                and sl_split_rejected is False
                and sl_tl_rejected is False
                and sl_xray_rejected is False
                and sl_green and sl_green.get("phase") == "sweep" and 'slab_green' in sl_green.get("arrivedIds", [])
                and sl_gather and sl_gather.get("phase") == "gather" and sl_gather.get("arrivedIds") == 
expected_slab_order
                and sl_unity and sl_unity.get("phase") == "unity"
                and sl_unity.get("arrivedIds") == expected_slab_order
                and sl_unity.get("uniqueArrivals") == 7
                and sl_unity.get("emissiveReactionCount") == 3
                and sl_unity.get("transparentReactionCount") == 3
                and sl_unity.get("returnFilamentCount") == 7
                and sl_unity.get("unityVisible") is True
                and sl_unity.get("headlightOn") is True
                and sl_unity.get("origUntouched") is True
                and sl_done and sl_done.get("phase") == "idle"
                and sl_done.get("memoriesCompleted", 0) >= 1
                and sl_done.get("geometryCount") == 0
                and sl_done.get("textureCount") == 0
                and sl_mid_phase == "sweep"
                and sl_cancelled and sl_cancelled.get("phase") == "idle"
                and sl_cancelled.get("geometryCount") == 0
                and sl_stress and sl_stress.get("geometryCount") == 0
                and sl_stress.get("textureCount") == 0
                and sl_stress.get("origUntouched") is True
                and sl_hl_off is False
                and sl_hl_on is True
                and slabs_vr_right <= 1438
            )
      <nav id="hud-dock">
        <div class="dock-group">
          <button id="btn-hub" class="dock-btn active" title="Return to Festival Hub (H)">Hub</button>
        </div>

        <div id="edition-controls" class="dock-group hidden">
          <button id="btn-original" class="dock-btn" data-edition="original" title="1990s Source-Faithful 
(E)">Original</button>
          <button id="btn-enhanced" class="dock-btn" data-edition="enhanced" title="Procedural PBR / Lighting / Shader 
Preview ??" Same Source Geometry (E)">Enhanced-Lite</button>
          <button id="btn-split" class="dock-btn" title="Archaeologist's Split-View Clip-Plane Lens (L)">Split 
Lens</button>
          <input id="split-slider" type="range" min="0.08" max="0.92" step="0.005" value="0.5" class="hidden" 
aria-label="Split lens position" />
        </div>

        <div id="viewpoint-controls" class="dock-group hidden"></div>

        <div id="exhibit-action-controls" class="dock-group hidden"></div>

        <div id="archaeology-controls" class="dock-group hidden">
          <button id="btn-xray" class="dock-btn" title="X-Ray Polygon Archaeology Wireframe (X)">X-Ray</button>
          <button id="btn-crt" class="dock-btn" title="1995 VGA CRT Scanline Lens (V)">CRT</button>
        </div>

        <div class="dock-group">
          <button id="btn-audio" class="dock-btn" title="Toggle Audio (M)">Audio Off</button>
          <button id="btn-vr" class="dock-btn dock-btn-vr" title="Enter WebXR VR">Enter VR</button>
        </div>
      </nav>
  }

  updateEditionUI(edition, splitActive, splitRatio = 0.5) {
    this.elBtnOrig.classList.toggle('active', !splitActive && edition === 'original');
    this.elBtnEnh.classList.toggle('active', !splitActive && edition === 'enhanced');
    this.elBtnSplit.classList.toggle('active', splitActive);
    this.elSplitSlider.classList.toggle('hidden', !splitActive);
    this.elSplitSlider.value = String(splitRatio);
    this.elSplitBar.classList.toggle('hidden', !splitActive);
    this.elSplitBar.style.left = `${(splitRatio * 100).toFixed(2)}%`;

    if (splitActive) {
      this.elBadge.className = 'badge badge-split';
      this.elBadge.textContent = 'SPLIT LENS A? Original | Enhanced-Lite (Same Source Geometry)';
    } else if (edition === 'original') {
      this.elBadge.className = 'badge badge-original';
      this.elBadge.textContent = 'ORIGINAL A? 1990s Source-Faithful Geometry & Palette';
    } else {
      this.elBadge.className = 'badge badge-enhanced';
      this.elBadge.textContent = 'ENHANCED-LITE A? Procedural PBR / Lighting / Shader Preview (Same Source Geometry)';
    }
  }
{
  "schemaVersion": "1.0.0",
  "exhibitId": "castle",
  "format": "vrml2",
  "coordinateBasis": {
    "source": "right-handed, Y-up, +Z out of screen, meters (VRML 2.0)",
    "canonical": "right-handed, Y-up, +Z out of screen, meters"
  },
  "viewpoints": [
    {
      "id": "entry",
      "label": "Hero Citadel",
      "position": [
        0,
        62,
        145
      ],
      "target": [
        0,
        96,
        -200
      ]
    },
    {
      "id": "vrml1997",
      "label": "1997 Entry View",
      "position": [
        0,
        4,
        10
      ],
      "target": [
        0,
        78,
        -200
      ]
    },
    {
      "id": "towers",
      "label": "Spire Overview",
      "position": [
        140,
        130,
        -65

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
import * as T from './player/node_modules/three/build/three.module.js';
import {VirtualHandSim} from './player/src/sim/hand-rig.js';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('exhibits/hand/scene/scene.json')),sim=new VirtualHandSim(d), map=new Map,root=new 
T.Group;root.position.y=.55;
for(let p of d.placements){let o=new 
T.Group;o.position.fromArray(p.transform.translation);(map.get(p.parentId)||root).add(o);map.set(p.id,o)}
const cam=new T.PerspectiveCamera(56,1.6,.08,1200);cam.position.fromArray(d.viewpoints[0].position);cam.lookAt(...d.vie
wpoints[0].target);cam.updateMatrixWorld();
const pix=v=>{let p=v.clone().project(cam);return [Math.round(720+720*p.x),Math.round(450-450*p.y)]}
function measure(name){sim.applyToNodeMap(map);root.updateMatrixWorld(true);const a=[2,4,6,8,10,0].map((i,j)=>new T.Vec
tor3(i===2?-.05:i?.002:0,[.2,.25,.3,.25,.2,.26][j],i?-.049:0).applyMatrix4(map.get(d.handSegments[i].placementId).matri
xWorld)); console.log(name,'gap',a[0].distanceTo(a[1]),'tips,palm,mid',a.concat([a[0].clone().lerp(a[1],.5)]).map(v=>[.
..v.toArray().map(x=>+x.toFixed(4)),...pix(v)]));}
sim.setPose(\"pinch\");sim.step(10);
function pose(a,b,c,d){[[0,0,0],a,b,c,d].forEach((r,i)=>sim.segments[i].curDeg=r);measure(\"test\")}
pose([-32,8,0],[-10,15,-10],[-10,0,36],[-95,0,-6])
pose([-30,5,3],[-30,10,-8],[-18,0,35],[-105,0,0])
pose([-28,5,5],[-20,15,-6],[-8,0,35],[-95,0,0])
'@ | node --input-type=module; Get-Content player/src/main.js |Select-Object -Skip 400 -First 6; Select-String -Path 
player/src/style.css -Pattern 'slider' -Context 0,4; git status --short" in D:\zippieland
 succeeded in 265ms:
test gap 0.33300255495002 tips,palm,mid [
  [ -0.4577, 0.7585, 0.256, 526, 496 ],
  [ -0.347, 1.0618, 0.3374, 563, 368 ],
  [ -0.066, 1.456, 0.1765, 691, 204 ],
  [ 0.07, 1.3955, 0.2122, 748, 227 ],
  [ 0.21, 1.2419, 0.1996, 806, 293 ],
  [ 0, 0.614, 0, 720, 538 ],
  [ -0.4023, 0.9101, 0.2967, 544, 434 ]
]
test gap 0.3056399796551175 tips,palm,mid [
  [ -0.4943, 0.7137, 0.2998, 506, 517 ],
  [ -0.3386, 0.9722, 0.3485, 566, 407 ],
  [ -0.066, 1.456, 0.1765, 691, 204 ],
  [ 0.07, 1.3955, 0.2122, 748, 227 ],
  [ 0.21, 1.2419, 0.1996, 806, 293 ],
  [ 0, 0.614, 0, 720, 538 ],
  [ -0.4165, 0.843, 0.3242, 536, 463 ]
]
test gap 0.35881577309840196 tips,palm,mid [
  [ -0.5083, 0.7404, 0.2498, 506, 503 ],
  [ -0.3641, 1.059, 0.3304, 556, 369 ],
  [ -0.066, 1.456, 0.1765, 691, 204 ],
  [ 0.07, 1.3955, 0.2122, 748, 227 ],
  [ 0.21, 1.2419, 0.1996, 806, 293 ],
  [ 0, 0.614, 0, 720, 538 ],
  [ -0.4362, 0.8997, 0.2901, 530, 438 ]
]
function clearGroup(g) {
  while (g.children.length > 0) g.remove(g.children[0]);
}

// Single source of truth for Original-mode background & exposure across ALL 13 exhibits!
function getOriginalExhibitEnv(exhibitId, bound) {

> player\src\style.css:543:#split-slider {
  player\src\style.css:544:  width: 90px;
  player\src\style.css:545:  accent-color: var(--cyan);
  player\src\style.css:546:  cursor: pointer;
  player\src\style.css:547:}



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
import * as T from './player/node_modules/three/build/three.module.js';
import {VirtualHandSim} from './player/src/sim/hand-rig.js';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('exhibits/hand/scene/scene.json')),sim=new VirtualHandSim(d), map=new Map,root=new 
T.Group;root.position.y=.55;
for(let p of d.placements){let o=new 
T.Group;o.position.fromArray(p.transform.translation);(map.get(p.parentId)||root).add(o);map.set(p.id,o)}
const cam=new T.PerspectiveCamera(56,1.6,.08,1200);cam.position.fromArray(d.viewpoints[0].position);cam.lookAt(...d.vie
wpoints[0].target);cam.updateMatrixWorld();
const pix=v=>{let p=v.clone().project(cam);return [Math.round(720+720*p.x),Math.round(450-450*p.y)]}
function measure(name){sim.applyToNodeMap(map);root.updateMatrixWorld(true);const a=[2,4,6,8,10,0].map((i,j)=>new T.Vec
tor3(i===2?-.05:i?.002:0,[.2,.25,.3,.25,.2,.26][j],i?-.049:0).applyMatrix4(map.get(d.handSegments[i].placementId).matri
xWorld)); console.log(name,'gap',a[0].distanceTo(a[1]),'tips,palm,mid',a.concat([a[0].clone().lerp(a[1],.5)]).map(v=>[.
..v.toArray().map(x=>+x.toFixed(4)),...pix(v)]));}
sim.setPose(\"pinch\");sim.step(10);
function pose(a,b,c,d){[[0,0,0],a,b,c,d].forEach((r,i)=>sim.segments[i].curDeg=r);measure(\"test\")}
pose([-30,5,-8],[-18,12,-5],[-20,16,18],[-90,0,0])
pose([-35,4,-4],[-12,12,-10],[-25,20,16],[-90,0,0])
pose([-33,4,-6],[-15,12,-6],[-25,22,15],[-90,0,0])
'@ | node --input-type=module" in D:\zippieland
 succeeded in 171ms:
test gap 0.2850165181057437 tips,palm,mid [
  [ -0.4059, 0.7715, 0.2875, 544, 492 ],
  [ -0.3858, 1.0505, 0.3421, 546, 373 ],
  [ -0.066, 1.456, 0.1765, 691, 204 ],
  [ 0.07, 1.3955, 0.2122, 748, 227 ],
  [ 0.21, 1.2419, 0.1996, 806, 293 ],
  [ 0, 0.614, 0, 720, 538 ],
  [ -0.3959, 0.911, 0.3148, 545, 434 ]
]
test gap 0.27665093921709677 tips,palm,mid [
  [ -0.4144, 0.7504, 0.3053, 539, 502 ],
  [ -0.402, 1.0236, 0.3472, 538, 384 ],
  [ -0.066, 1.456, 0.1765, 691, 204 ],
  [ 0.07, 1.3955, 0.2122, 748, 227 ],
  [ 0.21, 1.2419, 0.1996, 806, 293 ],
  [ 0, 0.614, 0, 720, 538 ],
  [ -0.4082, 0.887, 0.3262, 539, 444 ]
]
test gap 0.26875254835688095 tips,palm,mid [
  [ -0.4136, 0.7595, 0.3002, 540, 498 ],
  [ -0.4079, 1.0248, 0.3426, 536, 384 ],
  [ -0.066, 1.456, 0.1765, 691, 204 ],
  [ 0.07, 1.3955, 0.2122, 748, 227 ],
  [ 0.21, 1.2419, 0.1996, 806, 293 ],
  [ 0, 0.614, 0, 720, 538 ],
  [ -0.4107, 0.8922, 0.3214, 538, 442 ]
]

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function Find-SourceLines($file,$pattern){ 
Select-String -Path $file -Pattern $pattern | ForEach-Object { "$($_.LineNumber) $($_.Line.Trim())" } }
function Read-Section($file,$start,$end){(Get-Content -Encoding utf8 $file)[($start-1)..($end-1)]}
$m='"'player/src/main.js';"'$b='"'player/src/visuals/edition-binder.js';"'$q='"'tools/qa/capture_screenshots.py';"'$h='
"'player/src/ui/hud.js';"'$c='"'player/src/style.css'
Find-SourceLines "'$m '"'Lens \\(O\\)|time-lens|btn-lens'; Read-Section "'$m 734 790; Read-Section $m 5558 5589; 
Read-Section $q 579 594; Get-Content player/node_modules/three/src/extras/core/Curve.js | Select-String 
'"'getUtoTmapping|getLengths\\(|arcLengthDivisions' ; Get-Content -Raw 
exhibits/slabs/scene/scene.json|ConvertFrom-Json |Select-Object -ExpandProperty slabs|Format-Table id,translation; 
Get-Content exhibits/castle/scene/scene.json |Select-Object -Skip 44 -First 25" in D:\zippieland
 succeeded in 326ms:
767 const tlBtn = document.getElementById('btn-time-lens');
1412 id: 'btn-time-lens',
1413 label: 'Lens (O)',
4748 // Sprint 32: "The Whale's Looking Glass" - iridescent floating 1995 Time-Lens bubble! (Enhanced SCUBA only, 0 
cr!)
5575 const btn = document.getElementById('btn-time-lens');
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
  const tlBtn = document.getElementById('btn-time-lens');
  if (tlBtn) tlBtn.classList.remove('active');
  state.edition = mode;
  state.splitActive = Boolean(splitActive);
  state.bound.setEditionMode(state.edition, state.splitActive);
  syncLightingAndBg();
  hud.updateEditionUI(state.edition, state.splitActive, state.splitRatio);
  updateAudioRouting();
  state.lastToggleElapsedMs = performance.now() - t0;
  if (state.inspectorOpen) refreshInspector();
}

function toggleAudio() {
  state.audioEnabled = !state.audioEnabled;
  hud.updateAudioButton(state.audioEnabled);
  updateAudioRouting();
  if (state.audioEnabled) {
    hud.showToast(
      state.exhibitId === 'keyboard'
        ? 'Audio On - untouched 1998 tone1.wav (6 kHz mono)'
        : state.exhibitId === 'scuba'
        ? 'Audio On - gentle underwater ambience (NEW, Enhanced-Lite only)'
        : 'Audio On'
    );
      gl_FragColor = vec4(col, alpha);
    }
  `,
});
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
  }
  const btn = document.getElementById('btn-time-lens');
  if (btn) btn.classList.toggle('active', state.timeLensActive);
  xrRig.setTimeLensVisible(state.timeLensActive);
  state.bound?.setEditionMode(state.edition, state.splitActive);
  syncLightingAndBg();
  if (state.timeLensActive) {
    xrRig.pulseHaptic('left', 0.35, 45);
    const era = state.bound?.manifest?.era || '1990s';
    hud.showToast(`Time Lens (${era}) active - sweep to peel back to the original!`);
  } else {
    hud.hideToast?.();
  }
}

function applySquisherToVisuals() {
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('ogre_gallery', { edition: 'enhanced', viewpoint: 
0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'ogre_gallery' && 
window.__ZIPPIELAND__.getState().vmTicks > 0")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.0)")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "11_ogre_gallery.png"))
            print("Captured 11_ogre_gallery.png")

            # 12. 1992 Virtual Hand (HANDSM.FIG, Dave Stampe) in live interactive pinch pose!
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'hand'")
            page.evaluate("() => { window.__ZIPPIELAND__.setHandPose('peace'); window.__ZIPPIELAND__.stepSim(1.2); }")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "12_virtual_hand_1992.png"))
            print("Captured 12_virtual_hand_1992.png")

            # 13. 1996 Slab World (slabs.wrl, David R. Nadeau - diffuse/emissive/transparency regression!)

		this.arcLengthDivisions = 200;
		const t = this.getUtoTmapping( u );
		const lengths = this.getLengths();
	 * @param {number} [divisions=this.arcLengthDivisions] - The number of divisions.
	getLengths( divisions = this.arcLengthDivisions ) {
		this.getLengths();
	getUtoTmapping( u, distance = null ) {
		const arcLengths = this.getLengths();
		const t = this.getUtoTmapping( u );
		this.arcLengthDivisions = source.arcLengthDivisions;
		data.arcLengthDivisions = this.arcLengthDivisions;
		this.arcLengthDivisions = json.arcLengthDivisions;



id           translation  
--           -----------  
slab_white   {0, 2, 4}    
slab_red     {0, 2, 0}    
slab_green   {-3, 2, 2}   
slab_blue    {4, 2, -2}   
slab_yellow  {4.5, 2, 3}  
slab_cyan    {-3.5, 2, -5}
slab_magenta {2, 2, -6}   


      ],
      "target": [
        0,
        78,
        -200
      ]
    }
  ],
  "diagnostics": []
}

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
import * as T from './player/node_modules/three/build/three.module.js';
const pts=[new T.Vector3(-.9,4.35,5.4)],xs=[0,.88,-2.25,3.28,4.95,-4.28,2],zs=[4,0,2,-2,3,-5,-6];
xs.forEach((x,i)=>{if(i>0)pts.push(new T.Vector3((x+xs[i-1])/2,4.82+(i%2)*.35,(zs[i-1]+zs[i])/2+.35));pts.push(new 
T.Vector3(x,3.75,zs[i]+.18))})
let path=new T.CatmullRomCurve3(pts);path.arcLengthDivisions=1300;let L=path.getLengths();
for(let i=1;i<=13;i+=2){let u=L[100*i]/L.at(-1);console.log(i,u,path.getPointAt(u).distanceTo(pts[i]),\"old miss 
m\",path.getPointAt((i-1)/14).distanceTo(pts[i]))}
console.log('len',L.at(-1))
'@ | node --input-type=module; Get-Content player/src/main.js |Select-Object -Skip 1408 -First 13; Get-Content 
player/src/main.js |Select-Object -Skip 6378 -First 45" in D:\zippieland
 succeeded in 219ms:
1 0.03762009123188635 0 old miss m 1.6304600577751058
3 0.15362949961122124 0 old miss m 0.45937851602943647
5 0.2532155197168731 1.88411095042053e-15 old miss m 1.427705288864169
7 0.4240216596050726 0 old miss m 0.19723013199214395
9 0.5566225872885897 4.39625888431457e-15 old miss m 0.6304745800673542
11 0.8450278801609808 0 old miss m 5.6708008744443985
13 1 6.280369834735101e-16 old miss m 5.923562132439785
len 44.06415594928022

  // Always expose the signature 1992 Handheld Time Lens on every exhibit!
  actionButtons.push({
    id: 'btn-time-lens',
    label: 'Lens (O)',
    onClick: () => setTimeLens(!state.timeLensActive),
  });

  // Persistent Discovery Passport across worlds (Astra Sprint E Idea #1 foundation!)
  state.discoveredWorlds.add(exhibitId);
  savePassport();

  bound.setEditionMode(state.edition, state.splitActive);
    }
    // Update 3D spatial HRTF listener + moving emitter positions
    if (state.audioEnabled) {
      spatialAudio.updateListener(camera);
      if (state.exhibitId === 'scuba' && state.bound) {
        const whaleP = state.bound.sceneData.placements.find((p) => p.plgFile?.toUpperCase().includes('WHALE'));
        const wNode = whaleP ? state.bound.enhNodes.get(whaleP.id) : null;
        if (wNode) {
          const wp = new THREE.Vector3();
          wNode.getWorldPosition(wp);
          spatialAudio.setEmitterPosition('whale', wp.x, wp.y, wp.z);
        }
      } else if (state.exhibitId === 'car' && state.bound) {
        const frameP = state.bound.sceneData.placements.find((p) => p.alias === 'frame');
        const fNode = frameP ? state.bound.enhNodes.get(frameP.id) : null;
        if (fNode) {
          const fp = new THREE.Vector3();
          fNode.getWorldPosition(fp);
          spatialAudio.setEmitterPosition('car', fp.x, fp.y, fp.z);
        }
      }
    }
    if (state.exhibitId === 'figures' && state.selectedBoneChain.length > 0) {
      updateBoneChainVisuals();
    }
    if (state.exhibitId === 'figures') {
      applyDragonPuppets(dt);
    }
    if (state.exhibitId === 'car') {
      stepCarWind(dt);
    }
    if (state.exhibitId === 'monolith') {
      stepMonolithBlink(dt);
    }
    // Gentle opt-in vignetted CURRENT.WLD ride drift (keeps user head pose free!)
    if (state.currentRideActive && state.exhibitId === 'scuba') {
      const a = state.simTime * 0.14;
      camera.position.x = 76 + Math.cos(a) * 68;
      camera.position.z = Math.sin(a) * 58;
      camera.position.y = 14 + Math.sin(a * 1.7) * 10;
      controls.target.set(76, 6, 0);
    }

    state.bound.updateFx(dt, state.simTime);
    if (state.splitActive) {

codex
The Enhanced-only pose puts the tips about 119 pixels apart in Front Palm, enough for a roughly 95-pixel universe. I 
also reproduced the Slab timing error. At their reaction times, the spark misses Cyan by 5.67 m and Magenta by 5.92 m. 
I verified a curve lookup that lands on all seven contacts.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
import * as T from './player/node_modules/three/build/three.module.js';
import {VirtualHandSim} from './player/src/sim/hand-rig.js';
import fs from 'node:fs';
const d=JSON.parse(fs.readFileSync('exhibits/hand/scene/scene.json')),sim=new VirtualHandSim(d), map=new Map,root=new 
T.Group;root.position.y=.55;
for(let p of d.placements){let o=new 
T.Group;o.position.fromArray(p.transform.translation);(map.get(p.parentId)||root).add(o);map.set(p.id,o)}
const cam=new T.PerspectiveCamera(56,1.6,.08,1200);cam.position.fromArray(d.viewpoints[0].position);cam.lookAt(...d.vie
wpoints[0].target);cam.updateMatrixWorld();
const pix=v=>{let p=v.clone().project(cam);return [Math.round(720+720*p.x),Math.round(450-450*p.y)]}
function measure(name){sim.applyToNodeMap(map);root.updateMatrixWorld(true);const a=[2,4,6,8,10,0].map((i,j)=>new T.Vec
tor3(i===2?-.05:i?.002:0,[.2,.25,.3,.25,.2,.26][j],i?-.049:0).applyMatrix4(map.get(d.handSegments[i].placementId).matri
xWorld)); console.log(name,'gap',a[0].distanceTo(a[1]),'tips,palm,mid',a.concat([a[0].clone().lerp(a[1],.5)]).map(v=>[.
..v.toArray().map(x=>+x.toFixed(4)),...pix(v)]));}

for(let i=0;i<6;i++){let a=i*Math.PI/3;let v=new 
T.Vector3(.78*Math.cos(a),.614+.49+.39*Math.sin(a),.25+.05*Math.sin(a));console.log(i,pix(v))}
'@ | node --input-type=module; Get-Content player/src/main.js |Select-String -Pattern 
'setTimeLens:|setXRay:|state.simTime|__ZIPPIELAND__ =' |Select-Object -Last 17; git status --short" in D:\zippieland
 succeeded in 284ms:
0 [ 1052, 350 ]
1 [ 890, 199 ]
2 [ 546, 200 ]
3 [ 389, 351 ]
4 [ 558, 490 ]
5 [ 879, 491 ]

        const bz = lg.worldPos.z + Math.cos(state.simTime * 1.9 + i * 2.3) * (lg.worldRadius * 0.95);
    ['simTime', `${state.simTime.toFixed(2)} s`],
  state.simTime += dt;
    state.hub.update(dt, state.simTime, activeCam);
    state.gapChamber.update(dt, state.simTime, renderer.xr.isPresenting ? renderer.xr.getCamera() : camera, 
ctrlPositions);
      const a = state.simTime * 0.14;
    state.bound.updateFx(dt, state.simTime);
    timeLensMat.uniforms.uTime.value = state.simTime;
window.__ZIPPIELAND__ = {
    simTime: state.simTime,
      state.simTime += d;
      if (state.mode === 'hub' && state.hub) state.hub.update(d, state.simTime, camera);
      if (state.mode === 'gap' && state.gapChamber) state.gapChamber.update(d, state.simTime, camera);
      state.bound?.updateFx(d, state.simTime);
  setXRay: (v) => setXRay(v),
    state.gapChamber?.update(0.05, state.simTime, camera, [new THREE.Vector3(x, y, z)]);
  setTimeLens: (active, x = 0.5, y = 0.5, r = 0.24) => {



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path player/src/main.js 
-Pattern 'setTimeLens: \\(' -Context 0,13; Get-Content player/src/visuals/edition-binder.js|Select-Object -Skip 1400 
-First 39; Get-Content player/src/main.js | Select-Object -Skip 480 -First 12" in D:\zippieland
 succeeded in 174ms:

> player\src\main.js:7066:  setTimeLens: (active, x = 0.5, y = 0.5, r = 0.24) => {
  player\src\main.js:7067:    state.timeLensPos = { x, y };
  player\src\main.js:7068:    state.timeLensRadius = r;
  player\src\main.js:7069:    setTimeLens(active);
  player\src\main.js:7070:  },
  player\src\main.js:7071:  setCastleMood: (idx) => applyCastleMood(idx),
  player\src\main.js:7072:  getScubaMotionSample: () => {
  player\src\main.js:7073:    if (!state.bound || state.exhibitId !== 'scuba') return null;
  player\src\main.js:7074:    const whaleP = state.bound.sceneData.placements.find((p) => 
p.plgFile?.toUpperCase().includes('WHALE'));
  player\src\main.js:7075:    const wheelP = state.bound.sceneData.placements.find((p) => 
p.plgFile?.toUpperCase().includes('WHEEL'));
  player\src\main.js:7076:    const sailP = state.bound.sceneData.placements.find((p) => 
p.plgFile?.toUpperCase().includes('SAIL.PLG'));
  player\src\main.js:7077:    const wObj = whaleP ? state.bound.enhNodes.get(whaleP.id) : null;
  player\src\main.js:7078:    const whObj = wheelP ? state.bound.enhNodes.get(wheelP.id) : null;
  player\src\main.js:7079:    const wp = new THREE.Vector3();
      for (const u of fxRefs.monolithDissolveUniforms.values()) u.uTime.value = time;
      for (const m of fxRefs.animatedShaderMats) m.uniforms.uTime.value = time;
      if (lightShafts) {
        for (const m of lightShafts.materials) m.uniforms.uTime.value = time;
      }
      if (microBubbles) microBubbles.update(dt, time);
    },
    dispose() {
      envMap.dispose();
    },
  };
}
    renderer.toneMappingExposure = showEnhEnv ? 1.15 : origEnv.exposure;
  } else if (id === 'hand') {
    scene.background = new THREE.Color(showEnhEnv ? '#090e1f' : origEnv.bgHex);
    scene.fog = null;
    renderer.toneMappingExposure = showEnhEnv ? 1.15 : origEnv.exposure;
  } else if (id === 'slabs') {
    scene.background = new THREE.Color(showEnhEnv ? '#090c14' : origEnv.bgHex);
    scene.fog = null;
    renderer.toneMappingExposure = showEnhEnv ? 1.18 : origEnv.exposure;
  } else if (id === 'castle') {
    const mood = CASTLE_MOODS[state.castleMoodIdx] || CASTLE_MOODS[0];
    scene.background = new THREE.Color(showEnhEnv ? mood.fog : origEnv.bgHex);



codex
# Sprint 40 - 1992 Virtual Hand
## "The First Touch"

**Astra design recommendation  0 Meshy credits  Zero AI meshes  Enhanced-only**

The emotional premise is simple. In 1992, a polygon hand reached into virtual reality for the first time. Thirty-four 
years later, it holds the entire museum.

The defining image should be **Dave Stampe's original hand with a miniature universe suspended between two fingertips, 
moments before it releases Zippieland into existence.**

I've inspected the requested source files, the actual `scene.glb` geometry, existing screenshots, and the Playwright 
capture harness on `feat/overnight-webxr-vertical-slice`.

## 1. Verified implementation findings

Four details materially affect the design.

| Finding | Implementation consequence |
|---|---|
| `visuals/edition-binder.js` creates a 0.34 m cylinder centered at y = 0.17 | Plinth top is **0.340 m**, calibration 
ring is **0.345 m**. |
| The GLB mount is at y = 0.55, with palm translation -0.196 | Palm pivot is **0.354 m**. Open-palm geometry center is 
**0.614 m**. |
| The existing `pinch` pose produces a measured 0.860 m thumb-index gap | Use a specially calibrated Enhanced-only 
pinch for the performance. |
| `applyXrHand()` exists but currently has no call in the main animation loop | Wire real XR frames into the new 
interaction explicitly. |

The current animation loop also applies the same `VirtualHandSim` to Original, Enhanced and X-Ray. Calling 
`state.handSim.setPose('pinch')` during the performance would therefore violate edition isolation.

### Architectural decision

Create `player/src/visuals/first-touch.js`, with orchestration in `main.js`.

Use a **second, temporary `VirtualHandSim`** exclusively for the Enhanced performance. The existing simulation 
continues uninterrupted.

```js
state.handSim.step(dt);
state.handSim.applyToNodeMap(bound.origNodes);
state.handSim.applyToNodeMap(bound.xrayNodes);

if (firstTouch.phase !== 'idle') {
  stepFirstTouch(dt, xrFrame);
  firstTouch.sim.applyToNodeMap(bound.enhNodes);
  bound.enhancedRoot.updateWorldMatrix(true, true);
  updateFirstTouchVisuals();
} else {
  state.handSim.applyToNodeMap(bound.enhNodes);
}
```

Initialize the temporary simulation from the displayed pose, including current segment angles and animation time. 
Blend back toward the continuously running original simulation during the final fade.

All new renderables belong to exactly one hierarchy.

```text
enhancedExtrasGroup
??? FirstTouchRoot
    ??? FingertipTrails
    ??? PinchUniverse
    ??? PalmConstellation
    ??? HandEcho
```

No GLB modifications, source material edits, global bloom, new lights, or changes to archival geometry.

---

## 2. Exact choreography - 11.2 seconds

Trigger with **G**, **Touch (G)**, or a tracked XR pinch. Desktop automatically performs every gesture after 
activation.

A second G or Touch cancels immediately.

| Time | Phase | Visual direction |
|---|---|---|
| 0.00-0.80 | `awakening` | Five fingertip lights awaken sequentially, thumb through pinky. A gentle wave begins. |
| 0.80-2.80 | `trails` | The hand sweeps through a graceful wave. Five colorful ribbons trace the real moving 
fingertips. Begin curling into the calibrated pinch at 1.85 s. |
| 2.80-5.00 | `pinch_universe` | A white seed ignites between thumb and index. Three orbit rings unfold around a 
rotating nested polyhedron. |
| 5.00-8.20 | `palm_constellation` | The hand opens. The universe expands into six miniature museum landmarks, 
settling into a luminous orbit around the palm. |
| 8.20-9.00 | `recollection` | The six landmarks contract into six points of light and flow into the hand. The 
previous orbit disappears. |
| 9.00-10.40 | `silhouette` | One cyan-white wireframe echo resolves around all eleven original hand segments. Hold 
the composition. |
| 10.40-11.20 | `fade` | Echo dissolves from fingertips toward wrist. Smoothly restore the visitor's underlying pose. |
| ?11.20 | `idle` | Dispose everything. Restore normal interaction. |

Use `smoothstep` or cubic ease-in-out throughout. No camera movement, screen flashes, forced viewpoint changes, or 
head movement in VR.

### A. Five luminous fingertip trails

The GLB contains multiple material primitives per distal segment. Compute a segment-local bounding box across **all 
its own mesh primitives**, excluding descendant placements.

I extracted these local bounds-derived tip offsets from the actual GLB.

| Segnum | Distal | Local tip XYZ, metres | Color |
|---|---|---|---|
| 2 | Thumb | `[-.050, .200, -.049]` | `#FFBE55` amber |
| 4 | Index | `[.002, .250, -.049]` | `#42F5FF` cyan |
| 6 | Middle | `[.002, .300, -.049]` | `#F5FAFF` white |
| 8 | Ring | `[.002, .250, -.049]` | `#B994FF` violet |
| 10 | Pinky | `[.002, .200, -.049]` | `#FF72BE` rose |

Derive these at build time using the segment-local Box3 center X/Z and maximum Y. Use the table as regression fixtures.

Resolve placement IDs through `sceneData.handSegments`. Each frame, after applying the Enhanced pose:

```js
tipWorld.copy(localTip).applyMatrix4(distal.matrixWorld);
tipLocal.copy(tipWorld);
fx.root.worldToLocal(tipLocal);
```

**Rendering specification**

- Five persistent dynamic `BufferGeometry` ribbons.
- 40 samples per finger, approximately 0.65 seconds of history.
- 0.009 m bright core with a 0.024 m translucent halo.
- Taper width and opacity quadratically toward the tail.
- Small 0.018 m luminous fingertip beads with shared procedural radial texture.
- `depthTest: true`, `depthWrite: false`, `toneMapped: false`.
- Additive blending for halos.
- No geometry allocation during ordinary frame updates.

Allow trails to decay naturally during the pinch hold. Bring them back briefly during opening. Remove them completely 
before the silhouette.

### B. Pinch universe - the first hero image

I tested this custom pose numerically using the repository's actual `VirtualHandSim`, Euler conventions and GLB 
transforms.

Keep the normal `POSES.pinch` untouched. Apply these overrides to the temporary performance simulation's target 
angles, retaining the existing pinch targets for the other fingers.

```js
const FIRST_TOUCH_PINCH = {
  palm:           [  0,  0,  0],
  thumb_proximal: [-30,  5, -8],
  thumb_distal:   [-18, 12, -5],
  index_proximal: [-20, 16, 18],
  index_distal:   [-90,  0,  0],
};
```

Measured settled Front Palm composition:

| Measurement | Result |
|---|---:|
| Thumb-index distance | 0.285 m |
| Universe midpoint | `[-0.396, 0.911, 0.315]` |
| Thumb projected position | `(544, 492)` |
| Index projected position | `(546, 373)` |
| Universe projected center | `(545, 434)` |

This creates a beautiful vertical pinch with approximately 119 pixels of separation at 1440x900.

Center the universe continuously between the **actual displayed tips**.

```js
center.copy(thumbWorld).lerp(indexWorld, 0.5);
radius = Math.min(0.114, thumbWorld.distanceTo(indexWorld) * 0.40);
```

Build the miniature universe procedurally.

- Brilliant white octahedral seed, radius 0.016 m.
- Cyan wireframe icosahedron, radius 0.045 m.
- Counter-rotating violet dodecahedron, radius 0.070 m.
- Three elliptical orbital rings with distinctly different inclinations.
- 24 deterministic star points around the outer 0.114 m orbit.
- One warm gold satellite travelling around the cyan equator.

Grow the seed over 0.22 seconds, unfold the polyhedra over 0.45 seconds, then ignite the stars.

The universe should occupy approximately **95 pixels in diameter** in Front Palm.

### C. Palm constellation - the signature image

At 5.00 seconds, drive the temporary simulation toward `open`. Move the universe toward the actual palm center while 
splitting its geometry into six independent landmarks.

Use recognizable line-art miniatures.

| Landmark | Procedural construction | Color |
|---|---|---|
| SCUBA whale | Tapered body outline, fins, forked flukes and eye | Cyan |
| Monolith | Tall rectangular prism with luminous inset rectangle | Violet |
| Slab prism | Triangular prism with three short spectral rays | White/gold |
| Stairway | Seven stepped wireframe boxes and door arch | Amber |
| Cyber keyboard | Slanted chassis, seven white keys, five raised black keys | Rose |
| Fairy-tale Castle | Gatehouse, twin cylindrical towers, conical roofs | Mint |

Give each a distinct silhouette at 60-90 pixels wide. Combine each landmark's edges into one `LineSegments` geometry 
where practical.

**Orbit geometry**

Use the open palm's geometry center as the anchor, with an elevated elliptical arrangement facing Front Palm.

```js
const a = i * Math.PI / 3 + (t - 6.6) * 0.16;

landmark.position.set(
  palm.x + 0.78 * Math.cos(a),
  palm.y + 0.49 + 0.39 * Math.sin(a),
  palm.z + 0.25 + 0.05 * Math.sin(a)
);
```

Ease from the universe midpoint into these destinations between 5.00 and 6.15 seconds.

At 6.60 seconds, my projection calculation gives these approximate landmark centers:

```text
              (546,200)       (890,199)

    (389,351)          HAND          (1052,350)

              (558,490)       (879,491)
```

This uses the negative space on both sides of the hand, keeps the wrist and pedestal readable, and avoids the existing 
header.

Connect adjacent miniatures with very thin, dim, dashed cyan arcs. Give each miniature a gentle local rotation and 
10-15 mm vertical breathing motion.

At 8.20 seconds, extinguish the arcs first. Then collapse the landmarks toward the palm.

### D. The 1992 silhouette

The finale should feel quieter than the constellation.

Read the eleven Enhanced segment meshes once when entering this phase. Copy their transformed geometry into new, 
independently owned buffers.

- Resolve each segment by `placementId`.
- Include its own primitive children only.
- Transform copied vertex positions into `FirstTouchRoot` coordinates.
- Weld coincident primitive boundaries before extracting edges.
- Generate one combined `EdgesGeometry` representation of all eleven segments.
- Expand the echo approximately 1.025x about the palm center.
- Use a white-cyan core and a subtle broader additive halo.
- Keep the physical hand fully visible underneath.

No miniature landmarks, orbit rings, spark clouds or lingering trails during the hold.

**The final image is the original polygon hand remembering its own shape.**

---

## 3. Interaction, WebXR and lifecycle

### Activation guard

Use the established Sprint 39 pattern.

```js
const eligible =
  state.mode === 'exhibit' &&
  state.exhibitId === 'hand' &&
  state.edition === 'enhanced' &&
  !state.splitActive &&
  !state.timeLensActive &&
  !state.xrayActive &&
  !!state.bound;
```

Cancel synchronously in `setEdition`, `setXRay`, `setTimeLens`, `clearExhibit`, and manual pose selection. Immediately 
reapply the underlying simulation to `enhNodes` on cancellation.

### Real Quest 3 interaction

Change the animation-loop signature to receive the XR frame.

```js
renderer.setAnimationLoop((timestamp, xrFrame) => {
  // existing simulation
});
```

Use `renderer.xr.getReferenceSpace()`, the active session's `inputSources`, and the existing `applyXrHand()` on the 
**temporary simulation only**.

Detect gestures from actual tracked joints, independently of the museum-scale rendered fingertip gap.

| Gesture | Threshold |
|---|---|
| Pinch | Thumb-tip to index-tip distance ? 0.025 m for 180 ms |
| Release | Distance ? 0.055 m |
| Open palm | Release plus at least three extended non-thumb fingers for 200 ms |
| Rearm | Open hand maintained for 350 ms |

A tracked pinch starts the performance and preserves the pinch universe until opening is recognized. Buffer an early 
opening gesture so a quick pinch-then-open still shows every beat.

If tracking disappears, smoothly finish using the desktop choreography. Require a fresh gesture before retriggering.

### Deterministic simulation

The existing `stepSim()` advances in chunks up to 0.1 seconds and applies hand transforms only after its loop. That is 
insufficient for reliable trail history.

Refactor the hand update into one shared helper called from both the animation loop and `stepSim()`.

During First Touch, substep at a maximum of **1/60 second**, applying transforms and sampling fingertips during every 
substep. Preserve other exhibits' current stepping behavior.

### Audio and HUD

Use the existing muted-safe `spatialAudio.playChime()`.

| Event | Sound |
|---|---|
| Fingertip awakening | C4, D4, E4, G4, A4 |
| Universe birth | C5 + G5 |
| Constellation release | Short ascending pentatonic shimmer |
| Silhouette | C4 + G4 + C5, softly decaying |

Fire each cue once on phase or threshold crossing. No looping oscillators. Respect Audio Off throughout.

One startup toast only:

> The First Touch - 1992 reaches across time. (G to cancel)

Hide it after 1.6 seconds or before the pinch reveal, whichever comes first. No banner over the three hero shots. 
Clear performance-owned UI on completion and cancellation.

### GPU ownership

Use three deduplicated registries.

```js
ownedGeos = new Set();
ownedMats = new Set();
ownedTexs = new Set();
```

One idempotent disposal function removes the root, disposes each owned resource once, clears histories and references, 
restores Enhanced pose ownership, and resets the button.

Never register source GLB geometries, source materials, shared Three.js sprite geometry, or binder-owned textures.

**Performance target:** fewer than 35 additional draw calls, no per-frame geometry construction, zero residual owned 
resources after completion.

---

## 4. Sprint 39 carryover - all three fixes

### Fix 39A - timed ribbon contact waypoints

The present ribbon uses normalized arc length, while reactions fire every 0.8 seconds. Those distances are unequal. 
The separate ignite calculation also resets progress at 0.4 seconds.

I reproduced the following errors against the existing curve.

| Contact | Time | Current spark miss |
|---|---:|---:|
| White | 0.4 s | 1.63 m |
| Cyan | 4.4 s | 5.67 m |
| Magenta | 5.2 s | 5.92 m |

In `buildSlabLightMemoryFx()`, retain the existing 14 control points. Contacts occur at waypoint indices 
`1,3,5,7,9,11,13`.

Before constructing the tubes:

```js
fullCurve.arcLengthDivisions = 1300;
const lengths = fullCurve.getLengths();
const total = lengths.at(-1);

sl.ribbonKeys = [
  { t: 0, u: 0 },
  ...SLAB_LIGHT_SPECS.map((sp, i) => ({
    t: 0.4 + i * 0.8,
    u: lengths[(2 * i + 1) * 100] / total,
  })),
];
```

In `stepSlabLightMemory()`, piecewise-interpolate `u` between adjacent timed keys. Clamp to 1 after 5.2 seconds.

Use that **identical `drawU`** for the ribbon core, halo draw ranges and `ribbonCurve.getPointAt(drawU, 
spark.position)`.

Remove the separate ignite progress branch entirely.

The calculated contact fractions are:

```text
White    0.037620
Red      0.153629
Green    0.253216
Blue     0.424022
Yellow   0.556623
Cyan     0.845028
Magenta  1.000000
```

I numerically verified all seven positions against the actual curve to floating-point precision. Derive these values 
at runtime.

Hold the spark at Magenta briefly, then dissolve it before gather.

### Fix 39B - earlier ribbon dissolve

Replace the existing `1 - gatherU * 0.86` calculation.

```js
const ribbonFade =
  1 - THREE.MathUtils.smoothstep(t, 5.85, 6.45);

const sparkFade =
  1 - THREE.MathUtils.smoothstep(t, 5.35, 5.95);
```

At 6.45 seconds, hide both ribbon meshes completely and zero their draw ranges.

Keep the existing filament growth window of 6.0-7.4 seconds.

**13c at 6.9 seconds must contain seven colored return filaments, the prism, and the established slab reactions. Zero 
white travelling ribbon.**

### Fix 39C - base-anchored unity beam

The current beam scales around its center while its Y position remains at full height. This creates the floating 
ignition gap.

Store `sl.shaftH = 2.45` at build time.

```js
const uShow = THREE.MathUtils.smoothstep(t, 7.4, 7.85);
const sy = Math.max(0.001, uShow);

for (const beam of [sl.unityShaft, sl.unityHalo]) {
  beam.scale.y = sy;
  beam.position.y =
    SLAB_PRISM_POS.y + sl.shaftH * sy * 0.5;
}

sl.unityShaft.material.opacity = uShow * fadeMul;
sl.unityHalo.material.opacity = uShow * 0.45 * fadeMul;
```

Both beam bases remain attached to **y = 5.5 m** throughout ignition.

---

## 5. Dock layout

The existing 1440x900 screenshot shows the dock spanning approximately x = 187-1253. There is sufficient room for one 
additional compact button.

Recommended order:

```text
Hub | Original Enhanced-Lite Split Lens |
Front Palm Profile Curl Finger Pivots |
Open Wave Pinch Peace Fist Touch (G) Lens (O) |
X-Ray CRT | Audio Off Enter VR
```

Use `id="btn-first-touch"`.

That ID deliberately avoids the existing `[id^="btn-hand-"]` pose-highlight selector.

- Preserve all three viewpoint labels and five pose buttons.
- Place Touch immediately before Lens.
- Keep the same button width while active.
- Highlight Touch in cyan during playback.
- Keep the visitor's selected underlying pose highlighted.
- Disable Touch outside the eligible edition.

If additional room is required, apply Hand-only horizontal padding of 6 px to action and viewpoint buttons. Leave the 
global dock CSS unchanged.

Assert both `btn-vr.right <= 1438` and `dock.scrollWidth <= dock.clientWidth + 1` at 1440 px, including Split with its 
slider visible.

---

## 6. Playwright QA - three new hero shots

Preserve **`12_virtual_hand_1992.png`** byte-for-byte. Its existing capture uses the peace pose despite the comment 
referring to pinch.

Add the First Touch sequence immediately following that baseline. Preserve the existing baseline artifact when running 
the new captures.

Use Front Palm, Enhanced, 1440x900, device scale 1.

| File | Time | Required composition |
|---|---:|---|
| `12b_hand_pinch_universe.png` | **3.85 s** | Calibrated pinch, luminous nested universe, five fingertip lights. |
| `12c_hand_palm_constellation.png` | **6.60 s** | Fully open palm, six distinct unobstructed miniature landmarks. |
| `12d_hand_1992_silhouette.png` | **9.65 s** | Single coherent eleven-segment luminous wireframe echo. |

Add a QA-only manual-clock option so ordinary animation frames cannot advance the performance between `stepSim()` and 
screenshot capture. Rendering must continue. Restore normal timing after capture.

Expose through `window.__ZIPPIELAND__`:

```js
triggerFirstTouch()
cancelFirstTouch()
getFirstTouchState()
```

### Required `first_touch_proven` assertions

Capture diagnostic snapshots under `assertions["first_touch_state"]`.

| Test | Pass condition |
|---|---|
| Edition guards | Original, Split, Time Lens and X-Ray all reject activation |
| Real keyboard input | Nonrepeating DOM G starts the sequence |
| Real dock input | Touch starts and cancels |
| Awakening | Five distinct resolved distal anchors |
| Trails at 1.65 s | Five populated moving trails, at least 20 samples each |
| Attachment | Maximum trail-head tip error ? 0.001 m |
| 12b | `phase == 'pinch_universe'`, three rings, two wireframe polyhedra, 24 stars |
| Pinch accuracy | Midpoint error ? 0.001 m, displayed gap 0.24-0.33 m |
| 12c | `phase == 'palm_constellation'`, six unique landmark IDs |
| Composition | All six projected bounds inside viewport, minimum center separation ? 100 px |
| 12d | `phase == 'silhouette'`, one echo containing exactly 11 unique segments |
| Visual hygiene | Zero visible landmarks, universe or trails in 12d |
| HUD hygiene | Toast hidden for all three screenshots |
| Isolation | Original and X-Ray transforms match an independently advanced baseline simulation |
| Completion | Idle by 11.3 s, completion counter increments exactly once |
| Restoration | Enhanced returns to underlying pose and rotation within 0.001 radians |
| GPU cleanup | Zero owned geometries, materials, textures and FX roots |
| Dock | Enter VR right edge ? 1438 px and no horizontal overflow |
| Audio Off | Zero new chime oscillator starts |
| Stress | Ten mixed completion/cancel cycles, no duplicate disposal or resource growth |

Include cancellation during the universe via Original, Split, Time Lens, X-Ray, pose selection, and exhibit exit. Each 
must synchronously remove the root before the next render.

Compare warmed-up `renderer.info.memory.geometries` and `.textures` after rendered cleanup frames. Record the 
ownership counts independently.

Add the final regression gate:

```python
if not assertions.get("first_touch_proven"):
    print(f"FAIL: Sprint 40 First Touch: "
          f"{assertions.get('first_touch_state')}")
    sys.exit(1)
```

### Slab carryover assertions

Extend `getSlabLightMemoryState()` and retain every existing Sprint 39 test.

| Check | Required result |
|---|---|
| Contact times | Spark within 0.01 m of each of the seven contacts at its scheduled time |
| 0.39 / 0.40 / 0.41 s | Ribbon progress monotonically increasing |
| Cyan at 4.4 s | Sixth ordered arrival, correct spark position, shadow reaction begins |
| Magenta at 5.2 s | Seventh ordered arrival, correct spark position, emission reaction begins |
| 13c at 6.9 s | Seven visible growing filaments, core/halo/spark opacity zero |
| 7.45 / 7.60 / 7.80 s | Both beam bases within 0.001 m of prism Y |
| 13d at 8.0 s | Full-height unity beam, existing reaction counts 3 emissive and 3 transparent |
| Completion | Existing disposal, cancellation, headlight and ten-cycle checks remain green |

Store a separate `slab_carryover_proven` boolean and require it alongside `slab_light_memory_proven`.

---

## 7. Sprint 41 seed - 1997 Fairy-tale Castle
### "The Kingdom Draws Itself"

**0 credits  Zero AI meshes  Enhanced-only**

The miniature castle released from the hand becomes the next full-scale experience.

David R. Nadeau's existing castle contains 34 meshes assembled from VRML primitives. Turn that construction history 
into the spectacle.

1. **Survey** - golden foundation lines trace the existing castle footprint.
2. **Masonry** - luminous horizontal courses rise around the actual walls.
3. **Coronation** - procedural light spirals climb the towers and ignite their conical roofs.
4. **Kingdom** - miniature flags unfurl, windows illuminate sequentially, and a glowing drawbridge outline reaches 
toward the visitor.
5. **Golden hour** - the construction lines dissolve into the existing castle mood.

Carry forward the earlier castle polish backlog with procedural tower contact shadows and richer meadow variation.

The signature screenshot should show a castle halfway between geometric blueprint and completed fairy-tale kingdom.

---

**Astra's priority:** make **12c** the Sprint 40 poster image, **12b** the technical interaction showcase, and **12d** 
the emotional closing frame.

The hand that once represented the future of virtual reality now holds its history.

*This is an implementation specification. I verified the geometry, pose calculations, projection and Slab curve 
mathematics locally. No repository files or screenshots were modified, no credits were spent, and runtime Playwright 
and physical Quest 3 validation remain implementation acceptance tests.*
tokens used
56,115
# Sprint 40 - 1992 Virtual Hand
## "The First Touch"

**Astra design recommendation  0 Meshy credits  Zero AI meshes  Enhanced-only**

The emotional premise is simple. In 1992, a polygon hand reached into virtual reality for the first time. Thirty-four 
years later, it holds the entire museum.

The defining image should be **Dave Stampe's original hand with a miniature universe suspended between two fingertips, 
moments before it releases Zippieland into existence.**

I've inspected the requested source files, the actual `scene.glb` geometry, existing screenshots, and the Playwright 
capture harness on `feat/overnight-webxr-vertical-slice`.

## 1. Verified implementation findings

Four details materially affect the design.

| Finding | Implementation consequence |
|---|---|
| `visuals/edition-binder.js` creates a 0.34 m cylinder centered at y = 0.17 | Plinth top is **0.340 m**, calibration 
ring is **0.345 m**. |
| The GLB mount is at y = 0.55, with palm translation -0.196 | Palm pivot is **0.354 m**. Open-palm geometry center is 
**0.614 m**. |
| The existing `pinch` pose produces a measured 0.860 m thumb-index gap | Use a specially calibrated Enhanced-only 
pinch for the performance. |
| `applyXrHand()` exists but currently has no call in the main animation loop | Wire real XR frames into the new 
interaction explicitly. |

The current animation loop also applies the same `VirtualHandSim` to Original, Enhanced and X-Ray. Calling 
`state.handSim.setPose('pinch')` during the performance would therefore violate edition isolation.

### Architectural decision

Create `player/src/visuals/first-touch.js`, with orchestration in `main.js`.

Use a **second, temporary `VirtualHandSim`** exclusively for the Enhanced performance. The existing simulation 
continues uninterrupted.

```js
state.handSim.step(dt);
state.handSim.applyToNodeMap(bound.origNodes);
state.handSim.applyToNodeMap(bound.xrayNodes);

if (firstTouch.phase !== 'idle') {
  stepFirstTouch(dt, xrFrame);
  firstTouch.sim.applyToNodeMap(bound.enhNodes);
  bound.enhancedRoot.updateWorldMatrix(true, true);
  updateFirstTouchVisuals();
} else {
  state.handSim.applyToNodeMap(bound.enhNodes);
}
```

Initialize the temporary simulation from the displayed pose, including current segment angles and animation time. 
Blend back toward the continuously running original simulation during the final fade.

All new renderables belong to exactly one hierarchy.

```text
enhancedExtrasGroup
??? FirstTouchRoot
    ??? FingertipTrails
    ??? PinchUniverse
    ??? PalmConstellation
    ??? HandEcho
```

No GLB modifications, source material edits, global bloom, new lights, or changes to archival geometry.

---

## 2. Exact choreography - 11.2 seconds

Trigger with **G**, **Touch (G)**, or a tracked XR pinch. Desktop automatically performs every gesture after 
activation.

A second G or Touch cancels immediately.

| Time | Phase | Visual direction |
|---|---|---|
| 0.00-0.80 | `awakening` | Five fingertip lights awaken sequentially, thumb through pinky. A gentle wave begins. |
| 0.80-2.80 | `trails` | The hand sweeps through a graceful wave. Five colorful ribbons trace the real moving 
fingertips. Begin curling into the calibrated pinch at 1.85 s. |
| 2.80-5.00 | `pinch_universe` | A white seed ignites between thumb and index. Three orbit rings unfold around a 
rotating nested polyhedron. |
| 5.00-8.20 | `palm_constellation` | The hand opens. The universe expands into six miniature museum landmarks, 
settling into a luminous orbit around the palm. |
| 8.20-9.00 | `recollection` | The six landmarks contract into six points of light and flow into the hand. The 
previous orbit disappears. |
| 9.00-10.40 | `silhouette` | One cyan-white wireframe echo resolves around all eleven original hand segments. Hold 
the composition. |
| 10.40-11.20 | `fade` | Echo dissolves from fingertips toward wrist. Smoothly restore the visitor's underlying pose. |
| ?11.20 | `idle` | Dispose everything. Restore normal interaction. |

Use `smoothstep` or cubic ease-in-out throughout. No camera movement, screen flashes, forced viewpoint changes, or 
head movement in VR.

### A. Five luminous fingertip trails

The GLB contains multiple material primitives per distal segment. Compute a segment-local bounding box across **all 
its own mesh primitives**, excluding descendant placements.

I extracted these local bounds-derived tip offsets from the actual GLB.

| Segnum | Distal | Local tip XYZ, metres | Color |
|---|---|---|---|
| 2 | Thumb | `[-.050, .200, -.049]` | `#FFBE55` amber |
| 4 | Index | `[.002, .250, -.049]` | `#42F5FF` cyan |
| 6 | Middle | `[.002, .300, -.049]` | `#F5FAFF` white |
| 8 | Ring | `[.002, .250, -.049]` | `#B994FF` violet |
| 10 | Pinky | `[.002, .200, -.049]` | `#FF72BE` rose |

Derive these at build time using the segment-local Box3 center X/Z and maximum Y. Use the table as regression fixtures.

Resolve placement IDs through `sceneData.handSegments`. Each frame, after applying the Enhanced pose:

```js
tipWorld.copy(localTip).applyMatrix4(distal.matrixWorld);
tipLocal.copy(tipWorld);
fx.root.worldToLocal(tipLocal);
```

**Rendering specification**

- Five persistent dynamic `BufferGeometry` ribbons.
- 40 samples per finger, approximately 0.65 seconds of history.
- 0.009 m bright core with a 0.024 m translucent halo.
- Taper width and opacity quadratically toward the tail.
- Small 0.018 m luminous fingertip beads with shared procedural radial texture.
- `depthTest: true`, `depthWrite: false`, `toneMapped: false`.
- Additive blending for halos.
- No geometry allocation during ordinary frame updates.

Allow trails to decay naturally during the pinch hold. Bring them back briefly during opening. Remove them completely 
before the silhouette.

### B. Pinch universe - the first hero image

I tested this custom pose numerically using the repository's actual `VirtualHandSim`, Euler conventions and GLB 
transforms.

Keep the normal `POSES.pinch` untouched. Apply these overrides to the temporary performance simulation's target 
angles, retaining the existing pinch targets for the other fingers.

```js
const FIRST_TOUCH_PINCH = {
  palm:           [  0,  0,  0],
  thumb_proximal: [-30,  5, -8],
  thumb_distal:   [-18, 12, -5],
  index_proximal: [-20, 16, 18],
  index_distal:   [-90,  0,  0],
};
```

Measured settled Front Palm composition:

| Measurement | Result |
|---|---:|
| Thumb-index distance | 0.285 m |
| Universe midpoint | `[-0.396, 0.911, 0.315]` |
| Thumb projected position | `(544, 492)` |
| Index projected position | `(546, 373)` |
| Universe projected center | `(545, 434)` |

This creates a beautiful vertical pinch with approximately 119 pixels of separation at 1440x900.

Center the universe continuously between the **actual displayed tips**.

```js
center.copy(thumbWorld).lerp(indexWorld, 0.5);
radius = Math.min(0.114, thumbWorld.distanceTo(indexWorld) * 0.40);
```

Build the miniature universe procedurally.

- Brilliant white octahedral seed, radius 0.016 m.
- Cyan wireframe icosahedron, radius 0.045 m.
- Counter-rotating violet dodecahedron, radius 0.070 m.
- Three elliptical orbital rings with distinctly different inclinations.
- 24 deterministic star points around the outer 0.114 m orbit.
- One warm gold satellite travelling around the cyan equator.

Grow the seed over 0.22 seconds, unfold the polyhedra over 0.45 seconds, then ignite the stars.

The universe should occupy approximately **95 pixels in diameter** in Front Palm.

### C. Palm constellation - the signature image

At 5.00 seconds, drive the temporary simulation toward `open`. Move the universe toward the actual palm center while 
splitting its geometry into six independent landmarks.

Use recognizable line-art miniatures.

| Landmark | Procedural construction | Color |
|---|---|---|
| SCUBA whale | Tapered body outline, fins, forked flukes and eye | Cyan |
| Monolith | Tall rectangular prism with luminous inset rectangle | Violet |
| Slab prism | Triangular prism with three short spectral rays | White/gold |
| Stairway | Seven stepped wireframe boxes and door arch | Amber |
| Cyber keyboard | Slanted chassis, seven white keys, five raised black keys | Rose |
| Fairy-tale Castle | Gatehouse, twin cylindrical towers, conical roofs | Mint |

Give each a distinct silhouette at 60-90 pixels wide. Combine each landmark's edges into one `LineSegments` geometry 
where practical.

**Orbit geometry**

Use the open palm's geometry center as the anchor, with an elevated elliptical arrangement facing Front Palm.

```js
const a = i * Math.PI / 3 + (t - 6.6) * 0.16;

landmark.position.set(
  palm.x + 0.78 * Math.cos(a),
  palm.y + 0.49 + 0.39 * Math.sin(a),
  palm.z + 0.25 + 0.05 * Math.sin(a)
);
```

Ease from the universe midpoint into these destinations between 5.00 and 6.15 seconds.

At 6.60 seconds, my projection calculation gives these approximate landmark centers:

```text
              (546,200)       (890,199)

    (389,351)          HAND          (1052,350)

              (558,490)       (879,491)
```

This uses the negative space on both sides of the hand, keeps the wrist and pedestal readable, and avoids the existing 
header.

Connect adjacent miniatures with very thin, dim, dashed cyan arcs. Give each miniature a gentle local rotation and 
10-15 mm vertical breathing motion.

At 8.20 seconds, extinguish the arcs first. Then collapse the landmarks toward the palm.

### D. The 1992 silhouette

The finale should feel quieter than the constellation.

Read the eleven Enhanced segment meshes once when entering this phase. Copy their transformed geometry into new, 
independently owned buffers.

- Resolve each segment by `placementId`.
- Include its own primitive children only.
- Transform copied vertex positions into `FirstTouchRoot` coordinates.
- Weld coincident primitive boundaries before extracting edges.
- Generate one combined `EdgesGeometry` representation of all eleven segments.
- Expand the echo approximately 1.025x about the palm center.
- Use a white-cyan core and a subtle broader additive halo.
- Keep the physical hand fully visible underneath.

No miniature landmarks, orbit rings, spark clouds or lingering trails during the hold.

**The final image is the original polygon hand remembering its own shape.**

---

## 3. Interaction, WebXR and lifecycle

### Activation guard

Use the established Sprint 39 pattern.

```js
const eligible =
  state.mode === 'exhibit' &&
  state.exhibitId === 'hand' &&
  state.edition === 'enhanced' &&
  !state.splitActive &&
  !state.timeLensActive &&
  !state.xrayActive &&
  !!state.bound;
```

Cancel synchronously in `setEdition`, `setXRay`, `setTimeLens`, `clearExhibit`, and manual pose selection. Immediately 
reapply the underlying simulation to `enhNodes` on cancellation.

### Real Quest 3 interaction

Change the animation-loop signature to receive the XR frame.

```js
renderer.setAnimationLoop((timestamp, xrFrame) => {
  // existing simulation
});
```

Use `renderer.xr.getReferenceSpace()`, the active session's `inputSources`, and the existing `applyXrHand()` on the 
**temporary simulation only**.

Detect gestures from actual tracked joints, independently of the museum-scale rendered fingertip gap.

| Gesture | Threshold |
|---|---|
| Pinch | Thumb-tip to index-tip distance ? 0.025 m for 180 ms |
| Release | Distance ? 0.055 m |
| Open palm | Release plus at least three extended non-thumb fingers for 200 ms |
| Rearm | Open hand maintained for 350 ms |

A tracked pinch starts the performance and preserves the pinch universe until opening is recognized. Buffer an early 
opening gesture so a quick pinch-then-open still shows every beat.

If tracking disappears, smoothly finish using the desktop choreography. Require a fresh gesture before retriggering.

### Deterministic simulation

The existing `stepSim()` advances in chunks up to 0.1 seconds and applies hand transforms only after its loop. That is 
insufficient for reliable trail history.

Refactor the hand update into one shared helper called from both the animation loop and `stepSim()`.

During First Touch, substep at a maximum of **1/60 second**, applying transforms and sampling fingertips during every 
substep. Preserve other exhibits' current stepping behavior.

### Audio and HUD

Use the existing muted-safe `spatialAudio.playChime()`.

| Event | Sound |
|---|---|
| Fingertip awakening | C4, D4, E4, G4, A4 |
| Universe birth | C5 + G5 |
| Constellation release | Short ascending pentatonic shimmer |
| Silhouette | C4 + G4 + C5, softly decaying |

Fire each cue once on phase or threshold crossing. No looping oscillators. Respect Audio Off throughout.

One startup toast only:

> The First Touch - 1992 reaches across time. (G to cancel)

Hide it after 1.6 seconds or before the pinch reveal, whichever comes first. No banner over the three hero shots. 
Clear performance-owned UI on completion and cancellation.

### GPU ownership

Use three deduplicated registries.

```js
ownedGeos = new Set();
ownedMats = new Set();
ownedTexs = new Set();
```

One idempotent disposal function removes the root, disposes each owned resource once, clears histories and references, 
restores Enhanced pose ownership, and resets the button.

Never register source GLB geometries, source materials, shared Three.js sprite geometry, or binder-owned textures.

**Performance target:** fewer than 35 additional draw calls, no per-frame geometry construction, zero residual owned 
resources after completion.

---

## 4. Sprint 39 carryover - all three fixes

### Fix 39A - timed ribbon contact waypoints

The present ribbon uses normalized arc length, while reactions fire every 0.8 seconds. Those distances are unequal. 
The separate ignite calculation also resets progress at 0.4 seconds.

I reproduced the following errors against the existing curve.

| Contact | Time | Current spark miss |
|---|---:|---:|
| White | 0.4 s | 1.63 m |
| Cyan | 4.4 s | 5.67 m |
| Magenta | 5.2 s | 5.92 m |

In `buildSlabLightMemoryFx()`, retain the existing 14 control points. Contacts occur at waypoint indices 
`1,3,5,7,9,11,13`.

Before constructing the tubes:

```js
fullCurve.arcLengthDivisions = 1300;
const lengths = fullCurve.getLengths();
const total = lengths.at(-1);

sl.ribbonKeys = [
  { t: 0, u: 0 },
  ...SLAB_LIGHT_SPECS.map((sp, i) => ({
    t: 0.4 + i * 0.8,
    u: lengths[(2 * i + 1) * 100] / total,
  })),
];
```

In `stepSlabLightMemory()`, piecewise-interpolate `u` between adjacent timed keys. Clamp to 1 after 5.2 seconds.

Use that **identical `drawU`** for the ribbon core, halo draw ranges and `ribbonCurve.getPointAt(drawU, 
spark.position)`.

Remove the separate ignite progress branch entirely.

The calculated contact fractions are:

```text
White    0.037620
Red      0.153629
Green    0.253216
Blue     0.424022
Yellow   0.556623
Cyan     0.845028
Magenta  1.000000
```

I numerically verified all seven positions against the actual curve to floating-point precision. Derive these values 
at runtime.

Hold the spark at Magenta briefly, then dissolve it before gather.

### Fix 39B - earlier ribbon dissolve

Replace the existing `1 - gatherU * 0.86` calculation.

```js
const ribbonFade =
  1 - THREE.MathUtils.smoothstep(t, 5.85, 6.45);

const sparkFade =
  1 - THREE.MathUtils.smoothstep(t, 5.35, 5.95);
```

At 6.45 seconds, hide both ribbon meshes completely and zero their draw ranges.

Keep the existing filament growth window of 6.0-7.4 seconds.

**13c at 6.9 seconds must contain seven colored return filaments, the prism, and the established slab reactions. Zero 
white travelling ribbon.**

### Fix 39C - base-anchored unity beam

The current beam scales around its center while its Y position remains at full height. This creates the floating 
ignition gap.

Store `sl.shaftH = 2.45` at build time.

```js
const uShow = THREE.MathUtils.smoothstep(t, 7.4, 7.85);
const sy = Math.max(0.001, uShow);

for (const beam of [sl.unityShaft, sl.unityHalo]) {
  beam.scale.y = sy;
  beam.position.y =
    SLAB_PRISM_POS.y + sl.shaftH * sy * 0.5;
}

sl.unityShaft.material.opacity = uShow * fadeMul;
sl.unityHalo.material.opacity = uShow * 0.45 * fadeMul;
```

Both beam bases remain attached to **y = 5.5 m** throughout ignition.

---

## 5. Dock layout

The existing 1440x900 screenshot shows the dock spanning approximately x = 187-1253. There is sufficient room for one 
additional compact button.

Recommended order:

```text
Hub | Original Enhanced-Lite Split Lens |
Front Palm Profile Curl Finger Pivots |
Open Wave Pinch Peace Fist Touch (G) Lens (O) |
X-Ray CRT | Audio Off Enter VR
```

Use `id="btn-first-touch"`.

That ID deliberately avoids the existing `[id^="btn-hand-"]` pose-highlight selector.

- Preserve all three viewpoint labels and five pose buttons.
- Place Touch immediately before Lens.
- Keep the same button width while active.
- Highlight Touch in cyan during playback.
- Keep the visitor's selected underlying pose highlighted.
- Disable Touch outside the eligible edition.

If additional room is required, apply Hand-only horizontal padding of 6 px to action and viewpoint buttons. Leave the 
global dock CSS unchanged.

Assert both `btn-vr.right <= 1438` and `dock.scrollWidth <= dock.clientWidth + 1` at 1440 px, including Split with its 
slider visible.

---

## 6. Playwright QA - three new hero shots

Preserve **`12_virtual_hand_1992.png`** byte-for-byte. Its existing capture uses the peace pose despite the comment 
referring to pinch.

Add the First Touch sequence immediately following that baseline. Preserve the existing baseline artifact when running 
the new captures.

Use Front Palm, Enhanced, 1440x900, device scale 1.

| File | Time | Required composition |
|---|---:|---|
| `12b_hand_pinch_universe.png` | **3.85 s** | Calibrated pinch, luminous nested universe, five fingertip lights. |
| `12c_hand_palm_constellation.png` | **6.60 s** | Fully open palm, six distinct unobstructed miniature landmarks. |
| `12d_hand_1992_silhouette.png` | **9.65 s** | Single coherent eleven-segment luminous wireframe echo. |

Add a QA-only manual-clock option so ordinary animation frames cannot advance the performance between `stepSim()` and 
screenshot capture. Rendering must continue. Restore normal timing after capture.

Expose through `window.__ZIPPIELAND__`:

```js
triggerFirstTouch()
cancelFirstTouch()
getFirstTouchState()
```

### Required `first_touch_proven` assertions

Capture diagnostic snapshots under `assertions["first_touch_state"]`.

| Test | Pass condition |
|---|---|
| Edition guards | Original, Split, Time Lens and X-Ray all reject activation |
| Real keyboard input | Nonrepeating DOM G starts the sequence |
| Real dock input | Touch starts and cancels |
| Awakening | Five distinct resolved distal anchors |
| Trails at 1.65 s | Five populated moving trails, at least 20 samples each |
| Attachment | Maximum trail-head tip error ? 0.001 m |
| 12b | `phase == 'pinch_universe'`, three rings, two wireframe polyhedra, 24 stars |
| Pinch accuracy | Midpoint error ? 0.001 m, displayed gap 0.24-0.33 m |
| 12c | `phase == 'palm_constellation'`, six unique landmark IDs |
| Composition | All six projected bounds inside viewport, minimum center separation ? 100 px |
| 12d | `phase == 'silhouette'`, one echo containing exactly 11 unique segments |
| Visual hygiene | Zero visible landmarks, universe or trails in 12d |
| HUD hygiene | Toast hidden for all three screenshots |
| Isolation | Original and X-Ray transforms match an independently advanced baseline simulation |
| Completion | Idle by 11.3 s, completion counter increments exactly once |
| Restoration | Enhanced returns to underlying pose and rotation within 0.001 radians |
| GPU cleanup | Zero owned geometries, materials, textures and FX roots |
| Dock | Enter VR right edge ? 1438 px and no horizontal overflow |
| Audio Off | Zero new chime oscillator starts |
| Stress | Ten mixed completion/cancel cycles, no duplicate disposal or resource growth |

Include cancellation during the universe via Original, Split, Time Lens, X-Ray, pose selection, and exhibit exit. Each 
must synchronously remove the root before the next render.

Compare warmed-up `renderer.info.memory.geometries` and `.textures` after rendered cleanup frames. Record the 
ownership counts independently.

Add the final regression gate:

```python
if not assertions.get("first_touch_proven"):
    print(f"FAIL: Sprint 40 First Touch: "
          f"{assertions.get('first_touch_state')}")
    sys.exit(1)
```

### Slab carryover assertions

Extend `getSlabLightMemoryState()` and retain every existing Sprint 39 test.

| Check | Required result |
|---|---|
| Contact times | Spark within 0.01 m of each of the seven contacts at its scheduled time |
| 0.39 / 0.40 / 0.41 s | Ribbon progress monotonically increasing |
| Cyan at 4.4 s | Sixth ordered arrival, correct spark position, shadow reaction begins |
| Magenta at 5.2 s | Seventh ordered arrival, correct spark position, emission reaction begins |
| 13c at 6.9 s | Seven visible growing filaments, core/halo/spark opacity zero |
| 7.45 / 7.60 / 7.80 s | Both beam bases within 0.001 m of prism Y |
| 13d at 8.0 s | Full-height unity beam, existing reaction counts 3 emissive and 3 transparent |
| Completion | Existing disposal, cancellation, headlight and ten-cycle checks remain green |

Store a separate `slab_carryover_proven` boolean and require it alongside `slab_light_memory_proven`.

---

## 7. Sprint 41 seed - 1997 Fairy-tale Castle
### "The Kingdom Draws Itself"

**0 credits  Zero AI meshes  Enhanced-only**

The miniature castle released from the hand becomes the next full-scale experience.

David R. Nadeau's existing castle contains 34 meshes assembled from VRML primitives. Turn that construction history 
into the spectacle.

1. **Survey** - golden foundation lines trace the existing castle footprint.
2. **Masonry** - luminous horizontal courses rise around the actual walls.
3. **Coronation** - procedural light spirals climb the towers and ignite their conical roofs.
4. **Kingdom** - miniature flags unfurl, windows illuminate sequentially, and a glowing drawbridge outline reaches 
toward the visitor.
5. **Golden hour** - the construction lines dissolve into the existing castle mood.

Carry forward the earlier castle polish backlog with procedural tower contact shadows and richer meadow variation.

The signature screenshot should show a castle halfway between geometric blueprint and completed fairy-tale kingdom.

---

**Astra's priority:** make **12c** the Sprint 40 poster image, **12b** the technical interaction showcase, and **12d** 
the emotional closing frame.

The hand that once represented the future of virtual reality now holds its history.

*This is an implementation specification. I verified the geometry, pose calculations, projection and Slab curve 
mathematics locally. No repository files or screenshots were modified, no credits were spent, and runtime Playwright 
and physical Quest 3 validation remain implementation acceptance tests.*


player\src\main.js:17:import { VirtualHandSim } from './sim/hand-rig.js';
player\src\main.js:345:  handSim: null,
player\src\main.js:402:  onExhibitAction: () => triggerPrimaryExhibitAction(),
player\src\main.js:403:  onRaySelect: (rc) => handleRayInteraction(rc, 'click'),
player\src\main.js:432:  if (!isFirstTouchEligible() || !state.handSim) return false;
player\src\main.js:433:  const ok = firstTouch.trigger(state.bound, state.handSim);
player\src\main.js:440:  const ok = firstTouch.cancel(state.bound, state.handSim);
player\src\main.js:445:function stepHandSimulation(dt, xrFrame = null) {
player\src\main.js:446:  if (!state.handSim || !state.bound) return;
player\src\main.js:452:      firstTouch.pollXrGestures(xrFrame, refSpace, inputSources, dt, () => triggerFirstTouch());
player\src\main.js:454:    state.handSim.step(dt);
player\src\main.js:455:    state.handSim.applyToNodeMap(state.bound.origNodes);
player\src\main.js:456:    state.handSim.applyToNodeMap(state.bound.enhNodes);
player\src\main.js:457:    state.handSim.applyToNodeMap(state.bound.xrayNodes);
player\src\main.js:463:    state.handSim.applyToNodeMap(state.bound.origNodes);
player\src\main.js:464:    state.handSim.applyToNodeMap(state.bound.xrayNodes);
player\src\main.js:472:    state.handSim.step(d);
player\src\main.js:473:    state.handSim.applyToNodeMap(state.bound.origNodes);
player\src\main.js:474:    state.handSim.applyToNodeMap(state.bound.xrayNodes);
player\src\main.js:476:      firstTouch.stepSubstep(d, state.handSim, xrFrame, refSpace, inputSources);
player\src\main.js:478:      state.handSim.applyToNodeMap(state.bound.enhNodes);
player\src\main.js:923:  firstTouch.dispose(state.bound, state.handSim);
player\src\main.js:971:  state.handSim = null;
player\src\main.js:1258:    state.handSim = new VirtualHandSim(bound.sceneData);
player\src\main.js:1259:    for (const poseName of state.handSim.getPoseNames()) {
player\src\main.js:1265:          state.handSim?.setPose(poseName);
player\src\main.js:5580:function triggerPrimaryExhibitAction() {
player\src\main.js:6469:    if (state.handSim) {
player\src\main.js:6470:      stepHandSimulation(dt, xrFrame);
player\src\main.js:6850:      if (state.handSim) stepHandSimulation(d, null);
player\src\main.js:6881:    if (state.handSim && state.bound && !firstTouch.isActive()) {
player\src\main.js:6882:      state.handSim.applyToNodeMap(state.bound.origNodes);
player\src\main.js:6883:      state.handSim.applyToNodeMap(state.bound.enhNodes);
player\src\main.js:6884:      state.handSim.applyToNodeMap(state.bound.xrayNodes);
player\src\main.js:6952:      poseName: state.handSim?.poseName ?? null,
player\src\main.js:6953:      angles: state.handSim?.getSegmentAnglesSnapshot?.() ?? {},
player\src\main.js:6961:    const ok = state.handSim?.setPose(pose) ?? false;
player\src\xr\xr-rig.js:58:      ctrl.addEventListener('selectstart', () => this._onSelect(ctrl));
player\src\xr\xr-rig.js:343:    this.callbacks.onRaySelect?.(this.raycaster);
player\src\xr\xr-rig.js:364:      optionalFeatures: ['local-floor', 'bounded-floor', 'hand-tracking'],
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

Name   : node.exe
Source : C:\Program Files\nodejs\node.exe


Name   : python.exe
Source : C:\Users\jeffr\AppData\Local\Programs\Python\Python310\python.exe




exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Get-Content 
research/Astra_Sprint40_Design.md -Tail 330 | Select-String -Pattern "XR|pinch|open palm|tracking|rearm|loss" -Context 
1,2; git diff -- tools/qa/capture_screenshots.py; git diff --stat -- qa_screenshots/12_virtual_hand_1992.png; 
Get-ChildItem qa_screenshots/*.png | Measure-Object' in D:\zippieland
 succeeded in 232ms:

  
> ## 3. Interaction, WebXR and lifecycle
  
  ### Activation guard
    !state.timeLensActive &&
>   !state.xrayActive &&
    !!state.bound;
  ```
  
> Cancel synchronously in `setEdition`, `setXRay`, `setTimeLens`, `clearExhibit`, and manual pose selection. 
Immediately reapply the underlying simulation to `enhNodes` on cancellation.
  
  ### Real Quest 3 interaction
  
> Change the animation-loop signature to receive the XR frame.
  
  ```js
> renderer.setAnimationLoop((timestamp, xrFrame) => {
    // existing simulation
  });
  
> Use `renderer.xr.getReferenceSpace()`, the active session's `inputSources`, and the existing `applyXrHand()` on the 
**temporary simulation only**.
  
  Detect gestures from actual tracked joints, independently of the museum-scale rendered fingertip gap.
  |---|---|
> | Pinch | Thumb-tip to index-tip distance ? 0.025 m for 180 ms |
  | Release | Distance ? 0.055 m |
> | Open palm | Release plus at least three extended non-thumb fingers for 200 ms |
> | Rearm | Open hand maintained for 350 ms |
  
> A tracked pinch starts the performance and preserves the pinch universe until opening is recognized. Buffer an early 
opening gesture so a quick pinch-then-open still shows every beat.
  
> If tracking disappears, smoothly finish using the desktop choreography. Require a fresh gesture before retriggering.
  
  ### Deterministic simulation
  
> Hide it after 1.6 seconds or before the pinch reveal, whichever comes first. No banner over the three hero shots. 
Clear performance-owned UI on completion and cancellation.
  
  ### GPU ownership
  Front Palm Profile Curl Finger Pivots |
> Open Wave Pinch Peace Fist Touch (G) Lens (O) |
  X-Ray CRT | Audio Off Enter VR
  ```
  
> Preserve **`12_virtual_hand_1992.png`** byte-for-byte. Its existing capture uses the peace pose despite the comment 
referring to pinch.
  
  Add the First Touch sequence immediately following that baseline. Preserve the existing baseline artifact when 
running the new captures.
  |---|---:|---|
> | `12b_hand_pinch_universe.png` | **3.85 s** | Calibrated pinch, luminous nested universe, five fingertip lights. |
> | `12c_hand_palm_constellation.png` | **6.60 s** | Fully open palm, six distinct unobstructed miniature landmarks. |
  | `12d_hand_1992_silhouette.png` | **9.65 s** | Single coherent eleven-segment luminous wireframe echo. |
  
  | Attachment | Maximum trail-head tip error ? 0.001 m |
> | 12b | `phase == 'pinch_universe'`, three rings, two wireframe polyhedra, 24 stars |
> | Pinch accuracy | Midpoint error ? 0.001 m, displayed gap 0.24-0.33 m |
  | 12c | `phase == 'palm_constellation'`, six unique landmark IDs |
  | Composition | All six projected bounds inside viewport, minimum center separation ? 100 px |
warning: in the working copy of 'tools/qa/capture_screenshots.py', LF will be replaced by CRLF the next time Git 
touches it
diff --git a/tools/qa/capture_screenshots.py b/tools/qa/capture_screenshots.py
index b5d6a3b..7ccb356 100644
--- a/tools/qa/capture_screenshots.py
+++ b/tools/qa/capture_screenshots.py
@@ -591,6 +591,223 @@ def main() -> int:
             page.screenshot(path=str(OUT_DIR / "12_virtual_hand_1992.png"))
             print("Captured 12_virtual_hand_1992.png")
 
+            # 12b-12d. MILESTONE SPRINT 40: 1992 VIRTUAL HAND - "THE FIRST TOUCH" (0 cr, zero AI meshes!)
+            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
+            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
+            ft_orig_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerFirstTouch()")
+            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
+            ft_split_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerFirstTouch()")
+            hand_dock_split = page.evaluate("""() => {
+                const dock = document.getElementById('hud-dock');
+                const vr = document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999;
+                return { vrRight: vr, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
+            }""")
+            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); 
window.__ZIPPIELAND__.setTimeLens(true); }")
+            ft_tl_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerFirstTouch()")
+            page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); }")
+            ft_xray_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerFirstTouch()")
+            page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")
+
+            hand_dock_enh = page.evaluate("""() => {
+                const dock = document.getElementById('hud-dock');
+                const vr = document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999;
+                return { vrRight: vr, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
+            }""")
+
+            # Baseline isolation snapshot (settled 'peace' pose)
+            page.evaluate("() => { window.__ZIPPIELAND__.setHandPose('peace'); window.__ZIPPIELAND__.stepSim(1.2); }")
+            ft_iso_before = page.evaluate("() => window.__ZIPPIELAND__.getHandIsolationSnapshot()")
+            chimes_before = page.evaluate("() => window.__ZIPPIELAND__.getChimeStarts()")
+
+            # Warm up renderer.info.memory baseline after one normal frame
+            wait_frames(page, 2)
+            ft_mem_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
+
+            # Real DOM 'g' trigger!
+            page.keyboard.press("g")
+            ft_awake = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
+
+            # t = 1.65s: trails check (>= 20 samples, head error <= 0.001m)
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.65)")
+            ft_trails = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
+
+            # t = 3.85s -> 12b HERO SHOT: Pinch Universe!
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.20)")
+            ft_12b = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
+            ft_12b_toast_hidden = page.evaluate("() => 
document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
+            ft_12b_iso = page.evaluate("() => window.__ZIPPIELAND__.getHandIsolationSnapshot()")
+            wait_frames(page, 2)
+            page.screenshot(path=str(OUT_DIR / "12b_hand_pinch_universe.png"))
+            print("Captured 12b_hand_pinch_universe.png")
+
+            # t = 6.60s -> 12c POSTER SHOT: Palm Constellation (6 landmarks)!
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(2.75)")
+            ft_12c = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
+            ft_12c_toast_hidden = page.evaluate("() => 
document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
+            wait_frames(page, 2)
+            page.screenshot(path=str(OUT_DIR / "12c_hand_palm_constellation.png"))
+            print("Captured 12c_hand_palm_constellation.png")
+
+            # t = 9.65s -> 12d CLOSING SHOT: 1992 11-segment Silhouette Echo!
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(3.05)")
+            ft_12d = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
+            ft_12d_toast_hidden = page.evaluate("() => 
document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
+            wait_frames(page, 2)
+            page.screenshot(path=str(OUT_DIR / "12d_hand_1992_silhouette.png"))
+            print("Captured 12d_hand_1992_silhouette.png")
+
+            # t = 11.30s -> idle completion & restoration check!
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.65)")
+            ft_done = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
+            ft_iso_after = page.evaluate("() => window.__ZIPPIELAND__.getHandIsolationSnapshot()")
+            chimes_after = page.evaluate("() => window.__ZIPPIELAND__.getChimeStarts()")
+            wait_frames(page, 2)
+            ft_mem_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
+
+            # Real dock button start & cancel
+            page.click('#btn-first-touch')
+            ft_dock_started = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()?.phase")
+            page.click('#btn-first-touch')
+            ft_dock_cancelled = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
+
+            # Mid-universe cancellations: Original, Split, Time Lens, X-Ray, pose click, exhibit exit
+            ft_mid_cancels = {}
+            for label, js in [
+                ("orig", "window.__ZIPPIELAND__.setEdition('original', false)"),
+                ("split", "window.__ZIPPIELAND__.setEdition('enhanced', true)"),
+                ("timelens", "window.__ZIPPIELAND__.setTimeLens(true)"),
+                ("xray", "window.__ZIPPIELAND__.setXRay(true)"),
+                ("pose", "document.getElementById('btn-hand-open').click()"),
+                ("exit", "window.__ZIPPIELAND__.enterHub()"),
+            ]:
+                page.evaluate("""async () => {
+                    window.__ZIPPIELAND__.setTimeLens(false);
+                    window.__ZIPPIELAND__.setXRay(false);
+                    await window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', viewpoint: 0 });
+                    window.__ZIPPIELAND__.setEdition('enhanced', false);
+                }""")
+                page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'hand'")
+                page.evaluate("() => { window.__ZIPPIELAND__.triggerFirstTouch(); window.__ZIPPIELAND__.stepSim(3.4); 
}")
+                mid_ok = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()?.rootPresent === true")
+                page.evaluate(f"() => {{ {js}; }}")
+                after_st = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
+                ft_mid_cancels[label] = bool(mid_ok and after_st and after_st.get("phase") == "idle" and 
after_st.get("rootPresent") is False)
+
+            # Re-enter hand for 10-cycle mixed completion/cancel stress test + memory check
+            page.evaluate("async () => { await window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', 
viewpoint: 0 }); }")
+            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'hand'")
+            wait_frames(page, 2)
+            ft_mem_stress_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
+            page.evaluate("""() => {
+                for (let c = 0; c < 10; c++) {
+                    window.__ZIPPIELAND__.triggerFirstTouch();
+                    if (c % 2 === 0) window.__ZIPPIELAND__.stepSim(11.35);
+                    else { window.__ZIPPIELAND__.stepSim(3.5); window.__ZIPPIELAND__.cancelFirstTouch(); }
+                }
+            }""")
+            wait_frames(page, 2)
+            ft_stress = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
+            ft_mem_stress_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
+            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")
+
+            def _max_quat_diff(m1, m2):
+                best = 0.0
+                for k, q1 in m1.items():
+                    q2 = m2.get(k)
+                    if not q2:
+                        continue
+                    d = max(abs(q1[i] - q2[i]) for i in range(4))
+                    if d > best:
+                        best = d
+                return round(best, 6)
+
+            ft_orig_max_diff = _max_quat_diff(ft_iso_before["orig"], ft_12b_iso["orig"])
+            ft_xray_max_diff = _max_quat_diff(ft_iso_before["xray"], ft_12b_iso["xray"])
+            ft_enh_restore_diff = _max_quat_diff(ft_iso_before["enh"], ft_iso_after["enh"])
+
+            expected_lm_ids = ['whale','monolith','prism','stairway','keyboard','castle']
+            assertions["first_touch_state"] = {
+                "orig_rej": ft_orig_rej,
+                "split_rej": ft_split_rej,
+                "tl_rej": ft_tl_rej,
+                "xray_rej": ft_xray_rej,
+                "dock_enh": hand_dock_enh,
+                "dock_split": hand_dock_split,
+                "awake": ft_awake,
+                "trails": ft_trails,
+                "p12b": ft_12b,
+                "p12b_toast_hidden": ft_12b_toast_hidden,
+                "p12c": ft_12c,
+                "p12c_toast_hidden": ft_12c_toast_hidden,
+                "p12d": ft_12d,
+                "p12d_toast_hidden": ft_12d_toast_hidden,
+                "done": ft_done,
+                "dock_started": ft_dock_started,
+                "dock_cancelled": ft_dock_cancelled,
+                "mid_cancels": ft_mid_cancels,
+                "chimes_delta": chimes_after - chimes_before,
+                "orig_max_diff": ft_orig_max_diff,
+                "xray_max_diff": ft_xray_max_diff,
+                "enh_restore_diff": ft_enh_restore_diff,
+                "mem_base": ft_mem_base,
+                "mem_after": ft_mem_after,
+                "mem_stress_base": ft_mem_stress_base,
+                "mem_stress_after": ft_mem_stress_after,
+                "stress_10": ft_stress,
+            }
+            assertions["first_touch_proven"] = bool(
+                ft_orig_rej is False
+                and ft_split_rej is False
+                and ft_tl_rej is False
+                and ft_xray_rej is False
+                and hand_dock_enh["vrRight"] <= 1438
+                and hand_dock_enh["scrollW"] <= hand_dock_enh["clientW"] + 1
+                and hand_dock_split["vrRight"] <= 1438
+                and hand_dock_split["scrollW"] <= hand_dock_split["clientW"] + 1
+                and ft_awake and ft_awake.get("anchorCount") == 5
+                and ft_trails and ft_trails.get("phase") == "trails"
+                and ft_trails.get("trailsVisible") is True
+                and ft_trails.get("minTrailSamples", 0) >= 20
+                and ft_trails.get("maxTrailHeadError", 99) <= 0.001
+                and ft_12b and ft_12b.get("phase") == "pinch_universe"
+                and ft_12b.get("ringCount") == 3
+                and ft_12b.get("polyhedraCount") == 2
+                and ft_12b.get("starCount") == 24
+                and ft_12b.get("pinchMidErr", 99) <= 0.001
+                and 0.24 <= ft_12b.get("pinchGapMeters", 0) <= 0.33
+                and ft_12b_toast_hidden is True
+                and ft_12c and ft_12c.get("phase") == "palm_constellation"
+                and ft_12c.get("landmarkIds") == expected_lm_ids
+                and ft_12c.get("allLandmarksInViewport") is True
+                and ft_12c.get("minCenterSepPx", 0) >= 100
+                and ft_12c_toast_hidden is True
+                and ft_12d and ft_12d.get("phase") == "silhouette"
+                and ft_12d.get("echoVisible") is True
+                and ft_12d.get("echoUniqueSegs") == 11
+                and ft_12d.get("constellationVisible") is False
+                and ft_12d.get("universeVisible") is False
+                and ft_12d.get("trailsVisible") is False
+                and ft_12d_toast_hidden is True
+                and ft_orig_max_diff <= 0.001
+                and ft_xray_max_diff <= 0.001
+                and ft_enh_restore_diff <= 0.001
+                and ft_done and ft_done.get("phase") == "idle"
+                and ft_done.get("completedCount") == 1
+                and ft_done.get("ownedGeoCount") == 0
+                and ft_done.get("ownedMatCount") == 0
+                and ft_done.get("ownedTexCount") == 0
+                and ft_done.get("rootPresent") is False
+                and ft_dock_started == "awakening"
+                and ft_dock_cancelled and ft_dock_cancelled.get("phase") == "idle"
+                and all(ft_mid_cancels.values())
+                and chimes_after == chimes_before
+                and ft_stress and ft_stress.get("ownedGeoCount") == 0
+                and ft_stress.get("ownedMatCount") == 0
+                and ft_stress.get("ownedTexCount") == 0
+                and ft_mem_stress_after["geometries"] == ft_mem_stress_base["geometries"]
+                and ft_mem_stress_after["textures"] == ft_mem_stress_base["textures"]
+            )
+
             # 13. 1996 Slab World (slabs.wrl, David R. Nadeau - diffuse/emissive/transparency regression!)
             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('slabs', { edition: 'enhanced', viewpoint: 0 })")
             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'slabs'")
@@ -598,7 +815,8 @@ def main() -> int:
             page.screenshot(path=str(OUT_DIR / "13_slab_world_1996.png"))
             print("Captured 13_slab_world_1996.png")
 
-            # 13b-13d. SPRINT 39: 1996 SLAB WORLD - "THE SEVEN WAYS LIGHT REMEMBERS" (0 cr!)
+            # 13b-13d. SPRINT 39 + SPRINT 40 CARRYOVER: 1996 SLAB WORLD - "THE SEVEN WAYS LIGHT REMEMBERS" (0 cr!)
+            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
             page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
             sl_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSlabLightMemory()")
             page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
@@ -610,7 +828,41 @@ def main() -> int:
             page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")
 
             slabs_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right 
?? 9999")
-            # Real DOM 'g' trigger -> 13b at t=2.6s (Green arrived at 2.0s!)
+
+            # Deterministic carryover run: monotonic 0.39/0.40/0.41 + exact 7 contact errors + beam base Y!
+            import math as _math
+            page.keyboard.press("g")
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.39)")
+            sl_u39 = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()?.drawU")
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.01)")
+            sl_40 = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.01)")
+            sl_u41 = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()?.drawU")
+
+            expected_slab_order = 
['slab_white','slab_red','slab_green','slab_blue','slab_yellow','slab_cyan','slab_magenta']
+            def _pt_dist(a, b):
+                return _math.sqrt(sum((a[i] - b[i]) ** 2 for i in range(3)))
+
+            contact_errs = {}
+            contact_errs["slab_white"] = round(_pt_dist(sl_40["sparkPos"], sl_40["contactPositions"]["slab_white"]), 
5)
+            prev_t = 0.41
+            sl_green = None
+            sl_cyan_st = None
+            sl_magenta_st = None
+            for idx, sid in enumerate(expected_slab_order[1:], start=1):
+                target_t = 0.4 + idx * 0.8
+                page.evaluate(f"() => window.__ZIPPIELAND__.stepSim({target_t - prev_t:.6f})")
+                prev_t = target_t
+                st = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
+                contact_errs[sid] = round(_pt_dist(st["sparkPos"], st["contactPositions"][sid]), 5)
+                if sid == "slab_cyan":
+                    sl_cyan_st = st
+                elif sid == "slab_magenta":
+                    sl_magenta_st = st
+            page.evaluate(f"() => window.__ZIPPIELAND__.stepSim({2.6 - 5.2:.6f})")  # no-op clamp (0)
+            page.evaluate("() => window.__ZIPPIELAND__.cancelSlabLightMemory()")
+
+            # Main visual capture run from t=0 -> 13b (2.6s), 13c (6.9s), beam checks (7.45/7.60/7.80), 13d (8.0s)!
             page.keyboard.press("g")
             page.evaluate("() => { for (let i = 0; i < 26; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
             sl_green = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
@@ -618,15 +870,23 @@ def main() -> int:
             page.screenshot(path=str(OUT_DIR / "13b_slabs_green_transmission.png"))
             print("Captured 13b_slabs_green_transmission.png")
 
-            # Continue to t=6.9s -> 13c (all 7 arrived & gathering to prism!)
+            # Continue to t=6.9s -> 13c (all 7 arrived & gathering to prism - ZERO white ribbon/spark!)
             page.evaluate("() => { for (let i = 0; i < 43; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
             sl_gather = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
             wait_frames(page, 2)
             page.screenshot(path=str(OUT_DIR / "13c_slabs_seven_gathering.png"))
             print("Captured 13c_slabs_seven_gathering.png")
 
+            # Base-anchored beam Y checks at 7.45, 7.60, 7.80s
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.55)")
+            sl_b745 = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.15)")
+            sl_b760 = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.20)")
+            sl_b780 = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
+
             # Continue to t=8.0s -> 13d HERO SHOT (pure white unity shaft!)
-            page.evaluate("() => { for (let i = 0; i < 11; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
+            page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.20)")
             sl_unity = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
             wait_frames(page, 2)
             page.screenshot(path=str(OUT_DIR / "13d_slabs_white_unity.png"))
@@ -651,8 +911,38 @@ def main() -> int:
             sl_stress = page.evaluate("() => window.__ZIPPIELAND__.getSlabLightMemoryState()")
             sl_hl_off = page.evaluate("() => { window.__ZIPPIELAND__.setSlabsHeadlight(false); return 
window.__ZIPPIELAND__.getSlabLightMemoryState()?.headlightOn; }")
             sl_hl_on = page.evaluate("() => { window.__ZIPPIELAND__.setSlabsHeadlight(true); return 
window.__ZIPPIELAND__.getSlabLightMemoryState()?.headlightOn; }")
-
-            expected_slab_order = 
['slab_white','slab_red','slab_green','slab_blue','slab_yellow','slab_cyan','slab_magenta']
+            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")
+
+            beam_base_errs = [
+                round(abs(s["beamBaseY"] - s["prismY"]), 5)
+                for s in (sl_b745, sl_b760, sl_b780)
+            ] + [
+                round(abs(s["haloBaseY"] - s["prismY"]), 5)
+                for s in (sl_b745, sl_b760, sl_b780)
+            ]
+            assertions["slab_carryover_state"] = {
+                "drawU_39_40_41": [sl_u39, sl_40.get("drawU"), sl_u41],
+                "contact_errs": contact_errs,
+                "cyan_arrived_len": len(sl_cyan_st["arrivedIds"]) if sl_cyan_st else 0,
+                "cyan_shadow_active": sl_cyan_st["reactions"]["slab_cyan"]["shadow"] if sl_cyan_st else False,
+                "magenta_arrived_len": len(sl_magenta_st["arrivedIds"]) if sl_magenta_st else 0,
+                "magenta_emissive_active": sl_magenta_st["reactions"]["slab_magenta"]["emissive"] if sl_magenta_st 
else False,
+                "gather_ribbon_core_op": sl_gather.get("ribbonCoreOpacity"),
+                "gather_ribbon_halo_op": sl_gather.get("ribbonHaloOpacity"),
+                "gather_spark_op": sl_gather.get("sparkOpacity"),
+                "beam_base_errs": beam_base_errs,
+            }
+            assertions["slab_carryover_proven"] = bool(
+                sl_u39 < sl_40["drawU"] < sl_u41
+                and all(err <= 0.01 for err in contact_errs.values())
+                and sl_cyan_st and sl_cyan_st["arrivedIds"][-1] == "slab_cyan" and len(sl_cyan_st["arrivedIds"]) == 6
+                and sl_magenta_st and sl_magenta_st["arrivedIds"][-1] == "slab_magenta" and 
len(sl_magenta_st["arrivedIds"]) == 7
+                and sl_gather.get("ribbonCoreOpacity") == 0
+                and sl_gather.get("ribbonHaloOpacity") == 0
+                and sl_gather.get("sparkOpacity") == 0
+                and all(r["filamentOpacity"] > 0 and r["filamentDrawCount"] > 0 for r in 
sl_gather["reactions"].values())
+                and all(err <= 0.001 for err in beam_base_errs)
+            )
             assertions["slab_light_memory_state"] = {
                 "orig_rejected": sl_orig_rejected,
                 "split_rejected": sl_split_rejected,
@@ -2238,6 +2528,12 @@ def main() -> int:
     if not assertions.get("slab_light_memory_proven"):
         print(f"FAIL: Sprint 39 Slab World Light Remembers failed: {assertions.get('slab_light_memory_state')}")
         failed = True
+    if not assertions.get("slab_carryover_proven"):
+        print(f"FAIL: Sprint 39 Slab World Carryover failed: {assertions.get('slab_carryover_state')}")
+        failed = True
+    if not assertions.get("first_touch_proven"):
+        print(f"FAIL: Sprint 40 First Touch failed: {assertions.get('first_touch_state')}")
+        failed = True
     if not assertions.get("gap_high_five_proven"):
         print(f"FAIL: High Five Across Time failed: pair={assertions.get('gap_high_five_pair')} 
state={assertions.get('gap_high_five_state')}")
         failed = True
 qa_screenshots/12_virtual_hand_1992.png | Bin 174854 -> 174807 bytes
 1 file changed, 0 insertions(+), 0 deletions(-)

Count    : 72
Average  : 
Sum      : 
Maximum  : 
Minimum  : 
Property : 




exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function 
Read-Range($path,$start,$end){$i=0; Get-Content -LiteralPath $path -Encoding UTF8 | ForEach-Object { $i++; if($i -ge 
$start -and $i -le $end){'"'{0,4} {1}' -f "'$i,$_} } }
Read-Range tools/qa/capture_screenshots.py 700 785; Read-Range player/src/main.js 900 980; Read-Range 
player/src/audio/spatial-audio.js 126 157; Get-ChildItem player/node_modules/three/src/objects/Line.js; git rev-parse 
HEAD:qa_screenshots/12_virtual_hand_1992.png; git hash-object qa_screenshots/12_virtual_hand_1992.png; @'"'
import json
r=json.load(open('qa_screenshots/qa_report.json',encoding='utf-8'))
print(r.keys(), r.get('page_errors'),r.get('console_errors'))
a=r['assertions']
print({k:a[k] for k in 
['first_touch_proven','slab_carryover_proven','slab_light_memory_proven','slab_carryover_state']})
f=a['first_touch_state']
print({k:f[k] for k in f if len(str(f[k]))<400})
'@ | python -B -" in D:\zippieland
 succeeded in 337ms:
 700             ft_mem_stress_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
 701             page.evaluate("""() => {
 702                 for (let c = 0; c < 10; c++) {
 703                     window.__ZIPPIELAND__.triggerFirstTouch();
 704                     if (c % 2 === 0) window.__ZIPPIELAND__.stepSim(11.35);
 705                     else { window.__ZIPPIELAND__.stepSim(3.5); window.__ZIPPIELAND__.cancelFirstTouch(); }
 706                 }
 707             }""")
 708             wait_frames(page, 2)
 709             ft_stress = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
 710             ft_mem_stress_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
 711             page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")
 712 
 713             def _max_quat_diff(m1, m2):
 714                 best = 0.0
 715                 for k, q1 in m1.items():
 716                     q2 = m2.get(k)
 717                     if not q2:
 718                         continue
 719                     d = max(abs(q1[i] - q2[i]) for i in range(4))
 720                     if d > best:
 721                         best = d
 722                 return round(best, 6)
 723 
 724             ft_orig_max_diff = _max_quat_diff(ft_iso_before["orig"], ft_12b_iso["orig"])
 725             ft_xray_max_diff = _max_quat_diff(ft_iso_before["xray"], ft_12b_iso["xray"])
 726             ft_enh_restore_diff = _max_quat_diff(ft_iso_before["enh"], ft_iso_after["enh"])
 727 
 728             expected_lm_ids = ['whale','monolith','prism','stairway','keyboard','castle']
 729             assertions["first_touch_state"] = {
 730                 "orig_rej": ft_orig_rej,
 731                 "split_rej": ft_split_rej,
 732                 "tl_rej": ft_tl_rej,
 733                 "xray_rej": ft_xray_rej,
 734                 "dock_enh": hand_dock_enh,
 735                 "dock_split": hand_dock_split,
 736                 "awake": ft_awake,
 737                 "trails": ft_trails,
 738                 "p12b": ft_12b,
 739                 "p12b_toast_hidden": ft_12b_toast_hidden,
 740                 "p12c": ft_12c,
 741                 "p12c_toast_hidden": ft_12c_toast_hidden,
 742                 "p12d": ft_12d,
 743                 "p12d_toast_hidden": ft_12d_toast_hidden,
 744                 "done": ft_done,
 745                 "dock_started": ft_dock_started,
 746                 "dock_cancelled": ft_dock_cancelled,
 747                 "mid_cancels": ft_mid_cancels,
 748                 "chimes_delta": chimes_after - chimes_before,
 749                 "orig_max_diff": ft_orig_max_diff,
 750                 "xray_max_diff": ft_xray_max_diff,
 751                 "enh_restore_diff": ft_enh_restore_diff,
 752                 "mem_base": ft_mem_base,
 753                 "mem_after": ft_mem_after,
 754                 "mem_stress_base": ft_mem_stress_base,
 755                 "mem_stress_after": ft_mem_stress_after,
 756                 "stress_10": ft_stress,
 757             }
 758             assertions["first_touch_proven"] = bool(
 759                 ft_orig_rej is False
 760                 and ft_split_rej is False
 761                 and ft_tl_rej is False
 762                 and ft_xray_rej is False
 763                 and hand_dock_enh["vrRight"] <= 1438
 764                 and hand_dock_enh["scrollW"] <= hand_dock_enh["clientW"] + 1
 765                 and hand_dock_split["vrRight"] <= 1438
 766                 and hand_dock_split["scrollW"] <= hand_dock_split["clientW"] + 1
 767                 and ft_awake and ft_awake.get("anchorCount") == 5
 768                 and ft_trails and ft_trails.get("phase") == "trails"
 769                 and ft_trails.get("trailsVisible") is True
 770                 and ft_trails.get("minTrailSamples", 0) >= 20
 771                 and ft_trails.get("maxTrailHeadError", 99) <= 0.001
 772                 and ft_12b and ft_12b.get("phase") == "pinch_universe"
 773                 and ft_12b.get("ringCount") == 3
 774                 and ft_12b.get("polyhedraCount") == 2
 775                 and ft_12b.get("starCount") == 24
 776                 and ft_12b.get("pinchMidErr", 99) <= 0.001
 777                 and 0.24 <= ft_12b.get("pinchGapMeters", 0) <= 0.33
 778                 and ft_12b_toast_hidden is True
 779                 and ft_12c and ft_12c.get("phase") == "palm_constellation"
 780                 and ft_12c.get("landmarkIds") == expected_lm_ids
 781                 and ft_12c.get("allLandmarksInViewport") is True
 782                 and ft_12c.get("minCenterSepPx", 0) >= 100
 783                 and ft_12c_toast_hidden is True
 784                 and ft_12d and ft_12d.get("phase") == "silhouette"
 785                 and ft_12d.get("echoVisible") is True
 900   const vp = vps[index];
 901   if (!vp) return;
 902   state.viewpointIndex = index;
 903   state.currentRideActive = false;
 904   camera.position.set(...vp.position);
 905   controls.target.set(...vp.target);
 906   controls.update();
 907   if (xrRig.inVR) xrRig.setRigPosition(vp.position[0], Math.max(0, vp.position[1] - 1.55), vp.position[2]);
 908   hud.setActiveViewpointButton(index);
 909 }
 910 
 911 function clearExhibit() {
 912   hud.hideToast?.();
 913   clearGroup(exhibitStage);
 914   clearGroup(state.highlightGroup);
 915   disposeLookingGlass();
 916   disposeDragonPuppets();
 917   disposeCarWind();
 918   disposeMonolithBlink();
 919   disposeKeyboardMemory();
 920   disposeSquisherFreeze();
 921   disposeStairwayMemory();
 922   disposeSlabLightMemory();
 923   firstTouch.dispose(state.bound, state.handSim);
 924   document.body.classList.remove('exhibit-hand');
 925   state.monolithFacadeMatsOrig.clear();
 926   state.monolithFacadeMatsEnh.clear();
 927   state.keyboardMeshesOrig.clear();
 928   state.keyboardMeshesEnh.clear();
 929   state.keyboardBaseY.clear();
 930   state.selectedBoneChain = [];
 931   if (state.bound) {
 932     state.bound.dispose();
 933     state.bound = null;
 934   }
 935   state.vm = null;
 936   state.monolithSim = null;
 937   state.keyboardSim?.stopAllVoices?.();
 938   state.keyboardSim = null;
 939   state.templeOrbSim = null;
 940   state.squisherSim = null;
 941   state.squisheeMatsOrig = [];
 942   state.squisheeMatsEnh = [];
 943   state.squisherBallMeshes = null;
 944   state.stairwayCelebration = 0;
 945   state.orbRitual = { charge: 0, holdingDesktop: false, completed: false };
 946   state.gapChamber = null;
 947   state.whaleWhisper = { aimSeconds: 0, callsAnswered: 0, completed: false, pulseFlash: 0, cooldown: 0 };
 948   state.whaleWelcome = { knowsVisitor: false, fired: false, active: false, elapsed: 0, bubbles: null, bubbleSeed: 
null, banner: null, bannerMat: null };
 949   state.templeWelcome = {
 950     knowsVisitor: false,
 951     fired: false,
 952     active: false,
 953     entryDelay: 0,
 954     elapsed: 0,
 955     columns: [],
 956     aisleLight: null,
 957     banner: null,
 958     bannerMat: null,
 959     ringMats: [],
 960     qEye1: null,
 961     qEye2: null,
 962     eyeAlignment: 0,
 963     orbScale: 0.01,
 964     heartbeatBoost: 0,
 965     columnsLit: 0,
 966     audioWave: false,
 967     audioLub: false,
 968     audioDub: false,
 969   };
 970   state.templeOrbLights = [];
 971   state.handSim = null;
 972   state.slabsHeadlightNodes = [];
 973   state.currentRideActive = false;
 974   xrRig.setTimeLensVisible(false);
 975   spatialAudio.clearEmitters();
 976   renderer.localClippingEnabled = false;
 977 }
 978 
 979 function enterHub() {
 980   clearExhibit();
 126       const co = this.ctx.createOscillator();
 127       co.type = 'sawtooth';
 128       co.frequency.value = 46;
 129       co.connect(cf).connect(cg).connect(cp);
 130       co.start();
 131       this.emitters.set('car', { panner: cp, gain: cg, osc: co, filter: cf, nodes: [co] });
 132     }
 133   }
 134 
 135   playChime(freq = 523.25, pos = [0, 1.5, 0], duration = 0.28) {
 136     if (!this.enabled) return;
 137     const ctx = this._ensureCtx();
 138     if (!ctx) return;
 139     const p = this._makePanner(pos[0], pos[1], pos[2], 1.8, 36);
 140     const g = ctx.createGain();
 141     const o = ctx.createOscillator();
 142     o.type = 'triangle';
 143     o.frequency.setValueAtTime(freq, ctx.currentTime);
 144     g.gain.setValueAtTime(0.0001, ctx.currentTime);
 145     g.gain.exponentialRampToValueAtTime(0.11, ctx.currentTime + 0.02);
 146     g.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + duration);
 147     o.connect(g).connect(p);
 148     o.start();
 149     this.chimeStarts += 1;
 150     o.stop(ctx.currentTime + duration + 0.02);
 151     o.onended = () => {
 152       try { p.disconnect(); g.disconnect(); } catch {}
 153     };
 154   }
 155 
 156   setEmitterPosition(id, x, y, z) {
 157     const em = this.emitters.get(id);


    Directory: D:\zippieland\player\node_modules\three\src\objects


Mode                 LastWriteTime         Length Name                                                                 
----                 -------------         ------ ----                                                                 
-a----        12/26/2026  11:26 PM           9040 Line.js                                                              
37f85ea6bc6870c0c4a3cbc68269426a3df5cb2b
22a2c02cda69f0cfb8ddba1623fd6c07f422d1b7
dict_keys(['console_errors', 'page_errors', 'assertions']) [] []
{'first_touch_proven': True, 'slab_carryover_proven': True, 'slab_light_memory_proven': True, 'slab_carryover_state': 
{'drawU_39_40_41': [0.03668, 0.03762, 0.03907], 'contact_errs': {'slab_white': 0.0, 'slab_red': 0.0, 'slab_green': 
0.0, 'slab_blue': 0.0, 'slab_yellow': 0.0, 'slab_cyan': 0.0, 'slab_magenta': 0.0}, 'cyan_arrived_len': 6, 
'cyan_shadow_active': True, 'magenta_arrived_len': 7, 'magenta_emissive_active': True, 'gather_ribbon_core_op': 0, 
'gather_ribbon_halo_op': 0, 'gather_spark_op': 0, 'beam_base_errs': [0.0, 0.0, 0.0, 0.0, 0.0, 0.0]}}
{'orig_rej': False, 'split_rej': False, 'tl_rej': False, 'xray_rej': False, 'dock_enh': {'vrRight': 1243.5078125, 
'scrollW': 1061, 'clientW': 1061}, 'dock_split': {'vrRight': 1290.0078125, 'scrollW': 1154, 'clientW': 1154}, 
'p12b_toast_hidden': True, 'p12c_toast_hidden': True, 'p12d_toast_hidden': True, 'dock_started': 'awakening', 
'mid_cancels': {'orig': True, 'split': True, 'timelens': True, 'xray': True, 'pose': True, 'exit': True}, 
'chimes_delta': 0, 'orig_max_diff': 0.0, 'xray_max_diff': 0.0, 'enh_restore_diff': 0.0, 'mem_base': {'geometries': 
2080, 'textures': 80, 'calls': 48}, 'mem_after': {'geometries': 2081, 'textures': 80, 'calls': 48}, 'mem_stress_base': 
{'geometries': 2598, 'textures': 88, 'calls': 48}, 'mem_stress_after': {'geometries': 2598, 'textures': 88, 'calls': 
48}}



codex
The saved report confirms all three suites passed, and the Slab captures look clean. I found two issues outside those 
checks. The baseline PNG differs from Git, and XR gesture polling stops when the performance starts. I'll verify the 
image difference and test the XR behavior with synthetic joint data.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
import subprocess,io
from PIL import Image, ImageChops
path='qa_screenshots/12_virtual_hand_1992.png'
a=Image.open(io.BytesIO(subprocess.check_output(['git','show','HEAD:'+path]))).convert('RGB')
b=Image.open(path).convert('RGB')
d=ImageChops.difference(a,b)
print('bbox',d.getbbox(), 'diff pixels',sum(p"'!=(0,0,0) for p in d.getdata()), '"'above 
dock',d.crop((0,0,1440,842)).getbbox())
'@ | python -B -
Select-String -Path player/node_modules/three/src/objects/Line.js -Pattern 'lineDistance' -Context 1,1; Select-String 
-Path player/node_modules/three/src/objects/Sprite.js -Pattern '_geometry' ; Select-String -Path 
player/src/visuals/edition-binder.js -Pattern 'dispose\\(|enhNodes|enhancedRoot|clear\\(' ; Get-Content 
exhibits/hand/scene/scene.json -TotalCount 24; Get-ChildItem exhibits/hand -Recurse -Filter *.glb | Select-Object 
FullName; node --version; git diff -U0 -- player/src/sim/hand-rig.js | Select-String '"'^@@'"'" in D:\zippieland
 succeeded in 375ms:
<stdin>:7: DeprecationWarning: Image.Image.getdata is deprecated and will be removed in Pillow 14 (2027-10-15). Use 
get_flattened_data instead.
bbox (155, 454, 1280, 900) diff pixels 17204 above dock (171, 454, 1262, 842)

  player\node_modules\three\src\objects\Line.js:140:	 */
> player\node_modules\three\src\objects\Line.js:141:	computeLineDistances() {
  player\node_modules\three\src\objects\Line.js:142:
  player\node_modules\three\src\objects\Line.js:149:			const positionAttribute = geometry.attributes.position;
> player\node_modules\three\src\objects\Line.js:150:			const lineDistances = [ 0 ];
  player\node_modules\three\src\objects\Line.js:151:
  player\node_modules\three\src\objects\Line.js:156:
> player\node_modules\three\src\objects\Line.js:157:				lineDistances[ i ] = lineDistances[ i - 1 ];
> player\node_modules\three\src\objects\Line.js:158:				lineDistances[ i ] += _vStart.distanceTo( _vEnd );
  player\node_modules\three\src\objects\Line.js:159:
  player\node_modules\three\src\objects\Line.js:161:
> player\node_modules\three\src\objects\Line.js:162:			geometry.setAttribute( 'lineDistance', new 
Float32BufferAttribute( lineDistances, 1 ) );
  player\node_modules\three\src\objects\Line.js:163:
  player\node_modules\three\src\objects\Line.js:165:
> player\node_modules\three\src\objects\Line.js:166:			warn( 'Line.computeLineDistances(): Computation only possible 
with non-indexed BufferGeometry.' );
  player\node_modules\three\src\objects\Line.js:167:
player\node_modules\three\src\objects\Sprite.js:12:let _geometry;
player\node_modules\three\src\objects\Sprite.js:69:		if ( _geometry === undefined ) {
player\node_modules\three\src\objects\Sprite.js:71:			_geometry = new BufferGeometry();
player\node_modules\three\src\objects\Sprite.js:82:			_geometry.setIndex( [ 0, 1, 2,	0, 2, 3 ] );
player\node_modules\three\src\objects\Sprite.js:83:			_geometry.setAttribute( 'position', new 
InterleavedBufferAttribute( interleavedBuffer, 3, 0, false ) );
player\node_modules\three\src\objects\Sprite.js:84:			_geometry.setAttribute( 'uv', new InterleavedBufferAttribute( 
interleavedBuffer, 2, 3, false ) );
player\node_modules\three\src\objects\Sprite.js:93:		this.geometry = _geometry;
player\src\visuals\edition-binder.js:570:  const enhancedRoot = gltf.scene.clone(true);
player\src\visuals\edition-binder.js:571:  enhancedRoot.name = `${exhibitId}_EnhancedLiteRoot`;
player\src\visuals\edition-binder.js:621:  enhancedRoot.traverse((obj) => {
player\src\visuals\edition-binder.js:647:  const enhNodes = new Map();
player\src\visuals\edition-binder.js:678:  indexHierarchy(enhancedRoot, enhNodes, enhReps, enhDefs);
player\src\visuals\edition-binder.js:891:    enhancedRoot.updateMatrixWorld(true);
player\src\visuals\edition-binder.js:893:    enhancedRoot.traverse((obj) => {
player\src\visuals\edition-binder.js:967:    enhancedRoot.traverse((obj) => {
player\src\visuals\edition-binder.js:1305:    enhancedRoot,
player\src\visuals\edition-binder.js:1309:    enhNodes,
player\src\visuals\edition-binder.js:1360:        enhancedRoot.visible = true;
player\src\visuals\edition-binder.js:1365:        setGroupClipping(enhancedRoot, enhancedClipPlane);
player\src\visuals\edition-binder.js:1370:        enhancedRoot.visible = false;
player\src\visuals\edition-binder.js:1378:        enhancedRoot.visible = true;
player\src\visuals\edition-binder.js:1381:        setGroupClipping(enhancedRoot, null);
player\src\visuals\edition-binder.js:1408:    dispose() {
player\src\visuals\edition-binder.js:1409:      envMap.dispose();
{
  "schemaVersion": "1.0.0",
  "exhibitId": "hand",
  "format": "rend386",
  "coordinateBasis": {
    "source": "left-handed, Y-up, +Z into screen, degrees, RYXZ",
    "canonical": "right-handed, Y-up, +Z out of screen, meters",
    "worldScaleMetersPerUnit": 0.004,
    "note": "4A- museum display scale (0.004 m/unit vs 0.001 m/unit native) so Dave Stampe??Ts 1992 VR hand fills a 
gallery plinth."
  },
  "globals": {
    "ambient": 88,
    "skyColorDecoded": {
      "hex": "#081024",
      "rgb": [
        8,
        16,
        36
      ]
    },
    "groundColorDecoded": {
      "hex": "#141a2b",
      "rgb": [
        20,

FullName : D:\zippieland\exhibits\hand\original\scene.glb

v25.9.0
warning: in the working copy of 'player/src/sim/hand-rig.js', LF will be replaced by CRLF the next time Git touches it
@@ -75,0 +76,8 @@ const POSES = {
@@ -110,0 +119,48 @@ export class VirtualHandSim {



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function 
Read-Range($path,$start,$end){$i=0; Get-Content -LiteralPath $path -Encoding UTF8 | ForEach-Object { $i++; if($i -ge 
$start -and $i -le $end){'"'{0,4} {1}' -f "'$i,$_} } }
Read-Range player/src/visuals/edition-binder.js 646 681; Read-Range player/src/visuals/edition-binder.js 1405 1427; 
Read-Range player/src/main.js 6820 6869; Read-Range player/src/main.js 2186 2221; Get-Content 
research/Astra_Sprint40_Design.md -Tail 410 | Select-String -Pattern '"'stress|GPU|dispose|isolation|wave|timestep' 
-Context 1,2; Select-String -Path player/src/xr/xr-rig.js -Pattern 'onExhibitAction' -Context 3,3; Get-Content 
qa_screenshots/qa_report.json -Encoding UTF8 -Raw | ConvertFrom-Json | ForEach-Object { 
"'$_.assertions.first_touch_state.p12c; $_.assertions.first_touch_state.stress_10 }' in D:\zippieland
 succeeded in 348ms:
 646   const origNodes = new Map();
 647   const enhNodes = new Map();
 648   const xrayNodes = new Map();
 649   const origReps = new Map(); // placementId -> Map<runtimeOrdinal, Object3D>
 650   const enhReps = new Map();
 651   const xrayReps = new Map();
 652 
 653   const origDefs = new Map();
 654   const enhDefs = new Map();
 655   const xrayDefs = new Map();
 656 
 657   function indexHierarchy(root, nodeMap, repMap, defMap = null) {
 658     root.traverse((obj) => {
 659       const u = obj.userData;
 660       if (u?.vrmlDef && defMap && !defMap.has(u.vrmlDef)) defMap.set(u.vrmlDef, obj);
 661       const id = u?.placementId;
 662       if (!id) return;
 663 
 664       if (Number.isInteger(u.runtimeOrdinal)) {
 665         // Multi-rep node (avoid duplicating multi-primitive child meshes under the same rep group)
 666         if (obj.parent?.userData?.runtimeOrdinal != null) return;
 667         if (!repMap.has(id)) repMap.set(id, new Map());
 668         repMap.get(id).set(u.runtimeOrdinal, obj);
 669         return;
 670       }
 671 
 672       if (obj.parent?.userData?.placementId !== id && !nodeMap.has(id)) {
 673         nodeMap.set(id, obj);
 674       }
 675     });
 676   }
 677   indexHierarchy(originalRoot, origNodes, origReps, origDefs);
 678   indexHierarchy(enhancedRoot, enhNodes, enhReps, enhDefs);
 679   indexHierarchy(xrayRoot, xrayNodes, xrayReps, xrayDefs);
 680 
 681   // Set initial visibility for ##MULTI representations (runtimeOrdinal = 1 visible)
1405       }
1406       if (microBubbles) microBubbles.update(dt, time);
1407     },
1408     dispose() {
1409       envMap.dispose();
1410     },
1411   };
1412 }
6820     boundNodeCount: state.bound?.boundNodeCount ?? 0,
6821     boundRepGroupCount: state.bound?.boundRepGroupCount ?? 0,
6822     cameraPos: camera.position.toArray(),
6823     cameraTarget: controls.target.toArray(),
6824   }),
6825   enterHub: () => enterHub(),
6826   enterExhibit: (id, opts) => enterExhibit(id, opts),
6827   setEdition: (ed, split) => setEdition(ed, split),
6828   setSplitRatio: (r) => {
6829     state.splitRatio = r;
6830     hud.updateEditionUI(state.edition, state.splitActive, state.splitRatio);
6831   },
6832   setCamera: (pos, target) => {
6833     camera.position.set(...pos);
6834     controls.target.set(...target);
6835     controls.update();
6836   },
6837   triggerMonolith: (id) => state.monolithSim?.trigger(id),
6838   stepSim: (sec) => {
6839     let rem = Math.max(0, sec);
6840     while (rem > 1e-6) {
6841       const d = Math.min(0.1, rem);
6842       rem -= d;
6843       state.simTime += d;
6844       if (state.vm) state.vm.step(d);
6845       if (state.monolithSim) state.monolithSim.step(d);
6846       if (state.keyboardSim) {
6847         state.keyboardSim.step(d);
6848         stepKeyboardMemory(d);
6849       }
6850       if (state.handSim) stepHandSimulation(d, null);
6851       if (state.templeOrbSim) state.templeOrbSim.step(d);
6852       if (state.squisherSim) {
6853         state.squisherSim.step(d);
6854         stepSquisherFreeze();
6855       }
6856       if (state.whaleWhisper.cooldown > 0) state.whaleWhisper.cooldown = Math.max(0, state.whaleWhisper.cooldown 
- d);
6857       if (state.exhibitId === 'scuba') {
6858         stepWhaleWelcome(d);
6859         stepLookingGlass(d);
6860       }
6861       if (state.exhibitId === 'figures') applyDragonPuppets(d);
6862       if (state.exhibitId === 'car') stepCarWind(d);
6863       if (state.exhibitId === 'monolith') stepMonolithBlink(d);
6864       if (state.exhibitId === 'temple') stepTempleWelcome(d);
6865       if (state.exhibitId === 'stairway') {
6866         updateStairwaySeals();
6867         stepStairwayMemory();
6868       }
6869       if (state.exhibitId === 'slabs') {
2186   const beamTex = _makeSlabBeamTex();
2187   sl.ownedTexs.push(beamTex);
2188   const shaftH = 2.45;
2189   sl.shaftH = shaftH;
2190   const shaftGeo = new THREE.CylinderGeometry(0.18, 0.045, shaftH, 16, 1, true);
2191   const shaftMat = new THREE.MeshBasicMaterial({
2192     map: beamTex,
2193     color: '#ffffff',
2194     transparent: true,
2195     opacity: 0,
2196     blending: THREE.AdditiveBlending,
2197     depthWrite: false,
2198     side: THREE.DoubleSide,
2199     toneMapped: false,
2200   });
2201   const shaftMesh = new THREE.Mesh(shaftGeo, shaftMat);
2202   shaftMesh.position.set(SLAB_PRISM_POS.x, SLAB_PRISM_POS.y + shaftH * 0.5, SLAB_PRISM_POS.z);
2203   root.add(shaftMesh);
2204 
2205   const uHaloGeo = new THREE.CylinderGeometry(0.46, 0.13, shaftH, 16, 1, true);
2206   const uHaloMat = new THREE.MeshBasicMaterial({
2207     map: beamTex,
2208     color: '#d8f4ff',
2209     transparent: true,
2210     opacity: 0,
2211     blending: THREE.AdditiveBlending,
2212     depthWrite: false,
2213     side: THREE.DoubleSide,
2214     toneMapped: false,
2215   });
2216   const uHaloMesh = new THREE.Mesh(uHaloGeo, uHaloMat);
2217   uHaloMesh.position.copy(shaftMesh.position);
2218   root.add(uHaloMesh);
2219 
2220   sl.unityShaft = shaftMesh;
2221   sl.unityHalo = uHaloMesh;

  
> ### GPU ownership
  
  Use three deduplicated registries.
  
> One idempotent disposal function removes the root, disposes each owned resource once, clears histories and 
references, restores Enhanced pose ownership, and resets the button.
  
  Never register source GLB geometries, source materials, shared Three.js sprite geometry, or binder-owned textures.
  Front Palm Profile Curl Finger Pivots |
> Open Wave Pinch Peace Fist Touch (G) Lens (O) |
  X-Ray CRT | Audio Off Enter VR
  ```
  | HUD hygiene | Toast hidden for all three screenshots |
> | Isolation | Original and X-Ray transforms match an independently advanced baseline simulation |
  | Completion | Idle by 11.3 s, completion counter increments exactly once |
  | Restoration | Enhanced returns to underlying pose and rotation within 0.001 radians |
> | GPU cleanup | Zero owned geometries, materials, textures and FX roots |
  | Dock | Enter VR right edge ? 1438 px and no horizontal overflow |
  | Audio Off | Zero new chime oscillator starts |
> | Stress | Ten mixed completion/cancel cycles, no duplicate disposal or resource growth |
  
  Include cancellation during the universe via Original, Split, Time Lens, X-Ray, pose selection, and exhibit exit. 
Each must synchronously remove the root before the next render.
  player\src\xr\xr-rig.js:330:        else if (act === 'toggleEdition') this.callbacks.onToggleEdition?.();
  player\src\xr\xr-rig.js:331:        else if (act === 'toggleSplit') this.callbacks.onToggleSplit?.();
  player\src\xr\xr-rig.js:332:        else if (act === 'returnHub') this.callbacks.onReturnHub?.();
> player\src\xr\xr-rig.js:333:        else if (act === 'exhibitAction') this.callbacks.onExhibitAction?.();
  player\src\xr\xr-rig.js:334:        else if (act === 'toggleSnap') {
  player\src\xr\xr-rig.js:335:          this.snapAngleDeg = this.snapAngleDeg === 30 ? 45 : 30;
  player\src\xr\xr-rig.js:336:          this._updateWristSnapLabel();

phase                  : palm_constellation
elapsed                : 6.6
completedCount         : 0
rootPresent            : True
anchorCount            : 5
anchorLocalTips        : {@{name=thumb; tip=System.Object[]}, @{name=index; tip=System.Object[]}, @{name=middle; 
                         tip=System.Object[]}, @{name=ring; tip=System.Object[]}...}
trailsVisible          : False
minTrailSamples        : 40
maxTrailHeadError      : 0
universeVisible        : False
ringCount              : 3
polyhedraCount         : 2
starCount              : 24
pinchGapMeters         : 0.285
pinchMidErr            : 0
constellationVisible   : True
landmarkIds            : {whale, monolith, prism, stairway...}
landmarkBounds         : {@{id=whale; minX=1054.8; maxX=1169.7; minY=308.7; maxY=364.8; inView=True}, @{id=monolith; 
                         minX=882.1; maxX=953.6; minY=137.1; maxY=223.4; inView=True}, @{id=prism; minX=460.2; 
                         maxX=578.2; minY=145; maxY=209.6; inView=True}, @{id=stairway; minX=287.3; maxX=387; 
                         minY=292.3; maxY=372.9; inView=True}...}
allLandmarksInViewport : True
minCenterSepPx         : 219.5
echoVisible            : False
echoUniqueSegs         : 0
ownedGeoCount          : 30
ownedMatCount          : 41
ownedTexCount          : 1


phase                  : idle
elapsed                : 0
completedCount         : 6
rootPresent            : False
anchorCount            : 0
anchorLocalTips        : {}
trailsVisible          : False
minTrailSamples        : 0
maxTrailHeadError      : 0
universeVisible        : False
ringCount              : 0
polyhedraCount         : 0
starCount              : 0
pinchGapMeters         : 0
pinchMidErr            : 0
constellationVisible   : False
landmarkIds            : {}
landmarkBounds         : {}
allLandmarksInViewport : False
minCenterSepPx         : 0
echoVisible            : False
echoUniqueSegs         : 0
ownedGeoCount          : 0
ownedMatCount          : 0
ownedTexCount          : 0




exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player
@'
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {FirstTouchController} from './src/visuals/first-touch.js';
import {VirtualHandSim} from './src/sim/hand-rig.js';
import {readFileSync as read} from 'node:fs';
globalThis.document={getElementById:()=>null,createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorSt
op(){}}),fillRect(){}})})};
const sceneData=JSON.parse(read('../exhibits/hand/scene/scene.json','utf8'));
const bytes=read('../exhibits/hand/original/scene.glb');
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
const index=root=>{const m=new Map();root.traverse(o=>{let 
id=o.userData.placementId;if(id&&"'!m.has(id)&&!Number.isInteger(o.userData.runtimeOrdinal))m.set(id,o)});return m};
const enhancedRoot=scene.clone(),enhancedExtrasGroup=new THREE.Group();
const bound={sceneData,enhancedRoot,enhancedExtrasGroup,enhNodes:index(enhancedRoot),origNodes:index(scene),xrayNodes:i
ndex(scene.clone())};
const firstTouch=new FirstTouchController({}), state={bound,handSim:new VirtualHandSim(sceneData)};
const renderer={xr:{getReferenceSpace:()=>({}),getSession:()=>({inputSources:sources})}};
const isFirstTouchEligible=()=>true, triggerFirstTouch=()=>firstTouch.trigger(bound,state.handSim);
const src=read('"'./src/main.js','utf8');
const step=eval('('+src.slice(src.indexOf('function stepHandSimulation('),src.indexOf('function clearGroup('))+')');
const hand={get:key=>key},sources=[{hand,handedness:'right'}];
let lost=false,open=false;
const xr={getJointPose(k){if(lost)return null;let 
x=k==='thumb-tip'?(open?.09:.01):0,y=k==='wrist'?0:k.endsWith('tip')?.18:k.endsWith('metacarpal')?.05:.1;return 
{transform:{position:{x,y,z:0}}}}};
const run=(n,frame)=>{for(let i=0;i<n;i++)step(1/60,frame)};
console.log('bound',bound.enhNodes.size);
run(12,xr);console.log('start',firstTouch.phase);run(317,xr); console.log('pinch still held 
at',firstTouch.elapsed,firstTouch.phase);
open=true;run(30,xr);console.log('open for 500ms',firstTouch.xrOpenHold,firstTouch.xrPendingOpen);
lost=true;run(10,xr);console.log('null poses',firstTouch.sim.xrActive,firstTouch.sim.poseName);
firstTouch.cancel(bound,state.handSim);console.log('retained 
palm',"'!!firstTouch.palmObj,firstTouch.palmObj?.parent!=null);

'"'@ | node --input-type=module -" in D:\zippieland
 succeeded in 264ms:
bound 12
start awakening
pinch still held at 5.2999999999999865 palm_constellation
open for 500ms 0 false
null poses true wave
retained palm true true

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player
@'
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {FirstTouchController} from './src/visuals/first-touch.js';
import {VirtualHandSim} from './src/sim/hand-rig.js';
import {readFileSync as read} from 'node:fs';
globalThis.document={getElementById:()=>null,createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorSt
op(){}}),fillRect(){}})})};
const sceneData=JSON.parse(read('../exhibits/hand/scene/scene.json','utf8'));
const bytes=read('../exhibits/hand/original/scene.glb');
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
const index=root=>{const m=new Map();root.traverse(o=>{let 
id=o.userData.placementId;if(id&&"'!m.has(id)&&!Number.isInteger(o.userData.runtimeOrdinal))m.set(id,o)});return m};
const enhancedRoot=scene.clone(),enhancedExtrasGroup=new THREE.Group();
const bound={sceneData,enhancedRoot,enhancedExtrasGroup,enhNodes:index(enhancedRoot),origNodes:index(scene),xrayNodes:i
ndex(scene.clone())};
const firstTouch=new FirstTouchController({}), state={bound,handSim:new VirtualHandSim(sceneData)};
const renderer={xr:{getReferenceSpace:()=>({}),getSession:()=>({inputSources:sources})}};
const isFirstTouchEligible=()=>true, triggerFirstTouch=()=>firstTouch.trigger(bound,state.handSim);
const src=read('"'./src/main.js','utf8');
const step=eval('('+src.slice(src.indexOf('function stepHandSimulation('),src.indexOf('function clearGroup('))+')');
const hand={get:key=>key},sources=[{hand,handedness:'right'}];
let lost=false,open=false;
const xr={getJointPose(k){if(lost)return null;let 
x=k==='thumb-tip'?(open?.09:.01):0,y=k==='wrist'?0:k.endsWith('tip')?.18:k.endsWith('metacarpal')?.05:.1;return 
{transform:{position:{x,y,z:0}}}}};
const run=(n,frame)=>{for(let i=0;i<n;i++)step(1/60,frame)};
console.log('bound',bound.enhNodes.size);
const disposal=new Map();
const watch=()=>{for(const s of [firstTouch.ownedGeos,firstTouch.ownedMats,firstTouch.ownedTexs])for(const r of 
s)if("'!disposal.has(r)){disposal.set(r,0);r.addEventListener('"'dispose',()=>disposal.set(r,disposal.get(r)+1))}};
state.handSim.setPose('peace');run(90);triggerFirstTouch();watch();run(99);
console.log('trail travel(m)',firstTouch.anchors.map(a=>a.history[0].distanceTo(a.history.at(-1))));
run(132);const tips=firstTouch.anchors.slice(0,2).map(a=>a.obj.localToWorld(a.localTip.clone()));
console.log('gap',tips[0].distanceTo(tips[1]),'mid 
error',tips[0].lerp(tips[1],.5).distanceTo(firstTouch.universeGroup.getWorldPosition(new THREE.Vector3())));
run(165);const before=firstTouch.arcLines.map(a=>a.geometry.getAttribute('lineDistance'));run(1);
console.log('replaced 
attributes',firstTouch.arcLines.filter((a,i)=>a.geometry.getAttribute('lineDistance')"'!==before[i]).length);
run(182);watch();console.log('"'echo',firstTouch.echoUniqueSegs);run(100);firstTouch.dispose(bound,state.handSim);
console.log('disposals',disposal.size,'bad counts',[...disposal.values()].filter(n=>n"'!==1).length);
state.handSim=new VirtualHandSim(sceneData);
const ref=new VirtualHandSim(sceneData);
triggerFirstTouch();
for(let i=0;i<77;i++){ref.step(.05);step(.05)}
const dev=()=>Math.max(...ref.segments.map((s,i)=>Math.max(...s.curDeg.map((v,j)=>Math.abs(v-state.handSim.segments[i].
curDeg[j])))));
console.log('"'wave at 20 fps, 3.85s max deg diff',dev());

'@ | node --input-type=module -" in D:\zippieland
 succeeded in 266ms:
bound 12
trail travel(m) [
  0.2727708304282262,
  0.2356694503796622,
  0.1789907512872342,
  0.2649149394046408,
  0.24658917587804263
]
gap 0.2850165310995906 mid error 0
replaced attributes 6
echo 11
disposals 75 bad counts 0
wave at 20 fps, 3.85s max deg diff 0.4891762765321239

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player
@'
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {FirstTouchController} from './src/visuals/first-touch.js';
import {VirtualHandSim} from './src/sim/hand-rig.js';
import {readFileSync as read} from 'node:fs';
globalThis.document={getElementById:()=>null,createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorSt
op(){}}),fillRect(){}})})};
const sceneData=JSON.parse(read('../exhibits/hand/scene/scene.json','utf8'));
const bytes=read('../exhibits/hand/original/scene.glb');
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
const index=root=>{const m=new Map();root.traverse(o=>{let 
id=o.userData.placementId;if(id&&"'!m.has(id)&&!Number.isInteger(o.userData.runtimeOrdinal))m.set(id,o)});return m};
const enhancedRoot=scene.clone(),enhancedExtrasGroup=new THREE.Group();
const bound={sceneData,enhancedRoot,enhancedExtrasGroup,enhNodes:index(enhancedRoot),origNodes:index(scene),xrayNodes:i
ndex(scene.clone())};
const firstTouch=new FirstTouchController({}), state={bound,handSim:new VirtualHandSim(sceneData)};
const renderer={xr:{getReferenceSpace:()=>({}),getSession:()=>({inputSources:sources})}};
const isFirstTouchEligible=()=>true, triggerFirstTouch=()=>firstTouch.trigger(bound,state.handSim);
const src=read('"'./src/main.js','utf8');
const step=eval('('+src.slice(src.indexOf('function stepHandSimulation('),src.indexOf('function clearGroup('))+')');
const hand={get:key=>key},sources=[{hand,handedness:'right'}];
let lost=false,open=false;
const xr={getJointPose(k){if(lost)return null;let 
x=k==='thumb-tip'?(open?.09:.01):0,y=k==='wrist'?0:k.endsWith('tip')?.18:k.endsWith('metacarpal')?.05:.1;return 
{transform:{position:{x,y,z:0}}}}};
const run=(n,frame)=>{for(let i=0;i<n;i++)step(1/60,frame)};
console.log('bound',bound.enhNodes.size);
for(let fps of [60,30,20]){state.handSim=new VirtualHandSim(sceneData);let ref=new VirtualHandSim(sceneData);const 
control=index(scene.clone());triggerFirstTouch();for(let 
i=0;i<Math.round(fps*3.85);i++){ref.step(1/fps);step(1/fps)}ref.applyToNodeMap(control);for(let key of ['origNodes','xr
ayNodes']){console.log(fps,key,Math.max(...ref.segments.map(({placementId:id})=>control.get(id).quaternion.angleTo(boun
d[key].get(id).quaternion))))}firstTouch.cancel(bound,state.handSim)}
run(8,xr); lost=true;run(75,xr);lost=false;run(4,xr);console.log('interrupted 
gesture',firstTouch.phase,firstTouch.xrPinchHold);
'@ | node --input-type=module -" in D:\zippieland
 succeeded in 271ms:
bound 12
60 origNodes 2.9802322387695312e-8
60 xrayNodes 2.9802322387695312e-8
30 origNodes 0.004360688438998388
30 xrayNodes 0.004360688438998388
20 origNodes 0.008537736648137778
20 xrayNodes 0.008537736648137778
interrupted gesture awakening 0.18333333333333332

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path 
tools/qa/capture_screenshots.py -Pattern '12_virtual_hand|cyan_shadow|magenta_emissive|slab_carryover_proven' ; 
Select-String -Path research/Astra_Sprint40_Design.md -Pattern 'A tracked pinch starts|byte-for-byte|independently 
advanced baseline' | Select-Object -Last 6; git status --short -- exhibits/hand sources; Get-Content 
research/Astra_Sprint40_Design.md -Tail 340 | Select-String -Pattern 'stepHandSimulation|substep|advance|base sim' 
-Context 2,3" in D:\zippieland
 succeeded in 249ms:

tools\qa\capture_screenshots.py:591:            page.screenshot(path=str(OUT_DIR / "12_virtual_hand_1992.png"))
tools\qa\capture_screenshots.py:592:            print("Captured 12_virtual_hand_1992.png")
tools\qa\capture_screenshots.py:927:                "cyan_shadow_active": 
sl_cyan_st["reactions"]["slab_cyan"]["shadow"] if sl_cyan_st else False,
tools\qa\capture_screenshots.py:929:                "magenta_emissive_active": 
sl_magenta_st["reactions"]["slab_magenta"]["emissive"] if sl_magenta_st else False,
tools\qa\capture_screenshots.py:935:            assertions["slab_carryover_proven"] = bool(
tools\qa\capture_screenshots.py:2531:    if not assertions.get("slab_carryover_proven"):
research\Astra_Sprint40_Design.md:3615:A tracked pinch starts the performance and preserves the pinch universe until 
opening is recognized. Buffer an early 
research\Astra_Sprint40_Design.md:3807:Preserve **`12_virtual_hand_1992.png`** byte-for-byte. Its existing capture 
uses the peace pose despite the comment 
research\Astra_Sprint40_Design.md:3851:| Isolation | Original and X-Ray transforms match an independently advanced 
baseline simulation |
research\Astra_Sprint40_Design.md:4202:A tracked pinch starts the performance and preserves the pinch universe until 
opening is recognized. Buffer an early opening gesture so a quick pinch-then-open still shows every beat.
research\Astra_Sprint40_Design.md:4379:Preserve **`12_virtual_hand_1992.png`** byte-for-byte. Its existing capture 
uses the peace pose despite the comment referring to pinch.
research\Astra_Sprint40_Design.md:4420:| Isolation | Original and X-Ray transforms match an independently advanced 
baseline simulation |
  ### Deterministic simulation
  
> The existing `stepSim()` advances in chunks up to 0.1 seconds and applies hand transforms only after its loop. That 
is insufficient for reliable trail history.
  
  Refactor the hand update into one shared helper called from both the animation loop and `stepSim()`.
  
> During First Touch, substep at a maximum of **1/60 second**, applying transforms and sampling fingertips during 
every substep. Preserve other exhibits' current stepping behavior.
  
  ### Audio and HUD
  
  | `12d_hand_1992_silhouette.png` | **9.65 s** | Single coherent eleven-segment luminous wireframe echo. |
  
> Add a QA-only manual-clock option so ordinary animation frames cannot advance the performance between `stepSim()` 
and screenshot capture. Rendering must continue. Restore normal timing after capture.
  
  Expose through `window.__ZIPPIELAND__`:
  
  | Visual hygiene | Zero visible landmarks, universe or trails in 12d |
  | HUD hygiene | Toast hidden for all three screenshots |
> | Isolation | Original and X-Ray transforms match an independently advanced baseline simulation |
  | Completion | Idle by 11.3 s, completion counter increments exactly once |
  | Restoration | Enhanced returns to underlying pose and rotation within 0.001 radians |
  | GPU cleanup | Zero owned geometries, materials, textures and FX roots |



codex
# Astra QA Review #40 - Zippieland

**Verdict: HOLD - three specific blockers.**  
**Visual review: GO. Slab World carryover: GO.**

I inspected all six requested files, the saved QA report, the five new and revised hero captures, and the Sprint 40 
design specification. I also independently exercised the hand controller against the actual HANDSM.FIG-derived GLB 
using Node and synthetic XR joint data.

### Scorecard

| Category | Score |
|---|---:|
| 12b - Pinch Universe | **9.8/10** |
| 12c - Palm Constellation | **9.9/10** |
| 12d - 1992 Silhouette | **9.5/10** |
| 13c/13d - Slab carryover | **9.9/10** |
| Craft & Isolation/Disposal Safety | **8.8/10** |
| Archival Purity | **9.0/10** |
| **Overall** | **9.3/10** |

**12c is the standout.** All six landmarks read distinctly, the keyboard clears the thumb, and the miniature castle 
establishes a beautiful transition into Sprint 41.

### Blocking findings

**40A - XR pinch-to-open sequencing**

`main.js:450-458` polls gestures only while First Touch is inactive. Consequently, the active performance cannot 
recognize or buffer an opening gesture.

My synthetic XR test reproduced three failures:

- A continuously held pinch advanced to the constellation at 5.30 seconds.
- A subsequent 500 ms open palm registered zero open-hold time.
- Missing joint poses left the temporary simulation XR-active.

Continue polling during playback, consume the buffered opening, and reset gesture timers on tracking loss. Physical 
Quest 3 validation remains outstanding.

**40B - Archival screenshot preservation**

`capture_screenshots.py:591` overwrites the protected baseline.

| Baseline | File size |
|---|---:|
| Committed `12_virtual_hand_1992.png` | 174,854 bytes |
| Current capture | 174,807 bytes |

I confirmed **17,204 changed pixels**. Restore the committed PNG and prevent future overwrites.

The original hand assets and `POSES.pinch` remain untouched. **Source-asset purity earns 10/10.** The archival 
screenshot requirement remains open.

**40C - Animated baseline isolation**

`main.js:445-480` advances the underlying hand differently during playback. The existing QA comparison uses a settled 
Peace pose, masking the difference.

Independent Wave-pose comparison produced:

| Frame rate | Maximum Original/X-Ray rotation divergence |
|---|---:|
| 60 FPS | ~0 radians |
| 30 FPS | 0.00436 radians |
| 20 FPS | 0.00854 radians |

Use identical underlying simulation stepping with and without First Touch, and add an animated Wave isolation test.

### Confirmed passes

- All 72 PNGs present. Saved report confirms all three requested proof flags and empty error arrays.
- Independently measured pinch gap **0.285017 m**, midpoint error zero, five genuinely moving trails and eleven echo 
segments.
- All **75 owned resources** in my completed-playback test received exactly one disposal event.
- **39A, 39B and 39C accepted**, including the floating-point arrival guard. Seven accurate contacts, clean filament 
gathering and anchored beam growth.

### Sprint 41 non-blocking polish

1. Strengthen the silhouette halo slightly for greater separation from the wooden hand.
2. Reuse dashed-arc `lineDistance` buffers and clear the retained `palmObj` reference during disposal.
3. Render intermediate frames during the ten-cycle stress test and explicitly gate Cyan/Magenta reaction assertions.

## Sprint 41 design seed - CONFIRMED

**1997 Fairy-tale Castle - "The Kingdom Draws Itself"**  
**0 Meshy credits ? Zero AI meshes ? Enhanced-only**

Foundation tracing  rising masonry  tower coronation  illuminated kingdom  golden-hour dissolve.

The miniature castle in 12c provides exactly the right narrative handoff.

**Astra recommendation:** Resolve 40A-40C and rerun targeted acceptance checks. The visual work deserves release 
without redesign.
tokens used
67,844
# Astra QA Review #40 - Zippieland

**Verdict: HOLD - three specific blockers.**  
**Visual review: GO. Slab World carryover: GO.**

I inspected all six requested files, the saved QA report, the five new and revised hero captures, and the Sprint 40 
design specification. I also independently exercised the hand controller against the actual HANDSM.FIG-derived GLB 
using Node and synthetic XR joint data.

### Scorecard

| Category | Score |
|---|---:|
| 12b - Pinch Universe | **9.8/10** |
| 12c - Palm Constellation | **9.9/10** |
| 12d - 1992 Silhouette | **9.5/10** |
| 13c/13d - Slab carryover | **9.9/10** |
| Craft & Isolation/Disposal Safety | **8.8/10** |
| Archival Purity | **9.0/10** |
| **Overall** | **9.3/10** |

**12c is the standout.** All six landmarks read distinctly, the keyboard clears the thumb, and the miniature castle 
establishes a beautiful transition into Sprint 41.

### Blocking findings

**40A - XR pinch-to-open sequencing**

`main.js:450-458` polls gestures only while First Touch is inactive. Consequently, the active performance cannot 
recognize or buffer an opening gesture.

My synthetic XR test reproduced three failures:

- A continuously held pinch advanced to the constellation at 5.30 seconds.
- A subsequent 500 ms open palm registered zero open-hold time.
- Missing joint poses left the temporary simulation XR-active.

Continue polling during playback, consume the buffered opening, and reset gesture timers on tracking loss. Physical 
Quest 3 validation remains outstanding.

**40B - Archival screenshot preservation**

`capture_screenshots.py:591` overwrites the protected baseline.

| Baseline | File size |
|---|---:|
| Committed `12_virtual_hand_1992.png` | 174,854 bytes |
| Current capture | 174,807 bytes |

I confirmed **17,204 changed pixels**. Restore the committed PNG and prevent future overwrites.

The original hand assets and `POSES.pinch` remain untouched. **Source-asset purity earns 10/10.** The archival 
screenshot requirement remains open.

**40C - Animated baseline isolation**

`main.js:445-480` advances the underlying hand differently during playback. The existing QA comparison uses a settled 
Peace pose, masking the difference.

Independent Wave-pose comparison produced:

| Frame rate | Maximum Original/X-Ray rotation divergence |
|---|---:|
| 60 FPS | ~0 radians |
| 30 FPS | 0.00436 radians |
| 20 FPS | 0.00854 radians |

Use identical underlying simulation stepping with and without First Touch, and add an animated Wave isolation test.

### Confirmed passes

- All 72 PNGs present. Saved report confirms all three requested proof flags and empty error arrays.
- Independently measured pinch gap **0.285017 m**, midpoint error zero, five genuinely moving trails and eleven echo 
segments.
- All **75 owned resources** in my completed-playback test received exactly one disposal event.
- **39A, 39B and 39C accepted**, including the floating-point arrival guard. Seven accurate contacts, clean filament 
gathering and anchored beam growth.

### Sprint 41 non-blocking polish

1. Strengthen the silhouette halo slightly for greater separation from the wooden hand.
2. Reuse dashed-arc `lineDistance` buffers and clear the retained `palmObj` reference during disposal.
3. Render intermediate frames during the ten-cycle stress test and explicitly gate Cyan/Magenta reaction assertions.

## Sprint 41 design seed - CONFIRMED

**1997 Fairy-tale Castle - "The Kingdom Draws Itself"**  
**0 Meshy credits ? Zero AI meshes ? Enhanced-only**

Foundation tracing  rising masonry  tower coronation  illuminated kingdom  golden-hour dissolve.

The miniature castle in 12c provides exactly the right narrative handoff.

**Astra recommendation:** Resolve 40A-40C and rerun targeted acceptance checks. The visual work deserves release 
without redesign.

Add the final regression gate:

```python
if not assertions.get("first_touch_proven"):
    print(f"FAIL: Sprint 40 First Touch: "
          f"{assertions.get('first_touch_state')}")
    sys.exit(1)
```

### Slab carryover assertions

Extend `getSlabLightMemoryState()` and retain every existing Sprint 39 test.

| Check | Required result |
|---|---|
| Contact times | Spark within 0.01 m of each of the seven contacts at its scheduled time |
| 0.39 / 0.40 / 0.41 s | Ribbon progress monotonically increasing |
| Cyan at 4.4 s | Sixth ordered arrival, correct spark position, shadow reaction begins |
| Magenta at 5.2 s | Seventh ordered arrival, correct spark position, emission reaction begins |
| 13c at 6.9 s | Seven visible growing filaments, core/halo/spark opacity zero |
| 7.45 / 7.60 / 7.80 s | Both beam bases within 0.001 m of prism Y |
| 13d at 8.0 s | Full-height unity beam, existing reaction counts 3 emissive and 3 transparent |
| Completion | Existing disposal, cancellation, headlight and ten-cycle checks remain green |

Store a separate `slab_carryover_proven` boolean and require it alongside `slab_light_memory_proven`.

---

## 7. Sprint 41 seed - 1997 Fairy-tale Castle
### "The Kingdom Draws Itself"

**0 credits  Zero AI meshes  Enhanced-only**

The miniature castle released from the hand becomes the next full-scale experience.

David R. Nadeau's existing castle contains 34 meshes assembled from VRML primitives. Turn that construction history 
into the spectacle.

1. **Survey** - golden foundation lines trace the existing castle footprint.
2. **Masonry** - luminous horizontal courses rise around the actual walls.
3. **Coronation** - procedural light spirals climb the towers and ignite their conical roofs.
4. **Kingdom** - miniature flags unfurl, windows illuminate sequentially, and a glowing drawbridge outline reaches 
toward the visitor.
5. **Golden hour** - the construction lines dissolve into the existing castle mood.

Carry forward the earlier castle polish backlog with procedural tower contact shadows and richer meadow variation.

The signature screenshot should show a castle halfway between geometric blueprint and completed fairy-tale kingdom.

---

**Astra's priority:** make **12c** the Sprint 40 poster image, **12b** the technical interaction showcase, and **12d** 
the emotional closing frame.

The hand that once represented the future of virtual reality now holds its history.

*This is an implementation specification. I verified the geometry, pose calculations, projection and Slab curve 
mathematics locally. No repository files or screenshots were modified, no credits were spent, and runtime Playwright 
and physical Quest 3 validation remain implementation acceptance tests.*

Astra_Sprint23_MidnightPerformance_QA.md
Astra_Sprint24_MidnightEncore_QA.md
Astra_Sprint25_MaestrosConstellation_QA.md
Astra_Sprint26_CuratorsDuet_QA.md
Astra_Sprint27_PortalOrchestra_QA.md
Astra_Sprint28_PortalConductor_Design.md
Astra_Sprint28_PortalConductor_QA.md
Astra_Sprint29_LivingScore_QA.md
Astra_Sprint30_SymphonyOfThirty_Design.md
Astra_Sprint30_SymphonyOfThirty_QA.md
Astra_Sprint31_EternalEncore_QA.md
Astra_Sprint32_WhaleLookingGlass_QA.md
Astra_Sprint33_DragonPuppets_QA.md
Astra_Sprint34_CarWind_QA.md
Astra_Sprint35_Design.md
Astra_Sprint35_MonolithBlinks_QA.md
Astra_Sprint36_Design.md
Astra_Sprint36_KeyboardMemory_QA.md
Astra_Sprint36_SignOff.md
Astra_Sprint37_Design.md
Astra_Sprint37_SquisherMarey_QA.md
Astra_Sprint38_Design.md
Astra_Sprint38_StairwayMemory_QA.md
Astra_Sprint39_Design.md
Astra_Sprint39_SlabLight_QA.md
Astra_Sprint40_Design.md
Astra_Sprint40_FirstTouch_QA.md
Astra_SprintB_Visual_QA.md
Astra_SprintC_Visual_QA.md
Astra_SprintD_Visual_QA.md
Astra_SprintE3_Visual_QA.md
Astra_SprintE_Visual_QA.md
Astra_SprintF1_Visual_QA.md
Astra_SprintG3_Triptych_QA.md
Astra_SprintG_FirstCrown_QA.md
Codex_Astra_Final_Take.md
Engine_Decision_Research_Prompt.md
Engine_Decision_Research_Report.md
Megatripolis_and_WorldsChat_Leads.md
Source_Asset_Technical_Audit.md

research\Astra_Sprint40_Design.md:4460:## 7. Sprint 41 seed - 1997 Fairy-tale Castle
research\Astra_Sprint40_Design.md:4461:### "The Kingdom Draws Itself"
research\Astra_Sprint40_FirstTouch_QA.md:19:You are Codex Astra performing formal QA Review #40 on Zippieland 
(D:\zippieland), branch 
research\Astra_Sprint40_FirstTouch_QA.md:64:- Up to 3 small non-blocking polish items to fold into Sprint 41.
research\Astra_Sprint40_FirstTouch_QA.md:65:- Confirmation of Sprint 41 design seed: 1997 Fairy-tale Castle - "The 
Kingdom Draws Itself" (0 cr, zero AI meshes).
research\Astra_Sprint40_FirstTouch_QA.md:2378:5. **Design seed for Sprint 41** (next world, 0 cr, zero AI meshes).
research\Astra_Sprint40_FirstTouch_QA.md:6210:## 7. Sprint 41 seed - 1997 Fairy-tale Castle
research\Astra_Sprint40_FirstTouch_QA.md:6211:### "The Kingdom Draws Itself"
research\Astra_Sprint40_FirstTouch_QA.md:6825:## 7. Sprint 41 seed - 1997 Fairy-tale Castle
research\Astra_Sprint40_FirstTouch_QA.md:6826:### "The Kingdom Draws Itself"
research\Astra_Sprint40_FirstTouch_QA.md:8190:# Astra QA Review #40 - Zippieland
research\Astra_Sprint40_FirstTouch_QA.md:8212:establishes a beautiful transition into Sprint 41.
research\Astra_Sprint40_FirstTouch_QA.md:8268:### Sprint 41 non-blocking polish
research\Astra_Sprint40_FirstTouch_QA.md:8274:## Sprint 41 design seed - CONFIRMED
research\Astra_Sprint40_FirstTouch_QA.md:8276:**1997 Fairy-tale Castle - "The Kingdom Draws Itself"**  
research\Astra_Sprint40_FirstTouch_QA.md:8287:# Astra QA Review #40 - Zippieland
research\Astra_Sprint40_FirstTouch_QA.md:8306:**12c is the standout.** All six landmarks read distinctly, the keyboard 
clears the thumb, and the miniature castle establishes a beautiful transition into Sprint 41.
research\Astra_Sprint40_FirstTouch_QA.md:8356:### Sprint 41 non-blocking polish
research\Astra_Sprint40_FirstTouch_QA.md:8362:## Sprint 41 design seed - CONFIRMED
research\Astra_Sprint40_FirstTouch_QA.md:8364:**1997 Fairy-tale Castle - "The Kingdom Draws Itself"**  
37f85ea6bc6870c0c4a3cbc68269426a3df5cb2b
37f85ea6bc6870c0c4a3cbc68269426a3df5cb2b
174854
72



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-Content 
research/Astra_Sprint40_FirstTouch_QA.md -Tail 86 | Select-Object -First 42; Get-Content player/src/main.js | 
Select-Object -Skip 438 -First 71; Select-String -Path player/src/visuals/first-touch.js -Pattern 
'xr|dispose|stepSubstep|palmObj|lineDistance|computeLineDistances|"'^import|''^export'"' ; Select-String -Path 
tools/qa/capture_screenshots.py -Pattern '12_virtual|wave_.*20fps|cyan_shadow|magenta_emissive|first_touch_proven|slab_
carryover_proven|mem_stress|stress_base'" in D:\zippieland
 succeeded in 201ms:
# Astra QA Review #40 - Zippieland

**Verdict: HOLD - three specific blockers.**  
**Visual review: GO. Slab World carryover: GO.**

I inspected all six requested files, the saved QA report, the five new and revised hero captures, and the Sprint 40 
design specification. I also independently exercised the hand controller against the actual HANDSM.FIG-derived GLB 
using Node and synthetic XR joint data.

### Scorecard

| Category | Score |
|---|---:|
| 12b - Pinch Universe | **9.8/10** |
| 12c - Palm Constellation | **9.9/10** |
| 12d - 1992 Silhouette | **9.5/10** |
| 13c/13d - Slab carryover | **9.9/10** |
| Craft & Isolation/Disposal Safety | **8.8/10** |
| Archival Purity | **9.0/10** |
| **Overall** | **9.3/10** |

**12c is the standout.** All six landmarks read distinctly, the keyboard clears the thumb, and the miniature castle 
establishes a beautiful transition into Sprint 41.

### Blocking findings

**40A - XR pinch-to-open sequencing**

`main.js:450-458` polls gestures only while First Touch is inactive. Consequently, the active performance cannot 
recognize or buffer an opening gesture.

My synthetic XR test reproduced three failures:

- A continuously held pinch advanced to the constellation at 5.30 seconds.
- A subsequent 500 ms open palm registered zero open-hold time.
- Missing joint poses left the temporary simulation XR-active.

Continue polling during playback, consume the buffered opening, and reset gesture timers on tracking loss. Physical 
Quest 3 validation remains outstanding.

**40B - Archival screenshot preservation**

`capture_screenshots.py:591` overwrites the protected baseline.

| Baseline | File size |
|---|---:|
| Committed `12_virtual_hand_1992.png` | 174,854 bytes |
  if (!firstTouch.isActive()) return false;
  const ok = firstTouch.cancel(state.bound, state.handSim);
  syncFirstTouchBtn();
  return ok;
}

function stepHandSimulation(dt, xrFrame = null) {
  if (!state.handSim || !state.bound) return;
  const refSpace = xrFrame ? renderer.xr.getReferenceSpace?.() : null;
  const inputSources = xrFrame ? renderer.xr.getSession?.()?.inputSources : null;

  // 40A: Poll XRHand gestures both while idle AND during active playback (tracks pinch-to-open & tracking loss)
  if (xrFrame && refSpace && inputSources && (isFirstTouchEligible() || firstTouch.isActive())) {
    firstTouch.pollXrGestures(xrFrame, refSpace, inputSources, dt, () => triggerFirstTouch());
  } else if (!xrFrame && firstTouch.xrTrackingActive) {
    firstTouch.pollXrGestures(null, null, null, dt, null);
  }

  // 40C: Step the underlying simulation identically with full dt whether First Touch is active or idle!
  state.handSim.step(dt);
  state.handSim.applyToNodeMap(state.bound.origNodes);
  state.handSim.applyToNodeMap(state.bound.xrayNodes);

  if (!firstTouch.isActive()) {
    state.handSim.applyToNodeMap(state.bound.enhNodes);
    return;
  }

  let rem = Math.max(0, dt);
  if (rem === 0) {
    firstTouch.sim?.applyToNodeMap(state.bound.enhNodes);
    state.bound.enhancedRoot?.updateWorldMatrix(true, true);
    return;
  }
  while (rem > 1e-6) {
    const d = Math.min(1 / 60, rem);
    rem -= d;
    if (firstTouch.isActive()) {
      firstTouch.stepSubstep(d, state.handSim, xrFrame, refSpace, inputSources);
    } else {
      state.handSim.applyToNodeMap(state.bound.enhNodes);
    }
  }
}

function clearGroup(g) {
  while (g.children.length > 0) g.remove(g.children[0]);
}

// Single source of truth for Original-mode background & exposure across ALL 13 exhibits!
function getOriginalExhibitEnv(exhibitId, bound) {
  switch (exhibitId) {
    case 'scuba':
      return { bgHex: bound?.sceneData?.globals?.skyColorDecoded?.hex || '#00009c', exposure: 1.0 };
    case 'monolith': return { bgHex: '#030510', exposure: 1.05 };
    case 'keyboard': return { bgHex: '#141822', exposure: 1.0 };
    case 'figures': return { bgHex: '#1e3d1e', exposure: 1.0 };
    case 'car': return { bgHex: '#285e8e', exposure: 1.08 };
    case 'room': return { bgHex: '#000000', exposure: 1.0 };
    case 'ogre_gallery': return { bgHex: '#141c2c', exposure: 1.0 };
    case 'hand': return { bgHex: '#0b1020', exposure: 1.0 };
    case 'slabs': return { bgHex: '#04050a', exposure: 1.0 };
    case 'castle': return { bgHex: '#162d5e', exposure: 1.0 };
    case 'temple': return { bgHex: '#040b18', exposure: 1.05 };
    case 'stairway': return { bgHex: '#020410', exposure: 1.05 };
    case 'squisher': return { bgHex: '#000000', exposure: 1.0 };
    default: return { bgHex: '#060917', exposure: 1.0 };
  }
}

function syncLightingAndBg() {

player\src\visuals\first-touch.js:4: * state.handSim, origNodes, xrayNodes, or source GLB geometry/materials.
player\src\visuals\first-touch.js:7:import * as THREE from 'three';
player\src\visuals\first-touch.js:8:import { VirtualHandSim, FIRST_TOUCH_PINCH } from '../sim/hand-rig.js';
player\src\visuals\first-touch.js:245:export class FirstTouchController {
player\src\visuals\first-touch.js:270:    this.palmObj = null;
player\src\visuals\first-touch.js:303:    // Quest 3 XR hand gesture state machine
player\src\visuals\first-touch.js:304:    this.xrPinchHold = 0;
player\src\visuals\first-touch.js:305:    this.xrOpenHold = 0;
player\src\visuals\first-touch.js:306:    this.xrRearmHold = 0;
player\src\visuals\first-touch.js:307:    this.xrRearmed = true;
player\src\visuals\first-touch.js:308:    this.xrTrackingActive = false;
player\src\visuals\first-touch.js:309:    this.xrPendingOpen = false;
player\src\visuals\first-touch.js:310:    this.xrHasSeenPinch = false;
player\src\visuals\first-touch.js:377:    this.dispose(bound, baseHandSim);
player\src\visuals\first-touch.js:398:      this.palmObj = bound.enhNodes.get(palmSeg.placementId) || null;
player\src\visuals\first-touch.js:399:      if (this.palmObj) {
player\src\visuals\first-touch.js:400:        const { box } = this._computeOwnLocalBox(this.palmObj, placementObjSet);
player\src\visuals\first-touch.js:523:    this.xrPendingOpen = false;
player\src\visuals\first-touch.js:524:    this.xrHasSeenPinch = false;
player\src\visuals\first-touch.js:546:    tmpIco.dispose();
player\src\visuals\first-touch.js:558:    tmpDod.dispose();
player\src\visuals\first-touch.js:744:    tmpMerged.dispose();
player\src\visuals\first-touch.js:805:    if (!this.palmObj || !this.root) return out.set(0, 0.614, 0);
player\src\visuals\first-touch.js:806:    out.copy(this.palmCenterLocal).applyMatrix4(this.palmObj.matrixWorld);
player\src\visuals\first-touch.js:811:  /** Detect real Quest 3 XRHand gestures independently of museum scale. */
player\src\visuals\first-touch.js:812:  pollXrGestures(xrFrame, referenceSpace, inputSources, dt, onTrigger) {
player\src\visuals\first-touch.js:814:      this.xrTrackingActive = false;
player\src\visuals\first-touch.js:815:      this.xrPinchHold = 0;
player\src\visuals\first-touch.js:816:      this.xrOpenHold = 0;
player\src\visuals\first-touch.js:817:      this.xrRearmHold = 0;
player\src\visuals\first-touch.js:818:      this.xrHasSeenPinch = false;
player\src\visuals\first-touch.js:819:      if (this.sim) this.sim.xrActive = false;
player\src\visuals\first-touch.js:821:    if (!xrFrame || !referenceSpace || !inputSources) {
player\src\visuals\first-touch.js:835:      const p = xrFrame.getJointPose(j, referenceSpace);
player\src\visuals\first-touch.js:847:    this.xrTrackingActive = true;
player\src\visuals\first-touch.js:861:    if (isPinch) this.xrPinchHold += dt; else this.xrPinchHold = 0;
player\src\visuals\first-touch.js:863:      this.xrOpenHold += dt;
player\src\visuals\first-touch.js:864:      this.xrRearmHold += dt;
player\src\visuals\first-touch.js:865:      if (this.xrRearmHold >= 0.35) this.xrRearmed = true;
player\src\visuals\first-touch.js:867:      this.xrOpenHold = 0;
player\src\visuals\first-touch.js:868:      this.xrRearmHold = 0;
player\src\visuals\first-touch.js:871:    if (!this.isActive() && this.xrRearmed && this.xrPinchHold >= 0.18) {
player\src\visuals\first-touch.js:872:      this.xrRearmed = false;
player\src\visuals\first-touch.js:873:      this.xrHasSeenPinch = true;
player\src\visuals\first-touch.js:875:    } else if (this.isActive() && isOpen && this.xrOpenHold >= 0.20) {
player\src\visuals\first-touch.js:876:      this.xrPendingOpen = true;
player\src\visuals\first-touch.js:882:  stepSubstep(dt, baseHandSim, xrFrame = null, referenceSpace = null, 
inputSources = null) {
player\src\visuals\first-touch.js:885:    // While XR pinch is actively held without a buffered open gesture, hold 
elapsed inside pinch_universe (<= 4.95s)
player\src\visuals\first-touch.js:886:    const holdForXrOpen = this.xrTrackingActive && this.xrHasSeenPinch && 
!this.xrPendingOpen;
player\src\visuals\first-touch.js:887:    if (holdForXrOpen && this.elapsed >= 4.90) {
player\src\visuals\first-touch.js:893:    if (this.xrPendingOpen && this.elapsed >= 5.00) {
player\src\visuals\first-touch.js:894:      this.xrPendingOpen = false;
player\src\visuals\first-touch.js:895:      this.xrHasSeenPinch = false;
player\src\visuals\first-touch.js:908:      this.dispose(this.bound, baseHandSim);
player\src\visuals\first-touch.js:922:    // Drive temporary sim (live XRHand if tracked, otherwise smooth desktop 
choreography!)
player\src\visuals\first-touch.js:923:    const xrApplied = xrFrame && referenceSpace && inputSources && 
this.xrTrackingActive
player\src\visuals\first-touch.js:924:      ? this.sim.applyXrHand(xrFrame, referenceSpace, inputSources)
player\src\visuals\first-touch.js:926:    if (!xrApplied) {
player\src\visuals\first-touch.js:927:      this.sim.xrActive = false;
player\src\visuals\first-touch.js:1097:        al.computeLineDistances();
player\src\visuals\first-touch.js:1158:    this.dispose(bound, baseHandSim);
player\src\visuals\first-touch.js:1163:  dispose(bound = this.bound, baseHandSim = null) {
player\src\visuals\first-touch.js:1168:    for (const g of this.ownedGeos) g.dispose?.();
player\src\visuals\first-touch.js:1169:    for (const m of this.ownedMats) m.dispose?.();
player\src\visuals\first-touch.js:1170:    for (const t of this.ownedTexs) t.dispose?.();
player\src\visuals\first-touch.js:1192:    this.palmObj = null;
player\src\visuals\first-touch.js:1200:    this.xrPendingOpen = false;
player\src\visuals\first-touch.js:1201:    this.xrHasSeenPinch = false;
player\src\visuals\first-touch.js:1202:    this.xrPinchHold = 0;
player\src\visuals\first-touch.js:1203:    this.xrOpenHold = 0;
player\src\visuals\first-touch.js:1204:    this.xrRearmHold = 0;
tools\qa\capture_screenshots.py:591:            p12_path = OUT_DIR / "12_virtual_hand_1992.png"
tools\qa\capture_screenshots.py:594:                print("Captured 12_virtual_hand_1992.png")
tools\qa\capture_screenshots.py:596:                print("Preserved existing archival baseline 
12_virtual_hand_1992.png")
tools\qa\capture_screenshots.py:724:            ft_mem_stress_base = page.evaluate("() => 
window.__ZIPPIELAND__.getRendererMemoryInfo()")
tools\qa\capture_screenshots.py:734:            ft_mem_stress_after = page.evaluate("() => 
window.__ZIPPIELAND__.getRendererMemoryInfo()")
tools\qa\capture_screenshots.py:764:                "wave_orig_diff_20fps": ft_wave_orig_diff,
tools\qa\capture_screenshots.py:765:                "wave_xray_diff_20fps": ft_wave_xray_diff,
tools\qa\capture_screenshots.py:769:                "mem_stress_base": ft_mem_stress_base,
tools\qa\capture_screenshots.py:770:                "mem_stress_after": ft_mem_stress_after,
tools\qa\capture_screenshots.py:773:            assertions["first_touch_proven"] = bool(
tools\qa\capture_screenshots.py:824:                and ft_mem_stress_after["geometries"] == 
ft_mem_stress_base["geometries"]
tools\qa\capture_screenshots.py:825:                and ft_mem_stress_after["textures"] == 
ft_mem_stress_base["textures"]
tools\qa\capture_screenshots.py:944:                "cyan_shadow_active": 
sl_cyan_st["reactions"]["slab_cyan"]["shadow"] if sl_cyan_st else False,
tools\qa\capture_screenshots.py:946:                "magenta_emissive_active": 
sl_magenta_st["reactions"]["slab_magenta"]["emissive"] if sl_magenta_st else False,
tools\qa\capture_screenshots.py:952:            assertions["slab_carryover_proven"] = bool(
tools\qa\capture_screenshots.py:2550:    if not assertions.get("slab_carryover_proven"):
tools\qa\capture_screenshots.py:2553:    if not assertions.get("first_touch_proven"):



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$f=Get-Content 
player/src/visuals/first-touch.js; $f[365..390]; $f[507..528]; $f[811..951]; $f[1185..1211]; $m=Get-Content 
player/src/main.js; $m[407..438]; Select-String -Path player/src/main.js -Pattern 
'"'stepHandSimulation|applyXrHand|xrTrackingActive|xrHasSeenPinch|xrRearmed'; "'$q=Get-Content 
tools/qa/capture_screenshots.py; $q[589..598]; $q[677..735]; $q[811..825]; $q[951..968]; node -v' in D:\zippieland
 succeeded in 273ms:
    }
    return { box, meshes };
  }

  trigger(bound, baseHandSim) {
    if (!bound || !baseHandSim) return false;
    if (this.isActive()) {
      this.cancel(bound, baseHandSim);
      return true;
    }

    this.dispose(bound, baseHandSim);
    this.bound = bound;
    this.sim = new VirtualHandSim(bound.sceneData);
    this.sim.copyStateFrom(baseHandSim);
    // Start smoothly from wave for the luminous fingertip sweep
    this.sim.setPose('wave');

    const root = new THREE.Group();
    root.name = 'FirstTouchRoot';
    bound.enhancedExtrasGroup.add(root);
    this.root = root;
    this.root.updateWorldMatrix(true, false);

    // Build placement lookup set from ENHANCED node map
    const placementObjSet = new Set(bound.enhNodes.values());
    }

    // B. Pinch universe
    this._buildPinchUniverse(beadTex);

    // C. Palm constellation (6 miniature museum landmarks)
    this._buildPalmConstellation(beadTex);

    // State init
    this.phase = 'awakening';
    this.elapsed = 0;
    this.firedUniverseCue = false;
    this.firedConstellationCue = false;
    this.firedSilhouetteCue = false;
    this.toastHidden = false;
    this.xrPendingOpen = false;
    this.xrHasSeenPinch = false;

    const btn = document.getElementById('btn-first-touch');
    if (btn) btn.classList.add('active');
    this.hud?.showToast('The First Touch ??" 1992 reaches across time. (G to cancel)', 1600);
    this.onStateChange?.('awakening');
  pollXrGestures(xrFrame, referenceSpace, inputSources, dt, onTrigger) {
    const resetTracking = () => {
      this.xrTrackingActive = false;
      this.xrPinchHold = 0;
      this.xrOpenHold = 0;
      this.xrRearmHold = 0;
      this.xrHasSeenPinch = false;
      if (this.sim) this.sim.xrActive = false;
    };
    if (!xrFrame || !referenceSpace || !inputSources) {
      resetTracking();
      return null;
    }
    const src = [...inputSources].find((s) => s.hand && s.handedness === 'right')
      || [...inputSources].find((s) => s.hand);
    if (!src) {
      resetTracking();
      return null;
    }
    const hand = src.hand;
    const getPos = (name) => {
      const j = hand.get(name);
      if (!j) return null;
      const p = xrFrame.getJointPose(j, referenceSpace);
      if (!p) return null;
      const v = p.transform.position;
      return new THREE.Vector3(v.x, v.y, v.z);
    };
    const thumbTip = getPos('thumb-tip');
    const indexTip = getPos('index-finger-tip');
    const wrist = getPos('wrist');
    if (!thumbTip || !indexTip || !wrist) {
      resetTracking();
      return null;
    }
    this.xrTrackingActive = true;

    const gap = thumbTip.distanceTo(indexTip);
    const fingers = ['index', 'middle', 'ring', 'pinky'];
    let extended = 0;
    for (const f of fingers) {
      const mcp = getPos(`${f}-finger-metacarpal`);
      const tip = getPos(`${f}-finger-tip`);
      if (mcp && tip && tip.distanceTo(wrist) > mcp.distanceTo(wrist) * 1.48) extended += 1;
    }
    const isPinch = gap <= 0.025;
    const isReleased = gap >= 0.055;
    const isOpen = isReleased && extended >= 3;

    if (isPinch) this.xrPinchHold += dt; else this.xrPinchHold = 0;
    if (isOpen) {
      this.xrOpenHold += dt;
      this.xrRearmHold += dt;
      if (this.xrRearmHold >= 0.35) this.xrRearmed = true;
    } else {
      this.xrOpenHold = 0;
      this.xrRearmHold = 0;
    }

    if (!this.isActive() && this.xrRearmed && this.xrPinchHold >= 0.18) {
      this.xrRearmed = false;
      this.xrHasSeenPinch = true;
      onTrigger?.();
    } else if (this.isActive() && isOpen && this.xrOpenHold >= 0.20) {
      this.xrPendingOpen = true;
    }
    return { src, pinch: isPinch, openPalm: isOpen };
  }

  /** Advance one substep (<= 1/60s), updating temporary sim, enhNodes, and all visuals. */
  stepSubstep(dt, baseHandSim, xrFrame = null, referenceSpace = null, inputSources = null) {
    if (!this.isActive() || !this.bound || !this.root || !this.sim) return;

    // While XR pinch is actively held without a buffered open gesture, hold elapsed inside pinch_universe (<= 4.95s)
    const holdForXrOpen = this.xrTrackingActive && this.xrHasSeenPinch && !this.xrPendingOpen;
    if (holdForXrOpen && this.elapsed >= 4.90) {
      this.elapsed = 4.90;
    } else {
      this.elapsed += dt;
    }
    // Consume buffered opening gesture as soon as we enter palm_constellation
    if (this.xrPendingOpen && this.elapsed >= 5.00) {
      this.xrPendingOpen = false;
      this.xrHasSeenPinch = false;
    }
    const t = this.elapsed;

    // Auto-hide startup toast by 1.6s (strictly hidden on 12b, 12c, 12d!)
    if (!this.toastHidden && t >= 1.6) {
      this.toastHidden = true;
      this.hud?.hideToast?.();
    }

    // Complete cleanly at 11.20s
    if (t >= PHASE_DURATION) {
      this.completedCount += 1;
      this.dispose(this.bound, baseHandSim);
      this.onStateChange?.('idle');
      return;
    }

    // Determine phase
    if (t >= 10.40) this.phase = 'fade';
    else if (t >= 9.00) this.phase = 'silhouette';
    else if (t >= 8.20) this.phase = 'recollection';
    else if (t >= 5.00) this.phase = 'palm_constellation';
    else if (t >= 2.80) this.phase = 'pinch_universe';
    else if (t >= 0.80) this.phase = 'trails';
    else this.phase = 'awakening';

    // Drive temporary sim (live XRHand if tracked, otherwise smooth desktop choreography!)
    const xrApplied = xrFrame && referenceSpace && inputSources && this.xrTrackingActive
      ? this.sim.applyXrHand(xrFrame, referenceSpace, inputSources)
      : false;
    if (!xrApplied) {
      this.sim.xrActive = false;
      if (t >= 5.00) {
        if (this.sim.poseName !== 'open') this.sim.setPose('open');
      } else if (t >= 1.85) {
        if (this.sim.poseName !== 'custom') this.sim.setCustomTargets(FIRST_TOUCH_PINCH, 'pinch');
      } else if (this.sim.poseName !== 'wave') {
        this.sim.setPose('wave');
      }
    }
    this.sim.step(dt);
    if (this.phase === 'fade') {
      const b = smoothstep(10.40, 11.20, t);
      this.sim.blendToward(baseHandSim, b);
    }

    // Apply ONLY to Enhanced nodes & refresh world matrices before sampling fingertips!
    this.sim.applyToNodeMap(this.bound.enhNodes);
    this.bound.enhancedRoot.updateWorldMatrix(true, true);
    this.root.updateWorldMatrix(true, false);

    // Update trails & fingertip beads
    const trailFadeOut = this.phase === 'silhouette' || this.phase === 'fade'
      ? 0
      : (t < 2.80
        ? smoothstep(0.0, 0.35, t)
        : (t < 5.00
    this.landmarks = [];
    this.arcLines = [];
    this.arcMats = [];
    this.echoCoreMat = null;
    this.echoHaloMat = null;
    this.echoUniqueSegs = 0;
    this.palmObj = null;
    this.sim = null;
    this.phase = 'idle';
    this.elapsed = 0;
    this.trailsVisible = false;
    this.pinchGapMeters = 0;
    this.pinchMidErr = 0;
    this.toastHidden = false;
    this.xrPendingOpen = false;
    this.xrHasSeenPinch = false;
    this.xrPinchHold = 0;
    this.xrOpenHold = 0;
    this.xrRearmHold = 0;

    if (bound && baseHandSim) {
      baseHandSim.applyToNodeMap(bound.enhNodes);
      bound.enhancedRoot?.updateWorldMatrix(true, true);
    }
    this.bound = null;

    const btn = document.getElementById('btn-first-touch');
  hud,
  onStateChange: () => syncFirstTouchBtn(),
});

function isFirstTouchEligible() {
  return (
    state.mode === 'exhibit' &&
    state.exhibitId === 'hand' &&
    state.edition === 'enhanced' &&
    !state.splitActive &&
    !state.timeLensActive &&
    !state.xrayActive &&
    Boolean(state.bound)
  );
}

function syncFirstTouchBtn() {
  const btn = document.getElementById('btn-first-touch');
  if (!btn) return;
  btn.disabled = !isFirstTouchEligible();
  btn.classList.toggle('active', firstTouch.isActive());
}

function triggerFirstTouch() {
  if (!isFirstTouchEligible() || !state.handSim) return false;
  const ok = firstTouch.trigger(state.bound, state.handSim);
  syncFirstTouchBtn();
  return ok;
}

function cancelFirstTouch() {
  if (!firstTouch.isActive()) return false;

player\src\main.js:445:function stepHandSimulation(dt, xrFrame = null) {
player\src\main.js:453:  } else if (!xrFrame && firstTouch.xrTrackingActive) {
player\src\main.js:6471:      stepHandSimulation(dt, xrFrame);
player\src\main.js:6851:      if (state.handSim) stepHandSimulation(d, null);
            wait_frames(page, 10)
            p12_path = OUT_DIR / "12_virtual_hand_1992.png"
            if not p12_path.exists():
                page.screenshot(path=str(p12_path))
                print("Captured 12_virtual_hand_1992.png")
            else:
                print("Preserved existing archival baseline 12_virtual_hand_1992.png")

            # 12b-12d. MILESTONE SPRINT 40: 1992 VIRTUAL HAND ??" "THE FIRST TOUCH" (0 cr, zero AI meshes!)
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(true)")
            ft_mid_cancels = {}
            for label, js in [
                ("orig", "window.__ZIPPIELAND__.setEdition('original', false)"),
                ("split", "window.__ZIPPIELAND__.setEdition('enhanced', true)"),
                ("timelens", "window.__ZIPPIELAND__.setTimeLens(true)"),
                ("xray", "window.__ZIPPIELAND__.setXRay(true)"),
                ("pose", "document.getElementById('btn-hand-open').click()"),
                ("exit", "window.__ZIPPIELAND__.enterHub()"),
            ]:
                page.evaluate("""async () => {
                    window.__ZIPPIELAND__.setTimeLens(false);
                    window.__ZIPPIELAND__.setXRay(false);
                    await window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', viewpoint: 0 });
                    window.__ZIPPIELAND__.setEdition('enhanced', false);
                }""")
                page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'hand'")
                page.evaluate("() => { window.__ZIPPIELAND__.triggerFirstTouch(); window.__ZIPPIELAND__.stepSim(3.4); 
}")
                mid_ok = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()?.rootPresent === true")
                page.evaluate(f"() => {{ {js}; }}")
                after_st = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
                ft_mid_cancels[label] = bool(mid_ok and after_st and after_st.get("phase") == "idle" and 
after_st.get("rootPresent") is False)

            def _max_quat_diff(m1, m2):
                best = 0.0
                for k, q1 in m1.items():
                    q2 = m2.get(k)
                    if not q2:
                        continue
                    d = max(abs(q1[i] - q2[i]) for i in range(4))
                    if d > best:
                        best = d
                return round(best, 6)

            # Re-enter hand for animated Wave 20 FPS isolation test (40C!) + 10-cycle stress test
            page.evaluate("async () => { await window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', 
viewpoint: 0 }); }")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'hand'")
            page.evaluate("() => { window.__ZIPPIELAND__.setHandPose('wave'); for (let i = 0; i < 12; i++) 
window.__ZIPPIELAND__.stepSim(0.05); }")
            wave_base = page.evaluate("() => window.__ZIPPIELAND__.getHandIsolationSnapshot()")
            page.evaluate("async () => { await window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', 
viewpoint: 0 }); window.__ZIPPIELAND__.setHandPose('wave'); window.__ZIPPIELAND__.triggerFirstTouch(); for (let i = 0; 
i < 12; i++) window.__ZIPPIELAND__.stepSim(0.05); }")
            wave_ft = page.evaluate("() => window.__ZIPPIELAND__.getHandIsolationSnapshot()")
            ft_wave_orig_diff = _max_quat_diff(wave_base["orig"], wave_ft["orig"])
            ft_wave_xray_diff = _max_quat_diff(wave_base["xray"], wave_ft["xray"])
            page.evaluate("() => window.__ZIPPIELAND__.cancelFirstTouch()")

            # 10-cycle mixed completion/cancel stress test + memory check
            wait_frames(page, 2)
            ft_mem_stress_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("""() => {
                for (let c = 0; c < 10; c++) {
                    window.__ZIPPIELAND__.triggerFirstTouch();
                    if (c % 2 === 0) window.__ZIPPIELAND__.stepSim(11.35);
                    else { window.__ZIPPIELAND__.stepSim(3.5); window.__ZIPPIELAND__.cancelFirstTouch(); }
                }
            }""")
            wait_frames(page, 2)
            ft_stress = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
            ft_mem_stress_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
            page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")

                and ft_done.get("completedCount") == 1
                and ft_done.get("ownedGeoCount") == 0
                and ft_done.get("ownedMatCount") == 0
                and ft_done.get("ownedTexCount") == 0
                and ft_done.get("rootPresent") is False
                and ft_dock_started == "awakening"
                and ft_dock_cancelled and ft_dock_cancelled.get("phase") == "idle"
                and all(ft_mid_cancels.values())
                and chimes_after == chimes_before
                and ft_stress and ft_stress.get("ownedGeoCount") == 0
                and ft_stress.get("ownedMatCount") == 0
                and ft_stress.get("ownedTexCount") == 0
                and ft_mem_stress_after["geometries"] == ft_mem_stress_base["geometries"]
                and ft_mem_stress_after["textures"] == ft_mem_stress_base["textures"]
            )
            assertions["slab_carryover_proven"] = bool(
                sl_u39 < sl_40["drawU"] < sl_u41
                and all(err <= 0.01 for err in contact_errs.values())
                and sl_cyan_st and sl_cyan_st["arrivedIds"][-1] == "slab_cyan" and len(sl_cyan_st["arrivedIds"]) == 6
                and sl_cyan_st["reactions"]["slab_cyan"]["shadow"] is True
                and sl_magenta_st and sl_magenta_st["arrivedIds"][-1] == "slab_magenta" and 
len(sl_magenta_st["arrivedIds"]) == 7
                and sl_magenta_st["reactions"]["slab_magenta"]["emissive"] is True
                and sl_gather.get("ribbonCoreOpacity") == 0
                and sl_gather.get("ribbonHaloOpacity") == 0
                and sl_gather.get("sparkOpacity") == 0
                and all(r["filamentOpacity"] > 0 and r["filamentDrawCount"] > 0 for r in 
sl_gather["reactions"].values())
                and all(err <= 0.001 for err in beam_base_errs)
            )
            assertions["slab_light_memory_state"] = {
                "orig_rejected": sl_orig_rejected,
                "split_rejected": sl_split_rejected,
                "tl_rejected": sl_tl_rejected,
                "xray_rejected": sl_xray_rejected,
v25.9.0



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path 
research/Astra_Sprint40_FirstTouch_QA.md -Pattern 'globalThis.document|GLTFLoader|new 
FirstTouchController|xrHasSeenPinch =|process.chdir' | Select-Object -Last 30; Select-String -Path 
tools/qa/capture_screenshots.py -Pattern 'ft_wave'; Get-Content player/src/main.js | Select-Object -Skip 6838 -First 
22; Get-ChildItem exhibits -Name; Get-Content player/src/visuals/first-touch.js | Select-Object -Skip 244 -First 21; 
node -e \"const 
r=require('./qa_screenshots/qa_report.json');console.log(Object.keys(r),r.console_errors,r.page_errors);for(const 
[k,v] of Object.entries(r.assertions))if(/"'^(first_touch|slab_)/.test(k)) console.log(k,typeof v=='"'object'?Object.fr
omEntries(Object.entries(v).filter(([n])=>/wave|stress|shadow_active|emissive_active|_diff/.test(n))):v)\"" in 
D:\zippieland
 succeeded in 296ms:

research\Astra_Sprint40_FirstTouch_QA.md:512:    this.xrHasSeenPinch = false;
research\Astra_Sprint40_FirstTouch_QA.md:733: 524     this.xrHasSeenPinch = false;
research\Astra_Sprint40_FirstTouch_QA.md:1071: 862       this.xrHasSeenPinch = true;
research\Astra_Sprint40_FirstTouch_QA.md:1572:+const firstTouch = new FirstTouchController({
research\Astra_Sprint40_FirstTouch_QA.md:3498:645 // Index logical nodes + multi-rep children via glTF extras (IMMUNE 
to GLTFLoader name sanitization!)
research\Astra_Sprint40_FirstTouch_QA.md:7975:import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
research\Astra_Sprint40_FirstTouch_QA.md:7979:globalThis.document={getElementById:()=>null,createElement:()=>({getConte
xt:()=>({createRadialGradient:()=>({addColorSt
research\Astra_Sprint40_FirstTouch_QA.md:7983:const {scene}=await new 
GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
research\Astra_Sprint40_FirstTouch_QA.md:7989:const firstTouch=new FirstTouchController({}), state={bound,handSim:new 
VirtualHandSim(sceneData)};
research\Astra_Sprint40_FirstTouch_QA.md:8021:import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
research\Astra_Sprint40_FirstTouch_QA.md:8025:globalThis.document={getElementById:()=>null,createElement:()=>({getConte
xt:()=>({createRadialGradient:()=>({addColorSt
research\Astra_Sprint40_FirstTouch_QA.md:8029:const {scene}=await new 
GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
research\Astra_Sprint40_FirstTouch_QA.md:8035:const firstTouch=new FirstTouchController({}), state={bound,handSim:new 
VirtualHandSim(sceneData)};
research\Astra_Sprint40_FirstTouch_QA.md:8088:import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
research\Astra_Sprint40_FirstTouch_QA.md:8092:globalThis.document={getElementById:()=>null,createElement:()=>({getConte
xt:()=>({createRadialGradient:()=>({addColorSt
research\Astra_Sprint40_FirstTouch_QA.md:8096:const {scene}=await new 
GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
research\Astra_Sprint40_FirstTouch_QA.md:8102:const firstTouch=new FirstTouchController({}), state={bound,handSim:new 
VirtualHandSim(sceneData)};
tools\qa\capture_screenshots.py:718:            ft_wave_orig_diff = _max_quat_diff(wave_base["orig"], wave_ft["orig"])
tools\qa\capture_screenshots.py:719:            ft_wave_xray_diff = _max_quat_diff(wave_base["xray"], wave_ft["xray"])
tools\qa\capture_screenshots.py:764:                "wave_orig_diff_20fps": ft_wave_orig_diff,
tools\qa\capture_screenshots.py:765:                "wave_xray_diff_20fps": ft_wave_xray_diff,
tools\qa\capture_screenshots.py:808:                and ft_wave_orig_diff <= 0.0001
tools\qa\capture_screenshots.py:809:                and ft_wave_xray_diff <= 0.0001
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
export class FirstTouchController {
  constructor({ spatialAudio, hud, onStateChange }) {
    this.spatialAudio = spatialAudio;
    this.hud = hud;
    this.onStateChange = onStateChange;

    this.phase = 'idle'; // idle | awakening | trails | pinch_universe | palm_constellation | recollection | 
silhouette | fade
    this.elapsed = 0;
    this.completedCount = 0;
    this.sim = null;
    this.bound = null;
    this.root = null;

    this.ownedGeos = new Set();
    this.ownedMats = new Set();
    this.ownedTexs = new Set();

    // Scene sub-groups
    this.trailsGroup = null;
    this.universeGroup = null;
    this.constellationGroup = null;
[ 'console_errors', 'page_errors', 'assertions' ] [] []
first_touch_state {
  orig_max_diff: 0,
  xray_max_diff: 0,
  wave_orig_diff_20fps: 0,
  wave_xray_diff_20fps: 0,
  enh_restore_diff: 0,
  mem_stress_base: { geometries: 2647, textures: 89, calls: 48 },
  mem_stress_after: { geometries: 2647, textures: 89, calls: 48 },
  stress_10: {
    phase: 'idle',
    elapsed: 0,
    completedCount: 6,
    rootPresent: false,
    anchorCount: 0,
    anchorLocalTips: [],
    trailsVisible: false,
    minTrailSamples: 0,
    maxTrailHeadError: 0,
    universeVisible: false,
    ringCount: 0,
    polyhedraCount: 0,
    starCount: 0,
    pinchGapMeters: 0,
    pinchMidErr: 0,
    constellationVisible: false,
    landmarkIds: [],
    landmarkBounds: [],
    allLandmarksInViewport: false,
    minCenterSepPx: 0,
    echoVisible: false,
    echoUniqueSegs: 0,
    ownedGeoCount: 0,
    ownedMatCount: 0,
    ownedTexCount: 0
  }
}
first_touch_proven true
slab_carryover_state { cyan_shadow_active: true, magenta_emissive_active: true }
slab_carryover_proven true
slab_light_memory_state {
  stress_10: {
    phase: 'idle',
    t: 0,
    drawU: 0,
    sparkPos: null,
    contactPositions: {},
    ribbonCoreOpacity: 0,
    ribbonHaloOpacity: 0,
    sparkOpacity: 0,
    beamBaseY: null,
    haloBaseY: null,
    prismY: 5.5,
    reactions: {},
    arrivedIds: [],
    uniqueArrivals: 0,
    emissiveReactionCount: 0,
    transparentReactionCount: 0,
    returnFilamentCount: 0,
    unityVisible: false,
    memoriesCompleted: 1,
    geometryCount: 0,
    textureCount: 0,
    headlightOn: true,
    origUntouched: true
  }
}
slab_light_memory_proven true



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-Content 
research/Astra_Sprint40_FirstTouch_QA.md | Select-Object -Skip 8084 -First 66; Get-Content player/src/sim/hand-rig.js 
| Select-String -Pattern 'applyXrHand' -Context 0,52; git status --short -- sources exhibits shared; Get-Content 
player/src/main.js | Select-Object -Skip 6458 -First 20" in D:\zippieland
 succeeded in 290ms:
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player
@'
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {FirstTouchController} from './src/visuals/first-touch.js';
import {VirtualHandSim} from './src/sim/hand-rig.js';
import {readFileSync as read} from 'node:fs';
globalThis.document={getElementById:()=>null,createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorSt
op(){}}),fillRect(){}})})};
const sceneData=JSON.parse(read('../exhibits/hand/scene/scene.json','utf8'));
const bytes=read('../exhibits/hand/original/scene.glb');
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
const index=root=>{const m=new Map();root.traverse(o=>{let 
id=o.userData.placementId;if(id&&"'!m.has(id)&&!Number.isInteger(o.userData.runtimeOrdinal))m.set(id,o)});return m};
const enhancedRoot=scene.clone(),enhancedExtrasGroup=new THREE.Group();
const bound={sceneData,enhancedRoot,enhancedExtrasGroup,enhNodes:index(enhancedRoot),origNodes:index(scene),xrayNodes:i
ndex(scene.clone())};
const firstTouch=new FirstTouchController({}), state={bound,handSim:new VirtualHandSim(sceneData)};
const renderer={xr:{getReferenceSpace:()=>({}),getSession:()=>({inputSources:sources})}};
const isFirstTouchEligible=()=>true, triggerFirstTouch=()=>firstTouch.trigger(bound,state.handSim);
const src=read('"'./src/main.js','utf8');
const step=eval('('+src.slice(src.indexOf('function stepHandSimulation('),src.indexOf('function clearGroup('))+')');
const hand={get:key=>key},sources=[{hand,handedness:'right'}];
let lost=false,open=false;
const xr={getJointPose(k){if(lost)return null;let 
x=k==='thumb-tip'?(open?.09:.01):0,y=k==='wrist'?0:k.endsWith('tip')?.18:k.endsWith('metacarpal')?.05:.1;return 
{transform:{position:{x,y,z:0}}}}};
const run=(n,frame)=>{for(let i=0;i<n;i++)step(1/60,frame)};
console.log('bound',bound.enhNodes.size);
for(let fps of [60,30,20]){state.handSim=new VirtualHandSim(sceneData);let ref=new VirtualHandSim(sceneData);const 
control=index(scene.clone());triggerFirstTouch();for(let 
i=0;i<Math.round(fps*3.85);i++){ref.step(1/fps);step(1/fps)}ref.applyToNodeMap(control);for(let key of ['origNodes','xr
ayNodes']){console.log(fps,key,Math.max(...ref.segments.map(({placementId:id})=>control.get(id).quaternion.angleTo(boun
d[key].get(id).quaternion))))}firstTouch.cancel(bound,state.handSim)}
run(8,xr); lost=true;run(75,xr);lost=false;run(4,xr);console.log('interrupted 
gesture',firstTouch.phase,firstTouch.xrPinchHold);
'@ | node --input-type=module -" in D:\zippieland
 succeeded in 271ms:
bound 12
60 origNodes 2.9802322387695312e-8
60 xrayNodes 2.9802322387695312e-8
30 origNodes 0.004360688438998388
30 xrayNodes 0.004360688438998388
20 origNodes 0.008537736648137778
20 xrayNodes 0.008537736648137778
interrupted gesture awakening 0.18333333333333332

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path 
tools/qa/capture_screenshots.py -Pattern '12_virtual_hand|cyan_shadow|magenta_emissive|slab_carryover_proven' ; 
Select-String -Path research/Astra_Sprint40_Design.md -Pattern 'A tracked pinch starts|byte-for-byte|independently 
advanced baseline' | Select-Object -Last 6; git status --short -- exhibits/hand sources; Get-Content 
research/Astra_Sprint40_Design.md -Tail 340 | Select-String -Pattern 'stepHandSimulation|substep|advance|base sim' 
-Context 2,3" in D:\zippieland
 succeeded in 249ms:

tools\qa\capture_screenshots.py:591:            page.screenshot(path=str(OUT_DIR / "12_virtual_hand_1992.png"))
tools\qa\capture_screenshots.py:592:            print("Captured 12_virtual_hand_1992.png")
tools\qa\capture_screenshots.py:927:                "cyan_shadow_active": 
sl_cyan_st["reactions"]["slab_cyan"]["shadow"] if sl_cyan_st else False,
tools\qa\capture_screenshots.py:929:                "magenta_emissive_active": 
sl_magenta_st["reactions"]["slab_magenta"]["emissive"] if sl_magenta_st else False,
tools\qa\capture_screenshots.py:935:            assertions["slab_carryover_proven"] = bool(
tools\qa\capture_screenshots.py:2531:    if not assertions.get("slab_carryover_proven"):
research\Astra_Sprint40_Design.md:3615:A tracked pinch starts the performance and preserves the pinch universe until 
opening is recognized. Buffer an early 

>   applyXrHand(xrFrame, referenceSpace, inputSources) {
      if (!xrFrame || !referenceSpace || !inputSources) return false;
      const handSource = [...inputSources].find((s) => s.hand && s.handedness === 'right')
        || [...inputSources].find((s) => s.hand);
      if (!handSource) return false;
  
      const hand = handSource.hand;
      const getPos = (jointName) => {
        const joint = hand.get(jointName);
        if (!joint) return null;
        const pose = xrFrame.getJointPose(joint, referenceSpace);
        if (!pose) return null;
        const p = pose.transform.position;
        return new THREE.Vector3(p.x, p.y, p.z);
      };
  
      const curlAngle = (a, b, c) => {
        const pA = getPos(a);
        const pB = getPos(b);
        const pC = getPos(c);
        if (!pA || !pB || !pC) return null;
        const v1 = pA.sub(pB).normalize();
        const v2 = pC.sub(pB).normalize();
        const ang = THREE.MathUtils.radToDeg(Math.acos(THREE.MathUtils.clamp(v1.dot(v2), -1, 1)));
        return -Math.max(0, 180 - ang);
      };
  
      const map = {
        index_proximal: curlAngle('wrist', 'index-finger-metacarpal', 'index-finger-phalanx-intermediate'),
        index_distal: curlAngle('index-finger-phalanx-proximal', 'index-finger-phalanx-intermediate', 
'index-finger-tip'),
        middle_proximal: curlAngle('wrist', 'middle-finger-metacarpal', 'middle-finger-phalanx-intermediate'),
        middle_distal: curlAngle('middle-finger-phalanx-proximal', 'middle-finger-phalanx-intermediate', 
'middle-finger-tip'),
        ring_proximal: curlAngle('wrist', 'ring-finger-metacarpal', 'ring-finger-phalanx-intermediate'),
        ring_distal: curlAngle('ring-finger-phalanx-proximal', 'ring-finger-phalanx-intermediate', 'ring-finger-tip'),
        pinky_proximal: curlAngle('wrist', 'pinky-finger-metacarpal', 'pinky-finger-phalanx-intermediate'),
        pinky_distal: curlAngle('pinky-finger-phalanx-proximal', 'pinky-finger-phalanx-intermediate', 
'pinky-finger-tip'),
        thumb_proximal: curlAngle('wrist', 'thumb-metacarpal', 'thumb-phalanx-distal'),
        thumb_distal: curlAngle('thumb-metacarpal', 'thumb-phalanx-distal', 'thumb-tip'),
      };
  
      this.xrActive = true;
      for (const seg of this.segments) {
        if (map[seg.role] !== null && map[seg.role] !== undefined) {
          seg.targetDeg[0] = map[seg.role];
        }
      }
      return true;
    }
  
    applyToNodeMap(nodeMap) {
      if (!nodeMap) return;
      for (const seg of this.segments) {
        const obj = nodeMap.get(seg.placementId);
      if (state.vm.poptext) hud.showToast(state.vm.poptext, 1200);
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
      applyTempleOrbToVisuals();



codex
The archival PNG matches HEAD byte-for-byte, and the saved report passes Wave isolation and both Slab checks. I found 
a possible XR issue where starting playback clears the pinch flag. I'll test the full path from idle with synthetic 
joints and the actual hand model.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player
@'
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {FirstTouchController} from './src/visuals/first-touch.js';
import {VirtualHandSim} from './src/sim/hand-rig.js';
import {readFileSync as read} from 'node:fs';
globalThis.document={getElementById:()=>null,createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorSt
op(){}}),fillRect(){}})})};
const sceneData=JSON.parse(read('../exhibits/hand/scene/scene.json','utf8'));
const bytes=read('../exhibits/hand/original/scene.glb');
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
const index=root=>{const m=new Map();root.traverse(o=>{let 
id=o.userData.placementId;if(id&&"'!m.has(id)&&!Number.isInteger(o.userData.runtimeOrdinal))m.set(id,o)});return m};
const enhancedRoot=scene.clone(),enhancedExtrasGroup=new THREE.Group();
const bound={sceneData,enhancedRoot,enhancedExtrasGroup,enhNodes:index(enhancedRoot),origNodes:index(scene),xrayNodes:i
ndex(scene.clone())};
const firstTouch=new FirstTouchController({}), state={bound,handSim:new 
VirtualHandSim(sceneData),mode:'"'exhibit',exhibitId:'hand',edition:'enhanced'};
const hand={get:key=>key},sources=[{hand,handedness:'right'}];
let ref={},inputs=sources, lost=false,open=false;
const renderer={xr:{getReferenceSpace:()=>ref,getSession:()=>({inputSources:inputs})}};
const src=read('./src/main.js','utf8');
const {step,trigger}=eval('(()=>{'+src.slice(src.indexOf('function isFirstTouchEligible('),src.indexOf('function 
clearGroup('))+'return {step:stepHandSimulation,trigger:triggerFirstTouch}})()');
const xr={getJointPose(k){if(lost)return null;let 
x=k==='thumb-tip'?(open?.09:.01):0,y=k==='wrist'?0:k.endsWith('tip')?.18:k.endsWith('metacarpal')?.05:.1;return 
{transform:{position:{x,y,z:0}}}}};
const run=(n,frame=xr)=>{for(let i=0;i<n;i++)step(1/60,frame)};
const ft=firstTouch;
const log=label=>console.log(label,JSON.stringify({phase:ft.phase,t:+ft.elapsed.toFixed(5),tracking:ft.xrTrackingActive
,seen:ft.xrHasSeenPinch,active:ft.sim?.xrActive,pinch:ft.xrPinchHold,open:ft.xrOpenHold,pending:ft.xrPendingOpen,rearme
d:ft.xrRearmed}));

console.log('placements',bound.enhNodes.size);
run(11);log('trigger');
run(317);log('still held');
open=true;run(18);log('open 300ms');
ref=null;run(1);log('lost reference space');
ref={};run(1);inputs=undefined;run(1);log('lost input sources');
inputs=sources;lost=true;run(1);log('lost joint poses');
lost=false;run(1);ft.cancel(bound,state.handSim);log('cancelled');console.log('palm cleared', ft.palmObj===null);
for(const fps of [60,30,20]){
state.handSim=new VirtualHandSim(sceneData);state.handSim.setPose('wave');const control=index(scene.clone());const 
base=new VirtualHandSim(sceneData);base.setPose('wave');trigger();
let worst=[0,0];
for(let i=0;i<Math.round(fps*6);i++){base.step(1/fps);step(1/fps);base.applyToNodeMap(control);[bound.origNodes,bound.x
rayNodes].forEach((nodes,j)=>{for(const {placementId:id} of base.segments){const a=control.get(id).quaternion.toArray()
,b=nodes.get(id).quaternion.toArray();worst[j]=Math.max(worst[j],...a.map((x,k)=>Math.abs(x-b[k])));}})}
console.log(fps,base.segments.length,worst);ft.cancel(bound,state.handSim)}

'@ | node --input-type=module -" in D:\zippieland
 succeeded in 305ms:
placements 12
trigger {"phase":"awakening","t":0.01667,"tracking":true,"seen":false,"active":true,"pinch":0,"open":0,"pending":false,
"rearmed":false}
still held {"phase":"palm_constellation","t":5.3,"tracking":true,"seen":false,"active":true,"pinch":5.28333333333332,"o
pen":0,"pending":false,"rearmed":false}
open 300ms {"phase":"palm_constellation","t":5.6,"tracking":true,"seen":false,"active":true,"pinch":0,"open":0.3,"pendi
ng":false,"rearmed":false}
lost reference space {"phase":"palm_constellation","t":5.61667,"tracking":true,"seen":false,"active":false,"pinch":0,"o
pen":0.3,"pending":false,"rearmed":false}
lost input sources {"phase":"palm_constellation","t":5.65,"tracking":true,"seen":false,"active":false,"pinch":0,"open":
0.31666666666666665,"pending":false,"rearmed":false}
lost joint poses {"phase":"palm_constellation","t":5.66667,"tracking":false,"seen":false,"active":false,"pinch":0,"open
":0,"pending":false,"rearmed":false}
cancelled {"phase":"idle","t":0,"tracking":true,"seen":false,"pinch":0,"open":0,"pending":false,"rearmed":false}
palm cleared true
60 11 [ 0, 0 ]
30 11 [ 0, 0 ]
20 11 [ 0, 0 ]

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-Content 
research/Astra_Sprint39_SlabLight_QA.md -Tail 53; Select-String -Path research/Astra_Sprint40_Design.md -Pattern 'A 
tracked pinch starts' -Context 2,5 | Select-Object -Last 1; Select-String -Path player/src/visuals/first-touch.js 
-Pattern 'xrHasSeenPinch|onTrigger\\?|xrRearmed|xrTrackingActive'; Get-ChildItem qa_screenshots/1[23]*.png | 
Select-Object Name,Length; Get-Content player/src/visuals/first-touch.js | Select-Object -Skip 524 -First 8" in 
D:\zippieland
 succeeded in 195ms:
tokens used
44,165
# Astra Formal QA Review #39

**Sprint 39 - 1996 Slab World ? "The Seven Ways Light Remembers"**

## ?? Verdict - GO

**No blocking code, disposal, archival, safety, or XR defects found.** Approved for integration.

I inspected all four requested source files, the original `slabs.wrl`, the saved QA report, and all five requested 
screenshots directly.

| Category | Score | Assessment |
|---|---:|---|
| 13b ? Green Transmission | 9.6/10 | Elegant ribbon, readable transmission and leading spark |
| 13c ? Seven Gathering | 9.7/10 | Beautiful chromatic convergence, faint residual sweep |
| 13d ? White Unity | **9.9/10** | Exceptional finale. Clean prism, luminous gradient, excellent framing |
| 16b/16c ? Stairway polish | 9.8/10 | Improved banner clearance and silver glyph definition |
| Craft & Disposal Safety | 9.8/10 | Explicit ownership, reliable teardown, sound mode exclusion |
| **Overall** | **9.8/10** | **GO** |
| **Archival Purity** | **10/10** | **Original preserved ? 0 credits ? zero AI meshes** |

## Verification

- ? **69/69** saved captures, zero console or page errors. All recorded `_proven` assertions passed.
- ? Seven arrivals in authored order, three emissive and three transparent reactions, seven return filaments.
- ? Independent in-memory testing confirmed all **19 geometries, 36 materials and 4 textures** disposed exactly once 
per build across 12 completion/cancellation cycles.
- ? XR input-source, visibility, hold and latch guards passed simulated-controller tests.
- ? Stairway banner at `y=5.08`, hollow star stroke at `5.5px`, all six ordered Anchor destinations preserved.
- ? Original VRML and exhibit files unchanged. Procedural additions remain inside `enhancedExtrasGroup`.

I verified the existing Playwright results without rerunning the full suite. Physical headset testing remains 
unverified.

## Sprint 40 carryover - three non-blocking polish items

1. **Synchronize spark and reactions.** Drive ribbon progress through timed contact waypoints. Cyan and Magenta 
currently react approximately 0.73s and 0.80s before spark contact. Remove the small progress reset at 0.4s.
2. **Complete the ribbon dissolve** slightly earlier during gathering so 13c belongs entirely to the seven return 
filaments.
3. **Anchor beam growth to the prism apex.** Adjust its vertical position alongside scaling to eliminate the brief 
floating gap during ignition.

## ? Milestone Sprint 40 - Design seed confirmed

**1992 Virtual Hand - "The First Touch"**

- Original Dave Stampe `HANDSM.FIG` - all **11 segments verified**.
- Five luminous fingertip trails.
- Pinch to birth a wireframe universe.
- Open palm to reveal a miniature landmark constellation.
- Luminous 1992 hand silhouette.
- Tracked XR hands and equivalent desktop poses.
- Enhanced-only procedural effects, **0 Meshy credits, zero AI meshes**.

**Sprint 39 approved. Archival Purity 10/10 x15. Proceed to Milestone Sprint 40.**


  research\Astra_Sprint40_Design.md:4200:| Rearm | Open hand maintained for 350 ms |
  research\Astra_Sprint40_Design.md:4201:
> research\Astra_Sprint40_Design.md:4202:A tracked pinch starts the performance and preserves the pinch universe until 
opening is recognized. Buffer an early opening gesture so a quick pinch-then-open still shows every beat.
  research\Astra_Sprint40_Design.md:4203:
  research\Astra_Sprint40_Design.md:4204:If tracking disappears, smoothly finish using the desktop choreography. 
Require a fresh gesture before retriggering.
  research\Astra_Sprint40_Design.md:4205:
  research\Astra_Sprint40_Design.md:4206:### Deterministic simulation
  research\Astra_Sprint40_Design.md:4207:
player\src\visuals\first-touch.js:307:    this.xrRearmed = true;
player\src\visuals\first-touch.js:308:    this.xrTrackingActive = false;
player\src\visuals\first-touch.js:310:    this.xrHasSeenPinch = false;
player\src\visuals\first-touch.js:524:    this.xrHasSeenPinch = false;
player\src\visuals\first-touch.js:814:      this.xrTrackingActive = false;
player\src\visuals\first-touch.js:818:      this.xrHasSeenPinch = false;
player\src\visuals\first-touch.js:847:    this.xrTrackingActive = true;
player\src\visuals\first-touch.js:865:      if (this.xrRearmHold >= 0.35) this.xrRearmed = true;
player\src\visuals\first-touch.js:871:    if (!this.isActive() && this.xrRearmed && this.xrPinchHold >= 0.18) {
player\src\visuals\first-touch.js:872:      this.xrRearmed = false;
player\src\visuals\first-touch.js:873:      this.xrHasSeenPinch = true;
player\src\visuals\first-touch.js:874:      onTrigger?.();
player\src\visuals\first-touch.js:886:    const holdForXrOpen = this.xrTrackingActive && this.xrHasSeenPinch && 
!this.xrPendingOpen;
player\src\visuals\first-touch.js:895:      this.xrHasSeenPinch = false;
player\src\visuals\first-touch.js:923:    const xrApplied = xrFrame && referenceSpace && inputSources && 
this.xrTrackingActive
player\src\visuals\first-touch.js:1201:    this.xrHasSeenPinch = false;

Name   : 12b_hand_pinch_universe.png
Length : 187146


Name   : 12c_hand_palm_constellation.png
Length : 192013


Name   : 12d_hand_1992_silhouette.png
Length : 181003


Name   : 12_virtual_hand_1992.png
Length : 174854


Name   : 13b_slabs_green_transmission.png
Length : 301554


Name   : 13c_slabs_seven_gathering.png
Length : 298028


Name   : 13d_slabs_white_unity.png
Length : 305281


Name   : 13_slab_world_1996.png
Length : 288150


    const btn = document.getElementById('btn-first-touch');
    if (btn) btn.classList.add('active');
    this.hud?.showToast('The First Touch ??" 1992 reaches across time. (G to cancel)', 1600);
    this.onStateChange?.('awakening');
    return true;
  }




exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Add-Type -AssemblyName System.Drawing
$sheet = [System.Drawing.Bitmap]::new(1120,945)
$ctx = [System.Drawing.Graphics]::FromImage($sheet)
$ctx.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
$i=0
foreach($prefix in '"'12b','12c','12d','12_','13c','13d'){
"'$file=Get-ChildItem "qa_screenshots/$prefix*.png"
$img=[System.Drawing.Image]::FromFile($file.FullName)
$ctx.DrawImage($img,[int](($i%2)*560),[int]([Math]::Floor($i/2)*315),560,315)
$img.Dispose()
$i++
}
$ms=[System.IO.MemoryStream]::new()
$sheet.Save($ms,[System.Drawing.Imaging.ImageFormat]::Jpeg)
[Convert]::ToBase64String($ms.ToArray())' in D:\zippieland
 exited 1 in 244ms:
Add-Type : Cannot add type. Definition of new types is not supported in this language mode.
At line:2 char:1
+ Add-Type -AssemblyName System.Drawing
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : PermissionDenied: (:) [Add-Type], PSNotSupportedException
    + FullyQualifiedErrorId : CannotDefineNewType,Microsoft.PowerShell.Commands.AddTypeCommand
 
Unable to find type [System.Drawing.Bitmap].
At line:3 char:10
+ $sheet = [System.Drawing.Bitmap]::new(1120,945)
+          ~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (System.Drawing.Bitmap:TypeName) [], RuntimeException
    + FullyQualifiedErrorId : TypeNotFound
 
Unable to find type [System.Drawing.Graphics].
At line:4 char:8
+ $ctx = [System.Drawing.Graphics]::FromImage($sheet)
+        ~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (System.Drawing.Graphics:TypeName) [], RuntimeException
    + FullyQualifiedErrorId : TypeNotFound
 
Unable to find type [System.Drawing.Drawing2D.InterpolationMode].
At line:5 char:26
+ ... erpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQu ...
+                      ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (System.Drawing....terpolationMode:TypeName) [], RuntimeException
    + FullyQualifiedErrorId : TypeNotFound
 
Unable to find type [System.Drawing.Image].
At line:9 char:6
+ $img=[System.Drawing.Image]::FromFile($file.FullName)
+      ~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (System.Drawing.Image:TypeName) [], RuntimeException
    + FullyQualifiedErrorId : TypeNotFound
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:10 char:1
+ $ctx.DrawImage($img,[int](($i%2)*560),[int]([Math]::Floor($i/2)*315), ...
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
You cannot call a method on a null-valued expression.
At line:11 char:1
+ $img.Dispose()
+ ~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : InvokeMethodOnNull
 
Unable to find type [System.Drawing.Image].
At line:9 char:6
+ $img=[System.Drawing.Image]::FromFile($file.FullName)
+      ~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (System.Drawing.Image:TypeName) [], RuntimeException
    + FullyQualifiedErrorId : TypeNotFound
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:10 char:1
+ $ctx.DrawImage($img,[int](($i%2)*560),[int]([Math]::Floor($i/2)*315), ...
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
You cannot call a method on a null-valued expression.
At line:11 char:1
+ $img.Dispose()
+ ~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : InvokeMethodOnNull
 
Unable to find type [System.Drawing.Image].
At line:9 char:6
+ $img=[System.Drawing.Image]::FromFile($file.FullName)
+      ~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (System.Drawing.Image:TypeName) [], RuntimeException
    + FullyQualifiedErrorId : TypeNotFound
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:10 char:1
+ $ctx.DrawImage($img,[int](($i%2)*560),[int]([Math]::Floor($i/2)*315), ...
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
You cannot call a method on a null-valued expression.
At line:11 char:1
+ $img.Dispose()
+ ~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : InvokeMethodOnNull
 
Unable to find type [System.Drawing.Image].
At line:9 char:6
+ $img=[System.Drawing.Image]::FromFile($file.FullName)
+      ~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (System.Drawing.Image:TypeName) [], RuntimeException
    + FullyQualifiedErrorId : TypeNotFound
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:10 char:1
+ $ctx.DrawImage($img,[int](($i%2)*560),[int]([Math]::Floor($i/2)*315), ...
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
You cannot call a method on a null-valued expression.
At line:11 char:1
+ $img.Dispose()
+ ~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : InvokeMethodOnNull
 
Unable to find type [System.Drawing.Image].
At line:9 char:6
+ $img=[System.Drawing.Image]::FromFile($file.FullName)
+      ~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (System.Drawing.Image:TypeName) [], RuntimeException
    + FullyQualifiedErrorId : TypeNotFound
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:10 char:1
+ $ctx.DrawImage($img,[int](($i%2)*560),[int]([Math]::Floor($i/2)*315), ...
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
You cannot call a method on a null-valued expression.
At line:11 char:1
+ $img.Dispose()
+ ~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : InvokeMethodOnNull
 
Unable to find type [System.Drawing.Image].
At line:9 char:6
+ $img=[System.Drawing.Image]::FromFile($file.FullName)
+      ~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (System.Drawing.Image:TypeName) [], RuntimeException
    + FullyQualifiedErrorId : TypeNotFound
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:10 char:1
+ $ctx.DrawImage($img,[int](($i%2)*560),[int]([Math]::Floor($i/2)*315), ...
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
You cannot call a method on a null-valued expression.
At line:11 char:1
+ $img.Dispose()
+ ~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : InvokeMethodOnNull
 
Cannot create type. Only core types are supported in this language mode.
At line:14 char:1
+ $ms=[System.IO.MemoryStream]::new()
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : CannotCreateTypeConstrainedLanguage
 
Unable to find type [System.Drawing.Imaging.ImageFormat].
At line:15 char:17
+ $sheet.Save($ms,[System.Drawing.Imaging.ImageFormat]::Jpeg)
+                 ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (System.Drawing.Imaging.ImageFormat:TypeName) [], RuntimeException
    + FullyQualifiedErrorId : TypeNotFound
 
You cannot call a method on a null-valued expression.
At line:16 char:1
+ [Convert]::ToBase64String($ms.ToArray())
+ ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : InvokeMethodOnNull
 

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player
@'
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {FirstTouchController} from './src/visuals/first-touch.js';
import {VirtualHandSim} from './src/sim/hand-rig.js';
import {readFileSync as read} from 'node:fs';
globalThis.document={getElementById:()=>null,createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorSt
op(){}}),fillRect(){}})})};
const sceneData=JSON.parse(read('../exhibits/hand/scene/scene.json','utf8'));
const bytes=read('../exhibits/hand/original/scene.glb');
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
const index=root=>{const m=new Map();root.traverse(o=>{let 
id=o.userData.placementId;if(id&&"'!m.has(id)&&!Number.isInteger(o.userData.runtimeOrdinal))m.set(id,o)});return m};
const enhancedRoot=scene.clone(),enhancedExtrasGroup=new THREE.Group();
const bound={sceneData,enhancedRoot,enhancedExtrasGroup,enhNodes:index(enhancedRoot),origNodes:index(scene),xrayNodes:i
ndex(scene.clone())};
const firstTouch=new FirstTouchController({}), state={bound,handSim:new 
VirtualHandSim(sceneData),mode:'"'exhibit',exhibitId:'hand',edition:'enhanced'};
const hand={get:key=>key},sources=[{hand,handedness:'right'}];
let ref={},inputs=sources, lost=false,open=false;
const renderer={xr:{getReferenceSpace:()=>ref,getSession:()=>({inputSources:inputs})}};
const src=read('./src/main.js','utf8').replace('if (xrFrame && refSpace && inputSources && (isFirstTouchEligible() || 
firstTouch.isActive()))','if (isFirstTouchEligible() || firstTouch.isActive())').replace('const ok = 
firstTouch.trigger(state.bound, state.handSim);','const ok = firstTouch.trigger(state.bound, state.handSim); if(ok && 
firstTouch.isActive() && fromPinch) firstTouch.xrHasSeenPinch = true;').replace('function triggerFirstTouch()', 
'function triggerFirstTouch(fromPinch=false)').replace('() => triggerFirstTouch());','() => 
triggerFirstTouch(true));');
const {step,trigger}=eval('(()=>{'+src.slice(src.indexOf('function isFirstTouchEligible('),src.indexOf('function 
clearGroup('))+'return {step:stepHandSimulation,trigger:triggerFirstTouch}})()');
const xr={getJointPose(k){if(lost)return null;let 
x=k==='thumb-tip'?(open?.09:.01):0,y=k==='wrist'?0:k.endsWith('tip')?.18:k.endsWith('metacarpal')?.05:.1;return 
{transform:{position:{x,y,z:0}}}}};
const run=(n,frame=xr)=>{for(let i=0;i<n;i++)step(1/60,frame)};
const ft=firstTouch;
const log=label=>console.log(label,JSON.stringify({phase:ft.phase,t:+ft.elapsed.toFixed(5),tracking:ft.xrTrackingActive
,seen:ft.xrHasSeenPinch,active:ft.sim?.xrActive,pinch:ft.xrPinchHold,open:ft.xrOpenHold,pending:ft.xrPendingOpen,rearme
d:ft.xrRearmed}));

run(328);log('in-memory latch after trigger');
open=true;run(17);log('open buffered');run(3);log('consumed');
ref=null;run(1);log('lost reference space');ref={};run(1);inputs=null;run(1);log('lost input sources');

'@ | node --input-type=module -" in D:\zippieland
 succeeded in 239ms:
in-memory latch after trigger {"phase":"pinch_universe","t":4.9,"tracking":true,"seen":true,"active":true,"pinch":5.283
33333333332,"open":0,"pending":false,"rearmed":false}
open buffered {"phase":"pinch_universe","t":4.98333,"tracking":true,"seen":true,"active":true,"pinch":0,"open":0.283333
3333333333,"pending":true,"rearmed":false}
consumed {"phase":"palm_constellation","t":5.03333,"tracking":true,"seen":false,"active":true,"pinch":0,"open":0.333333
3333333333,"pending":false,"rearmed":false}
lost reference space {"phase":"palm_constellation","t":5.05,"tracking":false,"seen":false,"active":false,"pinch":0,"ope
n":0,"pending":false,"rearmed":false}
lost input sources {"phase":"palm_constellation","t":5.08333,"tracking":false,"seen":false,"active":false,"pinch":0,"op
en":0,"pending":false,"rearmed":false}

codex
# Astra QA Review #40b

## ?? Verdict - HOLD

**One remaining blocker in 40A.** Visuals, archival preservation, Wave isolation and Slab World carryover are approved.

### Updated scorecard

| Category | Score |
|---|---:|
| 12b - Pinch Universe | 9.8/10 |
| 12c - Palm Constellation | 9.9/10 |
| 12d - 1992 Silhouette | 9.5/10 |
| 13c/13d - Slab carryover | 9.9/10 |
| Craft & Isolation/Disposal Safety | 9.4/10 |
| **Overall** | **9.6/10** |
| **Archival Purity** | **10/10 x16** |

### Blocker verification

- ? **40B - PASS.** Archival PNG matches HEAD exactly, 174,854 bytes. Preservation guard verified.
- ? **40C - PASS.** Independent Node testing confirmed zero Original/X-Ray Wave divergence at 20, 30 and 60 FPS.
- ? **40A - Partial pass.** Active polling and joint-loss cleanup work, but the actual XR trigger sequence still fails.

### Remaining 40A defect

`first-touch.js:873-874` sets `xrHasSeenPinch = true` before invoking `onTrigger()`. The resulting `trigger()` calls 
`dispose()` and subsequently clears that flag again at line 524.

My independent synthetic XR test using the actual hand GLB reproduced the failure.

| Test | Expected | Actual |
|---|---|---|
| Pinch latch after trigger | true | false |
| Continuously held pinch | 4.90 s | 5.30 s |
| Held phase | pinch_universe | palm_constellation |
| Missing reference space | Tracking cleared | Tracking retained |

**Fix:** Set the pinch latch after successful trigger initialization and forward missing reference-space/input-source 
conditions to the gesture reset handler.

I verified both corrections in memory successfully. No repository files were modified.

The saved Playwright report confirms all 72 captures, all three proof flags, empty error arrays and successful 
Cyan/Magenta reaction gates. Physical Quest 3 testing remains unverified.

### Sprint 41 - Three non-blocking polish items

1. Slightly strengthen the silhouette halo.
2. Reuse dashed-arc `lineDistance` buffers.
3. Render intermediate frames during the ten-cycle stress test.

## ?? Sprint 41 design seed confirmed

**1997 Fairy-tale Castle - "The Kingdom Draws Itself"**

**0 credits � Zero AI meshes � Enhanced-only**

Foundation tracing  rising masonry  tower coronation  illuminated kingdom  golden-hour dissolve.

**Astra recommendation:** Resolve the remaining XR latch defect and perform a targeted #40c sign-off. No visual 
redesign required.
tokens used
37,382
# Astra QA Review #40b

## ?? Verdict - HOLD

**One remaining blocker in 40A.** Visuals, archival preservation, Wave isolation and Slab World carryover are approved.

### Updated scorecard

| Category | Score |
|---|---:|
| 12b - Pinch Universe | 9.8/10 |
| 12c - Palm Constellation | 9.9/10 |
| 12d - 1992 Silhouette | 9.5/10 |
| 13c/13d - Slab carryover | 9.9/10 |
| Craft & Isolation/Disposal Safety | 9.4/10 |
| **Overall** | **9.6/10** |
| **Archival Purity** | **10/10 x16** |

### Blocker verification

- ? **40B - PASS.** Archival PNG matches HEAD exactly, 174,854 bytes. Preservation guard verified.
- ? **40C - PASS.** Independent Node testing confirmed zero Original/X-Ray Wave divergence at 20, 30 and 60 FPS.
- ? **40A - Partial pass.** Active polling and joint-loss cleanup work, but the actual XR trigger sequence still fails.

### Remaining 40A defect

`first-touch.js:873-874` sets `xrHasSeenPinch = true` before invoking `onTrigger()`. The resulting `trigger()` calls 
`dispose()` and subsequently clears that flag again at line 524.

My independent synthetic XR test using the actual hand GLB reproduced the failure.

| Test | Expected | Actual |
|---|---|---|
| Pinch latch after trigger | true | false |
| Continuously held pinch | 4.90 s | 5.30 s |
| Held phase | pinch_universe | palm_constellation |
| Missing reference space | Tracking cleared | Tracking retained |

**Fix:** Set the pinch latch after successful trigger initialization and forward missing reference-space/input-source 
conditions to the gesture reset handler.

I verified both corrections in memory successfully. No repository files were modified.

The saved Playwright report confirms all 72 captures, all three proof flags, empty error arrays and successful 
Cyan/Magenta reaction gates. Physical Quest 3 testing remains unverified.

### Sprint 41 - Three non-blocking polish items

1. Slightly strengthen the silhouette halo.
2. Reuse dashed-arc `lineDistance` buffers.
3. Render intermediate frames during the ten-cycle stress test.

## ?? Sprint 41 design seed confirmed

**1997 Fairy-tale Castle - "The Kingdom Draws Itself"**

**0 credits � Zero AI meshes � Enhanced-only**

Foundation tracing  rising masonry  tower coronation  illuminated kingdom  golden-hour dissolve.

**Astra recommendation:** Resolve the remaining XR latch defect and perform a targeted #40c sign-off. No visual 
redesign required.


  player\src\visuals\first-touch.js:857:    const isPinch = gap <= 0.025;
  player\src\visuals\first-touch.js:858:    const isReleased = gap >= 0.055;
  player\src\visuals\first-touch.js:859:    const isOpen = isReleased && extended >= 3;
  player\src\visuals\first-touch.js:860:
  player\src\visuals\first-touch.js:861:    if (isPinch) this.xrPinchHold += dt; else this.xrPinchHold = 0;
  player\src\visuals\first-touch.js:862:    if (isOpen) {
  player\src\visuals\first-touch.js:863:      this.xrOpenHold += dt;
  player\src\visuals\first-touch.js:864:      this.xrRearmHold += dt;
  player\src\visuals\first-touch.js:865:      if (this.xrRearmHold >= 0.35) this.xrRearmed = true;
  player\src\visuals\first-touch.js:866:    } else {
  player\src\visuals\first-touch.js:867:      this.xrOpenHold = 0;
  player\src\visuals\first-touch.js:868:      this.xrRearmHold = 0;
  player\src\visuals\first-touch.js:869:    }
  player\src\visuals\first-touch.js:870:
  player\src\visuals\first-touch.js:871:    if (!this.isActive() && this.xrRearmed && this.xrPinchHold >= 0.18) {
> player\src\visuals\first-touch.js:872:      const ok = onTrigger ? onTrigger() : false;
  player\src\visuals\first-touch.js:873:      if (ok) {
  player\src\visuals\first-touch.js:874:        this.xrRearmed = false;
  player\src\visuals\first-touch.js:875:        this.xrHasSeenPinch = true;
  player\src\visuals\first-touch.js:876:      }
  player\src\visuals\first-touch.js:877:    } else if (this.isActive() && isOpen && this.xrOpenHold >= 0.20) {
  player\src\visuals\first-touch.js:878:      this.xrPendingOpen = true;
  player\src\visuals\first-touch.js:879:    }
  player\src\visuals\first-touch.js:880:    return { src, pinch: isPinch, openPalm: isOpen };
  player\src\visuals\first-touch.js:881:  }
  player\src\visuals\first-touch.js:882:
  player\src\visuals\first-touch.js:883:  /** Advance one substep (<= 1/60s), updating temporary sim, enhNodes, and 
all visuals. */
  player\src\visuals\first-touch.js:884:  stepSubstep(dt, baseHandSim, xrFrame = null, referenceSpace = null, 
inputSources = null) {
  player\src\visuals\first-touch.js:885:    if (!this.isActive() || !this.bound || !this.root || !this.sim) return;
  player\src\visuals\first-touch.js:886:
  player\src\main.js:438:function cancelFirstTouch() {
  player\src\main.js:439:  if (!firstTouch.isActive()) return false;
  player\src\main.js:440:  const ok = firstTouch.cancel(state.bound, state.handSim);
  player\src\main.js:441:  syncFirstTouchBtn();
  player\src\main.js:442:  return ok;
  player\src\main.js:443:}
  player\src\main.js:444:
  player\src\main.js:445:function stepHandSimulation(dt, xrFrame = null) {
  player\src\main.js:446:  if (!state.handSim || !state.bound) return;
  player\src\main.js:447:  const refSpace = xrFrame ? renderer.xr.getReferenceSpace?.() : null;
  player\src\main.js:448:  const inputSources = xrFrame ? renderer.xr.getSession?.()?.inputSources : null;
  player\src\main.js:449:
  player\src\main.js:450:  // 40A: Poll XRHand gestures both while idle AND during active playback (tracks 
pinch-to-open & tracking loss)
  player\src\main.js:451:  if (xrFrame && refSpace && inputSources && (isFirstTouchEligible() || 
firstTouch.isActive())) {
  player\src\main.js:452:    firstTouch.pollXrGestures(xrFrame, refSpace, inputSources, dt, () => triggerFirstTouch());
> player\src\main.js:453:  } else if (firstTouch.xrTrackingActive) {
  player\src\main.js:454:    firstTouch.pollXrGestures(null, null, null, dt, null);
  player\src\main.js:455:  }
  player\src\main.js:456:
  player\src\main.js:457:  // 40C: Step the underlying simulation identically with full dt whether First Touch is 
active or idle!
  player\src\main.js:458:  state.handSim.step(dt);
  player\src\main.js:459:  state.handSim.applyToNodeMap(state.bound.origNodes);
  player\src\main.js:460:  state.handSim.applyToNodeMap(state.bound.xrayNodes);
  player\src\main.js:461:
  player\src\main.js:462:  if (!firstTouch.isActive()) {
  player\src\main.js:463:    state.handSim.applyToNodeMap(state.bound.enhNodes);
  player\src\main.js:464:    return;
  player\src\main.js:465:  }
  player\src\main.js:466:
  player\src\main.js:467:  let rem = Math.max(0, dt);
174854
[ 'console_errors', 'page_errors', 'assertions' ]
console_errors []
page_errors []



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-Content player/src/main.js | 
Select-Object -Skip 404 -First 80
Get-Content player/src/visuals/first-touch.js | Select-Object -Skip 803 -First 43
Get-Content player/src/visuals/first-touch.js | Select-Object -Skip 886 -First 51
node -e \"let q=require('./qa_screenshots/qa_report.json').assertions;for(let k of 
Object.keys(q))if(/slab|first_touch|screenshot/.test(k)) console.log(k,JSON.stringify(q[k]).slice(0,420))\"
(Get-ChildItem qa_screenshots/*.png).Count
git rev-parse HEAD:qa_screenshots/12_virtual_hand_1992.png
git hash-object qa_screenshots/12_virtual_hand_1992.png
Get-Content package.json" in D:\zippieland
 succeeded in 293ms:

const firstTouch = new FirstTouchController({
  spatialAudio,
  hud,
  onStateChange: () => syncFirstTouchBtn(),
});

function isFirstTouchEligible() {
  return (
    state.mode === 'exhibit' &&
    state.exhibitId === 'hand' &&
    state.edition === 'enhanced' &&
    !state.splitActive &&
    !state.timeLensActive &&
    !state.xrayActive &&
    Boolean(state.bound)
  );
}

function syncFirstTouchBtn() {
  const btn = document.getElementById('btn-first-touch');
  if (!btn) return;
  btn.disabled = !isFirstTouchEligible();
  btn.classList.toggle('active', firstTouch.isActive());
}

function triggerFirstTouch() {
  if (!isFirstTouchEligible() || !state.handSim) return false;
  const ok = firstTouch.trigger(state.bound, state.handSim);
  syncFirstTouchBtn();
  return ok;
}

function cancelFirstTouch() {
  if (!firstTouch.isActive()) return false;
  const ok = firstTouch.cancel(state.bound, state.handSim);
  syncFirstTouchBtn();
  return ok;
}

function stepHandSimulation(dt, xrFrame = null) {
  if (!state.handSim || !state.bound) return;
  const refSpace = xrFrame ? renderer.xr.getReferenceSpace?.() : null;
  const inputSources = xrFrame ? renderer.xr.getSession?.()?.inputSources : null;

  // 40A: Poll XRHand gestures both while idle AND during active playback (tracks pinch-to-open & tracking loss)
  if (xrFrame && refSpace && inputSources && (isFirstTouchEligible() || firstTouch.isActive())) {
    firstTouch.pollXrGestures(xrFrame, refSpace, inputSources, dt, () => triggerFirstTouch());
  } else if (firstTouch.xrTrackingActive) {
    firstTouch.pollXrGestures(null, null, null, dt, null);
  }

  // 40C: Step the underlying simulation identically with full dt whether First Touch is active or idle!
  state.handSim.step(dt);
  state.handSim.applyToNodeMap(state.bound.origNodes);
  state.handSim.applyToNodeMap(state.bound.xrayNodes);

  if (!firstTouch.isActive()) {
    state.handSim.applyToNodeMap(state.bound.enhNodes);
    return;
  }

  let rem = Math.max(0, dt);
  if (rem === 0) {
    firstTouch.sim?.applyToNodeMap(state.bound.enhNodes);
    state.bound.enhancedRoot?.updateWorldMatrix(true, true);
    return;
  }
  while (rem > 1e-6) {
    const d = Math.min(1 / 60, rem);
    rem -= d;
    if (firstTouch.isActive()) {
      firstTouch.stepSubstep(d, state.handSim, xrFrame, refSpace, inputSources);
    } else {
      state.handSim.applyToNodeMap(state.bound.enhNodes);
    }
  }
}

function clearGroup(g) {
  _getPalmRootPos(out) {
    if (!this.palmObj || !this.root) return out.set(0, 0.614, 0);
    out.copy(this.palmCenterLocal).applyMatrix4(this.palmObj.matrixWorld);
    this.root.worldToLocal(out);
    return out;
  }

  /** Detect real Quest 3 XRHand gestures independently of museum scale. */
  pollXrGestures(xrFrame, referenceSpace, inputSources, dt, onTrigger) {
    const resetTracking = () => {
      this.xrTrackingActive = false;
      this.xrPinchHold = 0;
      this.xrOpenHold = 0;
      this.xrRearmHold = 0;
      this.xrHasSeenPinch = false;
      if (this.sim) this.sim.xrActive = false;
    };
    if (!xrFrame || !referenceSpace || !inputSources) {
      resetTracking();
      return null;
    }
    const src = [...inputSources].find((s) => s.hand && s.handedness === 'right')
      || [...inputSources].find((s) => s.hand);
    if (!src) {
      resetTracking();
      return null;
    }
    const hand = src.hand;
    const getPos = (name) => {
      const j = hand.get(name);
      if (!j) return null;
      const p = xrFrame.getJointPose(j, referenceSpace);
      if (!p) return null;
      const v = p.transform.position;
      return new THREE.Vector3(v.x, v.y, v.z);
    };
    const thumbTip = getPos('thumb-tip');
    const indexTip = getPos('index-finger-tip');
    const wrist = getPos('wrist');
    if (!thumbTip || !indexTip || !wrist) {
      resetTracking();
      return null;
    }
    // While XR pinch is actively held without a buffered open gesture, hold elapsed inside pinch_universe (<= 4.95s)
    const holdForXrOpen = this.xrTrackingActive && this.xrHasSeenPinch && !this.xrPendingOpen;
    if (holdForXrOpen && this.elapsed >= 4.90) {
      this.elapsed = 4.90;
    } else {
      this.elapsed += dt;
    }
    // Consume buffered opening gesture as soon as we enter palm_constellation
    if (this.xrPendingOpen && this.elapsed >= 5.00) {
      this.xrPendingOpen = false;
      this.xrHasSeenPinch = false;
    }
    const t = this.elapsed;

    // Auto-hide startup toast by 1.6s (strictly hidden on 12b, 12c, 12d!)
    if (!this.toastHidden && t >= 1.6) {
      this.toastHidden = true;
      this.hud?.hideToast?.();
    }

    // Complete cleanly at 11.20s
    if (t >= PHASE_DURATION) {
      this.completedCount += 1;
      this.dispose(this.bound, baseHandSim);
      this.onStateChange?.('idle');
      return;
    }

    // Determine phase
    if (t >= 10.40) this.phase = 'fade';
    else if (t >= 9.00) this.phase = 'silhouette';
    else if (t >= 8.20) this.phase = 'recollection';
    else if (t >= 5.00) this.phase = 'palm_constellation';
    else if (t >= 2.80) this.phase = 'pinch_universe';
    else if (t >= 0.80) this.phase = 'trails';
    else this.phase = 'awakening';

    // Drive temporary sim (live XRHand if tracked, otherwise smooth desktop choreography!)
    const xrApplied = xrFrame && referenceSpace && inputSources && this.xrTrackingActive
      ? this.sim.applyXrHand(xrFrame, referenceSpace, inputSources)
      : false;
    if (!xrApplied) {
      this.sim.xrActive = false;
      if (t >= 5.00) {
        if (this.sim.poseName !== 'open') this.sim.setPose('open');
      } else if (t >= 1.85) {
        if (this.sim.poseName !== 'custom') this.sim.setCustomTargets(FIRST_TOUCH_PINCH, 'pinch');
      } else if (this.sim.poseName !== 'wave') {
        this.sim.setPose('wave');
      }
    }
first_touch_state {"orig_rej":false,"split_rej":false,"tl_rej":false,"xray_rej":false,"dock_enh":{"vrRight":1243.507812
5,"scrollW":1061,"clientW":1061},"dock_split":{"vrRight":1290.0078125,"scrollW":1154,"clientW":1154},"awake":{"phase":"
awakening","elapsed":0,"completedCount":0,"rootPresent":true,"anchorCount":5,"anchorLocalTips":[{"name":"thumb","tip":[
-0.05,0.2,-0.049]},{"name":"index","tip":[0.002,0.25,-0.049]},{"name":"middle","t
first_touch_proven true
slab_carryover_state {"drawU_39_40_41":[0.03668,0.03762,0.03907],"contact_errs":{"slab_white":0,"slab_red":0,"slab_gree
n":0,"slab_blue":0,"slab_yellow":0,"slab_cyan":0,"slab_magenta":0},"cyan_arrived_len":6,"cyan_shadow_active":true,"mage
nta_arrived_len":7,"magenta_emissive_active":true,"gather_ribbon_core_op":0,"gather_ribbon_halo_op":0,"gather_spark_op"
:0,"beam_base_errs":[0,0,0,0,0,0]}
slab_carryover_proven true
slab_light_memory_state {"orig_rejected":false,"split_rejected":false,"tl_rejected":false,"xray_rejected":false,"green"
:{"phase":"sweep","t":2.6,"drawU":0.38132,"sparkPos":[1.8994,4.5552,-0.9386],"contactPositions":{"slab_white":[0,3.75,4
.18],"slab_red":[0.88,3.75,0.18],"slab_green":[-2.25,3.75,2.18],"slab_blue":[3.28,3.75,-1.82],"slab_yellow":[4.95,3.75,
3.18],"slab_cyan":[-4.28,3.75,-4.82],"slab_magenta":[2,3.75,-5.82]},"ribbonCoreOpacity"
slab_light_memory_proven true
72
37f85ea6bc6870c0c4a3cbc68269426a3df5cb2b
37f85ea6bc6870c0c4a3cbc68269426a3df5cb2b
{
  "name": "zippieland",
  "version": "0.1.0",
  "private": true,
  "type": "module",
  "description": "Museum-grade VR park of lost 1990s virtual worlds �?" clean-room converter and WebXR companion 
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
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "node -e \"let 
q=require('./qa_screenshots/qa_report.json').assertions.first_touch_state;for(let k of 
Object.keys(q))if(/diff|stress|cancel/.test(k))console.log(k,q[k])\"
Set-Location player
@'
import * as THREE from 'three';
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js';
import {FirstTouchController} from './src/visuals/first-touch.js';
import {VirtualHandSim} from './src/sim/hand-rig.js';
import {readFileSync as read} from 'node:fs';
import assert from 'node:assert/strict';
globalThis.document={getElementById:()=>null,createElement:()=>({getContext:()=>({createRadialGradient:()=>({addColorSt
op(){}}),fillRect(){}})})};
const sceneData=JSON.parse(read('../exhibits/hand/scene/scene.json','utf8'));
const bytes=read('../exhibits/hand/original/scene.glb');
const {scene}=await new GLTFLoader().parseAsync(bytes.buffer.slice(bytes.byteOffset,bytes.byteOffset+bytes.length),'');
function index(root){const m=new Map();root.traverse(o=>{const 
id=o.userData.placementId;if(id&&"'!m.has(id)&&!Number.isInteger(o.userData.runtimeOrdinal))m.set(id,o)});return m}
const enhancedRoot=scene.clone(),enhancedExtrasGroup=new THREE.Group();
const bound={sceneData,enhancedRoot,enhancedExtrasGroup,enhNodes:index(enhancedRoot),origNodes:index(scene),xrayNodes:i
ndex(scene.clone())};
const firstTouch=new FirstTouchController({}), state={bound,handSim:new 
VirtualHandSim(sceneData),mode:'"'exhibit',exhibitId:'hand',edition:'enhanced'};
const sources=[{hand:{get:key=>key},handedness:'right'}];
let ref={},inputs=sources,open=false;
const renderer={xr:{getReferenceSpace:()=>ref,getSession:()=>({inputSources:inputs})}};
const src=read('./src/main.js','utf8');
const step=eval('(()=>{'+src.slice(src.indexOf('function isFirstTouchEligible('),src.indexOf('function 
clearGroup('))+'return stepHandSimulation})()');
const xr={getJointPose(k){const 
x=k==='thumb-tip'?(open?.09:.01):0,y=k==='wrist'?0:k.endsWith('tip')?.18:k.endsWith('metacarpal')?.05:.1;return 
{transform:{position:{x,y,z:0}}}}};
const run=n=>{for(let i=0;i<n;i++)step(1/60,xr)};
const ft=firstTouch;
function check(label){console.log(label,ft.phase,ft.elapsed, {seen:ft.xrHasSeenPinch,rearmed:ft.xrRearmed,pending:ft.xr
PendingOpen,tracking:ft.xrTrackingActive,active:ft.sim?.xrActive})}
run(11);check('trigger');assert(ft.xrHasSeenPinch && "'!ft.xrRearmed && ft.phase==='"'awakening');
run(390);check('held');assert.equal(ft.elapsed,4.9);assert.equal(ft.phase,'pinch_universe');
open=true;run(15);assert(ft.xrPendingOpen);run(3);check('open');assert.equal(ft.phase,'palm_constellation');assert("'!f
t.xrPendingOpen);
for(const kind of ['"'ref','inputs']){
 ref={};inputs=sources;run(2);assert(ft.xrTrackingActive && ft.sim.xrActive);
 if(kind==='ref')ref=null;else inputs=null;
 run(1);check(kind+' missing');assert("'!ft.xrTrackingActive && !ft.sim.xrActive && ft.xrOpenHold===0 && 
ft.xrPinchHold===0);
}
run(400);assert(!ft.isActive() && !ft.palmObj && !ft.sim);console.log('"'PASS including disposal')
'@ | node --input-type=module -" in D:\zippieland
 succeeded in 1328ms:
dock_cancelled {
  phase: 'idle',
  elapsed: 0,
  completedCount: 1,
  rootPresent: false,
  anchorCount: 0,
  anchorLocalTips: [],
  trailsVisible: false,
  minTrailSamples: 0,
  maxTrailHeadError: 0,
  universeVisible: false,
  ringCount: 0,
  polyhedraCount: 0,
  starCount: 0,
  pinchGapMeters: 0,
  pinchMidErr: 0,
  constellationVisible: false,
  landmarkIds: [],
  landmarkBounds: [],
  allLandmarksInViewport: false,
  minCenterSepPx: 0,
  echoVisible: false,
  echoUniqueSegs: 0,
  ownedGeoCount: 0,
  ownedMatCount: 0,
  ownedTexCount: 0
}
mid_cancels {
  orig: true,
  split: true,
  timelens: true,
  xray: true,
  pose: true,
  exit: true
}
orig_max_diff 0
xray_max_diff 0
wave_orig_diff_20fps 0
wave_xray_diff_20fps 0
enh_restore_diff 0
mem_stress_base { geometries: 2647, textures: 89, calls: 48 }
mem_stress_after { geometries: 2647, textures: 89, calls: 48 }
stress_10 {
  phase: 'idle',
  elapsed: 0,
  completedCount: 6,
  rootPresent: false,
  anchorCount: 0,
  anchorLocalTips: [],
  trailsVisible: false,
  minTrailSamples: 0,
  maxTrailHeadError: 0,
  universeVisible: false,
  ringCount: 0,
  polyhedraCount: 0,
  starCount: 0,
  pinchGapMeters: 0,
  pinchMidErr: 0,
  constellationVisible: false,
  landmarkIds: [],
  landmarkBounds: [],
  allLandmarksInViewport: false,
  minCenterSepPx: 0,
  echoVisible: false,
  echoUniqueSegs: 0,
  ownedGeoCount: 0,
  ownedMatCount: 0,
  ownedTexCount: 0
}
trigger awakening 0.016666666666666666 {
  seen: true,
  rearmed: false,
  pending: false,
  tracking: true,
  active: true
}
held pinch_universe 4.9 {
  seen: true,
  rearmed: false,
  pending: false,
  tracking: true,
  active: true
}
open palm_constellation 5 {
  seen: false,
  rearmed: false,
  pending: false,
  tracking: true,
  active: true
}
ref missing palm_constellation 5.05 {
  seen: false,
  rearmed: false,
  pending: false,
  tracking: false,
  active: false
}
inputs missing palm_constellation 5.1 {
  seen: false,
  rearmed: false,
  pending: false,
  tracking: false,
  active: false
}
PASS including disposal

codex
# Astra QA Review #40c — Final Sign-off

## 🟢 Verdict — GO

**Sprint 40 approved. All three blockers are closed.**

I verified both corrections directly on `feat/overnight-webxr-vertical-slice` and independently reran synthetic XR 
testing using the actual hand GLB, controller and simulation code.

| Verification | Result |
|---|---|
| `first-touch.js:872–876` — post-trigger pinch latch | ✅ PASS |
| `main.js:453–455` — tracking-loss reset | ✅ PASS |
| Held pinch at 4.90s | ✅ PASS |
| Open palm transition at 5.00s | ✅ PASS |
| Missing reference space and input sources | ✅ PASS |
| Completion and disposal | ✅ PASS |
| Archival PNG identical to HEAD | ✅ PASS |
| Saved 72-capture QA report and Slab gates | ✅ PASS |

## Final scorecard

| Category | Score |
|---|---:|
| 12b — Pinch Universe | 9.8/10 |
| 12c — Palm Constellation | 9.9/10 |
| 12d — 1992 Silhouette | 9.5/10 |
| 13c/13d — Slab World carryover | 9.9/10 |
| Craft & Isolation/Disposal Safety | 9.9/10 |
| **Overall** | **9.8/10** |
| **Archival Purity** | **10/10 ×16** |

No remaining release blockers identified. Physical Quest 3 testing remains unverified. The Playwright evidence comes 
from the preceding saved run.

## Sprint 41 — Three non-blocking polish items

1. Slightly strengthen the silhouette halo.
2. Reuse dashed-arc `lineDistance` buffers.
3. Render intermediate frames during the ten-cycle stress test.

## 🏰 Sprint 41 confirmed

**1997 Fairy-tale Castle — “The Kingdom Draws Itself”**

**0 credits · Zero AI meshes · Enhanced-only**

Foundation tracing → Rising masonry → Tower coronation → Illuminated kingdom → Golden-hour dissolve.

**Astra recommendation — Commit Sprint 40 and proceed to Sprint 41.**
tokens used
25,680
# Astra QA Review #40c — Final Sign-off

## 🟢 Verdict — GO

**Sprint 40 approved. All three blockers are closed.**

I verified both corrections directly on `feat/overnight-webxr-vertical-slice` and independently reran synthetic XR testing using the actual hand GLB, controller and simulation code.

| Verification | Result |
|---|---|
| `first-touch.js:872–876` — post-trigger pinch latch | ✅ PASS |
| `main.js:453–455` — tracking-loss reset | ✅ PASS |
| Held pinch at 4.90s | ✅ PASS |
| Open palm transition at 5.00s | ✅ PASS |
| Missing reference space and input sources | ✅ PASS |
| Completion and disposal | ✅ PASS |
| Archival PNG identical to HEAD | ✅ PASS |
| Saved 72-capture QA report and Slab gates | ✅ PASS |

## Final scorecard

| Category | Score |
|---|---:|
| 12b — Pinch Universe | 9.8/10 |
| 12c — Palm Constellation | 9.9/10 |
| 12d — 1992 Silhouette | 9.5/10 |
| 13c/13d — Slab World carryover | 9.9/10 |
| Craft & Isolation/Disposal Safety | 9.9/10 |
| **Overall** | **9.8/10** |
| **Archival Purity** | **10/10 ×16** |

No remaining release blockers identified. Physical Quest 3 testing remains unverified. The Playwright evidence comes from the preceding saved run.

## Sprint 41 — Three non-blocking polish items

1. Slightly strengthen the silhouette halo.
2. Reuse dashed-arc `lineDistance` buffers.
3. Render intermediate frames during the ten-cycle stress test.

## 🏰 Sprint 41 confirmed

**1997 Fairy-tale Castle — “The Kingdom Draws Itself”**

**0 credits · Zero AI meshes · Enhanced-only**

Foundation tracing → Rising masonry → Tower coronation → Illuminated kingdom → Golden-hour dissolve.

**Astra recommendation — Commit Sprint 40 and proceed to Sprint 41.**

