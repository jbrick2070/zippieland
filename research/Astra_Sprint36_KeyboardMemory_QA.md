codex : OpenAI Codex v0.180.0-alpha.5.1
At line:24 char:11
+ $prompt | codex exec -m gpt-6.3-astra --effort high -s read-only -C d ...
+           ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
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
session id: 01a2bc4f-7f6a-7fd3-a849-0336f5c09f39
--------
user
You are Codex Astra performing read-only QA Review #36 Sign-Off for Zippieland Sprint 36 (1997 Keyboard: "The Keys 
Remember", 0 Meshy credits, 36 floating piano-key prisms) + 3 Astra #35 follow-ups + stale toast fix on branch 
feat/overnight-webxr-vertical-slice in d:\zippieland.

Please inspect directly:
1. qa_screenshots/07_keyboard.png (confirm stale Monolith toast gone, G4 golden glow, clean dock!)
2. qa_screenshots/07b_keyboard_memory_ascent.png (3 columns = 18 prisms, clear of title plaque & black keys)
3. qa_screenshots/07c_keyboard_memory_36.png (complete 6x6 = 36 piano-key prisms, arctic cyan -> electric violet)
4. qa_screenshots/07d_keyboard_memory_replay.png (column 2 G4 blazing gold in sync w/ physical key + golden waveform!)
5. qa_screenshots/07e_keyboard_memory_fold.png (reverse-cascade music-box fold!)
6. qa_screenshots/09c_car_wind_landing.png (Astra #35 0.45s final dashboard hold behind translucent windshield!)
7. player/src/main.js (keyboardMemory, clearExhibit hideToast, disposeMonolithBlink shared sprite/echoTex fix, 
stepMonolithBlink bothTracked, stepCarWind 8.65s hold) & player/src/sim/vrml-sim.js (activeSources / stopAllVoices)
8. qa_screenshots/qa_report.json (keyboard_memory_state, keyboard_memory_proven, monolith_blink_proven, 
car_wind_proven, console_errors, page_errors)

Verify specifically:
- Visual craft, framing, readability, and 1440 px dock fit (keyboard_vr_right_px <= 1438)
- Critical Shift+G hotkey interception (plain 'g' still plays G4 @ 1.498x), exact 6-note recorded vs replayed keyIds & 
rhythm intervals (rhythm_ok: true), 36 unique targets, allPrismsInFrustum: true, Original/Split/Time Lens rejections, 
mid-replay Shift+G cancel & 10-cycle stress cleanup (geometryCount: 0), origUntouched: true (§6 Archival Purity streak 
#12!)
- All 3 Astra #35 follow-ups verified + stale toast gone

Deliver a concise markdown QA report ending with:
- Verdict: GO or HOLD
- Scores (out of 10): 07b/07c 36-Prism Crown, 07d Gold Replay Sync, 07e Music-Box Fold, 09c Touchdown Hold, Craft & 
Audio Safety, Archival Purity, Overall Sprint 36
- Any tiny non-blocking follow-up polish items to fold into Sprint 37 (1997 Squisher: "The Moment Before Impact", 0 
cr, 37 freeze-frame silhouettes)

codex
I’ll check the six screenshots against the saved QA results, then trace the keyboard, audio, and cleanup paths in the 
source. I’ll keep the review read-only and flag anything the evidence leaves unproven.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-Location; git --no-optional-locks 
status --short --branch; git log -1 --oneline; Get-ChildItem qa_screenshots\\07*.png,qa_screenshots\\09c_car_wind_landi
ng.png,qa_screenshots\\qa_report.json,player\\src\\main.js,player\\src\\sim\\vrml-sim.js | Select-Object 
Name,Length,LastWriteTime; (Get-Content qa_screenshots\\qa_report.json -Raw | 
ConvertFrom-Json).PSObject.Properties.Name" in D:\zippieland
 succeeded in 324ms:

## feat/overnight-webxr-vertical-slice
 M player/src/main.js
 M player/src/sim/vrml-sim.js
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
 M qa_screenshots/08_figures.png
 M qa_screenshots/08b_figures_dragon_puppets.png
 M qa_screenshots/09_car_ride.png
 M qa_screenshots/09b_car_wind_airplane.png
 M qa_screenshots/09c_car_wind_landing.png
 M qa_screenshots/10_room_1992.png
 M qa_screenshots/11_ogre_gallery.png
 M qa_screenshots/12_virtual_hand_1992.png
 M qa_screenshots/15_temple_orb_1997.png
 M qa_screenshots/15b_temple_remembers.png
 M qa_screenshots/16_stairway_hub_1997.png
 M qa_screenshots/17_squisher_1997.png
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
?? qa_screenshots/07b_keyboard_memory_ascent.png
?? qa_screenshots/07c_keyboard_memory_36.png
?? qa_screenshots/07d_keyboard_memory_replay.png
?? qa_screenshots/07e_keyboard_memory_fold.png
?? research/Astra_Sprint36_Design.md
?? research/Astra_Sprint36_KeyboardMemory_QA.md
430abbc feat(monolith): Milestone Sprint 35 'The Monolith Blinks' + Car Ride polish (9.7/10 GO, 0 cr)
Path         
----         
D:\zippieland

Name          : 07b_keyboard_memory_ascent.png
Length        : 247576
LastWriteTime : 12/28/2026 2:57:38 AM


Name          : 07c_keyboard_memory_36.png
Length        : 301917
LastWriteTime : 12/28/2026 2:57:38 AM


Name          : 07d_keyboard_memory_replay.png
Length        : 279909
LastWriteTime : 12/28/2026 2:57:39 AM


Name          : 07e_keyboard_memory_fold.png
Length        : 220856
LastWriteTime : 12/28/2026 2:57:39 AM


Name          : 07_keyboard.png
Length        : 212447
LastWriteTime : 12/28/2026 2:57:37 AM


Name          : 09c_car_wind_landing.png
Length        : 310032
LastWriteTime : 12/28/2026 2:57:44 AM


Name          : qa_report.json
Length        : 50187
LastWriteTime : 12/28/2026 3:00:44 AM


Name          : main.js
Length        : 218523
LastWriteTime : 12/28/2026 2:56:26 AM


Name          : vrml-sim.js
Length        : 13319
LastWriteTime : 12/28/2026 2:51:27 AM

console_errors
page_errors
assertions



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$r=Get-Content 
qa_screenshots'"\\qa_report.json -Raw | ConvertFrom-Json; "'$r | Select-Object console_errors,page_errors | 
ConvertTo-Json; $r.assertions.PSObject.Properties | Where-Object {$_.Name -match '"'keyboard|monolith|car_wind'} | 
ForEach-Object {"'$_.Name; $_.Value | ConvertTo-Json -Depth 12 -Compress}; rg -n '"'keyboardMemory|KeyboardMemory|stepC
arWind|disposeMonolithBlink|stepMonolithBlink|clearExhibit|hideToast|stopAllVoices|activeSources|bothTracked' 
player/src/main.js player/src/sim/vrml-sim.js" in D:\zippieland
 exited 1 in 281ms:
{
    "console_errors":  [

                       ],
    "page_errors":  [

                    ]
}
monolith_mid_fade
true
monolith_opacities
[0.2243,0.4882,0.7631]
monolith_blink_state
{"orig_rejected":false,"split_rejected":false,"tl_rejected":false,"echo":{"phase":"echoing","phaseElapsed":1.7,"totalEl
apsed":2.6,"shardCount":35,"uniqueGlyphTargetCount":35,"digit3Count":18,"digit5Count":17,"allGlyphInFrustum":true,"maxC
onvergenceError":5.9107,"heartbeatCount":0,"blinksCompleted":0,"gestureTriggered":false,"geometryCount":105,"poseHistor
yLength":26,"origUntouched":true},"glyph":{"phase":"glyph","phaseElapsed":0.5,"totalElapsed":6.256,"shardCount":35,"uni
queGlyphTargetCount":35,"digit3Count":18,"digit5Count":17,"allGlyphInFrustum":true,"maxConvergenceError":0,"heartbeatCo
unt":2,"blinksCompleted":0,"gestureTriggered":false,"geometryCount":105,"poseHistoryLength":48,"origUntouched":true},"d
one":{"phase":"idle","phaseElapsed":0,"totalElapsed":0,"shardCount":0,"uniqueGlyphTargetCount":0,"digit3Count":0,"digit
5Count":0,"allGlyphInFrustum":false,"maxConvergenceError":0,"heartbeatCount":0,"blinksCompleted":1,"gestureTriggered":f
alse,"geometryCount":0,"poseHistoryLength":0,"origUntouched":true},"gesture_conv_ok":true,"gesture_glyph":{"phase":"gly
ph","phaseElapsed":0.2,"totalElapsed":3.4,"shardCount":35,"uniqueGlyphTargetCount":35,"digit3Count":18,"digit5Count":17
,"allGlyphInFrustum":true,"maxConvergenceError":0,"heartbeatCount":2,"blinksCompleted":1,"gestureTriggered":true,"geome
tryCount":105,"poseHistoryLength":34,"origUntouched":true},"cancelled":{"phase":"idle","phaseElapsed":0,"totalElapsed":
0,"shardCount":0,"uniqueGlyphTargetCount":0,"digit3Count":0,"digit5Count":0,"allGlyphInFrustum":false,"maxConvergenceEr
ror":0,"heartbeatCount":0,"blinksCompleted":1,"gestureTriggered":false,"geometryCount":0,"poseHistoryLength":0,"origUnt
ouched":true},"stress_10":{"phase":"idle","phaseElapsed":0,"totalElapsed":0,"shardCount":0,"uniqueGlyphTargetCount":0,"
digit3Count":0,"digit5Count":0,"allGlyphInFrustum":false,"maxConvergenceError":0,"heartbeatCount":0,"blinksCompleted":1
,"gestureTriggered":false,"geometryCount":0,"poseHistoryLength":0,"origUntouched":true},"monolith_vr_right_px":1269.398
4375}
monolith_blink_proven
true
keyboard_g4_pitch
1.498
keyboard_memory_state
{"g_plain_pitch":1.498,"orig_rejected":false,"split_rejected":false,"tl_rejected":false,"ascent":{"phase":"recording","
phaseElapsed":1.3,"recordedCount":3,"recordedNotes":[{"keyId":"C4","pitch":1,"offset":0,"col":0},{"keyId":"E4","pitch":
1.26,"offset":0.3,"col":1},{"keyId":"G4","pitch":1.498,"offset":0.8,"col":2}],"replayedNotes":[],"prismCount":18,"uniqu
eTargetCount":18,"allPrismsInFrustum":true,"activeReplayCol":-1,"memoriesCompleted":0,"geometryCount":2,"origUntouched"
:true},"full":{"phase":"suspended","phaseElapsed":0.6,"recordedCount":6,"recordedNotes":[{"keyId":"C4","pitch":1,"offse
t":0,"col":0},{"keyId":"E4","pitch":1.26,"offset":0.3,"col":1},{"keyId":"G4","pitch":1.498,"offset":0.8,"col":2},{"keyI
d":"Fs4","pitch":1.414,"offset":1.938,"col":3},{"keyId":"A5","pitch":1.682,"offset":2.238,"col":4},{"keyId":"C5","pitch
":2,"offset":2.638,"col":5}],"replayedNotes":[],"prismCount":36,"uniqueTargetCount":36,"allPrismsInFrustum":true,"activ
eReplayCol":-1,"memoriesCompleted":0,"geometryCount":2,"origUntouched":true},"replay":{"phase":"replaying","phaseElapse
d":1,"recordedCount":6,"recordedNotes":[{"keyId":"C4","pitch":1,"offset":0,"col":0},{"keyId":"E4","pitch":1.26,"offset"
:0.3,"col":1},{"keyId":"G4","pitch":1.498,"offset":0.8,"col":2},{"keyId":"Fs4","pitch":1.414,"offset":1.938,"col":3},{"
keyId":"A5","pitch":1.682,"offset":2.238,"col":4},{"keyId":"C5","pitch":2,"offset":2.638,"col":5}],"replayedNotes":[{"k
eyId":"C4","pitch":1,"offset":0.1},{"keyId":"E4","pitch":1.26,"offset":0.3},{"keyId":"G4","pitch":1.498,"offset":0.9}],
"prismCount":36,"uniqueTargetCount":36,"allPrismsInFrustum":true,"activeReplayCol":2,"memoriesCompleted":0,"geometryCou
nt":2,"origUntouched":true},"fold":{"phase":"folding","phaseElapsed":0.6,"recordedCount":6,"recordedNotes":[{"keyId":"C
4","pitch":1,"offset":0,"col":0},{"keyId":"E4","pitch":1.26,"offset":0.3,"col":1},{"keyId":"G4","pitch":1.498,"offset":
0.8,"col":2},{"keyId":"Fs4","pitch":1.414,"offset":1.938,"col":3},{"keyId":"A5","pitch":1.682,"offset":2.238,"col":4},{
"keyId":"C5","pitch":2,"offset":2.638,"col":5}],"replayedNotes":[{"keyId":"C4","pitch":1,"offset":0.1},{"keyId":"E4","p
itch":1.26,"offset":0.3},{"keyId":"G4","pitch":1.498,"offset":0.9},{"keyId":"Fs4","pitch":1.414,"offset":1.9446},{"keyI
d":"A5","pitch":1.682,"offset":2.2446},{"keyId":"C5","pitch":2,"offset":2.6446}],"prismCount":36,"uniqueTargetCount":36
,"allPrismsInFrustum":true,"activeReplayCol":-1,"memoriesCompleted":0,"geometryCount":2,"origUntouched":true},"done":{"
phase":"idle","phaseElapsed":0,"recordedCount":0,"recordedNotes":[],"replayedNotes":[],"prismCount":0,"uniqueTargetCoun
t":0,"allPrismsInFrustum":false,"activeReplayCol":-1,"memoriesCompleted":1,"geometryCount":0,"origUntouched":true},"can
celled":{"phase":"idle","phaseElapsed":0,"recordedCount":0,"recordedNotes":[],"replayedNotes":[],"prismCount":0,"unique
TargetCount":0,"allPrismsInFrustum":false,"activeReplayCol":-1,"memoriesCompleted":1,"geometryCount":0,"origUntouched":
true},"stress_10":{"phase":"idle","phaseElapsed":0,"recordedCount":0,"recordedNotes":[],"replayedNotes":[],"prismCount"
:0,"uniqueTargetCount":0,"allPrismsInFrustum":false,"activeReplayCol":-1,"memoriesCompleted":1,"geometryCount":0,"origU
ntouched":true},"rhythm_ok":true,"keyboard_vr_right_px":1230.34375}
keyboard_memory_proven
true
car_wind_state
{"orig_rejected":false,"sculpting":{"phase":"sculpting","elapsed":0,"ribbonVisible":true,"planeVisible":false,"planeInF
rustum":false,"carPos":[-21.884,1.5,148.395],"carCenter":[-17.432,4,149.052],"carForward":[-0.9893,0,-0.1459],"carSide"
:[-0.1459,0,0.9893],"planePos":[0,0,0],"bannerOpacity":0,"flightsCompleted":0,"origUntouched":true},"racing":{"phase":"
racing","elapsed":3.9,"ribbonVisible":true,"planeVisible":true,"planeInFrustum":true,"carPos":[-110.395,1.5,101.553],"c
arCenter":[-107.348,4,104.865],"carForward":[-0.677,0,-0.736],"carSide":[-0.736,0,0.677],"planePos":[-112.799,6.719,107
.841],"bannerOpacity":1,"flightsCompleted":0,"origUntouched":true},"landing":{"phase":"landing","elapsed":8.503,"ribbon
Visible":false,"planeVisible":true,"planeInFrustum":true,"carPos":[-149.738,1.5,-8.867],"carCenter":[-150.004,4,-4.375]
,"carForward":[0.0591,0,-0.9983],"carSide":[-0.9983,0,-0.0591],"planePos":[-150.572,5.95,-8.315],"bannerOpacity":0,"fli
ghtsCompleted":0,"origUntouched":true},"done":{"phase":"idle","elapsed":0,"ribbonVisible":false,"planeVisible":false,"p
laneInFrustum":false,"carPos":[-144.964,1.5,-38.542],"carCenter":[-146.12,4,-34.193],"carForward":[0.2569,0,-0.9664],"c
arSide":[-0.9664,0,-0.2569],"planePos":[-150.404,5.95,-10.942],"bannerOpacity":0,"flightsCompleted":1,"origUntouched":t
rue},"car_vr_right_px":1239.0859375}
car_wind_proven
true
rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:2 char:305
+ ...  {$_.Name; $_.Value | ConvertTo-Json -Depth 12 -Compress}; rg -n 'key ...
+                                                                ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'git diff -- player/src/sim/vrml-sim.js 
player/src/main.js' in D:\zippieland
 succeeded in 99ms:
warning: in the working copy of 'player/src/main.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'player/src/sim/vrml-sim.js', LF will be replaced by CRLF the next time Git touches it
diff --git a/player/src/main.js b/player/src/main.js
index ce5428f..0b6dc9e 100644
--- a/player/src/main.js
+++ b/player/src/main.js
@@ -240,6 +240,23 @@ const state = {
     convergeStartPos: [],
     echoTex: null,
   },
+  keyboardMemory: {
+    phase: 'idle', // 'idle' | 'armed' | 'recording' | 'suspended' | 'replaying' | 'folding'
+    phaseElapsed: 0,
+    recordClock: 0,
+    recordedNotes: [], // up to 6 { keyId, pitch, isBlack, offset, originPos, col }
+    replayedNotes: [], // { keyId, pitch, offset }
+    nextReplayIdx: 0,
+    replayDuration: 0,
+    memoriesCompleted: 0,
+    root: null,
+    prisms: [], // up to 36 (6 columns x 6 rows)
+    sharedPrismGeo: null,
+    sharedEdgeGeo: null,
+    origExtrasBaseline: 0,
+    activeReplayCol: -1,
+    activeRippleT: 0,
+  },
   templeWelcome: {
     knowsVisitor: false,
     fired: false,
@@ -672,6 +689,9 @@ function setEdition(mode, splitActive = false) {
   if (state.monolithBlink.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
     cancelMonolithBlink();
   }
+  if (state.keyboardMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
+    cancelKeyboardMemory();
+  }
   const tlBtn = document.getElementById('btn-time-lens');
   if (tlBtn) tlBtn.classList.remove('active');
   state.edition = mode;
@@ -729,12 +749,14 @@ function applyViewpoint(index) {
 }
 
 function clearExhibit() {
+  hud.hideToast?.();
   clearGroup(exhibitStage);
   clearGroup(state.highlightGroup);
   disposeLookingGlass();
   disposeDragonPuppets();
   disposeCarWind();
   disposeMonolithBlink();
+  disposeKeyboardMemory();
   state.monolithFacadeMatsOrig.clear();
   state.monolithFacadeMatsEnh.clear();
   state.keyboardMeshesOrig.clear();
@@ -1191,12 +1213,18 @@ async function enterExhibit(exhibitId, opts = {}) {
     });
     hud.drawKeyboardWaveform(null, null);
     actionButtons.push({
-      label: 'Play Octave Scale',
+      label: 'Octave',
       onClick: () => {
         if (!state.audioEnabled) toggleAudio();
+        cancelKeyboardMemory();
         state.keyboardSim?.startDemoScale();
       },
     });
+    actionButtons.push({
+      id: 'btn-keyboard-memory',
+      label: 'Keys (⇧G)',
+      onClick: () => triggerKeyboardMemory(),
+    });
   } else if (exhibitId === 'slabs') {
     actionButtons.push({
       id: 'btn-slabs-headlight',
@@ -1614,6 +1642,340 @@ function stepWhaleWelcome(dt) {
   }
 }
 
+// Sprint 36: "The Keys Remember" — 1997 Keyboard 6x6 = 36 floating piano-key prisms (Enhanced only, 0 cr!)
+const KM_MAX_NOTES = 6;
+const KM_ROWS = 6;
+const KM_COL_START_HEX = new THREE.Color('#2cf0ff'); // Arctic cyan
+const KM_COL_END_HEX = new THREE.Color('#976bff');   // Electric violet
+const KM_GOLD_HEX = new THREE.Color('#ffcf56');      // Champagne gold sounding note
+const _kmTmpColor = new THREE.Color();
+
+function disposeKeyboardMemory() {
+  const km = state.keyboardMemory;
+  if (!km) return;
+  if (km.root) {
+    km.root.traverse((o) => {
+      if (o.material) o.material.dispose?.();
+    });
+    km.root.parent?.remove(km.root);
+    km.root = null;
+  }
+  if (km.sharedPrismGeo) {
+    km.sharedPrismGeo.dispose();
+    km.sharedPrismGeo = null;
+  }
+  if (km.sharedEdgeGeo) {
+    km.sharedEdgeGeo.dispose();
+    km.sharedEdgeGeo = null;
+  }
+  km.prisms = [];
+  km.recordedNotes = [];
+  km.replayedNotes = [];
+  km.nextReplayIdx = 0;
+  km.replayDuration = 0;
+  km.phase = 'idle';
+  km.phaseElapsed = 0;
+  km.recordClock = 0;
+  km.activeReplayCol = -1;
+  km.activeRippleT = 0;
+  const btn = document.getElementById('btn-keyboard-memory');
+  if (btn) btn.classList.remove('active');
+}
+
+function cancelKeyboardMemory() {
+  const km = state.keyboardMemory;
+  if (!km || km.phase === 'idle') return false;
+  state.keyboardSim?.stopAllVoices?.();
+  disposeKeyboardMemory();
+  return true;
+}
+
+function ensureKeyboardMemoryRoot() {
+  const km = state.keyboardMemory;
+  if (km.root || !state.bound) return km.root;
+  km.origExtrasBaseline = state.bound.originalExtrasGroup?.children?.length ?? 0;
+  const root = new THREE.Group();
+  root.name = 'KeyboardMemoryRoot';
+  state.bound.enhancedExtrasGroup.add(root);
+  km.root = root;
+
+  // Shared beveled procedural piano-key prism (disposed ONCE on cleanup!)
+  const shape = new THREE.Shape();
+  const hw = 0.044;
+  const hh = 0.028;
+  const r = 0.006;
+  shape.moveTo(-hw + r, -hh);
+  shape.lineTo(hw - r, -hh);
+  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
+  shape.lineTo(hw, hh - r);
+  shape.quadraticCurveTo(hw, hh, hw - r, hh);
+  shape.lineTo(-hw + r, hh);
+  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
+  shape.lineTo(-hw, -hh + r);
+  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
+  const geo = new THREE.ExtrudeGeometry(shape, {
+    depth: 0.024,
+    bevelEnabled: true,
+    bevelThickness: 0.006,
+    bevelSize: 0.005,
+    bevelSegments: 1,
+  });
+  geo.center();
+  km.sharedPrismGeo = geo;
+  km.sharedEdgeGeo = new THREE.EdgesGeometry(geo, 22);
+  return root;
+}
+
+function _getKeyboardPrismTarget(col, row) {
+  // Centered cleanly in open obsidian sky above rear black keys & well right of top-left title plaque!
+  const x = 0.90 + (col - 2.5) * 0.155;
+  const y = 0.25 + row * 0.070;
+  const zArc = -Math.pow((col - 2.5) / 2.5, 2) * 0.06;
+  const z = -0.82 - row * 0.055 + zArc;
+  return new THREE.Vector3(x, y, z);
+}
+
+function _getKeyboardKeyWorldOrigin(keyObj) {
+  const m = state.keyboardMeshesEnh.get(keyObj.id);
+  const pos = new THREE.Vector3();
+  if (m) {
+    m.updateMatrixWorld(true);
+    m.getWorldPosition(pos);
+    pos.y += 0.08;
+    return pos;
+  }
+  const t = keyObj.translation || [0.875, 0.05, 0];
+  return pos.set(t[0], (t[1] || 0) + 0.12, t[2] || 0);
+}
+
+function _spawnKeyboardMemoryColumn(note) {
+  const root = ensureKeyboardMemoryRoot();
+  const km = state.keyboardMemory;
+  if (!root || !km.sharedPrismGeo || !km.sharedEdgeGeo) return;
+
+  const col = note.col;
+  const baseCol = new THREE.Color().lerpColors(KM_COL_START_HEX, KM_COL_END_HEX, col / (KM_MAX_NOTES - 1));
+  const faceHex = note.isBlack ? '#151c2e' : '#eef6ff';
+
+  for (let row = 0; row < KM_ROWS; row++) {
+    const targetPos = _getKeyboardPrismTarget(col, row);
+    const mat = new THREE.MeshStandardMaterial({
+      color: faceHex,
+      emissive: baseCol.clone(),
+      emissiveIntensity: note.isBlack ? 0.55 : 0.42,
+      roughness: 0.28,
+      metalness: 0.35,
+      transparent: true,
+      opacity: 0.92,
+    });
+    const mesh = new THREE.Mesh(km.sharedPrismGeo, mat);
+    mesh.position.copy(note.originPos);
+    mesh.scale.setScalar(0.35);
+    mesh.rotation.set(0.42, -(col - 2.5) * 0.05, 0);
+    mesh.name = `KbdMemory_${col}_${row}`;
+
+    const edgeMat = new THREE.LineBasicMaterial({
+      color: baseCol.clone(),
+      transparent: true,
+      opacity: 0.95,
+      depthWrite: false,
+    });
+    const edgeLine = new THREE.LineSegments(km.sharedEdgeGeo, edgeMat);
+    mesh.add(edgeLine);
+    root.add(mesh);
+
+    km.prisms.push({
+      mesh,
+      mat,
+      edgeMat,
+      baseColor: baseCol.clone(),
+      originPos: note.originPos.clone(),
+      targetPos,
+      col,
+      row,
+      spawnElapsed: 0,
+      isBlack: note.isBlack,
+    });
+  }
+}
+
+function triggerKeyboardMemory() {
+  if (
+    state.mode !== 'exhibit' ||
+    state.exhibitId !== 'keyboard' ||
+    state.edition !== 'enhanced' ||
+    state.splitActive ||
+    state.timeLensActive ||
+    !state.bound ||
+    !state.keyboardSim
+  ) {
+    return false;
+  }
+  const km = state.keyboardMemory;
+  if (km.phase !== 'idle') {
+    cancelKeyboardMemory();
+    return false;
+  }
+  if (state.keyboardSim.demoSequence) {
+    state.keyboardSim.demoSequence = null;
+  }
+  disposeKeyboardMemory();
+  km.phase = 'armed';
+  km.phaseElapsed = 0;
+  km.recordClock = 0;
+  const btn = document.getElementById('btn-keyboard-memory');
+  if (btn) btn.classList.add('active');
+  hud.showToast('The Keys Remember — play 6 notes! (Shift+G to cancel)', 3200);
+  return true;
+}
+
+function recordKeyboardMemoryNote(keyObj) {
+  const km = state.keyboardMemory;
+  if (!km || !keyObj) return false;
+  if (km.phase !== 'armed' && km.phase !== 'recording') return false;
+  if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive) return false;
+  if (km.recordedNotes.length >= KM_MAX_NOTES) return false;
+
+  const isFirst = km.recordedNotes.length === 0;
+  const offset = isFirst ? 0 : km.recordClock;
+  if (isFirst) {
+    km.phase = 'recording';
+    km.phaseElapsed = 0;
+    km.recordClock = 0;
+  }
+  const note = {
+    keyId: keyObj.id,
+    pitch: keyObj.pitch,
+    isBlack: Boolean(keyObj.isBlack),
+    offset: Number(offset.toFixed(4)),
+    originPos: _getKeyboardKeyWorldOrigin(keyObj),
+    col: km.recordedNotes.length,
+  };
+  km.recordedNotes.push(note);
+  _spawnKeyboardMemoryColumn(note);
+
+  if (km.recordedNotes.length === KM_MAX_NOTES) {
+    km.phase = 'suspended';
+    km.phaseElapsed = 0;
+    km.replayDuration = note.offset + 0.50;
+    hud.showToast('36 memories suspended — listening back…', 2600);
+  }
+  return true;
+}
+
+function playVisitorKeyboardNote(keyId) {
+  const k = state.keyboardSim?.triggerKey(keyId);
+  if (k) {
+    emitKeyboardRipple(k);
+    recordKeyboardMemoryNote(k);
+  }
+  return k;
+}
+
+function stepKeyboardMemory(dt) {
+  const km = state.keyboardMemory;
+  if (!km || state.exhibitId !== 'keyboard' || km.phase === 'idle') return;
+  if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive) {
+    cancelKeyboardMemory();
+    return;
+  }
+  const safeDt = Math.min(0.1, Math.max(0, dt));
+  km.phaseElapsed += safeDt;
+  if (km.phase === 'recording') {
+    km.recordClock += safeDt;
+  } else if (km.phase === 'suspended' && km.phaseElapsed >= 1.07) {
+    km.phase = 'replaying';
+    km.phaseElapsed = 0;
+    km.nextReplayIdx = 0;
+    km.replayedNotes = [];
+    km.activeReplayCol = -1;
+    km.activeRippleT = 0;
+    hud.showToast('The Keys Remember — replaying your exact rhythm in gold!', 2600);
+  } else if (km.phase === 'replaying') {
+    while (
+      km.nextReplayIdx < km.recordedNotes.length &&
+      km.phaseElapsed >= km.recordedNotes[km.nextReplayIdx].offset
+    ) {
+      const rn = km.recordedNotes[km.nextReplayIdx];
+      // Direct triggerKey avoids recursive recording!
+      const triggered = state.keyboardSim?.triggerKey(rn.keyId);
+      if (triggered) emitKeyboardRipple(triggered);
+      km.replayedNotes.push({
+        keyId: rn.keyId,
+        pitch: rn.pitch,
+        offset: Number(km.phaseElapsed.toFixed(4)),
+      });
+      km.activeReplayCol = rn.col;
+      km.activeRippleT = 0;
+      xrRig.pulseHaptic?.('both', 0.20, 32);
+      km.nextReplayIdx += 1;
+    }
+    if (km.activeReplayCol >= 0) {
+      km.activeRippleT += safeDt;
+    }
+    if (km.nextReplayIdx >= km.recordedNotes.length && km.phaseElapsed >= km.replayDuration) {
+      km.phase = 'folding';
+      km.phaseElapsed = 0;
+      km.activeReplayCol = -1;
+    }
+  } else if (km.phase === 'folding' && km.phaseElapsed >= 1.15) {
+    km.memoriesCompleted += 1;
+    disposeKeyboardMemory();
+    hud.showToast('The Keys Remember — press Shift+G to compose another memory.', 2600);
+    return;
+  }
+
+  // Update all spawned prisms
+  for (let i = 0; i < km.prisms.length; i++) {
+    const p = km.prisms[i];
+    p.spawnElapsed += safeDt;
+    let alpha = 0.92;
+    let goldBoost = 0;
+
+    if (km.phase === 'recording' || km.phase === 'suspended') {
+      const delay = p.row * 0.035;
+      const u = THREE.MathUtils.clamp((p.spawnElapsed - delay) / 0.42, 0, 1);
+      const e = 1 - Math.pow(1 - u, 3);
+      p.mesh.position.lerpVectors(p.originPos, p.targetPos, e);
+      p.mesh.position.y += Math.sin(km.phaseElapsed * 2.4 + p.col * 0.65 + p.row * 0.35) * 0.012 * e;
+      p.mesh.scale.setScalar(THREE.MathUtils.lerp(0.35, 1.0, e));
+      p.mesh.rotation.set(0.42, -(p.col - 2.5) * 0.05, 0);
+      alpha = THREE.MathUtils.lerp(0.35, 0.92, e);
+    } else if (km.phase === 'replaying') {
+      const breath = Math.sin(km.phaseElapsed * 2.8 + p.col * 0.55 + p.row * 0.3) * 0.012;
+      p.mesh.position.copy(p.targetPos);
+      p.mesh.position.y += breath;
+      if (p.col === km.activeReplayCol) {
+        // Bottom-to-top 180ms champagne gold ripple across the sounding column!
+        const rowTriggerT = (p.row / (KM_ROWS - 1)) * 0.18;
+        const dtRip = km.activeRippleT - rowTriggerT;
+        if (dtRip >= 0 && dtRip < 0.65) {
+          goldBoost = Math.exp(-dtRip * 5.2);
+        }
+      }
+      p.mesh.scale.setScalar(1.0 + goldBoost * 0.24);
+      alpha = 0.92 + goldBoost * 0.08;
+    } else if (km.phase === 'folding') {
+      // Reverse cascade (col 5 -> 0, row 5 -> 0) back down into the originating keys!
+      const revIdx = ((KM_MAX_NOTES - 1 - p.col) * KM_ROWS + (KM_ROWS - 1 - p.row)) / (KM_MAX_NOTES * KM_ROWS - 1);
+      const delay = revIdx * 0.45;
+      const u = THREE.MathUtils.clamp((km.phaseElapsed - delay) / 0.68, 0, 1);
+      const e = u * u * (3 - 2 * u);
+      p.mesh.position.lerpVectors(p.targetPos, p.originPos, e);
+      p.mesh.scale.setScalar(THREE.MathUtils.lerp(1.0, 0.25, e));
+      p.mesh.rotation.set(0.42 + e * 0.6, -(p.col - 2.5) * 0.05, 0);
+      alpha = Math.max(0, 0.92 * (1 - e));
+    }
+
+    _kmTmpColor.copy(p.baseColor).lerp(KM_GOLD_HEX, goldBoost);
+    p.mat.emissive.copy(_kmTmpColor);
+    p.mat.emissiveIntensity = (p.isBlack ? 0.55 : 0.42) + goldBoost * 1.35;
+    p.mat.opacity = alpha;
+    p.edgeMat.color.copy(_kmTmpColor);
+    p.edgeMat.opacity = Math.min(1, alpha * (0.9 + goldBoost * 0.2));
+  }
+}
+
 // Milestone Sprint 35: "The Monolith Blinks" — 1997 Monolith 35 polygonal mirrors & '35' glyph (Enhanced only, 0 cr!)
 const MONOLITH_BLINK_ORIGINS = [
   [0, 2.0, 0.5],
@@ -1634,9 +1996,9 @@ function disposeMonolithBlink() {
   }
   if (mb.root) {
     mb.root.traverse((o) => {
-      if (o.geometry) o.geometry.dispose();
+      // Astra #35 follow-up: skip Three.js shared Sprite geometry & dispose shared echoTex once below!
+      if (o.geometry && !o.isSprite) o.geometry.dispose();
       if (o.material) {
-        o.material.map?.dispose?.();
         o.material.dispose?.();
       }
     });
@@ -1964,8 +2326,15 @@ function stepMonolithBlink(dt) {
   mb.totalElapsed += safeDt;
 
   // Record circular hand pose history (48 entries) for 0-680ms delayed echoes
+  // Astra #35 follow-up: require two actively tracked controllers before VR hand echoes / palm-close convergence!
+  const bothTracked = Boolean(
+    xrRig.inVR &&
+    xrRig.controllers?.length >= 2 &&
+    xrRig.controllers[0]?.userData?.inputSource &&
+    xrRig.controllers[1]?.userData?.inputSource
+  );
   let hasVrHands = false;
-  if (xrRig.inVR && xrRig.controllers?.length >= 2) {
+  if (bothTracked) {
     xrRig.controllers[0].updateMatrixWorld(true);
     xrRig.controllers[1].updateMatrixWorld(true);
     _mbHandL.setFromMatrixPosition(xrRig.controllers[0].matrixWorld);
@@ -2438,7 +2807,7 @@ function stepCarWind(dt) {
       cw.planeGroup.rotateX(-0.08 + Math.cos(u * Math.PI * 3.0) * 0.08);
       cw.planeGroup.scale.setScalar(2.15);
     }
-  } else if (t < 8.2) {
+  } else if (t < 8.65) {
     if (cw.phase !== 'landing') {
       cw.phase = 'landing';
       if (!cw.landChimeFired) {
@@ -3692,6 +4061,7 @@ function setTimeLens(active) {
     state.splitActive = false;
     cancelWhaleLookingGlass();
     cancelMonolithBlink();
+    cancelKeyboardMemory();
   }
   const btn = document.getElementById('btn-time-lens');
   if (btn) btn.classList.toggle('active', state.timeLensActive);
@@ -4064,8 +4434,7 @@ function handleRayInteraction(rc, phase = 'click') {
       // Exact VRML97 TouchSensor.touchTime: fires on release over the activated key!
       const targetKeyId = found?.value;
       if (targetKeyId && (phase === 'click' || targetKeyId === state.activePointerDownKeyId)) {
-        const k = state.keyboardSim.triggerKey(targetKeyId);
-        if (k) emitKeyboardRipple(k);
+        playVisitorKeyboardNote(targetKeyId);
       }
       state.activePointerDownKeyId = null;
     }
@@ -4186,11 +4555,17 @@ renderer.domElement.addEventListener('wheel', () => {
 window.addEventListener('keydown', (e) => {
   if (state.mode === 'hub' && state.hub) state.hub.notifyUserActivity?.();
   const k = e.key.toLowerCase();
+  // Sprint 36: intercept Shift+G BEFORE byHotkey so plain G continues playing G4 (1.498x)!
+  if (state.mode === 'exhibit' && state.exhibitId === 'keyboard' && e.shiftKey && k === 'g') {
+    if (!e.repeat) triggerKeyboardMemory();
+    e.preventDefault();
+    return;
+  }
   // When inside Synthesizer Keyboard, let musical hotkeys (A–K, W/E/T/Y/U) play notes without hijacking!
   if (state.exhibitId === 'keyboard' && state.keyboardSim?.byHotkey.has(k)) {
+    if (e.repeat) return;
     const keyObj = state.keyboardSim.byHotkey.get(k);
-    state.keyboardSim.triggerKey(keyObj.id);
-    emitKeyboardRipple(keyObj);
+    playVisitorKeyboardNote(keyObj.id);
     return;
   }
   pressedKeys.add(k);
@@ -4414,6 +4789,7 @@ renderer.setAnimationLoop(() => {
     }
     if (state.keyboardSim) {
       state.keyboardSim.step(dt);
+      stepKeyboardMemory(dt);
       applyKeyboardToVisuals();
     }
     if (state.handSim) {
@@ -4791,7 +5167,10 @@ window.__ZIPPIELAND__ = {
       state.simTime += d;
       if (state.vm) state.vm.step(d);
       if (state.monolithSim) state.monolithSim.step(d);
-      if (state.keyboardSim) state.keyboardSim.step(d);
+      if (state.keyboardSim) {
+        state.keyboardSim.step(d);
+        stepKeyboardMemory(d);
+      }
       if (state.handSim) state.handSim.step(d);
       if (state.templeOrbSim) state.templeOrbSim.step(d);
       if (state.squisherSim) state.squisherSim.step(d);
@@ -4820,10 +5199,40 @@ window.__ZIPPIELAND__ = {
       state.handSim.applyToNodeMap(state.bound.xrayNodes);
     }
   },
-  triggerKey: (keyId) => {
-    const k = state.keyboardSim?.triggerKey(keyId);
-    if (k) emitKeyboardRipple(k);
-    return k;
+  triggerKey: (keyId) => playVisitorKeyboardNote(keyId),
+  triggerKeyboardMemory: () => triggerKeyboardMemory(),
+  cancelKeyboardMemory: () => cancelKeyboardMemory(),
+  getKeyboardMemoryState: () => {
+    const km = state.keyboardMemory;
+    let uniqueTargets = new Set();
+    let allPrismsInFrustum = false;
+    let geometryCount = 0;
+    if (km.sharedPrismGeo) geometryCount += 1;
+    if (km.sharedEdgeGeo) geometryCount += 1;
+    if (km.prisms.length > 0) {
+      camera.updateMatrixWorld(true);
+      const pm = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
+      const fr = new THREE.Frustum().setFromProjectionMatrix(pm);
+      allPrismsInFrustum = true;
+      for (const p of km.prisms) {
+        uniqueTargets.add(`${p.targetPos.x.toFixed(3)},${p.targetPos.y.toFixed(3)},${p.targetPos.z.toFixed(3)}`);
+        if (!fr.containsPoint(p.targetPos)) allPrismsInFrustum = false;
+      }
+    }
+    return {
+      phase: km.phase,
+      phaseElapsed: Number(km.phaseElapsed.toFixed(3)),
+      recordedCount: km.recordedNotes.length,
+      recordedNotes: km.recordedNotes.map((n) => ({ keyId: n.keyId, pitch: n.pitch, offset: n.offset, col: n.col })),
+      replayedNotes: km.replayedNotes.map((n) => ({ keyId: n.keyId, pitch: n.pitch, offset: n.offset })),
+      prismCount: km.prisms.length,
+      uniqueTargetCount: uniqueTargets.size,
+      allPrismsInFrustum,
+      activeReplayCol: km.activeReplayCol,
+      memoriesCompleted: km.memoriesCompleted,
+      geometryCount,
+      origUntouched: Boolean((state.bound?.originalExtrasGroup?.children?.length ?? 0) === (km.origExtrasBaseline ?? 
0)),
+    };
   },
   setXRay: (v) => setXRay(v),
   setCRT: (v) => setCRT(v),
diff --git a/player/src/sim/vrml-sim.js b/player/src/sim/vrml-sim.js
index b334ab0..ae22e91 100644
--- a/player/src/sim/vrml-sim.js
+++ b/player/src/sim/vrml-sim.js
@@ -107,6 +107,7 @@ export class KeyboardSim {
     this.muted = true;
     this.lastPlayedKey = null;
     this.activeVoices = 0;
+    this.activeSources = new Set();
     this.audioLoadPromise = null;
     this.demoSequence = null;
   }
@@ -163,7 +164,9 @@ export class KeyboardSim {
         src.connect(gain);
         gain.connect(this.audioCtx.destination);
         this.activeVoices++;
+        this.activeSources.add(src);
         src.onended = () => {
+          this.activeSources.delete(src);
           this.activeVoices = Math.max(0, this.activeVoices - 1);
         };
         src.start();
@@ -173,6 +176,18 @@ export class KeyboardSim {
     return k;
   }
 
+  stopAllVoices() {
+    for (const src of this.activeSources) {
+      try {
+        src.stop();
+      } catch {
+        // already stopped
+      }
+    }
+    this.activeSources.clear();
+    this.activeVoices = 0;
+  }
+
   startDemoScale() {
     this.demoSequence = {
       index: 0,

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git diff -- 
tools/qa/capture_screenshots.py; Get-Content research\\Astra_Sprint36_KeyboardMemory_QA.md; Select-String -Path 
player/src/main.js -Pattern 'keyboardSim|clearGroup\\(|echoTex|hasVrHands' | Select-Object LineNumber,Line | 
Format-Table -AutoSize" in D:\zippieland
 succeeded in 260ms:
warning: in the working copy of 'tools/qa/capture_screenshots.py', LF will be replaced by CRLF the next time Git 
touches it
diff --git a/tools/qa/capture_screenshots.py b/tools/qa/capture_screenshots.py
index f7ca484..154eaba 100644
--- a/tools/qa/capture_screenshots.py
+++ b/tools/qa/capture_screenshots.py
@@ -290,6 +290,137 @@ def main() -> int:
             page.screenshot(path=str(OUT_DIR / "07_keyboard.png"))
             print("Captured 07_keyboard.png")
 
+            # 07b-07e. SPRINT 36: 1997 KEYBOARD — "THE KEYS REMEMBER" (6x6 = 36 floating piano-key prisms!)
+            # Verify plain 'g' still plays G4 (1.498x) without hijacking!
+            page.keyboard.press("g")
+            g_plain_pitch = page.evaluate("() => window.__ZIPPIELAND__.getState().lastPlayedKey?.pitch ?? null")
+            page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
+            km_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerKeyboardMemory()")
+            page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
+            km_split_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerKeyboardMemory()")
+            page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); 
window.__ZIPPIELAND__.setTimeLens(true); }")
+            km_tl_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerKeyboardMemory()")
+            page.evaluate("() => window.__ZIPPIELAND__.setTimeLens(false)")
+
+            # Arm with real DOM Shift+G, play 3 notes -> 07b three-column ascent (18 prisms!)
+            page.keyboard.press("Shift+G")
+            page.evaluate("""() => {
+                window.__ZIPPIELAND__.triggerKey('C4');
+                for (let i = 0; i < 3; i++) window.__ZIPPIELAND__.stepSim(0.1);
+                window.__ZIPPIELAND__.triggerKey('E4');
+                for (let i = 0; i < 5; i++) window.__ZIPPIELAND__.stepSim(0.1);
+                window.__ZIPPIELAND__.triggerKey('G4');
+                for (let i = 0; i < 5; i++) window.__ZIPPIELAND__.stepSim(0.1);
+            }""")
+            km_ascent = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")
+            kbd_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 
9999")
+            wait_frames(page, 1)
+            page.screenshot(path=str(OUT_DIR / "07b_keyboard_memory_ascent.png"))
+            print("Captured 07b_keyboard_memory_ascent.png")
+
+            # Play 3 more notes (incl. A5, B5 & black key Fs4 -> wait: let's show Fs4 black key contrast!) -> 07c 
complete 36-prism suspended crown!
+            page.evaluate("""() => {
+                for (let i = 0; i < 4; i++) window.__ZIPPIELAND__.stepSim(0.1);
+                window.__ZIPPIELAND__.triggerKey('Fs4');
+                for (let i = 0; i < 3; i++) window.__ZIPPIELAND__.stepSim(0.1);
+                window.__ZIPPIELAND__.triggerKey('A5');
+                for (let i = 0; i < 4; i++) window.__ZIPPIELAND__.stepSim(0.1);
+                window.__ZIPPIELAND__.triggerKey('C5');
+                for (let i = 0; i < 6; i++) window.__ZIPPIELAND__.stepSim(0.1);
+            }""")
+            km_full = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")
+            wait_frames(page, 1)
+            page.screenshot(path=str(OUT_DIR / "07c_keyboard_memory_36.png"))
+            print("Captured 07c_keyboard_memory_36.png")
+
+            # Step into replaying -> 07d golden replay ripple (muted visual parity!)
+            page.evaluate("() => { for (let i = 0; i < 12; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
+            km_replay = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")
+            wait_frames(page, 1)
+            page.screenshot(path=str(OUT_DIR / "07d_keyboard_memory_replay.png"))
+            print("Captured 07d_keyboard_memory_replay.png")
+
+            # Step to folding -> 07e reverse cascade fold!
+            page.evaluate("() => { for (let i = 0; i < 24; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
+            km_fold = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")
+            wait_frames(page, 1)
+            page.screenshot(path=str(OUT_DIR / "07e_keyboard_memory_fold.png"))
+            print("Captured 07e_keyboard_memory_fold.png")
+
+            # Finish fold -> idle clean disposal
+            page.evaluate("() => { for (let i = 0; i < 16; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
+            km_done = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")
+
+            # Mid-replay Shift+G cancel + 10-cycle stress rebuild
+            page.evaluate("""() => {
+                window.__ZIPPIELAND__.cancelKeyboardMemory();
+                window.__ZIPPIELAND__.triggerKeyboardMemory();
+                window.__ZIPPIELAND__.triggerKey('C4');
+                window.__ZIPPIELAND__.triggerKey('D4');
+                window.__ZIPPIELAND__.triggerKey('E4');
+                window.__ZIPPIELAND__.triggerKey('F4');
+                window.__ZIPPIELAND__.triggerKey('G4');
+                window.__ZIPPIELAND__.triggerKey('A5');
+                for (let i = 0; i < 13; i++) window.__ZIPPIELAND__.stepSim(0.1);
+            }""")
+            page.keyboard.press("Shift+G")
+            km_cancelled = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")
+            page.evaluate("""() => {
+                for (let c = 0; c < 10; c++) {
+                    window.__ZIPPIELAND__.triggerKeyboardMemory();
+                    window.__ZIPPIELAND__.triggerKey('C4');
+                    window.__ZIPPIELAND__.cancelKeyboardMemory();
+                }
+            }""")
+            km_stress = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")
+
+            # Verify exact recorded vs replayed keyIds & rhythm intervals (<= 0.14s tolerance)
+            rec_notes = km_fold.get("recordedNotes", []) if km_fold else []
+            rep_notes = km_fold.get("replayedNotes", []) if km_fold else []
+            rhythm_ok = (
+                len(rec_notes) == 6
+                and len(rep_notes) == 6
+                and all(rec_notes[i]["keyId"] == rep_notes[i]["keyId"] for i in range(6))
+                and all(abs(rec_notes[i]["offset"] - rep_notes[i]["offset"]) <= 0.14 for i in range(6))
+            )
+
+            assertions["keyboard_memory_state"] = {
+                "g_plain_pitch": g_plain_pitch,
+                "orig_rejected": km_orig_rejected,
+                "split_rejected": km_split_rejected,
+                "tl_rejected": km_tl_rejected,
+                "ascent": km_ascent,
+                "full": km_full,
+                "replay": km_replay,
+                "fold": km_fold,
+                "done": km_done,
+                "cancelled": km_cancelled,
+                "stress_10": km_stress,
+                "rhythm_ok": rhythm_ok,
+                "keyboard_vr_right_px": kbd_vr_right,
+            }
+            assertions["keyboard_memory_proven"] = bool(
+                g_plain_pitch == 1.498
+                and km_orig_rejected is False
+                and km_split_rejected is False
+                and km_tl_rejected is False
+                and km_ascent and km_ascent.get("recordedCount") == 3 and km_ascent.get("prismCount") == 18
+                and km_full and km_full.get("phase") == "suspended"
+                and km_full.get("prismCount") == 36
+                and km_full.get("uniqueTargetCount") == 36
+                and km_full.get("allPrismsInFrustum") is True
+                and km_full.get("origUntouched") is True
+                and km_replay and km_replay.get("phase") == "replaying" and km_replay.get("activeReplayCol", -1) >= 0
+                and km_fold and km_fold.get("phase") == "folding" and rhythm_ok
+                and km_done and km_done.get("phase") == "idle"
+                and km_done.get("memoriesCompleted", 0) >= 1
+                and km_done.get("geometryCount") == 0
+                and km_done.get("prismCount") == 0
+                and km_cancelled and km_cancelled.get("phase") == "idle" and km_cancelled.get("geometryCount") == 0
+                and km_stress and km_stress.get("geometryCount") == 0 and km_stress.get("origUntouched") is True
+                and kbd_vr_right <= 1438
+            )
+
             # 8. Figures (Robot w/ bone chain, 3DMan running, flying Dragon w/ plasma breath)
             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('figures', { edition: 'enhanced', viewpoint: 0 
})")
             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'figures' && 
window.__ZIPPIELAND__.getState().vmTicks > 0")
@@ -371,8 +502,8 @@ def main() -> int:
             car_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 
9999")
             page.screenshot(path=str(OUT_DIR / "09b_car_wind_airplane.png"))
             print("Captured 09b_car_wind_airplane.png")
-            # 09c. Car Wind Landing touchdown close-up (Astra #34 polish: t ~ 7.55s, safely inside landing 
[5.6..8.2s]!)
-            page.evaluate("() => { for (let i = 0; i < 36; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
+            # 09c. Car Wind Landing touchdown close-up (Astra #35 polish: t ~ 8.25s inside 0.45s final dashboard 
hold!)
+            page.evaluate("() => { for (let i = 0; i < 43; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
             page.evaluate("""() => {
               const s = window.__ZIPPIELAND__.getCarWindState();
               if (s && s.carCenter && s.carForward && s.carSide) {
@@ -389,7 +520,7 @@ def main() -> int:
             cw_land = page.evaluate("() => window.__ZIPPIELAND__.getCarWindState()")
             page.screenshot(path=str(OUT_DIR / "09c_car_wind_landing.png"))
             print("Captured 09c_car_wind_landing.png")
-            page.evaluate("() => { for (let i = 0; i < 16; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
+            page.evaluate("() => { for (let i = 0; i < 10; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
             cw_done = page.evaluate("() => window.__ZIPPIELAND__.getCarWindState()")
             assertions["car_wind_state"] = {
                 "orig_rejected": cw_orig_rejected,
@@ -1733,6 +1864,9 @@ def main() -> int:
     if not assertions.get("monolith_blink_proven"):
         print(f"FAIL: Sprint 35 Monolith Blinks failed: {assertions.get('monolith_blink_state')}")
         failed = True
+    if not assertions.get("keyboard_memory_proven"):
+        print(f"FAIL: Sprint 36 Keyboard Memory failed: {assertions.get('keyboard_memory_state')}")
+        failed = True
     if not assertions.get("gap_high_five_proven"):
         print(f"FAIL: High Five Across Time failed: pair={assertions.get('gap_high_five_pair')} 
state={assertions.get('gap_high_five_state')}")
         failed = True
codex : OpenAI Codex v0.180.0-alpha.5.1
At line:24 char:11
+ $prompt | codex exec -m gpt-6.3-astra --effort high -s read-only -C d ...
+           ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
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
session id: 01a2bc4f-7f6a-7fd3-a849-0336f5c09f39
--------
user
You are Codex Astra performing read-only QA Review #36 Sign-Off for Zippieland Sprint 36 (1997 Keyboard: "The Keys 
Remember", 0 Meshy credits, 36 floating piano-key prisms) + 3 Astra #35 follow-ups + stale toast fix on branch 
feat/overnight-webxr-vertical-slice in d:\zippieland.

Please inspect directly:
1. qa_screenshots/07_keyboard.png (confirm stale Monolith toast gone, G4 golden glow, clean dock!)
2. qa_screenshots/07b_keyboard_memory_ascent.png (3 columns = 18 prisms, clear of title plaque & black keys)
3. qa_screenshots/07c_keyboard_memory_36.png (complete 6x6 = 36 piano-key prisms, arctic cyan -> electric violet)
4. qa_screenshots/07d_keyboard_memory_replay.png (column 2 G4 blazing gold in sync w/ physical key + golden waveform!)
5. qa_screenshots/07e_keyboard_memory_fold.png (reverse-cascade music-box fold!)
6. qa_screenshots/09c_car_wind_landing.png (Astra #35 0.45s final dashboard hold behind translucent windshield!)
7. player/src/main.js (keyboardMemory, clearExhibit hideToast, disposeMonolithBlink shared sprite/echoTex fix, 
stepMonolithBlink bothTracked, stepCarWind 8.65s hold) & player/src/sim/vrml-sim.js (activeSources / stopAllVoices)
8. qa_screenshots/qa_report.json (keyboard_memory_state, keyboard_memory_proven, monolith_blink_proven, 
car_wind_proven, console_errors, page_errors)

Verify specifically:
- Visual craft, framing, readability, and 1440 px dock fit (keyboard_vr_right_px <= 1438)
- Critical Shift+G hotkey interception (plain 'g' still plays G4 @ 1.498x), exact 6-note recorded vs replayed keyIds & 
rhythm intervals (rhythm_ok: true), 36 unique targets, allPrismsInFrustum: true, Original/Split/Time Lens rejections, 
mid-replay Shift+G cancel & 10-cycle stress cleanup (geometryCount: 0), origUntouched: true (6 Archival Purity streak 
#12!)
- All 3 Astra #35 follow-ups verified + stale toast gone

Deliver a concise markdown QA report ending with:
- Verdict: GO or HOLD
- Scores (out of 10): 07b/07c 36-Prism Crown, 07d Gold Replay Sync, 07e Music-Box Fold, 09c Touchdown Hold, Craft & 
Audio Safety, Archival Purity, Overall Sprint 36
- Any tiny non-blocking follow-up polish items to fold into Sprint 37 (1997 Squisher: "The Moment Before Impact", 0 
cr, 37 freeze-frame silhouettes)

codex
I'll check the six screenshots against the saved QA results, then trace the keyboard, audio, and cleanup paths in the 
source. I'll keep the review read-only and flag anything the evidence leaves unproven.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-Location; git --no-optional-locks 
status --short --branch; git log -1 --oneline; Get-ChildItem qa_screenshots\\07*.png,qa_screenshots\\09c_car_wind_landi
ng.png,qa_screenshots\\qa_report.json,player\\src\\main.js,player\\src\\sim\\vrml-sim.js | Select-Object 
Name,Length,LastWriteTime; (Get-Content qa_screenshots\\qa_report.json -Raw | 
ConvertFrom-Json).PSObject.Properties.Name" in D:\zippieland
 succeeded in 324ms:

## feat/overnight-webxr-vertical-slice
 M player/src/main.js
 M player/src/sim/vrml-sim.js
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
 M qa_screenshots/08_figures.png
 M qa_screenshots/08b_figures_dragon_puppets.png
 M qa_screenshots/09_car_ride.png
 M qa_screenshots/09b_car_wind_airplane.png
 M qa_screenshots/09c_car_wind_landing.png
 M qa_screenshots/10_room_1992.png
 M qa_screenshots/11_ogre_gallery.png
 M qa_screenshots/12_virtual_hand_1992.png
 M qa_screenshots/15_temple_orb_1997.png
 M qa_screenshots/15b_temple_remembers.png
 M qa_screenshots/16_stairway_hub_1997.png
 M qa_screenshots/17_squisher_1997.png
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
?? qa_screenshots/07b_keyboard_memory_ascent.png
?? qa_screenshots/07c_keyboard_memory_36.png
?? qa_screenshots/07d_keyboard_memory_replay.png
?? qa_screenshots/07e_keyboard_memory_fold.png
?? research/Astra_Sprint36_Design.md
?? research/Astra_Sprint36_KeyboardMemory_QA.md
430abbc feat(monolith): Milestone Sprint 35 'The Monolith Blinks' + Car Ride polish (9.7/10 GO, 0 cr)
Path         
----         
D:\zippieland

Name          : 07b_keyboard_memory_ascent.png
Length        : 247576
LastWriteTime : 12/28/2026 2:57:38 AM


Name          : 07c_keyboard_memory_36.png
Length        : 301917
LastWriteTime : 12/28/2026 2:57:38 AM


Name          : 07d_keyboard_memory_replay.png
Length        : 279909
LastWriteTime : 12/28/2026 2:57:39 AM


Name          : 07e_keyboard_memory_fold.png
Length        : 220856
LastWriteTime : 12/28/2026 2:57:39 AM


Name          : 07_keyboard.png
Length        : 212447
LastWriteTime : 12/28/2026 2:57:37 AM


Name          : 09c_car_wind_landing.png
Length        : 310032
LastWriteTime : 12/28/2026 2:57:44 AM


Name          : qa_report.json
Length        : 50187
LastWriteTime : 12/28/2026 3:00:44 AM


Name          : main.js
Length        : 218523
LastWriteTime : 12/28/2026 2:56:26 AM


Name          : vrml-sim.js
Length        : 13319
LastWriteTime : 12/28/2026 2:51:27 AM

console_errors
page_errors
assertions



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$r=Get-Content 
qa_screenshots'"\\qa_report.json -Raw | ConvertFrom-Json; "'$r | Select-Object console_errors,page_errors | 
ConvertTo-Json; $r.assertions.PSObject.Properties | Where-Object {$_.Name -match '"'keyboard|monolith|car_wind'} | 
ForEach-Object {"'$_.Name; $_.Value | ConvertTo-Json -Depth 12 -Compress}; rg -n '"'keyboardMemory|KeyboardMemory|stepC
arWind|disposeMonolithBlink|stepMonolithBlink|clearExhibit|hideToast|stopAllVoices|activeSources|bothTracked' 
player/src/main.js player/src/sim/vrml-sim.js" in D:\zippieland
 exited 1 in 281ms:
{
    "console_errors":  [

                       ],
    "page_errors":  [

                    ]
}
monolith_mid_fade
true
monolith_opacities
[0.2243,0.4882,0.7631]
monolith_blink_state
{"orig_rejected":false,"split_rejected":false,"tl_rejected":false,"echo":{"phase":"echoing","phaseElapsed":1.7,"totalEl
apsed":2.6,"shardCount":35,"uniqueGlyphTargetCount":35,"digit3Count":18,"digit5Count":17,"allGlyphInFrustum":true,"maxC
onvergenceError":5.9107,"heartbeatCount":0,"blinksCompleted":0,"gestureTriggered":false,"geometryCount":105,"poseHistor
yLength":26,"origUntouched":true},"glyph":{"phase":"glyph","phaseElapsed":0.5,"totalElapsed":6.256,"shardCount":35,"uni
queGlyphTargetCount":35,"digit3Count":18,"digit5Count":17,"allGlyphInFrustum":true,"maxConvergenceError":0,"heartbeatCo
unt":2,"blinksCompleted":0,"gestureTriggered":false,"geometryCount":105,"poseHistoryLength":48,"origUntouched":true},"d
one":{"phase":"idle","phaseElapsed":0,"totalElapsed":0,"shardCount":0,"uniqueGlyphTargetCount":0,"digit3Count":0,"digit
5Count":0,"allGlyphInFrustum":false,"maxConvergenceError":0,"heartbeatCount":0,"blinksCompleted":1,"gestureTriggered":f
alse,"geometryCount":0,"poseHistoryLength":0,"origUntouched":true},"gesture_conv_ok":true,"gesture_glyph":{"phase":"gly
ph","phaseElapsed":0.2,"totalElapsed":3.4,"shardCount":35,"uniqueGlyphTargetCount":35,"digit3Count":18,"digit5Count":17
,"allGlyphInFrustum":true,"maxConvergenceError":0,"heartbeatCount":2,"blinksCompleted":1,"gestureTriggered":true,"geome
tryCount":105,"poseHistoryLength":34,"origUntouched":true},"cancelled":{"phase":"idle","phaseElapsed":0,"totalElapsed":
0,"shardCount":0,"uniqueGlyphTargetCount":0,"digit3Count":0,"digit5Count":0,"allGlyphInFrustum":false,"maxConvergenceEr
ror":0,"heartbeatCount":0,"blinksCompleted":1,"gestureTriggered":false,"geometryCount":0,"poseHistoryLength":0,"origUnt
ouched":true},"stress_10":{"phase":"idle","phaseElapsed":0,"totalElapsed":0,"shardCount":0,"uniqueGlyphTargetCount":0,"
digit3Count":0,"digit5Count":0,"allGlyphInFrustum":false,"maxConvergenceError":0,"heartbeatCount":0,"blinksCompleted":1
,"gestureTriggered":false,"geometryCount":0,"poseHistoryLength":0,"origUntouched":true},"monolith_vr_right_px":1269.398
4375}
monolith_blink_proven
true
keyboard_g4_pitch
1.498
keyboard_memory_state
{"g_plain_pitch":1.498,"orig_rejected":false,"split_rejected":false,"tl_rejected":false,"ascent":{"phase":"recording","
phaseElapsed":1.3,"recordedCount":3,"recordedNotes":[{"keyId":"C4","pitch":1,"offset":0,"col":0},{"keyId":"E4","pitch":
1.26,"offset":0.3,"col":1},{"keyId":"G4","pitch":1.498,"offset":0.8,"col":2}],"replayedNotes":[],"prismCount":18,"uniqu
eTargetCount":18,"allPrismsInFrustum":true,"activeReplayCol":-1,"memoriesCompleted":0,"geometryCount":2,"origUntouched"
:true},"full":{"phase":"suspended","phaseElapsed":0.6,"recordedCount":6,"recordedNotes":[{"keyId":"C4","pitch":1,"offse
t":0,"col":0},{"keyId":"E4","pitch":1.26,"offset":0.3,"col":1},{"keyId":"G4","pitch":1.498,"offset":0.8,"col":2},{"keyI
d":"Fs4","pitch":1.414,"offset":1.938,"col":3},{"keyId":"A5","pitch":1.682,"offset":2.238,"col":4},{"keyId":"C5","pitch
":2,"offset":2.638,"col":5}],"replayedNotes":[],"prismCount":36,"uniqueTargetCount":36,"allPrismsInFrustum":true,"activ
eReplayCol":-1,"memoriesCompleted":0,"geometryCount":2,"origUntouched":true},"replay":{"phase":"replaying","phaseElapse
d":1,"recordedCount":6,"recordedNotes":[{"keyId":"C4","pitch":1,"offset":0,"col":0},{"keyId":"E4","pitch":1.26,"offset"
:0.3,"col":1},{"keyId":"G4","pitch":1.498,"offset":0.8,"col":2},{"keyId":"Fs4","pitch":1.414,"offset":1.938,"col":3},{"
keyId":"A5","pitch":1.682,"offset":2.238,"col":4},{"keyId":"C5","pitch":2,"offset":2.638,"col":5}],"replayedNotes":[{"k
eyId":"C4","pitch":1,"offset":0.1},{"keyId":"E4","pitch":1.26,"offset":0.3},{"keyId":"G4","pitch":1.498,"offset":0.9}],
"prismCount":36,"uniqueTargetCount":36,"allPrismsInFrustum":true,"activeReplayCol":2,"memoriesCompleted":0,"geometryCou
nt":2,"origUntouched":true},"fold":{"phase":"folding","phaseElapsed":0.6,"recordedCount":6,"recordedNotes":[{"keyId":"C
4","pitch":1,"offset":0,"col":0},{"keyId":"E4","pitch":1.26,"offset":0.3,"col":1},{"keyId":"G4","pitch":1.498,"offset":
0.8,"col":2},{"keyId":"Fs4","pitch":1.414,"offset":1.938,"col":3},{"keyId":"A5","pitch":1.682,"offset":2.238,"col":4},{
"keyId":"C5","pitch":2,"offset":2.638,"col":5}],"replayedNotes":[{"keyId":"C4","pitch":1,"offset":0.1},{"keyId":"E4","p
itch":1.26,"offset":0.3},{"keyId":"G4","pitch":1.498,"offset":0.9},{"keyId":"Fs4","pitch":1.414,"offset":1.9446},{"keyI
d":"A5","pitch":1.682,"offset":2.2446},{"keyId":"C5","pitch":2,"offset":2.6446}],"prismCount":36,"uniqueTargetCount":36
,"allPrismsInFrustum":true,"activeReplayCol":-1,"memoriesCompleted":0,"geometryCount":2,"origUntouched":true},"done":{"
phase":"idle","phaseElapsed":0,"recordedCount":0,"recordedNotes":[],"replayedNotes":[],"prismCount":0,"uniqueTargetCoun
t":0,"allPrismsInFrustum":false,"activeReplayCol":-1,"memoriesCompleted":1,"geometryCount":0,"origUntouched":true},"can
celled":{"phase":"idle","phaseElapsed":0,"recordedCount":0,"recordedNotes":[],"replayedNotes":[],"prismCount":0,"unique
TargetCount":0,"allPrismsInFrustum":false,"activeReplayCol":-1,"memoriesCompleted":1,"geometryCount":0,"origUntouched":
true},"stress_10":{"phase":"idle","phaseElapsed":0,"recordedCount":0,"recordedNotes":[],"replayedNotes":[],"prismCount"
:0,"uniqueTargetCount":0,"allPrismsInFrustum":false,"activeReplayCol":-1,"memoriesCompleted":1,"geometryCount":0,"origU
ntouched":true},"rhythm_ok":true,"keyboard_vr_right_px":1230.34375}
keyboard_memory_proven
true
car_wind_state
{"orig_rejected":false,"sculpting":{"phase":"sculpting","elapsed":0,"ribbonVisible":true,"planeVisible":false,"planeInF
rustum":false,"carPos":[-21.884,1.5,148.395],"carCenter":[-17.432,4,149.052],"carForward":[-0.9893,0,-0.1459],"carSide"
:[-0.1459,0,0.9893],"planePos":[0,0,0],"bannerOpacity":0,"flightsCompleted":0,"origUntouched":true},"racing":{"phase":"
racing","elapsed":3.9,"ribbonVisible":true,"planeVisible":true,"planeInFrustum":true,"carPos":[-110.395,1.5,101.553],"c
arCenter":[-107.348,4,104.865],"carForward":[-0.677,0,-0.736],"carSide":[-0.736,0,0.677],"planePos":[-112.799,6.719,107
.841],"bannerOpacity":1,"flightsCompleted":0,"origUntouched":true},"landing":{"phase":"landing","elapsed":8.503,"ribbon
Visible":false,"planeVisible":true,"planeInFrustum":true,"carPos":[-149.738,1.5,-8.867],"carCenter":[-150.004,4,-4.375]
,"carForward":[0.0591,0,-0.9983],"carSide":[-0.9983,0,-0.0591],"planePos":[-150.572,5.95,-8.315],"bannerOpacity":0,"fli
ghtsCompleted":0,"origUntouched":true},"done":{"phase":"idle","elapsed":0,"ribbonVisible":false,"planeVisible":false,"p
laneInFrustum":false,"carPos":[-144.964,1.5,-38.542],"carCenter":[-146.12,4,-34.193],"carForward":[0.2569,0,-0.9664],"c
arSide":[-0.9664,0,-0.2569],"planePos":[-150.404,5.95,-10.942],"bannerOpacity":0,"flightsCompleted":1,"origUntouched":t
rue},"car_vr_right_px":1239.0859375}
car_wind_proven
true
rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:2 char:305
+ ...  {$_.Name; $_.Value | ConvertTo-Json -Depth 12 -Compress}; rg -n 'key ...
+                                                                ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'git diff -- player/src/sim/vrml-sim.js 
player/src/main.js' in D:\zippieland
 succeeded in 99ms:
warning: in the working copy of 'player/src/main.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'player/src/sim/vrml-sim.js', LF will be replaced by CRLF the next time Git touches it
diff --git a/player/src/main.js b/player/src/main.js
index ce5428f..0b6dc9e 100644
--- a/player/src/main.js
+++ b/player/src/main.js
@@ -240,6 +240,23 @@ const state = {
     convergeStartPos: [],
     echoTex: null,
   },
+  keyboardMemory: {
+    phase: 'idle', // 'idle' | 'armed' | 'recording' | 'suspended' | 'replaying' | 'folding'
+    phaseElapsed: 0,
+    recordClock: 0,
+    recordedNotes: [], // up to 6 { keyId, pitch, isBlack, offset, originPos, col }
+    replayedNotes: [], // { keyId, pitch, offset }
+    nextReplayIdx: 0,
+    replayDuration: 0,
+    memoriesCompleted: 0,
+    root: null,
+    prisms: [], // up to 36 (6 columns x 6 rows)
+    sharedPrismGeo: null,
+    sharedEdgeGeo: null,
+    origExtrasBaseline: 0,
+    activeReplayCol: -1,
+    activeRippleT: 0,
+  },
   templeWelcome: {
     knowsVisitor: false,
     fired: false,
@@ -672,6 +689,9 @@ function setEdition(mode, splitActive = false) {
   if (state.monolithBlink.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
     cancelMonolithBlink();
   }
+  if (state.keyboardMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
+    cancelKeyboardMemory();
+  }
   const tlBtn = document.getElementById('btn-time-lens');
   if (tlBtn) tlBtn.classList.remove('active');
   state.edition = mode;
@@ -729,12 +749,14 @@ function applyViewpoint(index) {
 }
 
 function clearExhibit() {
+  hud.hideToast?.();
   clearGroup(exhibitStage);
   clearGroup(state.highlightGroup);
   disposeLookingGlass();
   disposeDragonPuppets();
   disposeCarWind();
   disposeMonolithBlink();
+  disposeKeyboardMemory();
   state.monolithFacadeMatsOrig.clear();
   state.monolithFacadeMatsEnh.clear();
   state.keyboardMeshesOrig.clear();
@@ -1191,12 +1213,18 @@ async function enterExhibit(exhibitId, opts = {}) {
     });
     hud.drawKeyboardWaveform(null, null);
     actionButtons.push({
-      label: 'Play Octave Scale',
+      label: 'Octave',
       onClick: () => {
         if (!state.audioEnabled) toggleAudio();
+        cancelKeyboardMemory();
         state.keyboardSim?.startDemoScale();
       },
     });
+    actionButtons.push({
+      id: 'btn-keyboard-memory',
+      label: 'Keys (?G)',
+      onClick: () => triggerKeyboardMemory(),
+    });
   } else if (exhibitId === 'slabs') {
     actionButtons.push({
       id: 'btn-slabs-headlight',
@@ -1614,6 +1642,340 @@ function stepWhaleWelcome(dt) {
   }
 }
 
+// Sprint 36: "The Keys Remember" - 1997 Keyboard 6x6 = 36 floating piano-key prisms (Enhanced only, 0 cr!)
+const KM_MAX_NOTES = 6;
+const KM_ROWS = 6;
+const KM_COL_START_HEX = new THREE.Color('#2cf0ff'); // Arctic cyan
+const KM_COL_END_HEX = new THREE.Color('#976bff');   // Electric violet
+const KM_GOLD_HEX = new THREE.Color('#ffcf56');      // Champagne gold sounding note
+const _kmTmpColor = new THREE.Color();
+
+function disposeKeyboardMemory() {
+  const km = state.keyboardMemory;
+  if (!km) return;
+  if (km.root) {
+    km.root.traverse((o) => {
+      if (o.material) o.material.dispose?.();
+    });
+    km.root.parent?.remove(km.root);
+    km.root = null;
+  }
+  if (km.sharedPrismGeo) {
+    km.sharedPrismGeo.dispose();
+    km.sharedPrismGeo = null;
+  }
+  if (km.sharedEdgeGeo) {
+    km.sharedEdgeGeo.dispose();
+    km.sharedEdgeGeo = null;
+  }
+  km.prisms = [];
+  km.recordedNotes = [];
+  km.replayedNotes = [];
+  km.nextReplayIdx = 0;
+  km.replayDuration = 0;
+  km.phase = 'idle';
+  km.phaseElapsed = 0;
+  km.recordClock = 0;
+  km.activeReplayCol = -1;
+  km.activeRippleT = 0;
+  const btn = document.getElementById('btn-keyboard-memory');
+  if (btn) btn.classList.remove('active');
+}
+
+function cancelKeyboardMemory() {
+  const km = state.keyboardMemory;
+  if (!km || km.phase === 'idle') return false;
+  state.keyboardSim?.stopAllVoices?.();
+  disposeKeyboardMemory();
+  return true;
+}
+
+function ensureKeyboardMemoryRoot() {
+  const km = state.keyboardMemory;
+  if (km.root || !state.bound) return km.root;
+  km.origExtrasBaseline = state.bound.originalExtrasGroup?.children?.length ?? 0;
+  const root = new THREE.Group();
+  root.name = 'KeyboardMemoryRoot';
+  state.bound.enhancedExtrasGroup.add(root);
+  km.root = root;
+
+  // Shared beveled procedural piano-key prism (disposed ONCE on cleanup!)
+  const shape = new THREE.Shape();
+  const hw = 0.044;
+  const hh = 0.028;
+  const r = 0.006;
+  shape.moveTo(-hw + r, -hh);
+  shape.lineTo(hw - r, -hh);
+  shape.quadraticCurveTo(hw, -hh, hw, -hh + r);
+  shape.lineTo(hw, hh - r);
+  shape.quadraticCurveTo(hw, hh, hw - r, hh);
+  shape.lineTo(-hw + r, hh);
+  shape.quadraticCurveTo(-hw, hh, -hw, hh - r);
+  shape.lineTo(-hw, -hh + r);
+  shape.quadraticCurveTo(-hw, -hh, -hw + r, -hh);
+  const geo = new THREE.ExtrudeGeometry(shape, {
+    depth: 0.024,
+    bevelEnabled: true,
+    bevelThickness: 0.006,
+    bevelSize: 0.005,
+    bevelSegments: 1,
+  });
+  geo.center();
+  km.sharedPrismGeo = geo;
+  km.sharedEdgeGeo = new THREE.EdgesGeometry(geo, 22);
+  return root;
+}
+
+function _getKeyboardPrismTarget(col, row) {
+  // Centered cleanly in open obsidian sky above rear black keys & well right of top-left title plaque!
+  const x = 0.90 + (col - 2.5) * 0.155;
+  const y = 0.25 + row * 0.070;
+  const zArc = -Math.pow((col - 2.5) / 2.5, 2) * 0.06;
+  const z = -0.82 - row * 0.055 + zArc;
+  return new THREE.Vector3(x, y, z);
+}
+
+function _getKeyboardKeyWorldOrigin(keyObj) {
+  const m = state.keyboardMeshesEnh.get(keyObj.id);
+  const pos = new THREE.Vector3();
+  if (m) {
+    m.updateMatrixWorld(true);
+    m.getWorldPosition(pos);
+    pos.y += 0.08;
+    return pos;
+  }
+  const t = keyObj.translation || [0.875, 0.05, 0];
+  return pos.set(t[0], (t[1] || 0) + 0.12, t[2] || 0);
+}
+
+function _spawnKeyboardMemoryColumn(note) {
+  const root = ensureKeyboardMemoryRoot();
+  const km = state.keyboardMemory;
+  if (!root || !km.sharedPrismGeo || !km.sharedEdgeGeo) return;
+
+  const col = note.col;
+  const baseCol = new THREE.Color().lerpColors(KM_COL_START_HEX, KM_COL_END_HEX, col / (KM_MAX_NOTES - 1));
+  const faceHex = note.isBlack ? '#151c2e' : '#eef6ff';
+
+  for (let row = 0; row < KM_ROWS; row++) {
+    const targetPos = _getKeyboardPrismTarget(col, row);
+    const mat = new THREE.MeshStandardMaterial({
+      color: faceHex,
+      emissive: baseCol.clone(),
+      emissiveIntensity: note.isBlack ? 0.55 : 0.42,
+      roughness: 0.28,
+      metalness: 0.35,
+      transparent: true,
+      opacity: 0.92,
+    });
+    const mesh = new THREE.Mesh(km.sharedPrismGeo, mat);
+    mesh.position.copy(note.originPos);
+    mesh.scale.setScalar(0.35);
+    mesh.rotation.set(0.42, -(col - 2.5) * 0.05, 0);
+    mesh.name = `KbdMemory_${col}_${row}`;
+
+    const edgeMat = new THREE.LineBasicMaterial({
+      color: baseCol.clone(),
+      transparent: true,
+      opacity: 0.95,
+      depthWrite: false,
+    });
+    const edgeLine = new THREE.LineSegments(km.sharedEdgeGeo, edgeMat);
+    mesh.add(edgeLine);
+    root.add(mesh);
+
+    km.prisms.push({
+      mesh,
+      mat,
+      edgeMat,
+      baseColor: baseCol.clone(),
+      originPos: note.originPos.clone(),
+      targetPos,
+      col,
+      row,
+      spawnElapsed: 0,
+      isBlack: note.isBlack,
+    });
+  }
+}
+
+function triggerKeyboardMemory() {
+  if (
+    state.mode !== 'exhibit' ||
+    state.exhibitId !== 'keyboard' ||
+    state.edition !== 'enhanced' ||
+    state.splitActive ||
+    state.timeLensActive ||
+    !state.bound ||
+    !state.keyboardSim
+  ) {
+    return false;
+  }
+  const km = state.keyboardMemory;
+  if (km.phase !== 'idle') {
+    cancelKeyboardMemory();
+    return false;
+  }
+  if (state.keyboardSim.demoSequence) {
+    state.keyboardSim.demoSequence = null;
+  }
+  disposeKeyboardMemory();
+  km.phase = 'armed';
+  km.phaseElapsed = 0;
+  km.recordClock = 0;
+  const btn = document.getElementById('btn-keyboard-memory');
+  if (btn) btn.classList.add('active');
+  hud.showToast('The Keys Remember - play 6 notes! (Shift+G to cancel)', 3200);
+  return true;
+}
+
+function recordKeyboardMemoryNote(keyObj) {
+  const km = state.keyboardMemory;
+  if (!km || !keyObj) return false;
+  if (km.phase !== 'armed' && km.phase !== 'recording') return false;
+  if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive) return false;
+  if (km.recordedNotes.length >= KM_MAX_NOTES) return false;
+
+  const isFirst = km.recordedNotes.length === 0;
+  const offset = isFirst ? 0 : km.recordClock;
+  if (isFirst) {
+    km.phase = 'recording';
+    km.phaseElapsed = 0;
+    km.recordClock = 0;
+  }
+  const note = {
+    keyId: keyObj.id,
+    pitch: keyObj.pitch,
+    isBlack: Boolean(keyObj.isBlack),
+    offset: Number(offset.toFixed(4)),
+    originPos: _getKeyboardKeyWorldOrigin(keyObj),
+    col: km.recordedNotes.length,
+  };
+  km.recordedNotes.push(note);
+  _spawnKeyboardMemoryColumn(note);
+
+  if (km.recordedNotes.length === KM_MAX_NOTES) {
+    km.phase = 'suspended';
+    km.phaseElapsed = 0;
+    km.replayDuration = note.offset + 0.50;
+    hud.showToast('36 memories suspended - listening back.', 2600);
+  }
+  return true;
+}
+
+function playVisitorKeyboardNote(keyId) {
+  const k = state.keyboardSim?.triggerKey(keyId);
+  if (k) {
+    emitKeyboardRipple(k);
+    recordKeyboardMemoryNote(k);
+  }
+  return k;
+}
+
+function stepKeyboardMemory(dt) {
+  const km = state.keyboardMemory;
+  if (!km || state.exhibitId !== 'keyboard' || km.phase === 'idle') return;
+  if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive) {
+    cancelKeyboardMemory();
+    return;
+  }
+  const safeDt = Math.min(0.1, Math.max(0, dt));
+  km.phaseElapsed += safeDt;
+  if (km.phase === 'recording') {
+    km.recordClock += safeDt;
+  } else if (km.phase === 'suspended' && km.phaseElapsed >= 1.07) {
+    km.phase = 'replaying';
+    km.phaseElapsed = 0;
+    km.nextReplayIdx = 0;
+    km.replayedNotes = [];
+    km.activeReplayCol = -1;
+    km.activeRippleT = 0;
+    hud.showToast('The Keys Remember - replaying your exact rhythm in gold!', 2600);
+  } else if (km.phase === 'replaying') {
+    while (
+      km.nextReplayIdx < km.recordedNotes.length &&
+      km.phaseElapsed >= km.recordedNotes[km.nextReplayIdx].offset
+    ) {
+      const rn = km.recordedNotes[km.nextReplayIdx];
+      // Direct triggerKey avoids recursive recording!
+      const triggered = state.keyboardSim?.triggerKey(rn.keyId);
+      if (triggered) emitKeyboardRipple(triggered);
+      km.replayedNotes.push({
+        keyId: rn.keyId,
+        pitch: rn.pitch,
+        offset: Number(km.phaseElapsed.toFixed(4)),
+      });
+      km.activeReplayCol = rn.col;
+      km.activeRippleT = 0;
+      xrRig.pulseHaptic?.('both', 0.20, 32);
+      km.nextReplayIdx += 1;
+    }
+    if (km.activeReplayCol >= 0) {
+      km.activeRippleT += safeDt;
+    }
+    if (km.nextReplayIdx >= km.recordedNotes.length && km.phaseElapsed >= km.replayDuration) {
+      km.phase = 'folding';
+      km.phaseElapsed = 0;
+      km.activeReplayCol = -1;
+    }
+  } else if (km.phase === 'folding' && km.phaseElapsed >= 1.15) {
+    km.memoriesCompleted += 1;
+    disposeKeyboardMemory();
+    hud.showToast('The Keys Remember - press Shift+G to compose another memory.', 2600);
+    return;
+  }
+
+  // Update all spawned prisms
+  for (let i = 0; i < km.prisms.length; i++) {
+    const p = km.prisms[i];
+    p.spawnElapsed += safeDt;
+    let alpha = 0.92;
+    let goldBoost = 0;
+
+    if (km.phase === 'recording' || km.phase === 'suspended') {
+      const delay = p.row * 0.035;
+      const u = THREE.MathUtils.clamp((p.spawnElapsed - delay) / 0.42, 0, 1);
+      const e = 1 - Math.pow(1 - u, 3);
+      p.mesh.position.lerpVectors(p.originPos, p.targetPos, e);
+      p.mesh.position.y += Math.sin(km.phaseElapsed * 2.4 + p.col * 0.65 + p.row * 0.35) * 0.012 * e;
+      p.mesh.scale.setScalar(THREE.MathUtils.lerp(0.35, 1.0, e));
+      p.mesh.rotation.set(0.42, -(p.col - 2.5) * 0.05, 0);
+      alpha = THREE.MathUtils.lerp(0.35, 0.92, e);
+    } else if (km.phase === 'replaying') {
+      const breath = Math.sin(km.phaseElapsed * 2.8 + p.col * 0.55 + p.row * 0.3) * 0.012;
+      p.mesh.position.copy(p.targetPos);
+      p.mesh.position.y += breath;
+      if (p.col === km.activeReplayCol) {
+        // Bottom-to-top 180ms champagne gold ripple across the sounding column!
+        const rowTriggerT = (p.row / (KM_ROWS - 1)) * 0.18;
+        const dtRip = km.activeRippleT - rowTriggerT;
+        if (dtRip >= 0 && dtRip < 0.65) {
+          goldBoost = Math.exp(-dtRip * 5.2);
+        }
+      }
+      p.mesh.scale.setScalar(1.0 + goldBoost * 0.24);
+      alpha = 0.92 + goldBoost * 0.08;
+    } else if (km.phase === 'folding') {
+      // Reverse cascade (col 5 -> 0, row 5 -> 0) back down into the originating keys!
+      const revIdx = ((KM_MAX_NOTES - 1 - p.col) * KM_ROWS + (KM_ROWS - 1 - p.row)) / (KM_MAX_NOTES * KM_ROWS - 1);
+      const delay = revIdx * 0.45;
+      const u = THREE.MathUtils.clamp((km.phaseElapsed - delay) / 0.68, 0, 1);
+      const e = u * u * (3 - 2 * u);
+      p.mesh.position.lerpVectors(p.targetPos, p.originPos, e);
+      p.mesh.scale.setScalar(THREE.MathUtils.lerp(1.0, 0.25, e));
+      p.mesh.rotation.set(0.42 + e * 0.6, -(p.col - 2.5) * 0.05, 0);
+      alpha = Math.max(0, 0.92 * (1 - e));
+    }
+
+    _kmTmpColor.copy(p.baseColor).lerp(KM_GOLD_HEX, goldBoost);
+    p.mat.emissive.copy(_kmTmpColor);
+    p.mat.emissiveIntensity = (p.isBlack ? 0.55 : 0.42) + goldBoost * 1.35;
+    p.mat.opacity = alpha;
+    p.edgeMat.color.copy(_kmTmpColor);
+    p.edgeMat.opacity = Math.min(1, alpha * (0.9 + goldBoost * 0.2));
+  }
+}
+
 // Milestone Sprint 35: "The Monolith Blinks" - 1997 Monolith 35 polygonal mirrors & '35' glyph (Enhanced only, 0 cr!)
 const MONOLITH_BLINK_ORIGINS = [
   [0, 2.0, 0.5],
@@ -1634,9 +1996,9 @@ function disposeMonolithBlink() {
   }
   if (mb.root) {
     mb.root.traverse((o) => {
-      if (o.geometry) o.geometry.dispose();
+      // Astra #35 follow-up: skip Three.js shared Sprite geometry & dispose shared echoTex once below!
+      if (o.geometry && !o.isSprite) o.geometry.dispose();
       if (o.material) {
-        o.material.map?.dispose?.();
         o.material.dispose?.();
       }
     });
@@ -1964,8 +2326,15 @@ function stepMonolithBlink(dt) {
   mb.totalElapsed += safeDt;
 
   // Record circular hand pose history (48 entries) for 0-680ms delayed echoes
+  // Astra #35 follow-up: require two actively tracked controllers before VR hand echoes / palm-close convergence!
+  const bothTracked = Boolean(
+    xrRig.inVR &&
+    xrRig.controllers?.length >= 2 &&
+    xrRig.controllers[0]?.userData?.inputSource &&
+    xrRig.controllers[1]?.userData?.inputSource
+  );
   let hasVrHands = false;
-  if (xrRig.inVR && xrRig.controllers?.length >= 2) {
+  if (bothTracked) {
     xrRig.controllers[0].updateMatrixWorld(true);
     xrRig.controllers[1].updateMatrixWorld(true);
     _mbHandL.setFromMatrixPosition(xrRig.controllers[0].matrixWorld);
@@ -2438,7 +2807,7 @@ function stepCarWind(dt) {
       cw.planeGroup.rotateX(-0.08 + Math.cos(u * Math.PI * 3.0) * 0.08);
       cw.planeGroup.scale.setScalar(2.15);
     }
-  } else if (t < 8.2) {
+  } else if (t < 8.65) {
     if (cw.phase !== 'landing') {
       cw.phase = 'landing';
       if (!cw.landChimeFired) {
@@ -3692,6 +4061,7 @@ function setTimeLens(active) {
     state.splitActive = false;
     cancelWhaleLookingGlass();
     cancelMonolithBlink();
+    cancelKeyboardMemory();
   }
   const btn = document.getElementById('btn-time-lens');
   if (btn) btn.classList.toggle('active', state.timeLensActive);
@@ -4064,8 +4434,7 @@ function handleRayInteraction(rc, phase = 'click') {
       // Exact VRML97 TouchSensor.touchTime: fires on release over the activated key!
       const targetKeyId = found?.value;
       if (targetKeyId && (phase === 'click' || targetKeyId === state.activePointerDownKeyId)) {
-        const k = state.keyboardSim.triggerKey(targetKeyId);
-        if (k) emitKeyboardRipple(k);
+        playVisitorKeyboardNote(targetKeyId);
       }
       state.activePointerDownKeyId = null;
     }
@@ -4186,11 +4555,17 @@ renderer.domElement.addEventListener('wheel', () => {
 window.addEventListener('keydown', (e) => {
   if (state.mode === 'hub' && state.hub) state.hub.notifyUserActivity?.();
   const k = e.key.toLowerCase();
+  // Sprint 36: intercept Shift+G BEFORE byHotkey so plain G continues playing G4 (1.498x)!
+  if (state.mode === 'exhibit' && state.exhibitId === 'keyboard' && e.shiftKey && k === 'g') {
+    if (!e.repeat) triggerKeyboardMemory();
+    e.preventDefault();
+    return;
+  }
   // When inside Synthesizer Keyboard, let musical hotkeys (A-K, W/E/T/Y/U) play notes without hijacking!
   if (state.exhibitId === 'keyboard' && state.keyboardSim?.byHotkey.has(k)) {
+    if (e.repeat) return;
     const keyObj = state.keyboardSim.byHotkey.get(k);
-    state.keyboardSim.triggerKey(keyObj.id);
-    emitKeyboardRipple(keyObj);
+    playVisitorKeyboardNote(keyObj.id);
     return;
   }
   pressedKeys.add(k);
@@ -4414,6 +4789,7 @@ renderer.setAnimationLoop(() => {
     }
     if (state.keyboardSim) {
       state.keyboardSim.step(dt);
+      stepKeyboardMemory(dt);
       applyKeyboardToVisuals();
     }
     if (state.handSim) {
@@ -4791,7 +5167,10 @@ window.__ZIPPIELAND__ = {
       state.simTime += d;
       if (state.vm) state.vm.step(d);
       if (state.monolithSim) state.monolithSim.step(d);
-      if (state.keyboardSim) state.keyboardSim.step(d);
+      if (state.keyboardSim) {
+        state.keyboardSim.step(d);
+        stepKeyboardMemory(d);
+      }
       if (state.handSim) state.handSim.step(d);
       if (state.templeOrbSim) state.templeOrbSim.step(d);
       if (state.squisherSim) state.squisherSim.step(d);
@@ -4820,10 +5199,40 @@ window.__ZIPPIELAND__ = {
       state.handSim.applyToNodeMap(state.bound.xrayNodes);
     }
   },
-  triggerKey: (keyId) => {
-    const k = state.keyboardSim?.triggerKey(keyId);
-    if (k) emitKeyboardRipple(k);
-    return k;
+  triggerKey: (keyId) => playVisitorKeyboardNote(keyId),
+  triggerKeyboardMemory: () => triggerKeyboardMemory(),
+  cancelKeyboardMemory: () => cancelKeyboardMemory(),
+  getKeyboardMemoryState: () => {
+    const km = state.keyboardMemory;
+    let uniqueTargets = new Set();
+    let allPrismsInFrustum = false;
+    let geometryCount = 0;
+    if (km.sharedPrismGeo) geometryCount += 1;
+    if (km.sharedEdgeGeo) geometryCount += 1;
+    if (km.prisms.length > 0) {
+      camera.updateMatrixWorld(true);
+      const pm = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
+      const fr = new THREE.Frustum().setFromProjectionMatrix(pm);
+      allPrismsInFrustum = true;
+      for (const p of km.prisms) {
+        uniqueTargets.add(`${p.targetPos.x.toFixed(3)},${p.targetPos.y.toFixed(3)},${p.targetPos.z.toFixed(3)}`);
+        if (!fr.containsPoint(p.targetPos)) allPrismsInFrustum = false;
+      }
+    }
+    return {
+      phase: km.phase,
+      phaseElapsed: Number(km.phaseElapsed.toFixed(3)),
+      recordedCount: km.recordedNotes.length,
+      recordedNotes: km.recordedNotes.map((n) => ({ keyId: n.keyId, pitch: n.pitch, offset: n.offset, col: n.col })),
+      replayedNotes: km.replayedNotes.map((n) => ({ keyId: n.keyId, pitch: n.pitch, offset: n.offset })),
+      prismCount: km.prisms.length,
+      uniqueTargetCount: uniqueTargets.size,
+      allPrismsInFrustum,
+      activeReplayCol: km.activeReplayCol,
+      memoriesCompleted: km.memoriesCompleted,
+      geometryCount,
+      origUntouched: Boolean((state.bound?.originalExtrasGroup?.children?.length ?? 0) === (km.origExtrasBaseline ?? 
0)),
+    };
   },
   setXRay: (v) => setXRay(v),
   setCRT: (v) => setCRT(v),
diff --git a/player/src/sim/vrml-sim.js b/player/src/sim/vrml-sim.js
index b334ab0..ae22e91 100644
--- a/player/src/sim/vrml-sim.js
+++ b/player/src/sim/vrml-sim.js
@@ -107,6 +107,7 @@ export class KeyboardSim {
     this.muted = true;
     this.lastPlayedKey = null;
     this.activeVoices = 0;
+    this.activeSources = new Set();
     this.audioLoadPromise = null;
     this.demoSequence = null;
   }
@@ -163,7 +164,9 @@ export class KeyboardSim {
         src.connect(gain);
         gain.connect(this.audioCtx.destination);
         this.activeVoices++;
+        this.activeSources.add(src);
         src.onended = () => {
+          this.activeSources.delete(src);
           this.activeVoices = Math.max(0, this.activeVoices - 1);
         };
         src.start();
@@ -173,6 +176,18 @@ export class KeyboardSim {
     return k;
   }
 
+  stopAllVoices() {
+    for (const src of this.activeSources) {
+      try {
+        src.stop();
+      } catch {
+        // already stopped
+      }
+    }
+    this.activeSources.clear();
+    this.activeVoices = 0;
+  }
+
   startDemoScale() {
     this.demoSequence = {
       index: 0,

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git diff -- 
tools/qa/capture_screenshots.py; Get-Content research\\Astra_Sprint36_KeyboardMemory_QA.md; Select-String -Path 
player/src/main.js -Pattern 'keyboardSim|clearGroup\\(|echoTex|hasVrHands' | Select-Object LineNumber,Line | 
Format-Table -AutoSize" in D:\zippieland

LineNumber Line                                                                                                        
---------- ----                                                                                                        
         5  * Strictly decouples Shared Simulation (VR386 VM / MonolithSim / KeyboardSim)                              
        18 import { KeyboardSim, MonolithSim, SquisherSim, TempleOrbSim } from './sim/vrml-sim.js';                    
       141   keyboardSim: null,                                                                                        
       241     echoTex: null,                                                                                          
       343 function clearGroup(g) {                                                                                    
       453   clearGroup(state.origLightsGroup);                                                                        
       454   clearGroup(state.enhLightsGroup);                                                                         
       723   if (state.keyboardSim) {                                                                                  
       724     state.keyboardSim.setMuted(!state.audioEnabled);                                                        
       753   clearGroup(exhibitStage);                                                                                 
       754   clearGroup(state.highlightGroup);                                                                         
       772   state.keyboardSim = null;                                                                                 
      1195     state.keyboardSim = new KeyboardSim(bound.sceneData, `/exhibits/keyboard/original/media/tone1.wav`);    
      1220         state.keyboardSim?.startDemoScale();                                                                
      1688   state.keyboardSim?.stopAllVoices?.();                                                                     
      1810     !state.keyboardSim                                                                                      
      1819   if (state.keyboardSim.demoSequence) {                                                                     
      1820     state.keyboardSim.demoSequence = null;                                                                  
      1867   const k = state.keyboardSim?.triggerKey(keyId);                                                           
      1901       const triggered = state.keyboardSim?.triggerKey(rn.keyId);                                            
      1999       // Astra #35 follow-up: skip Three.js shared Sprite geometry & dispose shared echoTex once below!     
      2008   if (mb.echoTex) {                                                                                         
      2009     mb.echoTex.dispose();                                                                                   
      2010     mb.echoTex = null;                                                                                      
      2081   const echoTex = new THREE.CanvasTexture(ec);                                                              
      2082   mb.echoTex = echoTex;                                                                                     
      2205       map: echoTex,                                                                                         
      2336   let hasVrHands = false;                                                                                   
      2342     hasVrHands = true;                                                                                      
      2352     hasVr: hasVrHands,                                                                                      
      2361     if (hasVrHands && mb.totalElapsed >= 1.5 && _mbHandL.distanceTo(_mbHandR) <= 0.18) {                    
      4218   clearGroup(state.highlightGroup);                                                                         
      4313   if (!state.keyboardSim) return;                                                                           
      4315   for (const k of state.keyboardSim.keys) {                                                                 
      4325   hud.drawKeyboardWaveform(state.keyboardSim.rawSamples, mostRecent);                                       
      4428   if (state.exhibitId === 'keyboard' && state.keyboardSim) {                                                
      4565   if (state.exhibitId === 'keyboard' && state.keyboardSim?.byHotkey.has(k)) {                               
      4567     const keyObj = state.keyboardSim.byHotkey.get(k);                                                       
      4693   if (state.keyboardSim) {                                                                                  
      4694     tel.push(['voices', String(state.keyboardSim.activeVoices)]);                                           
      4695     if (state.keyboardSim.lastPlayedKey) {                                                                  
      4696       tel.push(['lastNote', `${state.keyboardSim.lastPlayedKey.id} (${state.keyboardSim.lastPlayedKey.pit...
      4790     if (state.keyboardSim) {                                                                                
      4791       state.keyboardSim.step(dt);                                                                           
      5142     lastPlayedKey: state.keyboardSim?.lastPlayedKey ?? null,                                                
      5170       if (state.keyboardSim) {                                                                              
      5171         state.keyboardSim.step(d);                                                                          
      5193     if (state.keyboardSim) applyKeyboardToVisuals();                                                        



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$m=Get-Content player/src/main.js; 
$m[342..353];$m[714..729];$m[750..794]; $m[2324..2372];$m[2808..2859];$m[4310..4330];Get-Content 
player/src/sim/vrml-sim.js | Select-Object -Skip 85 -First 145; Get-ChildItem player/src -Recurse -Filter *.js | 
Select-String '"'userData.inputSource|hideToast\\(' | ForEach-Object {\""'$($_.Filename):$($_.LineNumber) 
$($_.Line)"}; Get-Content tools/qa/capture_screenshots.py | Select-Object -Skip 278 -First 15; Get-Command node | 
Select-Object Source' in D:\zippieland
 succeeded in 261ms:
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
        : state.exhibitId === 'scuba'
        ? 'Audio On �?" gentle underwater ambience (NEW, Enhanced-Lite only)'
        : 'Audio On'
    );
  }
}

function updateAudioRouting() {
  if (state.keyboardSim) {
    state.keyboardSim.setMuted(!state.audioEnabled);
  }
  if (state.templeOrbSim) {
    state.templeOrbSim.setMuted(!state.audioEnabled);
  }
  const wantUw = state.audioEnabled && state.mode === 'exhibit' && state.exhibitId === 'scuba' && (state.edition === 
'enhanced' || state.splitActive);
  uwAmbience.setEnabled(wantUw);
function clearExhibit() {
  hud.hideToast?.();
  clearGroup(exhibitStage);
  clearGroup(state.highlightGroup);
  disposeLookingGlass();
  disposeDragonPuppets();
  disposeCarWind();
  disposeMonolithBlink();
  disposeKeyboardMemory();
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
  state.vm = null;
  state.monolithSim = null;
  state.keyboardSim = null;
  state.templeOrbSim = null;
  state.squisherSim = null;
  state.squisheeMatsOrig = [];
  state.squisheeMatsEnh = [];
  state.squisherBallMeshes = null;
  state.stairwayCelebration = 0;
  state.orbRitual = { charge: 0, holdingDesktop: false, completed: false };
  state.gapChamber = null;
  state.whaleWhisper = { aimSeconds: 0, callsAnswered: 0, completed: false, pulseFlash: 0, cooldown: 0 };
  state.whaleWelcome = { knowsVisitor: false, fired: false, active: false, elapsed: 0, bubbles: null, bubbleSeed: 
null, banner: null, bannerMat: null };
  state.templeWelcome = {
    knowsVisitor: false,
    fired: false,
    active: false,
    entryDelay: 0,
    elapsed: 0,
    columns: [],
    aisleLight: null,
    banner: null,
    bannerMat: null,
    ringMats: [],
    qEye1: null,
    qEye2: null,
  mb.phaseElapsed += safeDt;
  mb.totalElapsed += safeDt;

  // Record circular hand pose history (48 entries) for 0-680ms delayed echoes
  // Astra #35 follow-up: require two actively tracked controllers before VR hand echoes / palm-close convergence!
  const bothTracked = Boolean(
    xrRig.inVR &&
    xrRig.controllers?.length >= 2 &&
    xrRig.controllers[0]?.userData?.inputSource &&
    xrRig.controllers[1]?.userData?.inputSource
  );
  let hasVrHands = false;
  if (bothTracked) {
    xrRig.controllers[0].updateMatrixWorld(true);
    xrRig.controllers[1].updateMatrixWorld(true);
    _mbHandL.setFromMatrixPosition(xrRig.controllers[0].matrixWorld);
    _mbHandR.setFromMatrixPosition(xrRig.controllers[1].matrixWorld);
    hasVrHands = true;
  } else {
    const wt = mb.totalElapsed;
    _mbHandL.set(-1.35 + Math.sin(wt * 1.45) * 0.65, 2.75 + Math.cos(wt * 1.9) * 0.45, 1.4);
    _mbHandR.set(1.35 + Math.cos(wt * 1.35) * 0.65, 2.75 + Math.sin(wt * 1.7) * 0.45, 1.4);
  }
  mb.poseHistory.push({
    t: mb.totalElapsed,
    lx: _mbHandL.x, ly: _mbHandL.y, lz: _mbHandL.z,
    rx: _mbHandR.x, ry: _mbHandR.y, rz: _mbHandR.z,
    hasVr: hasVrHands,
  });
  if (mb.poseHistory.length > MONOLITH_BLINK_MAX_HISTORY) mb.poseHistory.shift();

  // Phase transitions
  if (mb.phase === 'fracturing' && mb.phaseElapsed >= 0.85) {
    mb.phase = 'echoing';
    mb.phaseElapsed = 0;
  } else if (mb.phase === 'echoing') {
    if (hasVrHands && mb.totalElapsed >= 1.5 && _mbHandL.distanceTo(_mbHandR) <= 0.18) {
      mb.palmCloseHold += safeDt;
      if (mb.palmCloseHold >= 0.15) {
        _enterMonolithGlyphConvergence(true);
      }
    } else {
      mb.palmCloseHold = 0;
    }
    if (mb.phase === 'echoing' && mb.phaseElapsed >= 3.65) {
      _enterMonolithGlyphConvergence(false);
    }
  } else if (mb.phase === 'converging' && mb.phaseElapsed >= 1.15) {
    mb.phase = 'glyph';
    }
  } else if (t < 8.65) {
    if (cw.phase !== 'landing') {
      cw.phase = 'landing';
      if (!cw.landChimeFired) {
        cw.landChimeFired = true;
        spatialAudio.playChime(440.0, [_cwPos.x, _cwPos.y + 1.5, _cwPos.z], 0.26);
        setTimeout(() => spatialAudio.playChime(523.25, [_cwPos.x, _cwPos.y + 1.5, _cwPos.z], 0.22), 140);
        xrRig.pulseHaptic?.('both', 0.20, 35);
        hud.showToast('The paper airplane lands gently on the dashboard.', 2400);
      }
    }
    const u = Math.min(1, (t - 5.6) / 2.6);
    const e = u * u * (3 - 2 * u);
    cw.ribbonVisible = u < 0.7;
    cw.planeVisible = true;
    if (cw.ribbonGroup) cw.ribbonGroup.visible = cw.ribbonVisible;
    if (cw.ribbonMat) cw.ribbonMat.opacity = Math.max(0, 0.35 * (1 - u / 0.7));
    if (cw.planeGroup) {
      cw.planeGroup.visible = true;
      // Swoop gently from driver-side racing corridor (-5.5, 5.65, +5.9) onto dashboard (0.6, 4.45, +0.8).
      _cwLocalOff.set(
        THREE.MathUtils.lerp(-5.5, 0.6, e),
        THREE.MathUtils.lerp(5.65, 4.45, e) + Math.sin(u * Math.PI) * 0.9,
        THREE.MathUtils.lerp(5.9, 0.8, e)
      );
      _cwLocalOff.applyQuaternion(_cwQuat);
      cw.planeGroup.position.copy(_cwPos).add(_cwLocalOff);
      cw.planeGroup.quaternion.copy(_cwQuat);
      cw.planeGroup.rotateY(-Math.PI * 0.5);
      // Astra #34 polish: exact continuity with end-of-racing (roll 0.0, pitch -0.16), easing smoothly to 0.0!
      cw.planeGroup.rotateZ(THREE.MathUtils.lerp(0.0, 0.0, e));
      cw.planeGroup.rotateX(THREE.MathUtils.lerp(-0.16, 0.0, e));
      cw.planeGroup.scale.setScalar(THREE.MathUtils.lerp(2.15, 1.15, e));
    }
  } else {
    cw.flightsCompleted += 1;
    cancelCarWind();
    hud.showToast('The Wind Remembers �?" press G to fold another airplane!', 2800);
    return;
  }

  if (cw.banner && cw.bannerMat) {
    let bAlpha = 0;
    if (t >= 2.2 && t < 2.8) bAlpha = (t - 2.2) / 0.6;
    else if (t >= 2.8 && t < 7.2) bAlpha = 1.0;
    else if (t >= 7.2 && t < 8.2) bAlpha = Math.max(0, 1.0 - (t - 7.2) / 1.0);
    cw.bannerOpacity = Number(bAlpha.toFixed(4));
    cw.bannerMat.opacity = bAlpha;
    cw.banner.visible = bAlpha > 0.01;
    if (cw.banner.visible) {
      camera.getWorldPosition(_cwCamPos);

function applyKeyboardToVisuals() {
  if (!state.keyboardSim) return;
  let mostRecent = null;
  for (const k of state.keyboardSim.keys) {
    const me = state.keyboardMeshesEnh.get(k.id);
    // Original keeps 1998 kbd.wrl geometry stationary; Enhanced-Lite uses glow feedback only!
    if (me && me.material?.emissive) {
      me.material.emissive.set(k.isBlack ? '#ff47c2' : '#ffcf56').multiplyScalar(k.glow * 0.55);
    }
    if (k.glow > 0.15 && (!mostRecent || k.lastTriggeredAt > mostRecent.lastTriggeredAt)) {
      mostRecent = k;
    }
  }
  hud.drawKeyboardWaveform(state.keyboardSim.rawSamples, mostRecent);
}

function findHitUserData(hits, key) {
  for (const h of hits) {
    let obj = h.object;
    while (obj) {

export class KeyboardSim {
  constructor(sceneData, audioUrl) {
    this.time = 0;
    this.audioUrl = audioUrl;
    this.keys = (sceneData.keys || []).map((k) => ({
      ...k,
      pressed: false,
      pressAnim: 0,
      lastTriggeredAt: -10,
      glow: 0,
    }));
    this.byId = new Map(this.keys.map((k) => [k.id, k]));
    this.byHotkey = new Map();
    for (const k of this.keys) {
      if (k.desktopHotkey) this.byHotkey.set(k.desktopHotkey.toLowerCase(), k);
    }

    this.audioCtx = null;
    this.audioBuffer = null;
    this.rawSamples = null;
    this.muted = true;
    this.lastPlayedKey = null;
    this.activeVoices = 0;
    this.activeSources = new Set();
    this.audioLoadPromise = null;
    this.demoSequence = null;
  }

  async ensureAudioLoaded() {
    if (this.audioBuffer) return;
    if (this.audioLoadPromise) return this.audioLoadPromise;
    this.audioLoadPromise = (async () => {
      try {
        const res = await fetch(this.audioUrl);
        if (!res.ok) return;
        const arrBuf = await res.arrayBuffer();
        const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
        if (!AudioContextCtor) return;
        if (!this.audioCtx) this.audioCtx = new AudioContextCtor();
        const decoded = await this.audioCtx.decodeAudioData(arrBuf.slice(0));
        this.audioBuffer = decoded;
        this.rawSamples = decoded.getChannelData(0);
      } catch (err) {
        console.warn('Keyboard audio load skipped:', err);
      }
    })();
    return this.audioLoadPromise;
  }

  setMuted(muted) {
    this.muted = Boolean(muted);
    if (!this.muted) {
      this.ensureAudioLoaded().then(() => {
        if (this.audioCtx && this.audioCtx.state === 'suspended') {
          this.audioCtx.resume().catch(() => {});
        }
      });
    }
  }

  triggerKey(keyId, { forceVisual = true } = {}) {
    const k = this.byId.get(keyId);
    if (!k) return null;
    k.lastTriggeredAt = this.time;
    k.glow = 1.0;
    if (forceVisual) k.pressAnim = 1.0;
    this.lastPlayedKey = { id: k.id, pitch: k.pitch, triggeredAt: this.time, isBlack: k.isBlack };

    if (!this.muted) {
      this.ensureAudioLoaded().then(() => {
        if (!this.audioCtx || !this.audioBuffer) return;
        if (this.audioCtx.state === 'suspended') this.audioCtx.resume().catch(() => {});
        const src = this.audioCtx.createBufferSource();
        src.buffer = this.audioBuffer;
        src.playbackRate.value = k.pitch;
        const gain = this.audioCtx.createGain();
        gain.gain.value = 0.42;
        src.connect(gain);
        gain.connect(this.audioCtx.destination);
        this.activeVoices++;
        this.activeSources.add(src);
        src.onended = () => {
          this.activeSources.delete(src);
          this.activeVoices = Math.max(0, this.activeVoices - 1);
        };
        src.start();
      });
    }

    return k;
  }

  stopAllVoices() {
    for (const src of this.activeSources) {
      try {
        src.stop();
      } catch {
        // already stopped
      }
    }
    this.activeSources.clear();
    this.activeVoices = 0;
  }

  startDemoScale() {
    this.demoSequence = {
      index: 0,
      nextAt: this.time,
      stepDur: 0.28,
    };
  }

  step(deltaSeconds) {
    const dt = Math.max(0, Math.min(0.25, deltaSeconds));
    this.time += dt;

    if (this.demoSequence && this.time >= this.demoSequence.nextAt) {
      const k = this.keys[this.demoSequence.index];
      if (k) {
        this.triggerKey(k.id);
        this.demoSequence.index++;
        this.demoSequence.nextAt = this.time + this.demoSequence.stepDur;
      } else {
        this.demoSequence = null;
      }
    }

    for (const k of this.keys) {
      if (k.pressAnim > 0) k.pressAnim = Math.max(0, k.pressAnim - dt * 3.8);
      if (k.glow > 0) k.glow = Math.max(0, k.glow - dt * 1.4);
    }
  }
}

function sampleKeys(keys, values, tNorm) {
  if (!keys?.length || !values?.length) return 0;
  if (tNorm <= keys[0]) return values[0];
  if (tNorm >= keys[keys.length - 1]) return values[values.length - 1];
  for (let i = 0; i < keys.length - 1; i++) {
    if (tNorm >= keys[i] && tNorm <= keys[i + 1]) {
      const span = Math.max(1e-6, keys[i + 1] - keys[i]);
      const u = (tNorm - keys[i]) / span;
      return values[i] + (values[i + 1] - values[i]) * u;
    }
hud.js:189   hideToast() {
xr-rig.js:48       ctrl.userData.inputSource = null;
xr-rig.js:60         ctrl.userData.inputSource = e.data;
xr-rig.js:65         ctrl.userData.inputSource = null;
xr-rig.js:163       const act = c.userData.inputSource?.gamepad?.hapticActuators?.[0];
xr-rig.js:175       if (!c.userData.inputSource) continue;
xr-rig.js:193     if (!this.leftController.userData.inputSource || !this.rightController.userData.inputSource) return 
this._spanOut;
xr-rig.js:208     if (!this.leftController.userData.inputSource || !this.rightController.userData.inputSource) return 
this._conductPose;
                and monolith_vr_right <= 1438
            )

            # 7. Synthesizer Keyboard (spectral shockwave stage + active G4 @ 1.498)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('keyboard', { edition: 'enhanced', viewpoint: 0 
})")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'keyboard' && 
document.querySelector('#kbd-hud:not(.hidden)') !== null")
            page.wait_for_timeout(350)
            page.evaluate("() => { window.__ZIPPIELAND__.triggerKey('C4'); window.__ZIPPIELAND__.stepSim(0.2); 
window.__ZIPPIELAND__.triggerKey('G4'); }")
            wait_frames(page, 6)
            kbd_state = page.evaluate("() => window.__ZIPPIELAND__.getState().lastPlayedKey")
            assertions["keyboard_g4_pitch"] = kbd_state["pitch"] if kbd_state else None
            page.screenshot(path=str(OUT_DIR / "07_keyboard.png"))
            print("Captured 07_keyboard.png")

            # 07b-07e. SPRINT 36: 1997 KEYBOARD �?" "THE KEYS REMEMBER" (6x6 = 36 floating piano-key prisms!)

Source                          
------                          
C:\Program Files\nodejs\node.exe



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Get-Content 
research/Astra_Sprint36_Design.md -Encoding utf8 -TotalCount 75; Get-Content player/src/sim/vrml-sim.js -First 15; 
Get-ChildItem player/src -Recurse -Filter hud.js | ForEach-Object {Get-Content $_.FullName | Select-Object -Skip 177 
-First 21}; Select-String -Path player/src/main.js -Pattern '"'setMuted|ensureAudioLoaded|keyboardSim|clearExhibit\\(' 
| Where-Object { "'$_.LineNumber -lt 1250 }; Get-ChildItem research -Name '"'*35*'" in D:\zippieland
 succeeded in 231ms:
codex : OpenAI Codex v0.180.0-alpha.5.1
At line:21 char:11
+ $prompt | codex exec -m gpt-6.3-astra --effort high -s read-only -C d ...
+           ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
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
session id: 01a2bc44-38ae-79e1-bffa-1e6b95f4e4e6
--------
user
You are Codex Astra consulting on Sprint 36 for Zippieland (d:\zippieland, branch feat/overnight-webxr-vertical-slice, 
0 Meshy credits, zero AI meshes per 6).

Milestone Sprint 35 (1997 Monolith: 'The Monolith Blinks') just shipped at 430abbc with GO (9.7/10, 06c '35' glyph 
9.9/10, 10/10 Archival Purity x11, 56/56 screenshots, 0 errors).

Sprint 36 is your own proposal: **1997 Keyboard: "The Keys Remember"** (0 cr):
- Enhanced-only addition strictly inside bound.enhancedExtrasGroup (Original 1997 kbd.wrl & originalExtrasGroup 
untouched!)
- Pressing G / 'Remember (G)' arms memory mode (or auto-activates on any played key in Enhanced? Better: let 'G' / 
'Remember (G)' toggle arming cleanly so normal play stays pure and QA can verify Original/Split/Time Lens rejection!)
- Every played key (desktop click, A-K keys, or triggerKey) releases a luminous polygonal prism that rises into a 
**6x6 constellation of 36 floating piano-key prisms** suspended cleanly above the 1997 keyboard
- After **6 visitor presses**, the constellation automatically replays their **exact recorded rhythm & pitches** 
through the existing KeyboardSim / tone1.wav synthesizer while rippling overhead across the 36 prisms with luminous 
cyan/violet/gold accents, then folds back down into the keyboard like a closing music box!
- Also folding in your 3 tiny Sprint 35 polish items:
  1. Hold Car Ride airplane briefly at its final dashboard pose (~0.45s hold inside landing before idle cleanup) for a 
definitive touchdown capture
  2. Dispose Monolith's shared echoTex once (outside shard loop) and skip disposing Three.js shared sprite geometry in 
disposeMonolithBlink()
  3. Require two actively tracked controllers (checking controller input source/visibility or grip pose) before 
recognizing palm-close convergence

In <= 12 tight bullet points, give:
1. Best 3D geometry, palette, and framing for the 6x6 = 36 floating piano-key prisms above 07_keyboard.png so both the 
keyboard AND constellation read magically in the entry view
2. Cleanest state machine phases, timing, mutual exclusion & disposal invariants, and QA assertions
3. Your favorite 0-credit idea to queue for Sprint 37 (e.g. 1992 Demo Room, 1992 Virtual Hand, OGRE Gallery, 1996 Slab 
World, 1997 Castle, 1997 Stairway, or 1997 Squisher)!

codex
I'll check the entry screenshot, keyboard code, and Sprint 35 cleanup paths so the proposal fits the shipped scene.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git branch --show-current; git log -1 
--oneline; rg --files -g '07_keyboard.png' -g 'AGENTS.md' -g '*Keyboard*' -g '*sprint35*' -g '*sprint-35*'; rg -l 
'disposeMonolithBlink|class KeyboardSim|enhancedExtrasGroup' | Select-Object -First 30" in D:\zippieland
 exited 1 in 202ms:
feat/overnight-webxr-vertical-slice
430abbc feat(monolith): Milestone Sprint 35 'The Monolith Blinks' + Car Ride polish (9.7/10 GO, 0 cr)
rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:2 char:50
+ git branch --show-current; git log -1 --oneline; rg --files -g '07_ke ...
+                                                  ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 
rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:2 char:147
+ ... ENTS.md' -g '*Keyboard*' -g '*sprint35*' -g '*sprint-35*'; rg -l 'dis ...
+                                                                ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 

/**
 * Decoupled simulation controllers for Web3D VRML 2.0 exhibits:
 * - MonolithSim: 6 independent non-looping TimeSensors (4.0..6.5s), opaque start (opacity=1.0),
 *   fraction routed to facade transparency (opacity = 1 - fraction) and PointLight intensity.
 * - KeyboardSim: untouched 1998 tone1.wav (6 kHz mono, 9,562 frames) via Web Audio API,
 *   13 exact pitch ratios (1.0..2.0), polyphonic voices, live waveform & key state.
 */

export class MonolithSim {
  constructor(sceneData) {
    this.time = 0;
    this.monoliths = (sceneData.monoliths || []).map((m) => ({
      id: m.id,
      index: m.index,
      cycleInterval: m.cycleInterval || 4.0,
  }

  showToast(text, durationMs = 2600) {
    this.elToast.textContent = text;
    this.elToast.classList.remove('hidden');
    if (this._toastTimer) clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this.elToast.classList.add('hidden');
    }, durationMs);
  }

  hideToast() {
    if (this._toastTimer) {
      clearTimeout(this._toastTimer);
      this._toastTimer = null;
    }
    this.elToast?.classList.add('hidden');
  }

  drawKeyboardWaveform(samples, activeKey) {
    const ctx = this.elKbdCanvas.getContext('2d');

player\src\main.js:5: * Strictly decouples Shared Simulation (VR386 VM / MonolithSim / KeyboardSim)
player\src\main.js:18:import { KeyboardSim, MonolithSim, SquisherSim, TempleOrbSim } from './sim/vrml-sim.js';
player\src\main.js:141:  keyboardSim: null,
player\src\main.js:723:  if (state.keyboardSim) {
player\src\main.js:724:    state.keyboardSim.setMuted(!state.audioEnabled);
player\src\main.js:727:    state.templeOrbSim.setMuted(!state.audioEnabled);
player\src\main.js:751:function clearExhibit() {
player\src\main.js:772:  state.keyboardSim = null;
player\src\main.js:814:  clearExhibit();
player\src\main.js:910:  clearExhibit();
player\src\main.js:1066:  clearExhibit();
player\src\main.js:1195:    state.keyboardSim = new KeyboardSim(bound.sceneData, 
`/exhibits/keyboard/original/media/tone1.wav`);
player\src\main.js:1220:        state.keyboardSim?.startDemoScale();
Astra_Sprint35_Design.md
Astra_Sprint35_MonolithBlinks_QA.md



codex
The crown and dock fit cleanly, and the stale Monolith toast is gone. The replay frame shows a pale G4 column beside a 
clearly gold key and waveform. I’ll check the timing deltas and test cancellation in memory, since the saved run had 
audio off.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "node --check player/src/main.js; node 
--check player/src/sim/vrml-sim.js; @'
import {KeyboardSim} from \"./player/src/sim/vrml-sim.js\"
import {readFileSync} from \"node:fs\"
const qa=JSON.parse(readFileSync(\"qa_screenshots/qa_report.json\",\"utf8\")).assertions
const {recordedNotes:a,replayedNotes:b}=qa.keyboard_memory_state.fold
const intervals = ar=>ar.slice(1).map((v,i)=>Math.round((v.offset-ar[i].offset)*10000)/10)
console.log({same:a.every((n,i)=>n.keyId===b[i].keyId && n.pitch===b[i].pitch), recordedMs:intervals(a),replayedMs:inte
rvals(b),maxOffsetErrorMs:Math.max(...a.map((n,i)=>Math.abs(n.offset-b[i].offset)))*1000})
let events=[]
const sim=new KeyboardSim({keys:[{id:'G4',pitch:1.498,desktopHotkey:'g'}]})
let finish;
sim.audioLoadPromise=new Promise(r=>finish=r)
sim.muted=false
sim.triggerKey(\"G4\")
sim.stopAllVoices()
sim.audioCtx={state:'running',createBufferSource(){return 
{playbackRate:{},connect(){},start(){events.push(\"start\")},stop(){events.push(\"stop\")}}},createGain(){return 
{gain:{},connect(){}}}}
sim.audioBuffer={}
finish()
await new Promise(r=>setImmediate(r))
console.log('After cancelling before load and resolving the buffer',events,sim.activeSources.size)
const old=[...sim.activeSources][0]
sim.stopAllVoices()
console.log('After cancelling an active voice',events,sim.activeSources.size)
sim.triggerKey('G4')
await new Promise(r=>setImmediate(r))
old?.onended()
console.log('After new note then old onended',{activeSources:sim.activeSources.size,activeVoices:sim.activeVoices})
'@ | node --input-type=module; Select-String -Path player/src/sim/vrml-sim.js -Pattern 
'this.ensureAudioLoaded|stopAllVoices|this.activeVoices = Math.max'; Select-String -Path 
tools/qa/capture_screenshots.py -Pattern '0.14|g_plain_pitch|gesture_conv_ok'; Get-Content 
research/Astra_Sprint36_Design.md -Encoding utf8 -Tail 23" in D:\zippieland
 succeeded in 276ms:
{
  same: true,
  recordedMs: [ 300, 500, 1138, 300, 400 ],
  replayedMs: [ 200, 600, 1044.6, 300, 400 ],
  maxOffsetErrorMs: 100
}
After cancelling before load and resolving the buffer [ 'start' ] 1
After cancelling an active voice [ 'start', 'stop' ] 0
After new note then old onended { activeSources: 1, activeVoices: 0 }

player\src\sim\vrml-sim.js:139:      this.ensureAudioLoaded().then(() => {
player\src\sim\vrml-sim.js:156:      this.ensureAudioLoaded().then(() => {
player\src\sim\vrml-sim.js:170:          this.activeVoices = Math.max(0, this.activeVoices - 1);
player\src\sim\vrml-sim.js:179:  stopAllVoices() {
tools\qa\capture_screenshots.py:245:                "gesture_conv_ok": mb_conv_ok,
tools\qa\capture_screenshots.py:296:            g_plain_pitch = page.evaluate("() => 
window.__ZIPPIELAND__.getState().lastPlayedKey?.pitch ?? null")
tools\qa\capture_screenshots.py:377:            # Verify exact recorded vs replayed keyIds & rhythm intervals (<= 
0.14s tolerance)
tools\qa\capture_screenshots.py:384:                and all(abs(rec_notes[i]["offset"] - rep_notes[i]["offset"]) <= 
0.14 for i in range(6))
tools\qa\capture_screenshots.py:388:                "g_plain_pitch": g_plain_pitch,
tools\qa\capture_screenshots.py:403:                g_plain_pitch == 1.498
simulation and scoring. **0 credits.**

**Hero shot:** `07c` - the original instrument below, its impossible floating octave cathedral above, one golden 
column remembering the visitor.
tokens used
21,616
## Sprint 36 - The Keys Remember ??
**Astra recommendation: GO � 0 credits � Zero AI meshes**

- **Critical hotkey collision:** I verified that `G` already plays G4 at 1.498x. Use **Remember (Shift+G)**, 
intercepted before `byHotkey`, preserving all 13 playable notes. Explicit arming keeps ordinary play pure.
- **Framing:** In `07_keyboard.png`, the rear black keys begin at y�268. Center the constellation at x=720 within 
**x=570-870, y=24-245** at 1440x900. Preserve the entry camera, title plaque, entire keyboard and dock.
- **Geometry:** 36 procedural beveled piano-key prisms, elongated ivory faces, obsidian sidewalls, luminous chamfers. 
Six gently ascending, receding rows with subtle outward curvature. Keep every silhouette individually countable at 
thumbnail size.
- **Palette:** Arctic cyan `#2CF0FF`  electric violet `#976BFF` across the columns, champagne gold `#FFCF56` for the 
sounding note. Restrained Fresnel rims and additive edge glints. Let the dark negative space separate the keys.
- **Six presses  36 memories:** Each press launches one prism from its actual key position, then unfolds into six 
echoes occupying one complete column. Preserve white/black note identity in their faces. The sixth press completes a 
luminous, unmistakable 6x6 instrument.
- **State machine:** `idle  armed  recording  suspended  replaying  folding  idle`. Allow 0.42s overlapping 
ascents, 0.65s full-constellation suspension, exact recorded replay, 0.50s final resonance and 1.15s reverse-cascade 
folding into the originating keys.
- **Musical fidelity:** Centralize click, XR, hotkey and QA `triggerKey` input. Capture six `{keyId, pitch, offset}` 
events against a monotonic clock. Schedule replay through the existing `KeyboardSim` buffer using Web Audio absolute 
start times. Ripple each replayed column bottom-to-top in 180ms. No quantization, extra melody or recursive recording.
- **Mutual exclusion:** Enhanced keyboard only. Reject Original, Split and Time Lens before allocation. Exclude 
demo-scale playback, suppress key-repeat recording, freeze the six-note buffer during replay and allow immediate 
cancellation in every phase. Respect Audio Off.
- **Disposal:** One `KeyboardMemoryRoot` beneath `bound.enhancedExtrasGroup`. Share procedural geometry and instance 
materials, dispose owned resources exactly once, stop scheduled replay voices and invalidate pending callbacks. Cancel 
on edition changes, lens activation, hub return and exhibit disposal. Keep both archival assets and 
`originalExtrasGroup` pristine.
- **QA gates:** Capture `07b` three-column ascent, `07c` complete 36-key crown, `07d` gold replay ripple and `07e` 
folding. Assert six identical pitch IDs and onset intervals, 36 distinct targets, muted visual parity, rejection 
paths, cancellation mid-replay, ten clean rebuild cycles, unchanged Original, zero errors and dock right edge �1438px. 
Clear the stale Monolith toast visible in the current `07_keyboard.png`.
- **Sprint 35 polish:** Extend Car Ride landing cleanup from 8.20s to **8.65s**, retaining the clamped final pose. 
Dispose `echoTex` once outside traversal and skip shared sprite geometry. Require two live, tracked XR poses 
throughout the existing 18cm/150ms convergence test, resetting hold immediately on tracking loss.
- **Sprint 37 pick - 1997 Squisher: "The Moment Before Impact."** A perfect squeeze releases **37 procedural 
translucent freeze-frame silhouettes** tracing the pendulums' approach, compression and rebound into a luminous 
kinetic sculpture. Hold briefly, then collapse the echoes into the next impact. Preserve the original two-second 
simulation and scoring. **0 credits.**

**Hero shot:** `07c` - the original instrument below, its impossible floating octave cathedral above, one golden 
column remembering the visitor.



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Get-ChildItem player/src -Recurse -Filter 
xr-rig.js | ForEach-Object { Get-Content $_.FullName | Select-Object -Skip 38 -First 42 }; if(Test-Path 
player/node_modules/three/src/renderers/webxr/WebXRController.js){ Select-String -Path 
player/node_modules/three/src/renderers/webxr/WebXRController.js -Pattern '"'visible =|targetRayPose =|disconnect\\(' 
}; Get-Content tools/qa/capture_screenshots.py | Select-Object -Skip 211 -First 22; Get-Content player/src/main.js | 
Select-Object -Skip 2314 -First 12; Select-String -Path player/src/main.js -Pattern 'function 
_enterMonolith|MONOLITH_BLINK_MAX_HISTORY|km.phaseElapsed >= km.recordedNotes|km.recordClock \\+=|function 
clearExhibit'" in D:\zippieland
 succeeded in 247ms:
    this._vCtrl0 = new THREE.Vector3();
    this._vCtrl1 = new THREE.Vector3();
    this._conductPose = { bothRaisedAboveHead: false, leftRelY: 0 };
    this._spanOut = { valid: false, spanMeters: 0, midpoint: new THREE.Vector3() };

    // Controllers �?" dynamically track real inputSource.handedness!
    this.controllers = [];
    for (let i = 0; i < 2; i++) {
      const ctrl = renderer.xr.getController(i);
      ctrl.userData.inputSource = null;
      ctrl.userData.handedness = null;
      const rayLine = new THREE.Line(
        new THREE.BufferGeometry().setFromPoints([
          new THREE.Vector3(0, 0, 0),
          new THREE.Vector3(0, 0, -8),
        ]),
        new THREE.LineBasicMaterial({ color: i === 0 ? '#2cf0ff' : '#ff47c2', transparent: true, opacity: 0.72 })
      );
      ctrl.add(rayLine);
      ctrl.addEventListener('selectstart', () => this._onSelect(ctrl));
      ctrl.addEventListener('connected', (e) => {
        ctrl.userData.inputSource = e.data;
        ctrl.userData.handedness = e.data?.handedness || (i === 0 ? 'right' : 'left');
        this._rebindHandedness();
      });
      ctrl.addEventListener('disconnected', () => {
        ctrl.userData.inputSource = null;
        ctrl.userData.handedness = null;
        this._rebindHandedness();
      });
      this.rig.add(ctrl);
      this.controllers.push(ctrl);
    }

    this.leftController = this.controllers[1];
    this.rightController = this.controllers[0];

    // Diegetic 3D wrist HUD (visible inside WebXR session on actual left controller)
    this.wristPanel = this._buildWristHud();
    this.wristPanel.visible = false;
    this.leftController.add(this.wristPanel);


player\node_modules\three\src\renderers\webxr\WebXRController.js:62:			this._hand.visible = false;
player\node_modules\three\src\renderers\webxr\WebXRController.js:84:			this._targetRay.visible = false;
player\node_modules\three\src\renderers\webxr\WebXRController.js:107:			this._grip.visible = false;
player\node_modules\three\src\renderers\webxr\WebXRController.js:188:	disconnect( inputSource ) {
player\node_modules\three\src\renderers\webxr\WebXRController.js:194:			this._targetRay.visible = false;
player\node_modules\three\src\renderers\webxr\WebXRController.js:200:			this._grip.visible = false;
player\node_modules\three\src\renderers\webxr\WebXRController.js:206:			this._hand.visible = false;
player\node_modules\three\src\renderers\webxr\WebXRController.js:257:					joint.visible = jointPose !== null;
player\node_modules\three\src\renderers\webxr\WebXRController.js:392:			targetRay.visible = ( inputPose !== null );
player\node_modules\three\src\renderers\webxr\WebXRController.js:398:			grip.visible = ( gripPose !== null );
player\node_modules\three\src\renderers\webxr\WebXRController.js:404:			hand.visible = ( handPose !== null );
player\node_modules\three\src\renderers\webxr\WebXRController.js:426:			joint.visible = false;
            page.evaluate("() => window.__ZIPPIELAND__.setTimeLens(false)")
            page.keyboard.press("g")
            page.evaluate("() => { for (let i = 0; i < 26; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mb_echo = page.evaluate("() => window.__ZIPPIELAND__.getMonolithBlinkState()")
            monolith_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right 
?? 9999")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "06b_monolith_mirrors.png"))
            print("Captured 06b_monolith_mirrors.png")
            page.evaluate("() => { for (let i = 0; i < 33; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mb_glyph = page.evaluate("() => window.__ZIPPIELAND__.getMonolithBlinkState()")
            wait_frames(page, 2)
            page.screenshot(path=str(OUT_DIR / "06c_monolith_35.png"))
            print("Captured 06c_monolith_35.png")
            page.evaluate("() => { for (let i = 0; i < 28; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mb_done = page.evaluate("() => window.__ZIPPIELAND__.getMonolithBlinkState()")

            # Gesture convergence finale + mid-playback G cancel + 10-cycle stress test
            page.evaluate("() => { window.__ZIPPIELAND__.triggerMonolithBlink(); for (let i = 0; i < 20; i++) 
window.__ZIPPIELAND__.stepSim(0.1); }")
            mb_conv_ok = page.evaluate("() => window.__ZIPPIELAND__.triggerMonolithBlinkConverge()")
            page.evaluate("() => { for (let i = 0; i < 14; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
            mb_gesture_glyph = page.evaluate("() => window.__ZIPPIELAND__.getMonolithBlinkState()")
            page.keyboard.press("g")
    }
    return;
  }

  if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive || !mb.root) {
    cancelMonolithBlink();
    return;
  }

  const safeDt = Math.min(0.1, Math.max(0, dt));
  mb.phaseElapsed += safeDt;
  mb.totalElapsed += safeDt;
player\src\main.js:751:function clearExhibit() {
player\src\main.js:1885:    km.recordClock += safeDt;
player\src\main.js:1897:      km.phaseElapsed >= km.recordedNotes[km.nextReplayIdx].offset
player\src\main.js:1988:const MONOLITH_BLINK_MAX_HISTORY = 48;
player\src\main.js:2272:function _enterMonolithGlyphConvergence(fromGesture = false) {
player\src\main.js:2354:  if (mb.poseHistory.length > MONOLITH_BLINK_MAX_HISTORY) mb.poseHistory.shift();



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$m=Get-Content player/src/main.js; 
$m[2305..2320];$m[4554..4572]; $m[1883..1914]; Get-ChildItem player -Recurse -Filter '"'*keyboard*.json' | 
Select-Object -First 5 FullName; git ls-files '*keyboard*scene*.json'" in D:\zippieland
 succeeded in 237ms:
        mb.vrHold += dt;
        if (mb.vrHold >= 0.6) {
          triggerMonolithBlink();
          mb.vrLatched = true;
        }
      } else if (!pose?.bothRaisedAboveHead) {
        mb.vrHold = 0;
        mb.vrLatched = false;
      }
    }
    return;
  }

  if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive || !mb.root) {
    cancelMonolithBlink();
    return;
window.addEventListener('keydown', (e) => {
  if (state.mode === 'hub' && state.hub) state.hub.notifyUserActivity?.();
  const k = e.key.toLowerCase();
  // Sprint 36: intercept Shift+G BEFORE byHotkey so plain G continues playing G4 (1.498x)!
  if (state.mode === 'exhibit' && state.exhibitId === 'keyboard' && e.shiftKey && k === 'g') {
    if (!e.repeat) triggerKeyboardMemory();
    e.preventDefault();
    return;
  }
  // When inside Synthesizer Keyboard, let musical hotkeys (A�?"K, W/E/T/Y/U) play notes without hijacking!
  if (state.exhibitId === 'keyboard' && state.keyboardSim?.byHotkey.has(k)) {
    if (e.repeat) return;
    const keyObj = state.keyboardSim.byHotkey.get(k);
    playVisitorKeyboardNote(keyObj.id);
    return;
  }
  pressedKeys.add(k);
  if (k === 'h') enterHub();
  else if (k === 'g' && !e.repeat && state.mode === 'hub' && state.hub) {
  if (km.phase === 'recording') {
    km.recordClock += safeDt;
  } else if (km.phase === 'suspended' && km.phaseElapsed >= 1.07) {
    km.phase = 'replaying';
    km.phaseElapsed = 0;
    km.nextReplayIdx = 0;
    km.replayedNotes = [];
    km.activeReplayCol = -1;
    km.activeRippleT = 0;
    hud.showToast('The Keys Remember �?" replaying your exact rhythm in gold!', 2600);
  } else if (km.phase === 'replaying') {
    while (
      km.nextReplayIdx < km.recordedNotes.length &&
      km.phaseElapsed >= km.recordedNotes[km.nextReplayIdx].offset
    ) {
      const rn = km.recordedNotes[km.nextReplayIdx];
      // Direct triggerKey avoids recursive recording!
      const triggered = state.keyboardSim?.triggerKey(rn.keyId);
      if (triggered) emitKeyboardRipple(triggered);
      km.replayedNotes.push({
        keyId: rn.keyId,
        pitch: rn.pitch,
        offset: Number(km.phaseElapsed.toFixed(4)),
      });
      km.activeReplayCol = rn.col;
      km.activeRippleT = 0;
      xrRig.pulseHaptic?.('both', 0.20, 32);
      km.nextReplayIdx += 1;
    }
    if (km.activeReplayCol >= 0) {
      km.activeRippleT += safeDt;
    }
exhibits/keyboard/scene/scene.json

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
import {readFileSync} from 'node:fs'
import * as THREE from './player/node_modules/three/build/three.module.js'
import {KeyboardSim} from './player/src/sim/vrml-sim.js'
const src=readFileSync('player/src/main.js','utf8')
const keyBody=src.split(\"window.addEventListener('keydown', (e) => {\")[1].split('pressedKeys.add(k)')[0]
const state={mode:'exhibit',exhibitId:'keyboard',keyboardSim:new 
KeyboardSim(JSON.parse(readFileSync('exhibits/keyboard/scene/scene.json','utf8')))}
let arms=0
const key=new Function('e','state','triggerKeyboardMemory','playVisitorKeyboardNote',keyBody)
for(const shiftKey of [true,false]) {
 key({shiftKey,key:shiftKey?'G':'g',preventDefault(){}},state,()=>arms++,id=>state.keyboardSim.triggerKey(id))
 console.log({shiftKey,arms,played:state.keyboardSim.lastPlayedKey})
}
const gestureBody=src.slice(src.indexOf('const bothTracked = Boolean(',src.indexOf('function 
stepMonolithBlink')),src.indexOf(\"if (mb.phase === 'echoing' && mb.phaseElapsed >= 3.65)\"))+'}'
const run=new Function('xrRig','mb','safeDt','_mbHandL','_mbHandR','MONOLITH_BLINK_MAX_HISTORY','_enterMonolithGlyphCon
vergence',gestureBody)
for (const visible of [false,true]){
 const controllers=[new THREE.Group(),new THREE.Group()]
 controllers[1].position.x=0.10
 controllers[1].visible=visible
 controllers.forEach(c=>c.userData.inputSource={})
 const mb={phase:'echoing',poseHistory:[],totalElapsed:2,palmCloseHold:0}
 let converged=false
 for(let i=0;i<2;i++)run({inVR:true,controllers},mb,0.08,new THREE.Vector3(),new THREE.Vector3(),48,()=>converged=true)
 console.log({secondControllerVisible:visible,converged})
}
'@ | node --input-type=module" in D:\zippieland
 succeeded in 170ms:
{ shiftKey: true, arms: 1, played: null }
{
  shiftKey: false,
  arms: 1,
  played: { id: 'G4', pitch: 1.498, triggeredAt: 0, isBlack: false }
}
{ secondControllerVisible: false, converged: true }
{ secondControllerVisible: true, converged: true }

codex
# Astra QA Review #36 — The Keys Remember

**Zippieland · Sprint 36 · 1997 Keyboard · 0 Meshy credits**  
Branch `feat/overnight-webxr-vertical-slice` · Read-only review

## Visual inspection

| Capture | Assessment | Result |
|---|---|---|
| 07 | Stale Monolith toast gone. G4 golden feedback, readable waveform and clean dock. | ✅ |
| 07b | Three distinct columns, 18 prisms, excellent clearance from plaque and black keys. | ✅ |
| 07c | Complete 6×6 crown. Beautiful cyan-to-violet progression and individually countable silhouettes. | ✅ |
| 07d | G4 column index 2 synchronized with physical key and golden waveform. Prism highlight reads slightly ivory 
rather than saturated gold. | ✅ |
| 07e | Convincing reverse cascade into the originating keys. Lovely music-box finish. | ✅ |
| 09c | Dashboard touchdown visible through the translucent windshield at 8.503 seconds. | ✅ |

## Functional verification

| QA gate | Observed | Result |
|---|---|---|
| Shift+G interception | Arms without playing a note | ✅ |
| Plain G | G4 @ 1.498× | ✅ |
| Recorded/replayed IDs | C4 → E4 → G4 → Fs4 → A5 → C5 | ✅ |
| Rhythm | `rhythm_ok: true`, maximum onset deviation 100 ms | ✅ Within tolerance |
| Unique targets | 36/36, `allPrismsInFrustum: true` | ✅ |
| Original / Split / Time Lens | All rejected | ✅ |
| Mid-replay cancellation | Idle, zero geometries | ✅ |
| Ten-cycle cleanup | Zero geometries, zero prisms | ✅ |
| Dock fit | 1230.34 px ≤ 1438 px | ✅ |
| Archival purity | `origUntouched: true`, Enhanced-only procedural geometry | ✅ **Streak #12** |
| Automated proof flags | Keyboard, Monolith and Car Wind all true | ✅ |
| Console / page errors | 0 / 0 | ✅ |

The recorded and replayed identifiers and pitches match exactly. Rhythm passes the existing 140 ms tolerance, although 
the measured intervals differ by up to 100 ms.

## Astra #35 follow-ups

- ✅ **Shared resources** — Sprite geometry excluded from disposal and `echoTex` disposed once.
- ✅ **Touchdown hold** — Final pose clamped from 8.20–8.65 seconds, delivering the requested 450 ms hold.
- ⚠️ **Controller tracking** — `bothTracked` checks connected input sources. An isolated test reproduced convergence 
with one invisible controller retaining its last pose.
- ✅ **Stale toast** — `clearExhibit()` calls `hideToast()` and clears the timer.

## Sign-off findings

Two small but reproducible issues remain before unconditional approval.

1. **Audio cancellation** — `stopAllVoices()` stops existing sources, but a pending audio-load callback can start 
playback after cancellation. An in-memory test reproduced this. Exhibit teardown also discards the simulator without 
stopping its voices. Add a cancellation generation counter and stop voices during teardown.
2. **XR tracking loss** — Require both controller poses to be visible alongside their input sources, resetting the 
convergence hold immediately when either pose disappears.

The saved screenshots were captured with Audio Off. Audible cancellation therefore cannot be certified from the 
screenshot suite alone.

## Sprint 37 non-blocking polish

- Deepen the champagne-gold replay emission to distinguish it more strongly from ivory.
- Clear the replay toast when folding begins.
- Add explicit interval comparisons alongside the existing onset-offset assertions.

These can accompany **1997 Squisher — The Moment Before Impact**, with 37 procedural freeze-frame silhouettes and zero 
credits.

## Final scores

| Category | Score |
|---|---:|
| 07b/07c 36-Prism Crown | 9.9/10 |
| 07d Gold Replay Sync | 9.3/10 |
| 07e Music-Box Fold | 9.7/10 |
| 09c Touchdown Hold | 9.5/10 |
| Craft & Audio Safety | 8.5/10 |
| Archival Purity | 10/10 |
| **Overall Sprint 36** | **9.4/10** |

**Verdict: HOLD** — Visual approval granted. Resolve the two reproduced lifecycle issues before final sign-off. No 
files modified.
tokens used
42,214
# Astra QA Review #36 — The Keys Remember

**Zippieland · Sprint 36 · 1997 Keyboard · 0 Meshy credits**  
Branch `feat/overnight-webxr-vertical-slice` · Read-only review

## Visual inspection

| Capture | Assessment | Result |
|---|---|---|
| 07 | Stale Monolith toast gone. G4 golden feedback, readable waveform and clean dock. | ✅ |
| 07b | Three distinct columns, 18 prisms, excellent clearance from plaque and black keys. | ✅ |
| 07c | Complete 6×6 crown. Beautiful cyan-to-violet progression and individually countable silhouettes. | ✅ |
| 07d | G4 column index 2 synchronized with physical key and golden waveform. Prism highlight reads slightly ivory rather than saturated gold. | ✅ |
| 07e | Convincing reverse cascade into the originating keys. Lovely music-box finish. | ✅ |
| 09c | Dashboard touchdown visible through the translucent windshield at 8.503 seconds. | ✅ |

## Functional verification

| QA gate | Observed | Result |
|---|---|---|
| Shift+G interception | Arms without playing a note | ✅ |
| Plain G | G4 @ 1.498× | ✅ |
| Recorded/replayed IDs | C4 → E4 → G4 → Fs4 → A5 → C5 | ✅ |
| Rhythm | `rhythm_ok: true`, maximum onset deviation 100 ms | ✅ Within tolerance |
| Unique targets | 36/36, `allPrismsInFrustum: true` | ✅ |
| Original / Split / Time Lens | All rejected | ✅ |
| Mid-replay cancellation | Idle, zero geometries | ✅ |
| Ten-cycle cleanup | Zero geometries, zero prisms | ✅ |
| Dock fit | 1230.34 px ≤ 1438 px | ✅ |
| Archival purity | `origUntouched: true`, Enhanced-only procedural geometry | ✅ **Streak #12** |
| Automated proof flags | Keyboard, Monolith and Car Wind all true | ✅ |
| Console / page errors | 0 / 0 | ✅ |

The recorded and replayed identifiers and pitches match exactly. Rhythm passes the existing 140 ms tolerance, although the measured intervals differ by up to 100 ms.

## Astra #35 follow-ups

- ✅ **Shared resources** — Sprite geometry excluded from disposal and `echoTex` disposed once.
- ✅ **Touchdown hold** — Final pose clamped from 8.20–8.65 seconds, delivering the requested 450 ms hold.
- ⚠️ **Controller tracking** — `bothTracked` checks connected input sources. An isolated test reproduced convergence with one invisible controller retaining its last pose.
- ✅ **Stale toast** — `clearExhibit()` calls `hideToast()` and clears the timer.

## Sign-off findings

Two small but reproducible issues remain before unconditional approval.

1. **Audio cancellation** — `stopAllVoices()` stops existing sources, but a pending audio-load callback can start playback after cancellation. An in-memory test reproduced this. Exhibit teardown also discards the simulator without stopping its voices. Add a cancellation generation counter and stop voices during teardown.
2. **XR tracking loss** — Require both controller poses to be visible alongside their input sources, resetting the convergence hold immediately when either pose disappears.

The saved screenshots were captured with Audio Off. Audible cancellation therefore cannot be certified from the screenshot suite alone.

## Sprint 37 non-blocking polish

- Deepen the champagne-gold replay emission to distinguish it more strongly from ivory.
- Clear the replay toast when folding begins.
- Add explicit interval comparisons alongside the existing onset-offset assertions.

These can accompany **1997 Squisher — The Moment Before Impact**, with 37 procedural freeze-frame silhouettes and zero credits.

## Final scores

| Category | Score |
|---|---:|
| 07b/07c 36-Prism Crown | 9.9/10 |
| 07d Gold Replay Sync | 9.3/10 |
| 07e Music-Box Fold | 9.7/10 |
| 09c Touchdown Hold | 9.5/10 |
| Craft & Audio Safety | 8.5/10 |
| Archival Purity | 10/10 |
| **Overall Sprint 36** | **9.4/10** |

**Verdict: HOLD** — Visual approval granted. Resolve the two reproduced lifecycle issues before final sign-off. No files modified.
