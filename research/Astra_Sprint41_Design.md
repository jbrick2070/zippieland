codex : OpenAI Codex v0.180.0-alpha.5.1
At line:29 char:18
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
session id: 01a2bce9-2eea-7ba2-967e-ee4854fb667e
--------
user
You are Codex Astra designing Sprint 41 for Zippieland (D:\zippieland), branch feat/overnight-webxr-vertical-slice:
**1997 Fairy-tale Castle — "The Kingdom Draws Itself"** (0 Meshy credits, zero AI meshes, Enhanced-only procedural 
layer inside enhancedExtrasGroup, Original/Split/Time Lens/X-Ray untouched!).

Please inspect directly in the repo:
1. exhibits/castle/original/scene.glb (extract exact mesh count, cylinder/cone/box transforms, world positions around 
z=-200, heights, radii, doorway position!).
2. player/src/visuals/edition-binder.js (Castle staging, ground plane, sky dome, shadow/meadow shaders!).
3. player/src/main.js (CASTLE_MOODS, applyCastleMood, btn-castle-sky, click handler).
4. player/src/visuals/first-touch.js (the 3 tiny Astra #40c non-blocking polish items: slightly stronger silhouette 
halo, reuse dashed-arc lineDistance buffers, intermediate frames in 10-cycle stress test in capture_screenshots.py).
5. tools/qa/capture_screenshots.py (14_castle_1997.png & 19_castle_aurora_night.png — MUST remain preserved cleanly!).

Note our Hero Citadel camera: pos [0, 62, 145], target [0, 96, -200]. And dock currently has:
Hub | Original Enhanced-Lite Split Lens | Hero Citadel 1997 Entry View Spire Overview | Sky: Golden Sunset Lens (O) | 
X-Ray CRT | Audio Off Enter VR

Give a crisp, concrete implementation spec for Sprint 41:
1. **Architecture & modular file** (player/src/visuals/castle-awakens.js, zero AI meshes, zero source GLB/material 
edits, deduplicated ownedGeos/Mats/Texs Sets, zero per-frame geometry allocation, crisp disposal, desktop G / Draw (G) 
+ optional XR wrist Action or two-handed aim trigger).
2. **Exact 5-phase choreography** grounded in the REAL GLB tower/wall/roof/door coords:
   - survey — golden architectural foundation lines & survey compass ring tracing the castle footprint
   - masonry — luminous horizontal courses rising smoothly up the real cylindrical walls (and gatehouse!)
   - coronation — procedural golden/cyan light spirals climbing the real towers and igniting the conical scarlet roofs
   - kingdom — fluttering procedural pennants unfurling from spire tips, warm golden windows lighting sequentially 
around the towers, glowing arched drawbridge outline extending forward from the doorway toward the visitor
   - golden_hour — graceful dissolve leaving subtle enhanced tower contact shadows & richer multi-scale meadow grass 
variation!
   (Include exact signature hero shot timestamps for 14b_castle_survey_blueprint.png, 
14c_castle_coronation_spirals.png, 14d_castle_kingdom_alive.png — preserving 14_castle_1997.png & 
19_castle_aurora_night.png untouched!)
3. **Castle backlog polish:** richer meadow grass variation + grounded procedural tower/base contact shadows 
(Enhanced-only!).
4. **3 tiny Astra #40c First Touch polish items** (exact 1-2 line edits).
5. **Dock layout** (keeping Enter VR right edge <= 1438px at 1440px, scrollW === clientW).
6. **Exact QA assertions (castle_draws_proven)** + **Sprint 42 design seed** (next world, 0 cr, zero AI meshes).

codex
I’ll inspect the GLB, Castle rendering and controls, First Touch, and the capture harness. I’ll use the measured 
geometry and existing test hooks to write the Sprint 41 spec, leaving the repo and reference captures unchanged.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'git branch --show-current; git status 
--short; Get-Item exhibits/castle/original/scene.glb; Get-ChildItem -Name; rg -n -i 
"castle|meadow|enhancedExtrasGroup" player/src/visuals/edition-binder.js; rg -n -i "castle|firstTouch|first-touch" 
player/src/main.js; rg -n -i "castle|first.touch|10-cycle" tools/qa/capture_screenshots.py' in D:\zippieland
 exited 1 in 317ms:
feat/overnight-webxr-vertical-slice


    Directory: D:\zippieland\exhibits\castle\original


Mode                 LastWriteTime         Length Name                                                                 
----                 -------------         ------ ----                                                                 
-a----        12/28/2026   5:48 AM         103760 scene.glb                                                            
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
At line:2 char:114
+ ... m exhibits/castle/original/scene.glb; Get-ChildItem -Name; rg -n -i " ...
+                                                                ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 
rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:2 char:197
+ ... enhancedExtrasGroup" player/src/visuals/edition-binder.js; rg -n -i " ...
+                                                                ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 
rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:2 char:258
+ ...  -n -i "castle|firstTouch|first-touch" player/src/main.js; rg -n -i " ...
+                                                                ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function matchlines($file,$pattern) 
{Select-String -Path $file -Pattern $pattern | ForEach-Object {"$($_.LineNumber) $($_.Line)"}};function 
lines($file,$start,$end) {$i=$start;Get-Content $file | Select-Object -Skip ($start-1) -First ($end-$start+1) | 
ForEach-Object {"$i $_"; $i++}};$b="player/src/visuals/edition-binder.js";$m="player/src/main.js";$f="player/src/visual
s/first-touch.js";$q="tools/qa/capture_screenshots.py";matchlines $b '"'castle|meadow|enhancedExtrasGroup'; matchlines 
"'$m '"'castle|firstTouch|first-touch';matchlines "'$q '"'castle|first.touch|10-cycle';matchlines "'$f 
'"'halo|arc|lineDistance|dispose|export'; Get-Command python,node | Select-Object Name,Source; Get-ChildItem player 
-Name" in D:\zippieland
 succeeded in 208ms:
183   // 1997 Fairy-tale Castle: limestone masonry, crimson slate spires, lush meadow ground (same geometry!)
184   if (exhibitId === 'castle') {
697   const enhancedExtrasGroup = new THREE.Group();
698   enhancedExtrasGroup.name = `${exhibitId}_EnhancedExtras`;
708     enhancedExtrasGroup.add(skyDome.mesh);
712     enhancedExtrasGroup.add(fxRefs.oceanSurface.mesh);
714     enhancedExtrasGroup.add(lightShafts.group);
716     enhancedExtrasGroup.add(microBubbles.points);
731     enhancedExtrasGroup.add(sonarRing);
734     // Rayleigh/Mie sunlit sky dome + meadow terrain (NEW staging)
736     enhancedExtrasGroup.add(carSky.mesh);
754     enhancedExtrasGroup.add(grass);
755   } else if (exhibitId === 'ogre_gallery' || exhibitId === 'castle') {
759     enhancedExtrasGroup.add(gardenSky.mesh);
760     if (exhibitId === 'castle') {
787         enhancedExtrasGroup.add(dm);
796       enhancedExtrasGroup.add(doorGlow);
797       fxRefs.castleDoorGlow = doorGlow;
828       enhancedExtrasGroup.add(haloSprite);
834     enhancedExtrasGroup.add(ritualLight);
886     enhancedExtrasGroup.add(sSky);
921     const sealOrder = ['temple', 'ogre_gallery', 'castle', 'monolith', 'slabs', 'figures'];
960       enhancedExtrasGroup.add(sg);
999     enhancedExtrasGroup.add(bMesh);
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
21 import { FirstTouchController } from './visuals/first-touch.js';
56 const STAIRWAY_SEALS_TARGETS = ['temple', 'ogre_gallery', 'castle', 'monolith', 'slabs', 'figures'];
126   castleMoodIdx: 0,
127   castleLights: {},
406 const firstTouch = new FirstTouchController({
409   onStateChange: () => syncFirstTouchBtn(),
412 function isFirstTouchEligible() {
424 function syncFirstTouchBtn() {
425   const btn = document.getElementById('btn-first-touch');
427   btn.disabled = !isFirstTouchEligible();
428   btn.classList.toggle('active', firstTouch.isActive());
431 function triggerFirstTouch() {
432   if (!isFirstTouchEligible() || !state.handSim) return false;
433   const ok = firstTouch.trigger(state.bound, state.handSim);
434   syncFirstTouchBtn();
438 function cancelFirstTouch() {
439   if (!firstTouch.isActive()) return false;
440   const ok = firstTouch.cancel(state.bound, state.handSim);
441   syncFirstTouchBtn();
451   if (xrFrame && refSpace && inputSources && (isFirstTouchEligible() || firstTouch.isActive())) {
452     firstTouch.pollXrGestures(xrFrame, refSpace, inputSources, dt, () => triggerFirstTouch());
453   } else if (firstTouch.xrTrackingActive) {
454     firstTouch.pollXrGestures(null, null, null, dt, null);
462   if (!firstTouch.isActive()) {
469     firstTouch.sim?.applyToNodeMap(state.bound.enhNodes);
476     if (firstTouch.isActive()) {
477       firstTouch.stepSubstep(d, state.handSim, xrFrame, refSpace, inputSources);
501     case 'castle': return { bgHex: '#162d5e', exposure: 1.0 };
573   } else if (id === 'castle') {
574     const mood = CASTLE_MOODS[state.castleMoodIdx] || CASTLE_MOODS[0];
727   } else if (exhibitId === 'castle') {
741     state.castleLights = { hemi: hemiC, sun: sunC, rim: coolC, grazing: grazingC };
742     state.castleMoodIdx = 0;
798     cancelFirstTouch();
800   syncFirstTouchBtn();
852   if (firstTouch.isActive() && (mode !== 'enhanced' || splitActive)) {
853     cancelFirstTouch();
862   syncFirstTouchBtn();
924   firstTouch.dispose(state.bound, state.handSim);
1265           cancelFirstTouch();
1276       id: 'btn-first-touch',
1278       onClick: () => triggerFirstTouch(),
1434   } else if (exhibitId === 'castle') {
1436       id: 'btn-castle-sky',
1438       onClick: () => cycleCastleMood(),
1522   syncFirstTouchBtn();
1562 const CASTLE_MOODS = [
1609 function applyCastleMood(idx) {
1610   state.castleMoodIdx = ((idx % CASTLE_MOODS.length) + CASTLE_MOODS.length) % CASTLE_MOODS.length;
1611   const m = CASTLE_MOODS[state.castleMoodIdx];
1625   if (state.castleLights?.sun) {
1626     state.castleLights.sun.color.set(m.sun);
1627     state.castleLights.sun.intensity = m.sunInt;
1629   if (state.castleLights?.hemi) {
1630     state.castleLights.hemi.color.set(m.hemiSky);
1631     state.castleLights.hemi.groundColor.set(m.hemiGround);
1632     state.castleLights.hemi.intensity = m.hemiInt;
1634   if (state.castleLights?.rim) {
1635     state.castleLights.rim.color.set(m.rim);
1636     state.castleLights.rim.intensity = m.rimInt;
1638   if (state.castleLights?.grazing) {
1639     state.castleLights.grazing.intensity = m.grazingInt ?? 0;
1641   if (state.bound?.fxRefs?.castleDoorGlow) {
1642     state.bound.fxRefs.castleDoorGlow.intensity = m.doorGlow ?? 0;
1651   const btn = document.getElementById('btn-castle-sky');
1654   hud.showToast(`Castle Sky: ${m.name}`);
1657 function cycleCastleMood() {
1658   applyCastleMood(state.castleMoodIdx + 1);
2434   { id: 'castle',       color: '#f97316', indices: [0, 1,2,3,4,5,6, 7, 24,25,26,27,28,29],          sharedCut: 7, 
 sharedLane: 0.38,  hz: 659.25 },
5583   else if (state.exhibitId === 'castle') cycleCastleMood();
5591   else if (state.exhibitId === 'hand') triggerFirstTouch();
5728     cancelFirstTouch();
5730   syncFirstTouchBtn();
6143   if (state.exhibitId === 'castle' && phase === 'click') {
6144     cycleCastleMood();
6316     triggerFirstTouch();
6882     if (state.handSim && state.bound && !firstTouch.isActive()) {
6935   triggerFirstTouch: () => triggerFirstTouch(),
6936   cancelFirstTouch: () => cancelFirstTouch(),
6937   getFirstTouchState: () => firstTouch.getDebugState(camera, window.innerWidth, window.innerHeight),
6961     cancelFirstTouch();
7294   setCastleMood: (idx) => applyCastleMood(idx),
228             # Gesture convergence finale + mid-playback G cancel + 10-cycle stress test
354             # Mid-replay Shift+G cancel + 10-cycle stress rebuild
598             # 12b-12d. MILESTONE SPRINT 40: 1992 VIRTUAL HAND - "THE FIRST TOUCH" (0 cr, zero AI meshes!)
672             page.click('#btn-first-touch')
674             page.click('#btn-first-touch')
711             # Re-enter hand for animated Wave 20 FPS isolation test (40C!) + 10-cycle stress test
722             # 10-cycle mixed completion/cancel stress test + memory check
741             expected_lm_ids = ['whale','monolith','prism','stairway','keyboard','castle']
742             assertions["first_touch_state"] = {
773             assertions["first_touch_proven"] = bool(
916             # Mid-flight 'g' cancel + 10-cycle stress rebuild + Headlight toggle check
1012             # 14. 1997 Fairy-tale Castle (castle.wrl, David R. Nadeau - golden hour!)
1013             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('castle', { edition: 'enhanced', viewpoint: 0 
})")
1014             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'castle'")
1016             page.screenshot(path=str(OUT_DIR / "14_castle_1997.png"))
1017             print("Captured 14_castle_1997.png")
1065             page.evaluate("() => { 
window.__ZIPPIELAND__.setDiscoveredWorlds(['temple','ogre_gallery','castle','monolith','slabs','figures']); 
window.__ZIPPIELAND__.stepSim(3.5); }")
1128             # 10-cycle stress rebuild + restore original stamps
1139             expected_stairway_anchors = ['temple','ogre_gallery','castle','monolith','slabs','figures']
1360             # Sample sky pixel inside the lens across SCUBA, Castle, and Squisher
1372                 # Museum-wide parity check: Castle (#162d5e -> [22,45,94]) & Squisher (#000000 -> [0,0,0])
1373                 page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('castle', { edition: 'enhanced', 
viewpoint: 0 })")
1374                 page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'castle'")
1379                 assertions["castle_tl_sky_rgb"] = list(c_px)
1380                 assertions["castle_tl_sky_parity"] = all(abs(c_px[i] - [22, 45, 94][i]) <= 2 for i in range(3))
1491             # 19. Castle "Paint the Sunset" - True Electric Aurora Night Sky w/ Warm Doorway Glow!
1492             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('castle', { edition: 'enhanced', viewpoint: 0 
})")
1493             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'castle'")
1494             page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); 
window.__ZIPPIELAND__.setCastleMood(2); window.__ZIPPIELAND__.stepSim(1.0); }")
1496             assertions["castle_aurora_captured"] = True
1497             page.screenshot(path=str(OUT_DIR / "19_castle_aurora_night.png"))
1498             print("Captured 19_castle_aurora_night.png")
1966             # Click directly on a visible portal arch (SCUBA on far left or Castle on right) while conducting -> 
must stay in hub!
1971             r3 = page.evaluate("() => window.__ZIPPIELAND__.sweepPortalConductor('mouse', 'castle')")
1990             # Immediate cancel on G + 10-cycle GPU geometry leak check
2051             click_a = page.evaluate("() => window.__ZIPPIELAND__.sweepPortalConductor('click', 'castle', { 
bypassHover: true })")
2052             click_b_cool = page.evaluate("() => window.__ZIPPIELAND__.sweepPortalConductor('click', 'castle', { 
bypassHover: true })")
2054             click_c_ok = page.evaluate("() => window.__ZIPPIELAND__.sweepPortalConductor('click', 'castle', { 
bypassHover: true })")
2124             page.evaluate("() => window.__ZIPPIELAND__.queueSymphonyPortal('castle')")
2461     if not assertions.get("castle_tl_sky_parity"):
2462         print(f"FAIL: Castle Time Lens sky parity failed: {assertions.get('castle_tl_sky_rgb')}")
2553     if not assertions.get("first_touch_proven"):
2554         print(f"FAIL: Sprint 40 First Touch failed: {assertions.get('first_touch_state')}")
166     // 7 stepped treads ascending diagonally + top doorway arch
172     // Door arch at landing
192     // Gate arch
245 export class FirstTouchController {
269     this.anchors = []; // [{ segnum, role, name, color, threeColor, obj, localTip, history[], coreGeo, coreMat, 
haloGeo, haloMat, bead, beadMat, headErr, awakened }]
287     this.arcLines = [];
288     this.arcMats = [];
293     this.echoHaloMat = null;
377     this.dispose(bound, baseHandSim);
447       const haloGeo = this._regGeo(makeRibbonGeometry(TRAIL_SAMPLES));
457       const haloMat = this._regMat(new THREE.MeshBasicMaterial({
468       const haloMesh = new THREE.Mesh(haloGeo, haloMat);
470       haloMesh.frustumCulled = false;
486       this.trailsGroup.add(haloMesh, coreMesh, bead);
501         haloGeo,
502         haloMat,
546     tmpIco.dispose();
558     tmpDod.dispose();
631     this.arcLines = [];
632     this.arcMats = [];
670     // 6 thin dim dashed cyan connecting arcs between adjacent landmarks
686       this.arcLines.push(al);
687       this.arcMats.push(am);
744     tmpMerged.dispose();
795     this.echoHaloMat = makeEchoMat('#42F5FF', true);
797     const haloLines = new THREE.LineSegments(edgesGeo, this.echoHaloMat);
798     // Offset halo slightly larger about palm center for soft glow
799     haloLines.scale.setScalar(1.008);
800     haloLines.position.copy(palmLocal).multiplyScalar(-0.008);
801     this.echoGroup.add(haloLines, coreLines);
910       this.dispose(this.bound, baseHandSim);
989       this._writeRibbon(a.haloGeo, a.history, a.color, a.threeColor, 0.024, 0.55);
991       a.haloMat.opacity = a.awakened ? trailFadeOut * 0.42 : 0;
1061       const arcAlpha = t < 8.20 ? smoothstep(5.75, 6.35, t) * 0.38 : (1 - smoothstep(8.20, 8.42, t)) * 0.38;
1086       for (let i = 0; i < this.arcLines.length; i++) {
1087         const al = this.arcLines[i];
1099         al.computeLineDistances();
1100         this.arcMats[i].opacity = arcAlpha;
1119       if (this.echoCoreMat && this.echoHaloMat) {
1122         this.echoHaloMat.uniforms.uOpacity.value = appear * 0.36 * fadeOp;
1123         this.echoHaloMat.uniforms.uWipeY.value = wipeY;
1160     this.dispose(bound, baseHandSim);
1165   dispose(bound = this.bound, baseHandSim = null) {
1170     for (const g of this.ownedGeos) g.dispose?.();
1171     for (const m of this.ownedMats) m.dispose?.();
1172     for (const t of this.ownedTexs) t.dispose?.();
1189     this.arcLines = [];
1190     this.arcMats = [];
1192     this.echoHaloMat = null;
1288     const starCount = this.uStars?.geometry?.getAttribute('position')?.count ?? 0;
1310       starCount,

Name       Source                                                           
----       ------                                                           
python.exe C:\Users\jeffr\AppData\Local\Programs\Python\Python310\python.exe
node.exe   C:\Program Files\nodejs\node.exe                                 
dist
node_modules
src
index.html
package-lock.json
package.json
studio-ref.html
vite.config.js



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
import json,struct,math,collections
buf=open('exhibits/castle/original/scene.glb','rb').read()
l=struct.unpack_from('<I',buf,12)[0]
g=json.loads(buf[20:20+l])
ns=g['nodes']; ms=g['meshes']; ac=g['accessors']; bv=g['bufferViews']
def pos(i):
 a=ac[ms[i]['primitives'][0]['attributes']['POSITION']]
 b=bv[a['bufferView']]
 return [struct.unpack_from('<3f',buf,28+l+b.get('byteOffset',0)+a.get('byteOffset',0)+j*b.get('byteStride',12)) for j 
in range(a['count'])]
print(g.keys(),g['scenes'],len(ns),len(ms),len(g['materials']))
for i,n in enumerate(ns):print(i,n)
for i,m in enumerate(ms):
 p=m[\"primitives\"][0]; a=ac[p['attributes']['POSITION']]
 print(i,m.get('name'),len(m['primitives']),p.get('material'),a['count'],a['min'],a['max'])
for i,m in enumerate(g['materials']): print(i,m.get('name'),m.get('pbrMetallicRoughness'))
'@ | python -B -" in D:\zippieland
 succeeded in 159ms:
dict_keys(['asset', 'scene', 'scenes', 'nodes', 'meshes', 'materials', 'accessors', 'bufferViews', 'buffers']) 
[{'name': 'Exhibit', 'nodes': [0, 2]}] 81 34 4
0 {'name': 'vrml_xf', 'translation': [0, -1.6, 0], 'children': [1]}
1 {'name': 'shape_1', 'mesh': 0, 'extras': {'geomType': 'Box'}}
2 {'name': 'Castle', 'translation': [0, -1.6, -200], 'extras': {'vrmlDef': 'Castle'}, 'children': [3, 5, 20, 27, 39, 
53, 67]}
3 {'name': 'vrml_xf', 'translation': [0, 20, 0], 'children': [4]}
4 {'name': 'shape_2', 'mesh': 1, 'extras': {'geomType': 'Cylinder'}}
5 {'name': 'vrml_xf', 'translation': [0, 0, 52], 'children': [6, 8, 10, 15]}
6 {'name': 'vrml_xf', 'translation': [0, 10, 0], 'children': [7]}
7 {'name': 'shape_3', 'mesh': 2, 'extras': {'geomType': 'Box'}}
8 {'name': 'vrml_xf', 'translation': [0, 5, 3], 'children': [9]}
9 {'name': 'shape_4', 'mesh': 3, 'extras': {'geomType': 'Box'}}
10 {'name': 'vrml_xf', 'translation': [-15, 0, 3], 'children': [11, 13]}
11 {'name': 'EntryTower', 'translation': [0, 15, 0], 'extras': {'vrmlDef': 'EntryTower'}, 'children': [12]}
12 {'name': 'shape_5', 'mesh': 4, 'extras': {'geomType': 'Cylinder'}}
13 {'name': 'EntryRoof', 'translation': [0, 40, 0], 'extras': {'vrmlDef': 'EntryRoof'}, 'children': [14]}
14 {'name': 'shape_6', 'mesh': 5, 'extras': {'geomType': 'Cone'}}
15 {'name': 'vrml_xf', 'translation': [15, 0, 3], 'children': [16, 18]}
16 {'name': 'EntryTower', 'translation': [0, 15, 0], 'extras': {'vrmlDef': 'EntryTower'}, 'children': [17]}
17 {'name': 'shape_7', 'mesh': 6, 'extras': {'geomType': 'Cylinder'}}
18 {'name': 'EntryRoof', 'translation': [0, 40, 0], 'extras': {'vrmlDef': 'EntryRoof'}, 'children': [19]}
19 {'name': 'shape_8', 'mesh': 7, 'extras': {'geomType': 'Cone'}}
20 {'name': 'vrml_xf', 'translation': [-15, 40, -5], 'children': [21, 23, 25]}
21 {'name': 'vrml_xf', 'translation': [0, 30, 0], 'children': [22]}
22 {'name': 'shape_9', 'mesh': 8, 'extras': {'geomType': 'Cylinder'}}
23 {'name': 'vrml_xf', 'translation': [0, 100, 0], 'children': [24]}
24 {'name': 'shape_10', 'mesh': 9, 'extras': {'geomType': 'Cylinder'}}
25 {'name': 'vrml_xf', 'translation': [0, 170, 0], 'children': [26]}
26 {'name': 'MainRoofCone', 'mesh': 10, 'extras': {'geomType': 'Cone', 'vrmlDef': 'MainRoofCone'}}
27 {'name': 'vrml_xf', 'translation': [20, 40, 15], 'children': [28, 30, 32]}
28 {'name': 'vrml_xf', 'translation': [0, 50, 0], 'children': [29]}
29 {'name': 'shape_12', 'mesh': 11, 'extras': {'geomType': 'Cylinder'}}
30 {'name': 'vrml_xf', 'translation': [0, 130, 0], 'children': [31]}
31 {'name': 'MainRoofCone', 'mesh': 12, 'extras': {'geomType': 'Cone', 'vrmlDef': 'MainRoofCone'}}
32 {'name': 'vrml_xf', 'translation': [0, 30, 15], 'children': [33, 35, 37]}
33 {'name': 'SmallSubTower', 'translation': [0, 25, 0], 'extras': {'vrmlDef': 'SmallSubTower'}, 'children': [34]}
34 {'name': 'shape_14', 'mesh': 13, 'extras': {'geomType': 'Cylinder'}}
35 {'name': 'SmallSubBase', 'translation': [0, 5, 0], 'rotation': [0.9999999999991198, 0, 0, 1.3267948966775328e-06], 
'extras': {'vrmlDef': 'SmallSubBase'}, 'children': [36]}
36 {'name': 'shape_15', 'mesh': 14, 'extras': {'geomType': 'Cone'}}
37 {'name': 'SmallSubRoof', 'translation': [0, 50, 0], 'extras': {'vrmlDef': 'SmallSubRoof'}, 'children': [38]}
38 {'name': 'shape_16', 'mesh': 15, 'extras': {'geomType': 'Cone'}}
39 {'name': 'vrml_xf', 'translation': [50, 20, 0], 'children': [40, 42, 44, 46]}
40 {'name': 'LargeSubTower', 'translation': [0, 60, 0], 'extras': {'vrmlDef': 'LargeSubTower'}, 'children': [41]}
41 {'name': 'shape_17', 'mesh': 16, 'extras': {'geomType': 'Cylinder'}}
42 {'name': 'LargeSubBase', 'translation': [0, 10, 0], 'rotation': [0.9999999999991198, 0, 0, 1.3267948966775328e-06], 
'extras': {'vrmlDef': 'LargeSubBase'}, 'children': [43]}
43 {'name': 'shape_18', 'mesh': 17, 'extras': {'geomType': 'Cone'}}
44 {'name': 'LargeSubRoof', 'translation': [0, 120, 0], 'extras': {'vrmlDef': 'LargeSubRoof'}, 'children': [45]}
45 {'name': 'shape_19', 'mesh': 18, 'extras': {'geomType': 'Cone'}}
46 {'name': 'vrml_xf', 'translation': [10, 40, 0], 'children': [47, 49, 51]}
47 {'name': 'SmallSubTower', 'translation': [0, 25, 0], 'extras': {'vrmlDef': 'SmallSubTower'}, 'children': [48]}
48 {'name': 'shape_20', 'mesh': 19, 'extras': {'geomType': 'Cylinder'}}
49 {'name': 'SmallSubBase', 'translation': [0, 5, 0], 'rotation': [0.9999999999991198, 0, 0, 1.3267948966775328e-06], 
'extras': {'vrmlDef': 'SmallSubBase'}, 'children': [50]}
50 {'name': 'shape_21', 'mesh': 20, 'extras': {'geomType': 'Cone'}}
51 {'name': 'SmallSubRoof', 'translation': [0, 50, 0], 'extras': {'vrmlDef': 'SmallSubRoof'}, 'children': [52]}
52 {'name': 'shape_22', 'mesh': 21, 'extras': {'geomType': 'Cone'}}
53 {'name': 'vrml_xf', 'translation': [-35.36, 20, 35.36], 'children': [54, 56, 58, 60]}
54 {'name': 'LargeSubTower', 'translation': [0, 60, 0], 'extras': {'vrmlDef': 'LargeSubTower'}, 'children': [55]}
55 {'name': 'shape_23', 'mesh': 22, 'extras': {'geomType': 'Cylinder'}}
56 {'name': 'LargeSubBase', 'translation': [0, 10, 0], 'rotation': [0.9999999999991198, 0, 0, 1.3267948966775328e-06], 
'extras': {'vrmlDef': 'LargeSubBase'}, 'children': [57]}
57 {'name': 'shape_24', 'mesh': 23, 'extras': {'geomType': 'Cone'}}
58 {'name': 'LargeSubRoof', 'translation': [0, 120, 0], 'extras': {'vrmlDef': 'LargeSubRoof'}, 'children': [59]}
59 {'name': 'shape_25', 'mesh': 24, 'extras': {'geomType': 'Cone'}}
60 {'name': 'vrml_xf', 'translation': [-7.07, 40, 7.07], 'children': [61, 63, 65]}
61 {'name': 'SmallSubTower', 'translation': [0, 25, 0], 'extras': {'vrmlDef': 'SmallSubTower'}, 'children': [62]}
62 {'name': 'shape_26', 'mesh': 25, 'extras': {'geomType': 'Cylinder'}}
63 {'name': 'SmallSubBase', 'translation': [0, 5, 0], 'rotation': [0.9999999999991198, 0, 0, 1.3267948966775328e-06], 
'extras': {'vrmlDef': 'SmallSubBase'}, 'children': [64]}
64 {'name': 'shape_27', 'mesh': 26, 'extras': {'geomType': 'Cone'}}
65 {'name': 'SmallSubRoof', 'translation': [0, 50, 0], 'extras': {'vrmlDef': 'SmallSubRoof'}, 'children': [66]}
66 {'name': 'shape_28', 'mesh': 27, 'extras': {'geomType': 'Cone'}}
67 {'name': 'vrml_xf', 'translation': [0, 20, -50], 'children': [68, 70, 72, 74]}
68 {'name': 'LargeSubTower', 'translation': [0, 60, 0], 'extras': {'vrmlDef': 'LargeSubTower'}, 'children': [69]}
69 {'name': 'shape_29', 'mesh': 28, 'extras': {'geomType': 'Cylinder'}}
70 {'name': 'LargeSubBase', 'translation': [0, 10, 0], 'rotation': [0.9999999999991198, 0, 0, 1.3267948966775328e-06], 
'extras': {'vrmlDef': 'LargeSubBase'}, 'children': [71]}
71 {'name': 'shape_30', 'mesh': 29, 'extras': {'geomType': 'Cone'}}
72 {'name': 'LargeSubRoof', 'translation': [0, 120, 0], 'extras': {'vrmlDef': 'LargeSubRoof'}, 'children': [73]}
73 {'name': 'shape_31', 'mesh': 30, 'extras': {'geomType': 'Cone'}}
74 {'name': 'vrml_xf', 'translation': [0, 40, -10], 'children': [75, 77, 79]}
75 {'name': 'SmallSubTower', 'translation': [0, 25, 0], 'extras': {'vrmlDef': 'SmallSubTower'}, 'children': [76]}
76 {'name': 'shape_32', 'mesh': 31, 'extras': {'geomType': 'Cylinder'}}
77 {'name': 'SmallSubBase', 'translation': [0, 5, 0], 'rotation': [0.9999999999991198, 0, 0, 1.3267948966775328e-06], 
'extras': {'vrmlDef': 'SmallSubBase'}, 'children': [78]}
78 {'name': 'shape_33', 'mesh': 32, 'extras': {'geomType': 'Cone'}}
79 {'name': 'SmallSubRoof', 'translation': [0, 50, 0], 'extras': {'vrmlDef': 'SmallSubRoof'}, 'children': [80]}
80 {'name': 'shape_34', 'mesh': 33, 'extras': {'geomType': 'Cone'}}
0 vrml_mesh_0 1 0 24 [-1000, -0.004999999888241291, -1000] [1000, 0.004999999888241291, 1000]
1 vrml_mesh_1 1 1 76 [-50, -20, -50] [50, 20, 50]
2 vrml_mesh_2 1 1 24 [-15, -10, -3] [15, 10, 3]
3 vrml_mesh_3 1 2 24 [-5, -5, -0.25] [5, 5, 0.25]
4 vrml_mesh_4 1 1 50 [-5, -15, -5] [5, 15, 5]
5 vrml_mesh_5 1 3 76 [-8, -10, -8] [8, 10, 8]
6 vrml_mesh_6 1 1 50 [-5, -15, -5] [5, 15, 5]
7 vrml_mesh_7 1 3 76 [-8, -10, -8] [8, 10, 8]
8 vrml_mesh_8 1 1 76 [-25, -30, -25] [25, 30, 25]
9 vrml_mesh_9 1 1 50 [-15, -40, -15] [15, 40, 15]
10 MainRoofCone 1 3 76 [-23, -30, -23] [23, 30, 23]
11 vrml_mesh_10 1 1 50 [-15, -50, -15] [15, 50, 15]
12 MainRoofCone 1 3 76 [-23, -30, -23] [23, 30, 23]
13 vrml_mesh_11 1 1 50 [-5, -15, -5] [5, 15, 5]
14 vrml_mesh_12 1 1 50 [-5, -5, -5] [5, 5, 5]
15 vrml_mesh_13 1 3 76 [-8, -10, -8] [8, 10, 8]
16 vrml_mesh_14 1 1 50 [-10, -40, -10] [10, 40, 10]
17 vrml_mesh_15 1 1 50 [-10, -10, -10] [10, 10, 10]
18 vrml_mesh_16 1 3 76 [-15, -20, -15] [15, 20, 15]
19 vrml_mesh_17 1 1 50 [-5, -15, -5] [5, 15, 5]
20 vrml_mesh_18 1 1 50 [-5, -5, -5] [5, 5, 5]
21 vrml_mesh_19 1 3 76 [-8, -10, -8] [8, 10, 8]
22 vrml_mesh_20 1 1 50 [-10, -40, -10] [10, 40, 10]
23 vrml_mesh_21 1 1 50 [-10, -10, -10] [10, 10, 10]
24 vrml_mesh_22 1 3 76 [-15, -20, -15] [15, 20, 15]
25 vrml_mesh_23 1 1 50 [-5, -15, -5] [5, 15, 5]
26 vrml_mesh_24 1 1 50 [-5, -5, -5] [5, 5, 5]
27 vrml_mesh_25 1 3 76 [-8, -10, -8] [8, 10, 8]
28 vrml_mesh_26 1 1 50 [-10, -40, -10] [10, 40, 10]
29 vrml_mesh_27 1 1 50 [-10, -10, -10] [10, 10, 10]
30 vrml_mesh_28 1 3 76 [-15, -20, -15] [15, 20, 15]
31 vrml_mesh_29 1 1 50 [-5, -15, -5] [5, 15, 5]
32 vrml_mesh_30 1 1 50 [-5, -5, -5] [5, 5, 5]
33 vrml_mesh_31 1 3 76 [-8, -10, -8] [8, 10, 8]
0 vrml_mat_0 {'baseColorFactor': [0, 0, 0, 1], 'metallicFactor': 0, 'roughnessFactor': 0.82}
1 vrml_mat_1 {'baseColorFactor': [1, 1, 1, 1], 'metallicFactor': 0, 'roughnessFactor': 0.82}
2 vrml_mat_3 {'baseColorFactor': [0.4, 0.1, 0, 1], 'metallicFactor': 0, 'roughnessFactor': 0.82}
3 vrml_mat_5 {'baseColorFactor': [1, 0, 0, 1], 'metallicFactor': 0, 'roughnessFactor': 0.82}

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
import json,struct,math,collections
buf=open('exhibits/castle/original/scene.glb','rb').read()
l=struct.unpack_from('<I',buf,12)[0]
g=json.loads(buf[20:20+l])
ns=g['nodes']; ms=g['meshes']; ac=g['accessors']; bv=g['bufferViews']
def pos(i):
 a=ac[ms[i]['primitives'][0]['attributes']['POSITION']]
 b=bv[a['bufferView']]
 return [struct.unpack_from('<3f',buf,28+l+b.get('byteOffset',0)+a.get('byteOffset',0)+j*b.get('byteStride',12)) for j 
in range(a['count'])]
print(collections.Counter(n.get('extras',{}).get('geomType') for n in ns if 'mesh' in n))
for i in [1,4,5,8,10,14]:
 print(i,sorted(set((round(x,3),round(z,3)) for x,y,z in pos(i) if y<0 and (x or 
z)))[:8],len(set((round(x,3),round(z,3)) for x,y,z in pos(i) if y<0 and (x or z))))
def visit(k,c=(0,0,0)):
 n=ns[k];c=tuple(round(x+y,6) for x,y in zip(c,n.get('translation',(0,0,0))))
 if 'mesh' in n:
  i=n['mesh'];p=pos(i);print(i,n['extras']['geomType'],c,tuple(round(q+c[1],3) for q in [min(y for x,y,z in p),max(y 
for x,y,z in p)]))
 for j in n.get('children',[]):visit(j,c)
for j in g['scenes'][0]['nodes']:visit(j)
'@ | python -B -" in D:\zippieland
 succeeded in 173ms:
Counter({'Cone': 18, 'Cylinder': 13, 'Box': 3})
1 [(-50.0, 0.0), (-48.296, -12.941), (-48.296, 12.941), (-43.301, -25.0), (-43.301, 25.0), (-35.355, -35.355), 
(-35.355, 35.355), (-25.0, -43.301)] 24
4 [(-5.0, 0.0), (-4.83, -1.294), (-4.83, 1.294), (-4.33, -2.5), (-4.33, 2.5), (-3.536, -3.536), (-3.536, 3.536), 
(-2.5, -4.33)] 24
5 [(-8.0, 0.0), (-7.727, -2.071), (-7.727, 2.071), (-6.928, -4.0), (-6.928, 4.0), (-5.657, -5.657), (-5.657, 5.657), 
(-4.0, -6.928)] 24
8 [(-25.0, 0.0), (-24.148, -6.47), (-24.148, 6.47), (-21.651, -12.5), (-21.651, 12.5), (-17.678, -17.678), (-17.678, 
17.678), (-12.5, -21.651)] 24
10 [(-23.0, 0.0), (-22.216, -5.953), (-22.216, 5.953), (-19.919, -11.5), (-19.919, 11.5), (-16.263, -16.263), 
(-16.263, 16.263), (-11.5, -19.919)] 24
14 [(-5.0, 0.0), (-4.83, -1.294), (-4.83, 1.294), (-4.33, -2.5), (-4.33, 2.5), (-3.536, -3.536), (-3.536, 3.536), 
(-2.5, -4.33)] 24
0 Box (0, -1.6, 0) (-1.605, -1.595)
1 Cylinder (0, 18.4, -200) (-1.6, 38.4)
2 Box (0, 8.4, -148) (-1.6, 18.4)
3 Box (0, 3.4, -145) (-1.6, 8.4)
4 Cylinder (-15, 13.4, -145) (-1.6, 28.4)
5 Cone (-15, 38.4, -145) (28.4, 48.4)
6 Cylinder (15, 13.4, -145) (-1.6, 28.4)
7 Cone (15, 38.4, -145) (28.4, 48.4)
8 Cylinder (-15, 68.4, -205) (38.4, 98.4)
9 Cylinder (-15, 138.4, -205) (98.4, 178.4)
10 Cone (-15, 208.4, -205) (178.4, 238.4)
11 Cylinder (20, 88.4, -185) (38.4, 138.4)
12 Cone (20, 168.4, -185) (138.4, 198.4)
13 Cylinder (20, 93.4, -170) (78.4, 108.4)
14 Cone (20, 73.4, -170) (68.4, 78.4)
15 Cone (20, 118.4, -170) (108.4, 128.4)
16 Cylinder (50, 78.4, -200) (38.4, 118.4)
17 Cone (50, 28.4, -200) (18.4, 38.4)
18 Cone (50, 138.4, -200) (118.4, 158.4)
19 Cylinder (60, 83.4, -200) (68.4, 98.4)
20 Cone (60, 63.4, -200) (58.4, 68.4)
21 Cone (60, 108.4, -200) (98.4, 118.4)
22 Cylinder (-35.36, 78.4, -164.64) (38.4, 118.4)
23 Cone (-35.36, 28.4, -164.64) (18.4, 38.4)
24 Cone (-35.36, 138.4, -164.64) (118.4, 158.4)
25 Cylinder (-42.43, 83.4, -157.57) (68.4, 98.4)
26 Cone (-42.43, 63.4, -157.57) (58.4, 68.4)
27 Cone (-42.43, 108.4, -157.57) (98.4, 118.4)
28 Cylinder (0, 78.4, -250) (38.4, 118.4)
29 Cone (0, 28.4, -250) (18.4, 38.4)
30 Cone (0, 138.4, -250) (118.4, 158.4)
31 Cylinder (0, 83.4, -260) (68.4, 98.4)
32 Cone (0, 63.4, -260) (58.4, 68.4)
33 Cone (0, 108.4, -260) (98.4, 118.4)

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function matchlines($file,$pattern) 
{Select-String -Path $file -Pattern $pattern | ForEach-Object {"$($_.LineNumber) $($_.Line)"}};function 
lines($file,$start,$end) {$i=$start;Get-Content $file | Select-Object -Skip ($start-1) -First ($end-$start+1) | 
ForEach-Object {"$i $_"; $i++}};$b="player/src/visuals/edition-binder.js";$m="player/src/main.js";$f="player/src/visual
s/first-touch.js";$q="tools/qa/capture_screenshots.py";lines $b 180 247; lines $b 752 801;lines $b 1297 1395;lines $m 
405 430; lines $m 1562 1658; lines $f 670 690; lines $f 1085 1103;lines $q 711 741; lines $q 1010 1024' in 
D:\zippieland
 succeeded in 246ms:
180     });
181   }
182 
183   // 1997 Fairy-tale Castle: limestone masonry, crimson slate spires, lush meadow ground (same geometry!)
184   if (exhibitId === 'castle') {
185     const col = origMat?.color ? origMat.color.clone() : new THREE.Color('#cccccc');
186     const isRoof = col.r > 0.65 && col.g < 0.25 && col.b < 0.25;
187     const isGrass = (origMat?.emissive && origMat.emissive.g > 0.05) || (col.r < 0.05 && col.g < 0.05 && col.b < 
0.05);
188     const isDoor = col.r > 0.25 && col.g < 0.2 && col.b < 0.1 && !isRoof && !isGrass;
189     if (isGrass) {
190       const gMap = pbrLib.sand.map ? pbrLib.sand.map.clone() : null;
191       if (gMap) {
192         gMap.wrapS = gMap.wrapT = THREE.RepeatWrapping;
193         gMap.repeat.set(95, 95);
194         gMap.needsUpdate = true;
195       }
196       const gNorm = pbrLib.sand.normalMap ? pbrLib.sand.normalMap.clone() : null;
197       if (gNorm) {
198         gNorm.wrapS = gNorm.wrapT = THREE.RepeatWrapping;
199         gNorm.repeat.set(95, 95);
200         gNorm.needsUpdate = true;
201       }
202       return new THREE.MeshStandardMaterial({
203         color: new THREE.Color('#4d823b'),
204         map: gMap,
205         normalMap: gNorm,
206         normalScale: new THREE.Vector2(0.45, 0.45),
207         roughness: 0.94,
208         metalness: 0.0,
209         envMap,
210         side: THREE.DoubleSide,
211         clippingPlanes: [clipPlane],
212       });
213     }
214     return new THREE.MeshStandardMaterial({
215       color: isRoof ? new THREE.Color('#b83227') : isDoor ? new THREE.Color('#5a321b') : new 
THREE.Color('#ece5d8'),
216       normalMap: isRoof ? pbrLib.metal.normalMap : pbrLib.basalt.normalMap,
217       normalScale: new THREE.Vector2(isRoof ? 0.22 : 0.38, isRoof ? 0.22 : 0.38),
218       roughness: isRoof ? 0.42 : isDoor ? 0.72 : 0.64,
219       metalness: isRoof ? 0.15 : 0.04,
220       envMap,
221       side: THREE.DoubleSide,
222       clippingPlanes: [clipPlane],
223     });
224   }
225 
226   // 1997 The Stairway (2nd Hub): crisp marble stairs, warm paneled portals, polygonOffset floor shadows!
227   if (exhibitId === 'stairway') {
228     const isShadow = origMat?.transparent || (origMat?.opacity !== undefined && origMat.opacity < 0.95);
229     if (isShadow) {
230       return new THREE.MeshBasicMaterial({
231         color: new THREE.Color('#090c18'),
232         transparent: true,
233         opacity: 0.36,
234         depthWrite: false,
235         polygonOffset: true,
236         polygonOffsetFactor: -2,
237         polygonOffsetUnits: -2,
238         side: THREE.DoubleSide,
239         clippingPlanes: [clipPlane],
240       });
241     }
242     const isDoor = origMat?.userData?.role === 'stairway_door';
243     return new THREE.MeshStandardMaterial({
244       map: origMat?.map || null,
245       color: origMat?.color ? origMat.color.clone() : new THREE.Color('#e6e2dc'),
246       emissive: isDoor ? new THREE.Color('#3b1f5e') : new THREE.Color('#000000'),
247       emissiveIntensity: isDoor ? 0.38 : 0.0,
752     grass.position.y = -0.35;
753     grass.receiveShadow = true;
754     enhancedExtrasGroup.add(grass);
755   } else if (exhibitId === 'ogre_gallery' || exhibitId === 'castle') {
756     const gardenSky = createDaylightSkyDome(enhancedClipPlane, 'golden');
757     fxRefs.skyDomeMat = gardenSky.material;
758     fxRefs.animatedShaderMats.push(gardenSky.material);
759     enhancedExtrasGroup.add(gardenSky.mesh);
760     if (exhibitId === 'castle') {
761       // Soft radial contact shadow decals grounding the citadel & entryway towers (Astra Sprint C Rank #1 fix!)
762       const c = document.createElement('canvas');
763       c.width = c.height = 128;
764       const gctx = c.getContext('2d');
765       const gr = gctx.createRadialGradient(64, 64, 14, 64, 64, 62);
766       gr.addColorStop(0.0, 'rgba(18, 22, 12, 0.62)');
767       gr.addColorStop(0.65, 'rgba(18, 22, 12, 0.30)');
768       gr.addColorStop(1.0, 'rgba(18, 22, 12, 0.0)');
769       gctx.fillStyle = gr;
770       gctx.fillRect(0, 0, 128, 128);
771       const sTex = new THREE.CanvasTexture(c);
772       const makeShadow = (x, z, r) => {
773         const dm = new THREE.Mesh(
774           new THREE.CircleGeometry(r, 48),
775           new THREE.MeshBasicMaterial({
776             map: sTex,
777             transparent: true,
778             depthWrite: false,
779             polygonOffset: true,
780             polygonOffsetFactor: -1,
781             polygonOffsetUnits: -1,
782             clippingPlanes: [enhancedClipPlane],
783           })
784         );
785         dm.rotation.x = -Math.PI / 2;
786         dm.position.set(x, -1.52, z);
787         enhancedExtrasGroup.add(dm);
788       };
789       makeShadow(0, -200, 74);
790       makeShadow(0, -148, 28);
791       makeShadow(50, -200, 24);
792       makeShadow(-35, -165, 24);
793       // Warm amber entrance glow illuminating existing VRML doorway at night/aurora (zero new geometry!)
794       const doorGlow = new THREE.PointLight('#ffaa44', 0.0, 62, 1.35);
795       doorGlow.position.set(0, 4.5, -143.5);
796       enhancedExtrasGroup.add(doorGlow);
797       fxRefs.castleDoorGlow = doorGlow;
798     }
799   } else if (exhibitId === 'temple') {
800     // Restrained soft additive cyan halo behind the levitating Orb & astrolabe rings (Enhanced-Lite only!)
801     const hc = document.createElement('canvas');
1297   return {
1298     exhibitId,
1299     manifest,
1300     sceneData,
1301     credits,
1302     envMap,
1303     originalRoot,
1304     originalExtrasGroup,
1305     enhancedRoot,
1306     enhancedExtrasGroup,
1307     xrayRoot,
1308     origNodes,
1309     enhNodes,
1310     xrayNodes,
1311     origDefs,
1312     enhDefs,
1313     xrayDefs,
1314     origReps,
1315     enhReps,
1316     xrayReps,
1317     fxRefs,
1318     totalSceneTris: Math.round(totalSceneTris),
1319     totalSceneVerts,
1320     boundNodeCount: origNodes.size,
1321     boundRepGroupCount: origReps.size,
1322     originalClipPlane,
1323     enhancedClipPlane,
1324     uwUniforms,
1325     skyDome,
1326     lightShafts,
1327     microBubbles,
1328     applyRepVisibility(pId, activeOrd) {
1329       applyRepVisibility(origReps, pId, activeOrd);
1330       applyRepVisibility(enhReps, pId, activeOrd);
1331       applyRepVisibility(xrayReps, pId, activeOrd);
1332     },
1333     setXRay(enabled) {
1334       xrayRoot.visible = Boolean(enabled);
1335     },
1336     setOriginalStencilMode(enabled) {
1337       const on = Boolean(enabled);
1338       const apply = (root) => {
1339         root.traverse((obj) => {
1340           if (!obj.isMesh || !obj.material) return;
1341           const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
1342           for (const m of mats) {
1343             m.stencilWrite = on;
1344             m.stencilRef = 1;
1345             m.stencilFunc = on ? THREE.EqualStencilFunc : THREE.AlwaysStencilFunc;
1346             m.stencilWriteMask = 0x00;
1347             m.stencilZPass = THREE.KeepStencilOp;
1348             m.stencilFail = THREE.KeepStencilOp;
1349             m.stencilZFail = THREE.KeepStencilOp;
1350           }
1351         });
1352       };
1353       apply(originalRoot);
1354       apply(originalExtrasGroup);
1355     },
1356     setEditionMode(mode, splitActive) {
1357       if (splitActive) {
1358         originalRoot.visible = true;
1359         originalExtrasGroup.visible = true;
1360         enhancedRoot.visible = true;
1361         enhancedExtrasGroup.visible = true;
1362         renderer.localClippingEnabled = true;
1363         setGroupClipping(originalRoot, originalClipPlane);
1364         setGroupClipping(originalExtrasGroup, originalClipPlane);
1365         setGroupClipping(enhancedRoot, enhancedClipPlane);
1366         setGroupClipping(enhancedExtrasGroup, enhancedClipPlane);
1367       } else if (mode === 'original') {
1368         originalRoot.visible = true;
1369         originalExtrasGroup.visible = true;
1370         enhancedRoot.visible = false;
1371         enhancedExtrasGroup.visible = false;
1372         renderer.localClippingEnabled = false;
1373         setGroupClipping(originalRoot, null);
1374         setGroupClipping(originalExtrasGroup, null);
1375       } else {
1376         originalRoot.visible = false;
1377         originalExtrasGroup.visible = false;
1378         enhancedRoot.visible = true;
1379         enhancedExtrasGroup.visible = true;
1380         renderer.localClippingEnabled = false;
1381         setGroupClipping(enhancedRoot, null);
1382         setGroupClipping(enhancedExtrasGroup, null);
1383       }
1384     },
1385     updateSplitPlanes(camera, splitRatio) {
1386       const ndcX = splitRatio * 2 - 1;
1387       const origin = camera.position.clone();
1388       const targetPt = new THREE.Vector3(ndcX, 0, 0.5).unproject(camera);
1389       const dir = targetPt.sub(origin).normalize();
1390       const camUp = new THREE.Vector3(0, 1, 0).applyQuaternion(camera.quaternion);
1391       const right = new THREE.Vector3().crossVectors(dir, camUp).normalize();
1392       enhancedClipPlane.setFromNormalAndCoplanarPoint(right, origin);
1393       originalClipPlane.setFromNormalAndCoplanarPoint(right.clone().negate(), origin);
1394     },
1395     updateFx(dt, time) {
405 
406 const firstTouch = new FirstTouchController({
407   spatialAudio,
408   hud,
409   onStateChange: () => syncFirstTouchBtn(),
410 });
411 
412 function isFirstTouchEligible() {
413   return (
414     state.mode === 'exhibit' &&
415     state.exhibitId === 'hand' &&
416     state.edition === 'enhanced' &&
417     !state.splitActive &&
418     !state.timeLensActive &&
419     !state.xrayActive &&
420     Boolean(state.bound)
421   );
422 }
423 
424 function syncFirstTouchBtn() {
425   const btn = document.getElementById('btn-first-touch');
426   if (!btn) return;
427   btn.disabled = !isFirstTouchEligible();
428   btn.classList.toggle('active', firstTouch.isActive());
429 }
430 
1562 const CASTLE_MOODS = [
1563   {
1564     name: 'Golden Sunset',
1565     zenith: '#1a3562', horizon: '#f2a46c', ground: '#2a2232',
1566     fog: '#c98658', fogDensity: 0.0012,
1567     sun: '#ffe0b2', sunInt: 2.4,
1568     hemiSky: '#ffd8aa', hemiGround: '#385432', hemiInt: 1.35,
1569     rim: '#7cc4ff', rimInt: 0.85, grazingInt: 0.0, doorGlow: 0.0,
1570     aurora: 0.0, stars: 0.0,
1571     sunColor: '#fff8e6', sunSize: 0.996, sunDiscInt: 1.4, haloInt: 0.42, haloColor: '#ffe0a6',
1572     bell: 440,
1573   },
1574   {
1575     name: 'Moonlit Blue',
1576     zenith: '#050b24', horizon: '#1f3e78', ground: '#0a1428',
1577     fog: '#142a52', fogDensity: 0.0022,
1578     sun: '#a8d0ff', sunInt: 1.45,
1579     hemiSky: '#4e78bc', hemiGround: '#0e1b2c', hemiInt: 1.0,
1580     rim: '#38bdf8', rimInt: 0.95, grazingInt: 0.75, doorGlow: 26.0,
1581     aurora: 0.0, stars: 0.85,
1582     sunColor: '#dceeff', sunSize: 0.9982, sunDiscInt: 0.72, haloInt: 0.24, haloColor: '#7eb6ff',
1583     bell: 523.25,
1584   },
1585   {
1586     name: 'Electric Aurora',
1587     zenith: '#050A21', horizon: '#133548', ground: '#06121c',
1588     fog: '#0f2b3c', fogDensity: 0.0036,
1589     sun: '#c8e0f8', sunInt: 1.55,
1590     hemiSky: '#3b5d85', hemiGround: '#0c1d22', hemiInt: 0.95,
1591     rim: '#e058c8', rimInt: 1.15, grazingInt: 0.95, doorGlow: 34.0,
1592     aurora: 1.0, stars: 1.0,
1593     sunColor: '#d8ecff', sunSize: 0.9990, sunDiscInt: 0.85, haloInt: 0.22, haloColor: '#6ad8ff',
1594     bell: 659.25,
1595   },
1596   {
1597     name: 'Crystal Dawn',
1598     zenith: '#2c5ca8', horizon: '#ffc4df', ground: '#2e4838',
1599     fog: '#d8a8c0', fogDensity: 0.0014,
1600     sun: '#fff4e0', sunInt: 2.25,
1601     hemiSky: '#ffd4ec', hemiGround: '#324a38', hemiInt: 1.3,
1602     rim: '#88e0ff', rimInt: 0.9, grazingInt: 0.0, doorGlow: 0.0,
1603     aurora: 0.0, stars: 0.0,
1604     sunColor: '#fff6ea', sunSize: 0.9962, sunDiscInt: 1.3, haloInt: 0.40, haloColor: '#ffd4ec',
1605     bell: 783.99,
1606   },
1607 ];
1608 
1609 function applyCastleMood(idx) {
1610   state.castleMoodIdx = ((idx % CASTLE_MOODS.length) + CASTLE_MOODS.length) % CASTLE_MOODS.length;
1611   const m = CASTLE_MOODS[state.castleMoodIdx];
1612   const mat = state.bound?.fxRefs?.skyDomeMat;
1613   if (mat?.uniforms) {
1614     mat.uniforms.uZenith.value.set(m.zenith);
1615     mat.uniforms.uHorizon.value.set(m.horizon);
1616     mat.uniforms.uGround.value.set(m.ground);
1617     mat.uniforms.uAuroraStrength.value = m.aurora;
1618     mat.uniforms.uStarStrength.value = m.stars;
1619     mat.uniforms.uSunColor.value.set(m.sunColor);
1620     mat.uniforms.uSunSize.value = m.sunSize;
1621     mat.uniforms.uSunIntensity.value = m.sunDiscInt;
1622     mat.uniforms.uHaloIntensity.value = m.haloInt;
1623     mat.uniforms.uHaloColor.value.set(m.haloColor);
1624   }
1625   if (state.castleLights?.sun) {
1626     state.castleLights.sun.color.set(m.sun);
1627     state.castleLights.sun.intensity = m.sunInt;
1628   }
1629   if (state.castleLights?.hemi) {
1630     state.castleLights.hemi.color.set(m.hemiSky);
1631     state.castleLights.hemi.groundColor.set(m.hemiGround);
1632     state.castleLights.hemi.intensity = m.hemiInt;
1633   }
1634   if (state.castleLights?.rim) {
1635     state.castleLights.rim.color.set(m.rim);
1636     state.castleLights.rim.intensity = m.rimInt;
1637   }
1638   if (state.castleLights?.grazing) {
1639     state.castleLights.grazing.intensity = m.grazingInt ?? 0;
1640   }
1641   if (state.bound?.fxRefs?.castleDoorGlow) {
1642     state.bound.fxRefs.castleDoorGlow.intensity = m.doorGlow ?? 0;
1643   }
1644   if (scene.fog) {
1645     scene.fog.color.set(m.fog);
1646     scene.fog.density = m.fogDensity;
1647   }
1648   if (state.edition === 'enhanced' || state.splitActive) {
1649     scene.background = new THREE.Color(m.fog);
1650   }
1651   const btn = document.getElementById('btn-castle-sky');
1652   if (btn) btn.textContent = `Sky: ${m.name}`;
1653   spatialAudio.playChime(m.bell, [0, 40, -180], 0.55);
1654   hud.showToast(`Castle Sky: ${m.name}`);
1655 }
1656 
1657 function cycleCastleMood() {
1658   applyCastleMood(state.castleMoodIdx + 1);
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
1085 
1086       for (let i = 0; i < this.arcLines.length; i++) {
1087         const al = this.arcLines[i];
1088         const pA = this.landmarks[i].line.position;
1089         const pB = this.landmarks[(i + 1) % this.landmarks.length].line.position;
1090         const attr = al.geometry.getAttribute('position');
1091         for (let k = 0; k <= 12; k++) {
1092           const u = k / 12;
1093           const x = THREE.MathUtils.lerp(pA.x, pB.x, u);
1094           const y = THREE.MathUtils.lerp(pA.y, pB.y, u) + Math.sin(u * Math.PI) * 0.045;
1095           const z = THREE.MathUtils.lerp(pA.z, pB.z, u) + Math.sin(u * Math.PI) * 0.02;
1096           attr.setXYZ(k, x, y, z);
1097         }
1098         attr.needsUpdate = true;
1099         al.computeLineDistances();
1100         this.arcMats[i].opacity = arcAlpha;
1101       }
1102     }
1103 
711             # Re-enter hand for animated Wave 20 FPS isolation test (40C!) + 10-cycle stress test
712             page.evaluate("async () => { await window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', 
viewpoint: 0 }); }")
713             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'hand'")
714             page.evaluate("() => { window.__ZIPPIELAND__.setHandPose('wave'); for (let i = 0; i < 12; i++) 
window.__ZIPPIELAND__.stepSim(0.05); }")
715             wave_base = page.evaluate("() => window.__ZIPPIELAND__.getHandIsolationSnapshot()")
716             page.evaluate("async () => { await window.__ZIPPIELAND__.enterExhibit('hand', { edition: 'enhanced', 
viewpoint: 0 }); window.__ZIPPIELAND__.setHandPose('wave'); window.__ZIPPIELAND__.triggerFirstTouch(); for (let i = 0; 
i < 12; i++) window.__ZIPPIELAND__.stepSim(0.05); }")
717             wave_ft = page.evaluate("() => window.__ZIPPIELAND__.getHandIsolationSnapshot()")
718             ft_wave_orig_diff = _max_quat_diff(wave_base["orig"], wave_ft["orig"])
719             ft_wave_xray_diff = _max_quat_diff(wave_base["xray"], wave_ft["xray"])
720             page.evaluate("() => window.__ZIPPIELAND__.cancelFirstTouch()")
721 
722             # 10-cycle mixed completion/cancel stress test + memory check
723             wait_frames(page, 2)
724             ft_mem_stress_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
725             page.evaluate("""() => {
726                 for (let c = 0; c < 10; c++) {
727                     window.__ZIPPIELAND__.triggerFirstTouch();
728                     if (c % 2 === 0) window.__ZIPPIELAND__.stepSim(11.35);
729                     else { window.__ZIPPIELAND__.stepSim(3.5); window.__ZIPPIELAND__.cancelFirstTouch(); }
730                 }
731             }""")
732             wait_frames(page, 2)
733             ft_stress = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
734             ft_mem_stress_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
735             page.evaluate("() => window.__ZIPPIELAND__.setQaManualClock(false)")
736 
737             ft_orig_max_diff = _max_quat_diff(ft_iso_before["orig"], ft_12b_iso["orig"])
738             ft_xray_max_diff = _max_quat_diff(ft_iso_before["xray"], ft_12b_iso["xray"])
739             ft_enh_restore_diff = _max_quat_diff(ft_iso_before["enh"], ft_iso_after["enh"])
740 
741             expected_lm_ids = ['whale','monolith','prism','stairway','keyboard','castle']
1010             )
1011 
1012             # 14. 1997 Fairy-tale Castle (castle.wrl, David R. Nadeau �?" golden hour!)
1013             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('castle', { edition: 'enhanced', viewpoint: 0 
})")
1014             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'castle'")
1015             wait_frames(page, 10)
1016             page.screenshot(path=str(OUT_DIR / "14_castle_1997.png"))
1017             print("Captured 14_castle_1997.png")
1018 
1019             # 15. 1997 Temple of the Orb (temple.wrl �?" Resonance Ritual + Orb Keeper stamp!)
1020             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('temple', { edition: 'enhanced', viewpoint: 0 
})")
1021             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'temple'")
1022             ritual = page.evaluate("() => window.__ZIPPIELAND__.chargeTempleRitual(1.5)")
1023             page.evaluate("() => { window.__ZIPPIELAND__.stepSim(4.2); }")
1024             wait_frames(page, 10)

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function matchlines($file,$pattern) 
{Select-String -Path $file -Pattern $pattern | ForEach-Object {"$($_.LineNumber) $($_.Line)"}};function 
lines($file,$start,$end) {$i=$start;Get-Content $file | Select-Object -Skip ($start-1) -First ($end-$start+1) | 
ForEach-Object {"$i $_"; $i++}};$b="player/src/visuals/edition-binder.js";$m="player/src/main.js";$f="player/src/visual
s/first-touch.js";$q="tools/qa/capture_screenshots.py";matchlines $m '"'stepSim|qaManualClock|updateFx|function 
.*X[Rr]|case .g.|[Gg]amepad|key === .g.|code === .KeyG|action\\b|unloadExhibit|TimeLens\\(|setX[Rr]ay|setEdition|dispos
eBound|enhancedExtrasGroup|setViewpoint|PerspectiveCamera|fov';matchlines 'player/index.html' 
'dock|toolbar|enter-vr|btn-vr|btn-lens|hud-|actions'; matchlines "'$q '"'viewport|wait_frames\\(page, 
n|scrollWidth|1440|rendererMemory|OUT_DIR =';Get-ChildItem player/src -Recurse -Include *.css,*hud* | Select-Object 
FullName; Get-ChildItem exhibits/castle -Recurse |Select-Object FullName; Get-ChildItem qa_screenshots -Filter 
'*castle*'|Select-Object Name,Length; Get-ChildItem exhibits -Name" in D:\zippieland
 succeeded in 250ms:
40 const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.08, 1200);
162   qaManualClock: false,
377   onSetEdition: (ed) => setEdition(ed, false),
378   onToggleSplit: () => setEdition(state.edition, !state.splitActive),
385   onToggleXRay: () => setXRay(!state.xrayActive),
398   onToggleTimeLens: () => setTimeLens(!state.timeLensActive),
399   onToggleEdition: () => setEdition(state.edition === 'original' ? 'enhanced' : 'original', false),
400   onToggleSplit: () => setEdition(state.edition, !state.splitActive),
402   onExhibitAction: () => triggerPrimaryExhibitAction(),
403   onRaySelect: (rc) => handleRayInteraction(rc, 'click'),
445 function stepHandSimulation(dt, xrFrame = null) {
792 function setXRay(enabled) {
801   if (state.bound) state.bound.setXRay(state.xrayActive);
821 function setEdition(mode, splitActive = false) {
859   state.bound.setEditionMode(state.edition, state.splitActive);
1248   exhibitStage.add(bound.enhancedExtrasGroup);
1251   bound.setXRay(state.xrayActive);
1512     onClick: () => setTimeLens(!state.timeLensActive),
1519   bound.setEditionMode(state.edition, state.splitActive);
1523   if (state.xrayActive) setXRay(true);
1748   bound.enhancedExtrasGroup.add(bubbles);
1773   bound.enhancedExtrasGroup.add(banner);
1930   bound.enhancedExtrasGroup.add(root);
2016   // Per-slab optical reaction elements + return filaments converging to prism (0.7, 5.5, 1)!
2597   bound.enhancedExtrasGroup.add(root);
2994   bound.enhancedExtrasGroup.add(root);
3347   state.bound.enhancedExtrasGroup.add(root);
3719   bound.enhancedExtrasGroup.add(root);
4277   bound.enhancedExtrasGroup.add(rg);
4308   bound.enhancedExtrasGroup.add(pg);
4342   bound.enhancedExtrasGroup.add(banner);
4585   bound.enhancedExtrasGroup.add(fg);
4666   bound.enhancedExtrasGroup.add(banner);
4955   bound.enhancedExtrasGroup.add(ringMesh);
4979   bound.enhancedExtrasGroup.add(trailPoints);
5013   bound.enhancedExtrasGroup.add(banner);
5056   if (state.timeLensActive) setTimeLens(false);
5057   if (state.splitActive) setEdition('enhanced', false);
5094   const halfH = dist * Math.tan(THREE.MathUtils.degToRad(camera.fov * 0.5));
5264     bound.enhancedExtrasGroup.add(ring);
5270   bound.enhancedExtrasGroup.add(aisleLight);
5331   bound.enhancedExtrasGroup.add(banner);
5581 function triggerPrimaryExhibitAction() {
5718 function setTimeLens(active) {
5734   state.bound?.setEditionMode(state.edition, state.splitActive);
5959     if (dU) dU.uFadeFraction.value = 1.0 - m.opacity;
6006 function handleRayInteraction(rc, phase = 'click') {
6020         state.hub.playCuratorAction?.('wave');
6205   if (state.exhibitId === 'keyboard') handleRayInteraction(raycaster, 'down');
6213     handleRayInteraction(raycaster, 'up');
6215     handleRayInteraction(raycaster, 'click');
6281       setEdition(state.edition === 'original' ? 'enhanced' : 'original', false);
6284     if (state.mode === 'exhibit') setEdition(state.edition, !state.splitActive);
6286     if (state.mode === 'exhibit') setXRay(!state.xrayActive);
6288     if (state.mode === 'exhibit') setTimeLens(!state.timeLensActive);
6381   const dt = state.qaManualClock ? 0 : Math.min(0.05, (now - lastTime) / 1000);
6577     state.bound.updateFx(dt, state.simTime);
6614       state.bound.enhancedExtrasGroup.visible = false;
6627       state.bound.enhancedExtrasGroup.visible = true;
6644       state.bound.enhancedExtrasGroup.visible = false;
6654       state.bound.enhancedExtrasGroup.visible = true;
6680     state.bound.enhancedExtrasGroup.visible = true;
6698     state.bound.enhancedExtrasGroup.visible = false;
6706     state.bound.setEditionMode(state.edition, state.splitActive);
6759     state.bound.enhancedExtrasGroup.visible = false;
6774     state.bound.enhancedExtrasGroup.visible = true;
6796     state.bound.setEditionMode(state.edition, state.splitActive);
6828   setEdition: (ed, split) => setEdition(ed, split),
6839   stepSim: (sec) => {
6875       state.bound?.updateFx(d, state.simTime);
6923   setXRay: (v) => setXRay(v),
6925   setQaManualClock: (on) => {
6926     state.qaManualClock = Boolean(on);
7121   playCuratorAction: (name) => state.hub?.playCuratorAction?.(name) ?? false,
7292     setTimeLens(active);
25       <!-- Subtle HUD-free Photo Mode restore indicator -->
36       <header id="hud-header">
48       <div id="hud-top-right">
49         <button id="btn-inspector" class="hud-chip" title="Toggle Provenance & Live VM Telemetry">
71         <div class="kbd-hud-meta">
78       <!-- Bottom Control Dock -->
79       <nav id="hud-dock">
80         <div class="dock-group">
81           <button id="btn-hub" class="dock-btn active" title="Return to Festival Hub (H)">Hub</button>
84         <div id="edition-controls" class="dock-group hidden">
85           <button id="btn-original" class="dock-btn" data-edition="original" title="1990s Source-Faithful 
(E)">Original</button>
86           <button id="btn-enhanced" class="dock-btn" data-edition="enhanced" title="Procedural PBR / Lighting / 
Shader Preview - Same Source Geometry (E)">Enhanced-Lite</button>
87           <button id="btn-split" class="dock-btn" title="Archaeologist's Split-View Clip-Plane Lens (L)">Split 
Lens</button>
91         <div id="viewpoint-controls" class="dock-group hidden"></div>
93         <div id="exhibit-action-controls" class="dock-group hidden"></div>
95         <div id="archaeology-controls" class="dock-group hidden">
96           <button id="btn-xray" class="dock-btn" title="X-Ray Polygon Archaeology Wireframe (X)">X-Ray</button>
97           <button id="btn-crt" class="dock-btn" title="1995 VGA CRT Scanline Lens (V)">CRT</button>
100         <div class="dock-group">
101           <button id="btn-audio" class="dock-btn" title="Toggle Audio (M)">Audio Off</button>
102           <button id="btn-vr" class="dock-btn dock-btn-vr" title="Enter WebXR VR">Enter VR</button>
20 OUT_DIR = REPO_ROOT / "qa_screenshots"
103             context = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
607                 return { vrRight: vr, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
618                 return { vrRight: vr, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
628             ft_mem_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
669             ft_mem_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
724             ft_mem_stress_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
734             ft_mem_stress_after = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
796                 and ft_12c.get("allLandmarksInViewport") is True
1365                 px_tl = im.getpixel((int(1440 * 0.44), int(900 * 0.36)))
1367                 px_orig = orig_im.getpixel((int(1440 * 0.44), int(900 * 0.36)))
1378                 c_px = Image.open(io.BytesIO(c_bytes)).convert("RGB").getpixel((int(1440 * 0.20), int(900 * 
0.28)))
1387                 sq_px = Image.open(io.BytesIO(sq_bytes)).convert("RGB").getpixel((int(1440 * 0.20), int(900 * 
0.28)))
1473             assertions["scuba_dock_fits_1440"] = bool(scuba_vr_right <= 1438)
1704             assertions["gap_dock_fits_1440"] = bool(vr_btn_right <= 1440)
2497     if not assertions.get("midnight_encore_proven") or not assertions.get("gap_dock_fits_1440") or not 
assertions.get("hub_maestro_bow_proven"):

FullName                                          
--------                                          
D:\zippieland\player\src\ui\hud.js                
D:\zippieland\player\src\style.css                
D:\zippieland\exhibits\castle\credits             
D:\zippieland\exhibits\castle\original            
D:\zippieland\exhibits\castle\scene               
D:\zippieland\exhibits\castle\manifest.json       
D:\zippieland\exhibits\castle\credits\credits.json
D:\zippieland\exhibits\castle\original\scene.glb  
D:\zippieland\exhibits\castle\scene\scene.json    
                                                  
                                                  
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



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function matchlines($file,$pattern) 
{Select-String -Path $file -Pattern $pattern | ForEach-Object {"$($_.LineNumber) $($_.Line)"}};function 
lines($file,$start,$end) {$i=$start;Get-Content $file | Select-Object -Skip ($start-1) -First ($end-$start+1) | 
ForEach-Object {"$i $_"; $i++}};$b="player/src/visuals/edition-binder.js";$m="player/src/main.js";$f="player/src/visual
s/first-touch.js";$q="tools/qa/capture_screenshots.py";lines $m 790 864;lines $m 906 956;lines $m 1430 1447;lines $m 
1506 1527;lines $m 5581 5599;lines $m 5718 5740;lines $m 6262 6333;lines $m 6839 6883;matchlines 
"player/src/style.css" '"'dock|btn-.*sky|btn-vr|first-touch|action-controls';matchlines 'player/src/ui/hud.js' 
'dock|exhibitId|action';Get-Content exhibits/castle/manifest.json;Get-ChildItem qa_screenshots -Filter 
'*castle*'|Format-Table Name,Length;matchlines 'SPRINT_IMPROVEMENT_PLAN.md' 'castle|41|42|next';matchlines "'$q '"'def 
wait_frames';" in D:\zippieland
 succeeded in 329ms:
790 }
791 
792 function setXRay(enabled) {
793   state.xrayActive = Boolean(enabled);
794   if (state.xrayActive) {
795     cancelSquisherFreeze();
796     cancelStairwayMemory();
797     cancelSlabLightMemory();
798     cancelFirstTouch();
799   }
800   syncFirstTouchBtn();
801   if (state.bound) state.bound.setXRay(state.xrayActive);
802   let pillHtml = '';
803   if (state.xrayActive && state.bound) {
804     const s = state.bound.manifest.stats || {};
805     const extra = state.exhibitId === 'scuba'
806       ? ` A� BARREL.PLG: 24v/44t A� WHEEL.PLG: 40v/56t A� SAIL.PLG: 11vA-3 
(userep=${state.vm?.nodes.get(state.bound.sceneData.placements.find((p) => 
p.plgFile?.toUpperCase().includes('SAIL.PLG'))?.id)?.activeRep ?? 1})`
807       : '';
808     pillHtml = `<b>X-RAY POLYGON ARCHAEOLOGY</b><br/>`
809       + `GLB Geometry: ${state.bound.totalSceneVerts.toLocaleString()} verts A� 
${state.bound.totalSceneTris.toLocaleString()} tris`
810       + (s.plgFilesOnDisk ? ` A� ${s.plgFilesOnDisk} PLGs` : '')
811       + extra;
812   }
813   hud.updateArchaeologyUI(state.xrayActive, state.crtActive, pillHtml);
814 }
815 
816 function setCRT(enabled) {
817   state.crtActive = Boolean(enabled);
818   hud.updateArchaeologyUI(state.xrayActive, state.crtActive, hud.elXrayPill.innerHTML);
819 }
820 
821 function setEdition(mode, splitActive = false) {
822   if (state.mode === 'gap') return;
823 
824   if (state.mode !== 'exhibit' || !state.bound) return;
825   const t0 = performance.now();
826   // Synchronous single-frame swap �?" NEVER resets simulation clocks, sail frames, or audio!
827   state.timeLensActive = false;
828   if (state.lookingGlass.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
829     cancelWhaleLookingGlass();
830   }
831   if (state.dragonPuppet.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
832     cancelDragonPuppets();
833   }
834   if (state.carWind.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
835     cancelCarWind();
836   }
837   if (state.monolithBlink.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
838     cancelMonolithBlink();
839   }
840   if (state.keyboardMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
841     cancelKeyboardMemory();
842   }
843   if (state.squisherFreeze.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
844     cancelSquisherFreeze();
845   }
846   if (state.stairwayMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
847     cancelStairwayMemory();
848   }
849   if (state.slabLightMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
850     cancelSlabLightMemory();
851   }
852   if (firstTouch.isActive() && (mode !== 'enhanced' || splitActive)) {
853     cancelFirstTouch();
854   }
855   const tlBtn = document.getElementById('btn-time-lens');
856   if (tlBtn) tlBtn.classList.remove('active');
857   state.edition = mode;
858   state.splitActive = Boolean(splitActive);
859   state.bound.setEditionMode(state.edition, state.splitActive);
860   syncLightingAndBg();
861   hud.updateEditionUI(state.edition, state.splitActive, state.splitRatio);
862   syncFirstTouchBtn();
863   updateAudioRouting();
864   state.lastToggleElapsedMs = performance.now() - t0;
906   controls.target.set(...vp.target);
907   controls.update();
908   if (xrRig.inVR) xrRig.setRigPosition(vp.position[0], Math.max(0, vp.position[1] - 1.55), vp.position[2]);
909   hud.setActiveViewpointButton(index);
910 }
911 
912 function clearExhibit() {
913   hud.hideToast?.();
914   clearGroup(exhibitStage);
915   clearGroup(state.highlightGroup);
916   disposeLookingGlass();
917   disposeDragonPuppets();
918   disposeCarWind();
919   disposeMonolithBlink();
920   disposeKeyboardMemory();
921   disposeSquisherFreeze();
922   disposeStairwayMemory();
923   disposeSlabLightMemory();
924   firstTouch.dispose(state.bound, state.handSim);
925   document.body.classList.remove('exhibit-hand');
926   state.monolithFacadeMatsOrig.clear();
927   state.monolithFacadeMatsEnh.clear();
928   state.keyboardMeshesOrig.clear();
929   state.keyboardMeshesEnh.clear();
930   state.keyboardBaseY.clear();
931   state.selectedBoneChain = [];
932   if (state.bound) {
933     state.bound.dispose();
934     state.bound = null;
935   }
936   state.vm = null;
937   state.monolithSim = null;
938   state.keyboardSim?.stopAllVoices?.();
939   state.keyboardSim = null;
940   state.templeOrbSim = null;
941   state.squisherSim = null;
942   state.squisheeMatsOrig = [];
943   state.squisheeMatsEnh = [];
944   state.squisherBallMeshes = null;
945   state.stairwayCelebration = 0;
946   state.orbRitual = { charge: 0, holdingDesktop: false, completed: false };
947   state.gapChamber = null;
948   state.whaleWhisper = { aimSeconds: 0, callsAnswered: 0, completed: false, pulseFlash: 0, cooldown: 0 };
949   state.whaleWelcome = { knowsVisitor: false, fired: false, active: false, elapsed: 0, bubbles: null, bubbleSeed: 
null, banner: null, bannerMat: null };
950   state.templeWelcome = {
951     knowsVisitor: false,
952     fired: false,
953     active: false,
954     entryDelay: 0,
955     elapsed: 0,
956     columns: [],
1430     });
1431     if (state.earnedStamps.has('orb_keeper')) {
1432       initTempleWelcome(bound);
1433     }
1434   } else if (exhibitId === 'castle') {
1435     actionButtons.push({
1436       id: 'btn-castle-sky',
1437       label: 'Sky: Golden Sunset',
1438       onClick: () => cycleCastleMood(),
1439     });
1440   } else if (exhibitId === 'stairway') {
1441     const litCount = STAIRWAY_SEALS_TARGETS.filter((id) => state.discoveredWorlds.has(id)).length;
1442     actionButtons.push({
1443       id: 'btn-stairway-seals',
1444       label: `Seals ${litCount}/6`,
1445       onClick: () => {
1446         const missing = STAIRWAY_SEALS_TARGETS.filter((id) => !state.discoveredWorlds.has(id));
1447         if (missing.length === 0) {
1506   }
1507 
1508   // Always expose the signature 1992 Handheld Time Lens on every exhibit!
1509   actionButtons.push({
1510     id: 'btn-time-lens',
1511     label: 'Lens (O)',
1512     onClick: () => setTimeLens(!state.timeLensActive),
1513   });
1514 
1515   // Persistent Discovery Passport across worlds (Astra Sprint E Idea #1 foundation!)
1516   state.discoveredWorlds.add(exhibitId);
1517   savePassport();
1518 
1519   bound.setEditionMode(state.edition, state.splitActive);
1520   syncLightingAndBg();
1521   hud.setExhibitMode(bound.manifest, bound.sceneData.viewpoints || [], state.edition, state.splitActive, 
state.splitRatio, actionButtons);
1522   syncFirstTouchBtn();
1523   if (state.xrayActive) setXRay(true);
1524   else hud.updateArchaeologyUI(false, state.crtActive, '');
1525   applyViewpoint(opts.viewpoint ?? 0);
1526   updateAudioRouting();
1527 
5581 function triggerPrimaryExhibitAction() {
5582   if (state.exhibitId === 'squisher') triggerSquishBoing();
5583   else if (state.exhibitId === 'castle') cycleCastleMood();
5584   else if (state.exhibitId === 'temple') {
5585     state.templeOrbSim?.trigger();
5586     hud.showToast('Temple Orb awakened �?" 12s cyan resonance cycle!');
5587   } else if (state.exhibitId === 'scuba') triggerWhaleAnswer();
5588   else if (state.exhibitId === 'slabs') setSlabsHeadlight(!state.slabsHeadlightOn);
5589   else if (state.exhibitId === 'monolith') state.monolithSim?.resetAll();
5590   else if (state.exhibitId === 'stairway') triggerStairwayMemory();
5591   else if (state.exhibitId === 'hand') triggerFirstTouch();
5592 }
5593 
5594 // 1992 Handheld Time Lens: renders Original 1990s pass into offscreen linear target,
5595 // bypasses ACES on Original sky pixels for exact 1:1 RGB parity, and composites a crisp
5596 // saturated cyan-to-gold bezel + soft outer glow!
5597 let timeLensRT = null;
5598 const timeLensScene = new THREE.Scene();
5599 const timeLensCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
5718 function setTimeLens(active) {
5719   state.timeLensActive = Boolean(active);
5720   if (state.timeLensActive) {
5721     state.splitActive = false;
5722     cancelWhaleLookingGlass();
5723     cancelMonolithBlink();
5724     cancelKeyboardMemory();
5725     cancelSquisherFreeze();
5726     cancelStairwayMemory();
5727     cancelSlabLightMemory();
5728     cancelFirstTouch();
5729   }
5730   syncFirstTouchBtn();
5731   const btn = document.getElementById('btn-time-lens');
5732   if (btn) btn.classList.toggle('active', state.timeLensActive);
5733   xrRig.setTimeLensVisible(state.timeLensActive);
5734   state.bound?.setEditionMode(state.edition, state.splitActive);
5735   syncLightingAndBg();
5736   if (state.timeLensActive) {
5737     xrRig.pulseHaptic('left', 0.35, 45);
5738     const era = state.bound?.manifest?.era || '1990s';
5739     hud.showToast(`Time Lens (${era}) active �?" sweep to peel back to the original!`);
5740   } else {
6262   } else if (k === 'j' && !e.repeat && state.mode === 'hub' && state.hub) {
6263     if (state.hub.triggerCuratorsDuet?.()) {
6264       hud.showToast("The Curator's Duet A� Golden counterpoint awakened!", 3400);
6265     }
6266   } else if (/^[1-4]$/.test(k) && !e.repeat && state.mode === 'hub' && state.hub) {
6267     state.hub.playDuetNote?.(parseInt(k, 10));
6268   } else if (k === 'b' && !e.repeat && state.mode === 'gap' && state.gapChamber) {
6269     const enc = state.gapChamber.getMidnightEncoreState?.();
6270     const mpSt = state.gapChamber.getMidnightPerformanceState?.();
6271     if (!mpSt?.active && (!enc || enc.mode === 'idle')) {
6272       if (enc?.unlocked && !e.shiftKey) state.gapChamber.triggerMidnightEncore?.({ focusCamera: true });
6273       else state.gapChamber.triggerMidnightPerformance?.({ focusCamera: true });
6274     }
6275   } else if (/^[1-4]$/.test(k) && !e.repeat && state.mode === 'gap' && state.gapChamber) {
6276     const enc = state.gapChamber.getMidnightEncoreState?.();
6277     if (enc?.mode === 'recording') state.gapChamber.playEncoreNote(parseInt(k, 10));
6278   } else if (k === 'e' || k === 'tab') {
6279     if (state.mode === 'exhibit') {
6280       e.preventDefault();
6281       setEdition(state.edition === 'original' ? 'enhanced' : 'original', false);
6282     }
6283   } else if (k === 'l') {
6284     if (state.mode === 'exhibit') setEdition(state.edition, !state.splitActive);
6285   } else if (k === 'x') {
6286     if (state.mode === 'exhibit') setXRay(!state.xrayActive);
6287   } else if (k === 'o') {
6288     if (state.mode === 'exhibit') setTimeLens(!state.timeLensActive);
6289   } else if (k === 'v') {
6290     setCRT(!state.crtActive);
6291   } else if (k === 'p') {
6292     setPhotoMode(!state.photoMode);
6293   } else if (k === 't') {
6294     if (state.mode === 'gap') triggerGapHighFive();
6295   } else if (k === 'm') {
6296     toggleAudio();
6297   } else if (k === 'r' && state.exhibitId === 'temple') {
6298     state.orbRitual.holdingDesktop = true;
6299   } else if (k === 'c' && state.exhibitId === 'scuba') {
6300     toggleCurrentRide();
6301   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'scuba') {
6302     triggerWhaleLookingGlass();
6303   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'figures') {
6304     triggerDragonPuppets();
6305   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'car') {
6306     triggerCarWind();
6307   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'monolith') {
6308     triggerMonolithBlink();
6309   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'squisher') {
6310     triggerSquisherFreeze({ manual: true });
6311   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'stairway') {
6312     triggerStairwayMemory();
6313   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'slabs') {
6314     triggerSlabLightMemory();
6315   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'hand') {
6316     triggerFirstTouch();
6317   } else if (/^[1-5]$/.test(k) && state.mode === 'exhibit') {
6318     applyViewpoint(parseInt(k, 10) - 1);
6319   }
6320 });
6321 window.addEventListener('keyup', (e) => {
6322   const k = e.key.toLowerCase();
6323   pressedKeys.delete(k);
6324   if (k === 'r') state.orbRitual.holdingDesktop = false;
6325 });
6326 
6327 window.addEventListener('resize', () => {
6328   camera.aspect = window.innerWidth / window.innerHeight;
6329   camera.updateProjectionMatrix();
6330   renderer.setSize(window.innerWidth, window.innerHeight);
6331 });
6332 
6333 function refreshInspector() {
6839   stepSim: (sec) => {
6840     let rem = Math.max(0, sec);
6841     while (rem > 1e-6) {
6842       const d = Math.min(0.1, rem);
6843       rem -= d;
6844       state.simTime += d;
6845       if (state.vm) state.vm.step(d);
6846       if (state.monolithSim) state.monolithSim.step(d);
6847       if (state.keyboardSim) {
6848         state.keyboardSim.step(d);
6849         stepKeyboardMemory(d);
6850       }
6851       if (state.handSim) stepHandSimulation(d, null);
6852       if (state.templeOrbSim) state.templeOrbSim.step(d);
6853       if (state.squisherSim) {
6854         state.squisherSim.step(d);
6855         stepSquisherFreeze();
6856       }
6857       if (state.whaleWhisper.cooldown > 0) state.whaleWhisper.cooldown = Math.max(0, state.whaleWhisper.cooldown 
- d);
6858       if (state.exhibitId === 'scuba') {
6859         stepWhaleWelcome(d);
6860         stepLookingGlass(d);
6861       }
6862       if (state.exhibitId === 'figures') applyDragonPuppets(d);
6863       if (state.exhibitId === 'car') stepCarWind(d);
6864       if (state.exhibitId === 'monolith') stepMonolithBlink(d);
6865       if (state.exhibitId === 'temple') stepTempleWelcome(d);
6866       if (state.exhibitId === 'stairway') {
6867         updateStairwaySeals();
6868         stepStairwayMemory();
6869       }
6870       if (state.exhibitId === 'slabs') {
6871         stepSlabLightMemory(d);
6872       }
6873       if (state.mode === 'hub' && state.hub) state.hub.update(d, state.simTime, camera);
6874       if (state.mode === 'gap' && state.gapChamber) state.gapChamber.update(d, state.simTime, camera);
6875       state.bound?.updateFx(d, state.simTime);
6876     }
6877     if (state.vm) applyVmToVisuals();
6878     if (state.monolithSim) applyMonolithToVisuals();
6879     if (state.keyboardSim) applyKeyboardToVisuals();
6880     if (state.templeOrbSim) applyTempleOrbToVisuals();
6881     if (state.squisherSim) applySquisherToVisuals();
6882     if (state.handSim && state.bound && !firstTouch.isActive()) {
6883       state.handSim.applyToNodeMap(state.bound.origNodes);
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
544 body.exhibit-hand #hud-dock .dock-btn {
548 #btn-first-touch:disabled {
21     this.elActionControls = document.getElementById('exhibit-action-controls');
72     this.elActionControls.classList.add('hidden');
79   setExhibitMode(manifest, viewpoints, edition, splitActive, splitRatio, actionButtons = []) {
100         b.className = 'dock-btn' + (i === 0 ? ' active' : '');
113     // Exhibit-specific actions
114     this.elActionControls.innerHTML = '';
115     if (actionButtons.length > 0) {
116       this.elActionControls.classList.remove('hidden');
117       for (const act of actionButtons) {
119         b.className = 'dock-btn';
123         this.elActionControls.appendChild(b);
126       this.elActionControls.classList.add('hidden');
129     if (manifest.exhibitId === 'keyboard') {
137     this.elViewControls.querySelectorAll('.dock-btn').forEach((btn) => {
{
  "schemaVersion": "1.0.0",
  "exhibitId": "castle",
  "title": "Fairy-tale Castle",
  "creator": "David R. Nadeau",
  "era": "1997",
  "description": "Monumental primitive-built VRML 2.0 citadel assembled from Boxes, Cones, and Cylinders �?" elevated 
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
      "label": "Enhanced-Lite (Procedural PBR / Lighting / Shader Preview �?" Same Source Geometry)",
      "source": "original/scene.glb",
      "aiGeneratedMeshes": false,
      "notes": "Same castle geometry with limestone masonry, crimson slate spires, meadow grass, and golden-hour 
Rayleigh sky."
    }
  },
  "provenanceClaims": [
    {
      "tag": "RECOVERED",
      "claim": "Complete castle.wrl primitive hierarchy (DEF/USE towers, spires, entryway, and hill plane)."
    },
    {
      "tag": "NEW",
      "claim": "Enhanced-Lite golden-hour atmosphere, limestone/slate PBR maps, and meadow lighting."
    }
  ],
  "creditsRef": "web3d-vrml2sourcebook"
}

Name                       Length
----                       ------
14_castle_1997.png         566711
19_castle_aurora_night.png 562330


25 ### ? Sprint C - Generic VRML 2.0 Scene-Graph Engine, Castle & Temple (Astra #4: **8.7/10 ?? SIGNED OFF**)
27 - Added **#10 `exhibits/castle`** (`castle.wrl`, golden-hour Rayleigh sky, lush meadow, limestone/slate PBR) - 
**8.2/10**
38 - Added Castle soft contact shadows & repeating meadow grass texture - **8.9/10**
53 - Added **Castle Paint-the-Sunset Sky Conductor** (`Golden Sunset`, `Moonlit Blue`, `Electric Aurora`, `Crystal 
Dawn` w/ `spatialAudio.playChime` tower bells) - **6.7/10** (needs real aurora atmosphere shader).
67 - **P0 Gates Closed:** Whale Whisperer central 3s cooldown (`[true, false, false]`), museum-wide Time Lens Original 
bg/exposure parity (`scuba [0,0,156]`, `castle [22,45,94]`, `squisher [0,0,0]`), true WebXR `inputSource.handedness` + 
world-space headset gaze/probe.
71 - **Visual Polish:** Stairway translucent radial seal crowns + calmer sky (**9.0/10!**), Squisher exact `Sphere` 
`Ball` shadows + stale judgement clear + larger scoreboard (**9.1/10!**), Castle crisp moon + doorway amber glow + 
grazing light (**8.8/10!**), SCUBA Time Lens **9.6/10!**.
114 - Personalized homecoming sequence upon returning to Hub right after earning a stamp: luminous gold comet spark 
launches from visited portal up the curved Bezier tether (`0..1.15 s`)  matching pill blooms & memory card unfolds 
(`1.15..5.15 s`)  orbital rings pulse outward (`ringScale: 1.0441`, `hub_homecoming_proven: true`). Stationary camera 
& immediately interruptible.
139 - **4-for-4 Open-Aperture First Pass (`#D8DCE2` RGB flattened):** `wing2-leviathan.glb` (`WHALE.PLG`, `15,623t`), 
`wing2-first-body.glb` (`METALMAN.FIG`, `15,421t`), `wing2-sunday-machine.glb` (`CAR.WLD` roadster, `13,187t`), 
`wing2-heartbeat.glb` (`squisher.wrl` Squishee, `15,322t`), all textured with `meshy-7` 2K PBR inside matching South 
Apse dais + 5 ribbed arches + 4 octagonal plinths.
174 - **Verified Telemetry:** `portal_conductor_proven: true`, `replayedOrder: 
["squisher","castle","scuba","figures","scuba"]`, `replayedTimes: [9.6,11.8,13.2,13.6,15.1]` vs 
`[9.55,11.75,13.2,13.6,15.1]` (`mirror_ok: true`), `47/47` screenshots, `0` errors.
185 - Summons **30 instanced golden octahedra beats** around a horizontal halo (`R = 6.5, y = 11.55, z = -2.2`, 90 
BPM), **`/`** or left-hand tempo control (`0.6x-1.8x`), mouse/right-controller portal-sweep queueing harmonized in 
fifths, full mutual exclusion across all Hub performances, and at **Beat 30** reveals a **procedural 3D Golden Crown** 
(`(0, 14.5, -2.2)`, 2 gold torus bands, 10 alternating tapered spires, 10 cyan jewels, 5 spire tip flares, Curator 
`bow`, `peakFillIntensity: 5.042`, `ringScale: 1.0287`), followed by clean teardown (`haloGeometryCount: 0, 
crownGeometryCount: 0, 1.65`).
221 - Triggered automatically on freshly returned **`Perfect Boing!`** hit (OR manually via **`G` / `Freeze (G)`** 
bypassing scoring! Dock tightened to `Boing! | Freeze (G)`, `Enter VR` right edge `1206.33 px � 1438 px`). Exact **`14 
+ 14 + 9 = 37`** analytic Fresnel glass Marey chronophotograph silhouettes (`3` shared geometries disposed once): 
ice-cyan `#56E9FF` approach, ultraviolet `#AC91FF` rebound with hairline radial pivot stems, rose `#FF70BC`  
champagne `#FFE49B` peak compression, collapsing on exact **`T = 2n+1`** cycle peak (`lastConvergencePhaseError: 
0.0441 � 0.08`) with a single `1320 Hz` chime & haptic tap!
226 - Press **`G`** / click **`Doors (G)`** / XR wrist **`Action`** (dock tightened to `Seals 6/6 | Doors (G)`, `Enter 
VR` right edge `1271.99 px � 1438 px`). Uses read-only cached GLB tread centers & door Box3s (`edition-binder.js`) to 
launch **6 destination-colored jewel-bright footprint trails** (`42` unique `Stair` treads, `57` impressions, 
persistent `88%` afterglow + rising sparkle beacons) across the branching marble flights.
234 - **All 3 Astra #38 Stairway follow-ups + XR hardening:** Hollow silver star stroke widened `4  5.5 px`, Sky 
Panorama banner lowered `y: 5.25  5.08`, exact ordered Anchor `targetExhibitId` verification before & after 
(`['temple','ogre_gallery','castle','monolith','slabs','figures']`), and `XrRig.getTwoHandedAimState()` hardened with 
`userData.inputSource` + `visible` guards.
240 - **Choreography:** 5 luminous fingertip ribbons (`40` samples, exact `Box3` distal tips, `maxTrailHeadError: 0`) 
 calibrated `0.285 m` **Pinch Universe** (`3` rings, `2` wireframe polyhedra, `24` stars, gold satellite, 
`pinchMidErr: 0`)  **6 miniature museum landmarks** (`whale`, `monolith`, `prism`, `stairway`, `keyboard`, `castle`, 
all `inView: true`, `minCenterSepPx: 219.5`, pink keyboard cleanly clear of thumb)  **welded 11-segment 1992 hand 
silhouette echo** w/ tip-to-wrist shader fade!
242 - **All 3 Astra #40 blockers closed (`40A` post-trigger XR pinch latch & tracking-loss reset, `40B` byte-identical 
`12_virtual_hand_1992.png`, `40C` full-`dt` `state.handSim` Wave isolation `0.0` at 20/30/60 FPS)** - `72/72` PNGs, 
`0` console/page errors, `13/13` converter tests (`423 ms`), zero leaks across 10 mixed cycles (`2598/88`).
245 ### ?? Sprint 41 - *1997 Fairy-tale Castle: "The Kingdom Draws Itself"* (`0` Meshy credits - confirmed by Astra 
#40c!)
246 - Turn David R. Nadeau's 34-mesh VRML castle into an Enhanced-only architectural awakening: **Survey** (golden 
foundation lines)  **Masonry** (rising luminous courses)  **Coronation** (light spirals climbing towers & igniting 
conical roofs)  **Kingdom** (flags unfurl, sequential glowing windows, drawbridge outline)  **Golden hour** 
dissolve! Also fold in earlier castle polish (procedural tower contact shadows & richer meadow variation).
260 - Convert `sources/web3d_vrml2sourcebook/Siggraph98Course/originals/stairwy.wrl` (*The Stairway*, David R. Nadeau, 
1997) into a monumental vertical second Hub wing with 6 branching doorways (`temple`, `castle`, `monolith`, 
`keyboard`, `slabs`, `atorch.wrl`!)
264 1. **Castle (`14_castle_1997.png`):** Add soft contact shadows under towers/entryway + richer multi-scale meadow 
grass variation.
269 ### Priority 4: Next-Gen Graphics & Phase 2 Foundations
56 def wait_frames(page, count: int = 8) -> None:

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function matchlines($file,$pattern) 
{Select-String -Path $file -Pattern $pattern | ForEach-Object {"$($_.LineNumber) $($_.Line)"}};function 
lines($file,$start,$end) {$i=$start;Get-Content $file | Select-Object -Skip ($start-1) -First ($end-$start+1) | 
ForEach-Object {"$i $_"; $i++}};$b="player/src/visuals/edition-binder.js";$m="player/src/main.js";$f="player/src/visual
s/first-touch.js";$q="tools/qa/capture_screenshots.py";lines "player/src/style.css" 375 427; lines 
"player/src/style.css" 532 553;lines $m 6286 6320;lines $m 6839 6853; lines $m 6925 6936;lines $b 1395 1445; lines $q 
54 66; lines $q 600 635;lines $q 783 819;lines '"'SPRINT_IMPROVEMENT_PLAN.md' 239 269;Get-Content 
exhibits/castle/scene/scene.json -TotalCount 50;Get-FileHash 
qa_screenshots/*castle*.png,exhibits/castle/original/scene.glb | Format-List Hash,Path;git ls-files 
qa_screenshots/*castle*;Get-ChildItem qa_screenshots -Filter *.png |Measure-Object;matchlines "'$m 
'"'getTwoHandedAimState|exhibit-hand|qaManualClock';matchlines "'$q '"'72|expected_count|\\.glob\\('" in D:\zippieland
 succeeded in 390ms:
375 /* Bottom Dock */
376 #hud-dock {
377   position: fixed;
378   bottom: 14px;
379   left: 50%;
380   transform: translateX(-50%);
381   display: flex;
382   align-items: center;
383   gap: 5px;
384   flex-wrap: nowrap;
385   max-width: calc(100vw - 20px);
386   padding: 5px 7px;
387   border-radius: 13px;
388   background: var(--bg-glass);
389   border: 1px solid var(--border-glass);
390   backdrop-filter: blur(16px);
391   z-index: 25;
392   box-shadow: 0 10px 30px rgba(0, 0, 0, 0.5);
393   overflow-x: auto;
394 }
395 
396 .dock-group {
397   display: flex;
398   align-items: center;
399   gap: 3px;
400   padding-right: 6px;
401   border-right: 1px solid rgba(255, 255, 255, 0.12);
402 }
403 
404 .dock-group:last-child {
405   padding-right: 0;
406   border-right: none;
407 }
408 
409 .dock-btn {
410   background: rgba(255, 255, 255, 0.06);
411   border: 1px solid rgba(255, 255, 255, 0.1);
412   color: var(--text-main);
413   padding: 5px 8px;
414   border-radius: 8px;
415   font-size: 10.75px;
416   font-weight: 500;
417   cursor: pointer;
418   white-space: nowrap;
419   transition: background 0.15s, border-color 0.15s, color 0.15s;
420 }
421 
422 /* 100 mm Descent into the Gap Transition Curtain */
423 #gap-descent-curtain {
424   position: fixed;
425   inset: 0;
426   z-index: 60;
427   display: flex;
532 
533 .dock-btn-vr {
534   background: rgba(255, 71, 194, 0.2);
535   border-color: rgba(255, 71, 194, 0.55);
536   color: #ffdcf5;
537 }
538 
539 .dock-btn-vr:hover {
540   background: rgba(255, 71, 194, 0.34);
541 }
542 
543 /* Hand-only compact padding so all 5 poses + Touch (G) fit comfortably at 1440px */
544 body.exhibit-hand #hud-dock .dock-btn {
545   padding: 5px 6px;
546 }
547 
548 #btn-first-touch:disabled {
549   opacity: 0.42;
550   cursor: not-allowed;
551 }
552 
553 #split-slider {
6286     if (state.mode === 'exhibit') setXRay(!state.xrayActive);
6287   } else if (k === 'o') {
6288     if (state.mode === 'exhibit') setTimeLens(!state.timeLensActive);
6289   } else if (k === 'v') {
6290     setCRT(!state.crtActive);
6291   } else if (k === 'p') {
6292     setPhotoMode(!state.photoMode);
6293   } else if (k === 't') {
6294     if (state.mode === 'gap') triggerGapHighFive();
6295   } else if (k === 'm') {
6296     toggleAudio();
6297   } else if (k === 'r' && state.exhibitId === 'temple') {
6298     state.orbRitual.holdingDesktop = true;
6299   } else if (k === 'c' && state.exhibitId === 'scuba') {
6300     toggleCurrentRide();
6301   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'scuba') {
6302     triggerWhaleLookingGlass();
6303   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'figures') {
6304     triggerDragonPuppets();
6305   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'car') {
6306     triggerCarWind();
6307   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'monolith') {
6308     triggerMonolithBlink();
6309   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'squisher') {
6310     triggerSquisherFreeze({ manual: true });
6311   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'stairway') {
6312     triggerStairwayMemory();
6313   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'slabs') {
6314     triggerSlabLightMemory();
6315   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'hand') {
6316     triggerFirstTouch();
6317   } else if (/^[1-5]$/.test(k) && state.mode === 'exhibit') {
6318     applyViewpoint(parseInt(k, 10) - 1);
6319   }
6320 });
6839   stepSim: (sec) => {
6840     let rem = Math.max(0, sec);
6841     while (rem > 1e-6) {
6842       const d = Math.min(0.1, rem);
6843       rem -= d;
6844       state.simTime += d;
6845       if (state.vm) state.vm.step(d);
6846       if (state.monolithSim) state.monolithSim.step(d);
6847       if (state.keyboardSim) {
6848         state.keyboardSim.step(d);
6849         stepKeyboardMemory(d);
6850       }
6851       if (state.handSim) stepHandSimulation(d, null);
6852       if (state.templeOrbSim) state.templeOrbSim.step(d);
6853       if (state.squisherSim) {
6925   setQaManualClock: (on) => {
6926     state.qaManualClock = Boolean(on);
6927     lastTime = performance.now();
6928   },
6929   getRendererMemoryInfo: () => ({
6930     geometries: renderer.info.memory.geometries,
6931     textures: renderer.info.memory.textures,
6932     calls: renderer.info.render.calls,
6933   }),
6934   getChimeStarts: () => spatialAudio.chimeStarts,
6935   triggerFirstTouch: () => triggerFirstTouch(),
6936   cancelFirstTouch: () => cancelFirstTouch(),
1395     updateFx(dt, time) {
1396       if (uwUniforms) uwUniforms.uTime.value = time;
1397       if (skyDome) skyDome.material.uniforms.uTime.value = time;
1398       if (fxRefs.oceanSurface) fxRefs.oceanSurface.material.uniforms.uTime.value = time;
1399       if (fxRefs.keyboardStageMat) fxRefs.keyboardStageMat.uniforms.uTime.value = time;
1400       for (const m of fxRefs.monolithFireMats.values()) m.uniforms.uTime.value = time;
1401       for (const u of fxRefs.monolithDissolveUniforms.values()) u.uTime.value = time;
1402       for (const m of fxRefs.animatedShaderMats) m.uniforms.uTime.value = time;
1403       if (lightShafts) {
1404         for (const m of lightShafts.materials) m.uniforms.uTime.value = time;
1405       }
1406       if (microBubbles) microBubbles.update(dt, time);
1407     },
1408     dispose() {
1409       envMap.dispose();
1410     },
1411   };
1412 }
54 
55 
56 def wait_frames(page, count: int = 8) -> None:
57     page.evaluate(
58         f"""() => new Promise(resolve => {{
59             let n = {count};
60             function step() {{
61                 if (--n <= 0) resolve();
62                 else requestAnimationFrame(step);
63             }}
64             requestAnimationFrame(step);
65         }})"""
66     )
600             page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
601             ft_orig_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerFirstTouch()")
602             page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
603             ft_split_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerFirstTouch()")
604             hand_dock_split = page.evaluate("""() => {
605                 const dock = document.getElementById('hud-dock');
606                 const vr = document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999;
607                 return { vrRight: vr, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
608             }""")
609             page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); 
window.__ZIPPIELAND__.setTimeLens(true); }")
610             ft_tl_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerFirstTouch()")
611             page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); 
}")
612             ft_xray_rej = page.evaluate("() => window.__ZIPPIELAND__.triggerFirstTouch()")
613             page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")
614 
615             hand_dock_enh = page.evaluate("""() => {
616                 const dock = document.getElementById('hud-dock');
617                 const vr = document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999;
618                 return { vrRight: vr, scrollW: dock?.scrollWidth ?? 0, clientW: dock?.clientWidth ?? 0 };
619             }""")
620 
621             # Baseline isolation snapshot (settled 'peace' pose)
622             page.evaluate("() => { window.__ZIPPIELAND__.setHandPose('peace'); window.__ZIPPIELAND__.stepSim(1.2); 
}")
623             ft_iso_before = page.evaluate("() => window.__ZIPPIELAND__.getHandIsolationSnapshot()")
624             chimes_before = page.evaluate("() => window.__ZIPPIELAND__.getChimeStarts()")
625 
626             # Warm up renderer.info.memory baseline after one normal frame
627             wait_frames(page, 2)
628             ft_mem_base = page.evaluate("() => window.__ZIPPIELAND__.getRendererMemoryInfo()")
629 
630             # Real DOM 'g' trigger!
631             page.keyboard.press("g")
632             ft_awake = page.evaluate("() => window.__ZIPPIELAND__.getFirstTouchState()")
633 
634             # t = 1.65s: trails check (>= 20 samples, head error <= 0.001m)
635             page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.65)")
783                 and ft_trails and ft_trails.get("phase") == "trails"
784                 and ft_trails.get("trailsVisible") is True
785                 and ft_trails.get("minTrailSamples", 0) >= 20
786                 and ft_trails.get("maxTrailHeadError", 99) <= 0.001
787                 and ft_12b and ft_12b.get("phase") == "pinch_universe"
788                 and ft_12b.get("ringCount") == 3
789                 and ft_12b.get("polyhedraCount") == 2
790                 and ft_12b.get("starCount") == 24
791                 and ft_12b.get("pinchMidErr", 99) <= 0.001
792                 and 0.24 <= ft_12b.get("pinchGapMeters", 0) <= 0.33
793                 and ft_12b_toast_hidden is True
794                 and ft_12c and ft_12c.get("phase") == "palm_constellation"
795                 and ft_12c.get("landmarkIds") == expected_lm_ids
796                 and ft_12c.get("allLandmarksInViewport") is True
797                 and ft_12c.get("minCenterSepPx", 0) >= 100
798                 and ft_12c_toast_hidden is True
799                 and ft_12d and ft_12d.get("phase") == "silhouette"
800                 and ft_12d.get("echoVisible") is True
801                 and ft_12d.get("echoUniqueSegs") == 11
802                 and ft_12d.get("constellationVisible") is False
803                 and ft_12d.get("universeVisible") is False
804                 and ft_12d.get("trailsVisible") is False
805                 and ft_12d_toast_hidden is True
806                 and ft_orig_max_diff <= 0.001
807                 and ft_xray_max_diff <= 0.001
808                 and ft_wave_orig_diff <= 0.0001
809                 and ft_wave_xray_diff <= 0.0001
810                 and ft_enh_restore_diff <= 0.001
811                 and ft_done and ft_done.get("phase") == "idle"
812                 and ft_done.get("completedCount") == 1
813                 and ft_done.get("ownedGeoCount") == 0
814                 and ft_done.get("ownedMatCount") == 0
815                 and ft_done.get("ownedTexCount") == 0
816                 and ft_done.get("rootPresent") is False
817                 and ft_dock_started == "awakening"
818                 and ft_dock_cancelled and ft_dock_cancelled.get("phase") == "idle"
819                 and all(ft_mid_cancels.values())
239 - Press **`G`**, click **`Touch (G)`** (`btn-first-touch`), or pinch-then-open a tracked Quest 3 **`XRHand`** 
(dock Hand-only compact padding: Enhanced `1243.51 px`, Split `1290.01 px`, `scrollW === clientW`). Uses modular 
`player/src/visuals/first-touch.js` + temporary `VirtualHandSim` (`firstTouch.sim`) strictly inside 
`enhancedExtrasGroup` �?" **`state.handSim`, `origNodes`, `xrayNodes`, and `12_virtual_hand_1992.png` (`174,854 B`) 
stay 100% pure!**
240 - **Choreography:** 5 luminous fingertip ribbons (`40` samples, exact `Box3` distal tips, `maxTrailHeadError: 0`) 
�+' calibrated `0.285 m` **Pinch Universe** (`3` rings, `2` wireframe polyhedra, `24` stars, gold satellite, 
`pinchMidErr: 0`) �+' **6 miniature museum landmarks** (`whale`, `monolith`, `prism`, `stairway`, `keyboard`, 
`castle`, all `inView: true`, `minCenterSepPx: 219.5`, pink keyboard cleanly clear of thumb) �+' **welded 11-segment 
1992 hand silhouette echo** w/ tip-to-wrist shader fade!
241 - **All 3 Astra #39 Slab World carryover fixes verified (`slab_carryover_proven: true`, `9.9/10`):** timed contact 
waypoints (`0.0 m` error across all 7 contacts, Cyan shadow & Magenta emissive explicitly gated), ribbon/spark 
dissolved before `13c`, base-anchored unity beam (`0.0 m` error across `7.45/7.60/7.80 s`), and float guard `dtA >= 
-1e-6`.
242 - **All 3 Astra #40 blockers closed (`40A` post-trigger XR pinch latch & tracking-loss reset, `40B` byte-identical 
`12_virtual_hand_1992.png`, `40C` full-`dt` `state.handSim` Wave isolation `0.0` at 20/30/60 FPS)** �?" `72/72` PNGs, 
`0` console/page errors, `13/13` converter tests (`423 ms`), zero leaks across 10 mixed cycles (`2598/88`).
243 - **Cumulative Meshy Spend:** **`371 / 3,000 cr`** (`12.37%` of cap; **`2,629 cr` headroom**).
244 
245 ### dY"o Sprint 41 �?" *1997 Fairy-tale Castle: "The Kingdom Draws Itself"* (`0` Meshy credits �?" confirmed by 
Astra #40c!)
246 - Turn David R. Nadeau's 34-mesh VRML castle into an Enhanced-only architectural awakening: **Survey** (golden 
foundation lines) �+' **Masonry** (rising luminous courses) �+' **Coronation** (light spirals climbing towers & 
igniting conical roofs) �+' **Kingdom** (flags unfurl, sequential glowing windows, drawbridge outline) �+' **Golden 
hour** dissolve! Also fold in earlier castle polish (procedural tower contact shadows & richer meadow variation).
247 - **Fold in Astra #40c tiny non-blocking First Touch polish items:** (1) slightly strengthen the silhouette halo, 
(2) reuse dashed-arc `lineDistance` buffers, and (3) render intermediate frames during the ten-cycle stress test.
248 
249 ---
250 
251 ## 3. Earlier Priority Backlog (Quest 3 & Phase 2)
252 
253 ### Priority 1: Real Meta Quest 3 Headset Validation
254 - Test live stereo rendering (confirm clip-plane Split Lens eye parity & no eye-swap artifacts)
255 - Verify `XRHand` curl mapping driving Dave Stampe's 1992 `HANDSM.FIG` in VR
256 - Listen to 3D HRTF `PannerNode` emitters (Whale, Wheel, Dragon, Car engine, Keyboard) inside headset
257 - Profile sustained **72 Hz (13.9 ms/frame)** across all 11 exhibits
258 
259 ### Priority 2: `stairwy.wrl` Second Festival Hub (Relieving Hub Crowding)
260 - Convert `sources/web3d_vrml2sourcebook/Siggraph98Course/originals/stairwy.wrl` (*The Stairway*, David R. Nadeau, 
1997) into a monumental vertical second Hub wing with 6 branching doorways (`temple`, `castle`, `monolith`, 
`keyboard`, `slabs`, `atorch.wrl`!)
261 - Add teleport-pad navigation along the marble stairs so Quest 3 visitors stay 100% comfortable
262 
263 ### Priority 3: Astra Sprint C Defect Polish
264 1. **Castle (`14_castle_1997.png`):** Add soft contact shadows under towers/entryway + richer multi-scale meadow 
grass variation.
265 2. **Hub (`01_hub.png`):** Upgrade small descriptive plaques to MSDF / distance-simplified typography for crisp 
Quest 3 readability from spawn.
266 3. **Temple (`15_temple_orb_1997.png`):** Brighten `RingSet1`/`RingSet2` orbital rings (`emissive` rim glow / 
thicker visual contrast) against the dark nave backdrop.
267 4. **Demo Room (`10_room_1992.png` / `10b_room_hall_desk.png`):** Fix red/gray crosshatching z-fighting on the 
right wall of `10b` and dial back procedural wood-grain repetition competing with Metalman.
268 
269 ### Priority 4: Next-Gen Graphics & Phase 2 Foundations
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
      ],
      "target": [
        0,
        78,
        -200
      ]


Hash : 9A6FC45E8A7589E7DC9A702F46621134193D2E4D27CED8F5C5DF8D3BD2B603B4
Path : D:\zippieland\qa_screenshots\14_castle_1997.png

Hash : 3A64E5441FFB9060D34E5D5C68E0D3600C987213933D79E073150D8A38E7EB45
Path : D:\zippieland\qa_screenshots\19_castle_aurora_night.png

Hash : 451DD95BD52B59AD87C2B0B2E569E066A0DBFBA81D15AE176C083B2CE5EE1F8E
Path : D:\zippieland\exhibits\castle\original\scene.glb



qa_screenshots/14_castle_1997.png
qa_screenshots/19_castle_aurora_night.png


Count    : 72
Average  : 
Sum      : 
Maximum  : 
Minimum  : 
Property : 

162   qaManualClock: false,
925   document.body.classList.remove('exhibit-hand');
1258     document.body.classList.add('exhibit-hand');
2271       const aim = xrRig.getTwoHandedAimState(SLAB_PRISM_POS);
6381   const dt = state.qaManualClock ? 0 : Math.min(0.05, (now - lastTime) / 1000);
6475       const aim = xrRig.getTwoHandedAimState(new THREE.Vector3(0, 1.8, 0));
6925   setQaManualClock: (on) => {
6926     state.qaManualClock = Boolean(on);
1375                 page.evaluate("() => window.__ZIPPIELAND__.setTimeLens(true, 0.20, 0.72, 0.16)")
1384                 page.evaluate("() => window.__ZIPPIELAND__.setTimeLens(true, 0.20, 0.72, 0.16)")



codex
The GLB has 34 meshes. Eleven cones are roofs and seven are inverted supports, so only eleven tips should light up. I 
also checked both reference PNGs. They include the dock, and the Aurora shot includes its sky toast, so I’ll separate 
preservation of those files from testing the new controls.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function matchlines($file,$pattern) 
{Select-String -Path $file -Pattern $pattern | ForEach-Object {"$($_.LineNumber) $($_.Line)"}};function 
lines($file,$start,$end) {$i=$start;Get-Content $file | Select-Object -Skip ($start-1) -First ($end-$start+1) | 
ForEach-Object {"$i $_"; $i++}};$b="player/src/visuals/edition-binder.js";$m="player/src/main.js";$f="player/src/visual
s/first-touch.js";$q="tools/qa/capture_screenshots.py";lines $m 2258 2291; lines $m 6133 6152;lines $m 6557 6583;lines 
$m 721 745;lines $m 897 909;lines $q 1488 1500; lines $q 820 831;lines $q 2548 2565; matchlines $b 
'"'createDaylightSkyDome|function setGroupClipping|enhancedRoot =|originalRoot =';matchlines "'$m '"'function 
clearGroup|function .*([tT]emple|[oO]gre|[rR]oom)|get.*napshot|setPhotoMode'; Get-ChildItem player/src -Recurse 
-Filter '*.js' |Select-String -Pattern 'getTwoHandedAimState\\(|function createDaylightSkyDome|function clearGroup\\(' 
| Select-Object Path,LineNumber,Line; Get-Content 'exhibits/temple/manifest.json' -TotalCount 48;Get-Content 
'exhibits/temple/scene/scene.json' -TotalCount 43; Get-Content player/package.json;Get-Content package.json" in 
D:\zippieland
 succeeded in 329ms:
2258   if (!sl || state.exhibitId !== 'slabs') return;
2259   if (sl.phase === 'idle') {
2260     if (
2261       state.edition === 'enhanced'
2262       && !state.splitActive
2263       && !state.timeLensActive
2264       && !state.xrayActive
2265       && xrRig.inVR
2266       && xrRig.leftController?.visible
2267       && xrRig.rightController?.visible
2268       && xrRig.leftController?.userData?.inputSource
2269       && xrRig.rightController?.userData?.inputSource
2270     ) {
2271       const aim = xrRig.getTwoHandedAimState(SLAB_PRISM_POS);
2272       if (aim.bothAiming && aim.separationMeters > 0.42) {
2273         if (!sl.vrLatched) {
2274           sl.vrHold += dt;
2275           if (sl.vrHold >= 0.6) {
2276             sl.vrHold = 0;
2277             sl.vrLatched = true;
2278             triggerSlabLightMemory();
2279           }
2280         }
2281       } else {
2282         sl.vrHold = 0;
2283         sl.vrLatched = false;
2284       }
2285     } else {
2286       sl.vrHold = 0;
2287       sl.vrLatched = false;
2288     }
2289     return;
2290   }
2291   if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive || state.xrayActive || !sl.root) {
6133     state.templeOrbSim?.trigger();
6134     hud.showToast('Temple Orb awakened �?" 12s cyan resonance cycle!');
6135     return;
6136   }
6137 
6138   if (state.exhibitId === 'squisher' && phase === 'click') {
6139     triggerSquishBoing();
6140     return;
6141   }
6142 
6143   if (state.exhibitId === 'castle' && phase === 'click') {
6144     cycleCastleMood();
6145     return;
6146   }
6147 
6148   if (phase === 'click') {
6149     const hits = rc.intersectObject(activeRoot, true);
6150     const found = findHitUserData(hits, 'placementId');
6151     if (found) {
6152       const plg = found.object?.userData?.plgFile || found.object?.parent?.userData?.plgFile || '';
6557       updateBoneChainVisuals();
6558     }
6559     if (state.exhibitId === 'figures') {
6560       applyDragonPuppets(dt);
6561     }
6562     if (state.exhibitId === 'car') {
6563       stepCarWind(dt);
6564     }
6565     if (state.exhibitId === 'monolith') {
6566       stepMonolithBlink(dt);
6567     }
6568     // Gentle opt-in vignetted CURRENT.WLD ride drift (keeps user head pose free!)
6569     if (state.currentRideActive && state.exhibitId === 'scuba') {
6570       const a = state.simTime * 0.14;
6571       camera.position.x = 76 + Math.cos(a) * 68;
6572       camera.position.z = Math.sin(a) * 58;
6573       camera.position.y = 14 + Math.sin(a * 1.7) * 10;
6574       controls.target.set(76, 6, 0);
6575     }
6576 
6577     state.bound.updateFx(dt, state.simTime);
6578     if (state.splitActive) {
6579       state.bound.updateSplitPlanes(camera, state.splitRatio);
6580     }
6581   }
6582 
6583   state.inspectorRefreshAccum += dt;
721     hlE.position.set(2, 5, 14);
722     const rimS = new THREE.DirectionalLight('#54d2ff', 0.55);
723     rimS.position.set(-8, 4, -8);
724     state.enhLightsGroup.add(ambE, hlE, rimS);
725     state.slabsHeadlightNodes.push(hlO, hlE, ambO, ambE);
726     state.slabsHeadlightOn = true;
727   } else if (exhibitId === 'castle') {
728     state.origLightsGroup.add(new THREE.AmbientLight('#dce8ff', 1.05));
729     const dO = new THREE.DirectionalLight('#ffffff', 1.45);
730     dO.position.set(120, 220, 140);
731     state.origLightsGroup.add(dO);
732 
733     const hemiC = new THREE.HemisphereLight('#ffd8aa', '#385432', 1.35);
734     const sunC = new THREE.DirectionalLight('#ffe0b2', 2.4);
735     sunC.position.set(180, 160, 140);
736     const coolC = new THREE.DirectionalLight('#7cc4ff', 0.85);
737     coolC.position.set(-140, 110, -160);
738     const grazingC = new THREE.DirectionalLight('#8ad0ff', 0.0);
739     grazingC.position.set(-160, 45, 130);
740     state.enhLightsGroup.add(hemiC, sunC, coolC, grazingC);
741     state.castleLights = { hemi: hemiC, sun: sunC, rim: coolC, grazing: grazingC };
742     state.castleMoodIdx = 0;
743   } else if (exhibitId === 'temple') {
744     state.templeOrbLights = [];
745     // Authentic 1997 temple.wrl warm orange + crimson directional lights flanking the nave
897   const vps =
898     state.mode === 'gap' && state.gapChamber
899       ? state.gapChamber.viewpoints || []
900       : state.bound?.sceneData?.viewpoints || [];
901   const vp = vps[index];
902   if (!vp) return;
903   state.viewpointIndex = index;
904   state.currentRideActive = false;
905   camera.position.set(...vp.position);
906   controls.target.set(...vp.target);
907   controls.update();
908   if (xrRig.inVR) xrRig.setRigPosition(vp.position[0], Math.max(0, vp.position[1] - 1.55), vp.position[2]);
909   hud.setActiveViewpointButton(index);
1488                 and lg_cancelled_by_tl and lg_cancelled_by_tl.get("phase") == "idle"
1489             )
1490 
1491             # 19. Castle "Paint the Sunset" �?" True Electric Aurora Night Sky w/ Warm Doorway Glow!
1492             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('castle', { edition: 'enhanced', viewpoint: 0 
})")
1493             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'castle'")
1494             page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); 
window.__ZIPPIELAND__.setCastleMood(2); window.__ZIPPIELAND__.stepSim(1.0); }")
1495             wait_frames(page, 8)
1496             assertions["castle_aurora_captured"] = True
1497             page.screenshot(path=str(OUT_DIR / "19_castle_aurora_night.png"))
1498             print("Captured 19_castle_aurora_night.png")
1499 
1500             # 20. THE MUSEUM IN THE GAP �?" Complete Triptych + "The Breath Between"!
820                 and chimes_after == chimes_before
821                 and ft_stress and ft_stress.get("ownedGeoCount") == 0
822                 and ft_stress.get("ownedMatCount") == 0
823                 and ft_stress.get("ownedTexCount") == 0
824                 and ft_mem_stress_after["geometries"] == ft_mem_stress_base["geometries"]
825                 and ft_mem_stress_after["textures"] == ft_mem_stress_base["textures"]
826             )
827 
828             # 13. 1996 Slab World (slabs.wrl, David R. Nadeau �?" diffuse/emissive/transparency regression!)
829             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('slabs', { edition: 'enhanced', viewpoint: 0 
})")
830             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'slabs'")
831             wait_frames(page, 10)
2548         print(f"FAIL: Sprint 39 Slab World Light Remembers failed: {assertions.get('slab_light_memory_state')}")
2549         failed = True
2550     if not assertions.get("slab_carryover_proven"):
2551         print(f"FAIL: Sprint 39 Slab World Carryover failed: {assertions.get('slab_carryover_state')}")
2552         failed = True
2553     if not assertions.get("first_touch_proven"):
2554         print(f"FAIL: Sprint 40 First Touch failed: {assertions.get('first_touch_state')}")
2555         failed = True
2556     if not assertions.get("gap_high_five_proven"):
2557         print(f"FAIL: High Five Across Time failed: pair={assertions.get('gap_high_five_pair')} 
state={assertions.get('gap_high_five_state')}")
2558         failed = True
2559     if not assertions.get("gap_wave_back_proven"):
2560         print(f"FAIL: The Hand That Waves Back failed: state={assertions.get('gap_wave_back_state')}")
2561         failed = True
2562     if not assertions.get("passport_restored_ok"):
2563         print(f"FAIL: Passport/stamps localStorage restore failed: 
count={assertions.get('passport_restored_count')} stamps={assertions.get('restored_stamps')}")
2564         failed = True
2565     if not assertions.get("hub_passport_alive_proven"):
17   createDaylightSkyDome,
535 function setGroupClipping(root, plane) {
568   const originalRoot = gltf.scene;
570   const enhancedRoot = gltf.scene.clone(true);
735     const carSky = createDaylightSkyDome(enhancedClipPlane, 'daylight');
756     const gardenSky = createDaylightSkyDome(enhancedClipPlane, 'golden');
484 function clearGroup(g) {
1024 function setPhotoMode(active, opts = {}) {
1034 if (elExitPhoto) elExitPhoto.addEventListener('click', () => setPhotoMode(false));
1222         onClick: () => setPhotoMode(!state.photoMode),
5233 function initTempleWelcome(bound) {
5356 function resetTempleWelcomeVisuals() {
5384 function stepTempleWelcome(dt) {
5803 function applyTempleOrbToVisuals() {
6292     setPhotoMode(!state.photoMode);
6938   getHandIsolationSnapshot: () => {
6954       angles: state.handSim?.getSegmentAnglesSnapshot?.() ?? {},
7142   setPhotoMode: (active, opts = {}) => setPhotoMode(active, opts),

Path                                                 LineNumber Line                                                   
----                                                 ---------- ----                                                   
D:\zippieland\player\src\main.js                            484 function clearGroup(g) {                               
D:\zippieland\player\src\main.js                           2271       const aim = xrRig.getTwoHandedAimState(SLAB_PR...
D:\zippieland\player\src\main.js                           6475       const aim = xrRig.getTwoHandedAimState(new THR...
D:\zippieland\player\src\visuals\advanced-shaders.js        411 export function createDaylightSkyDome(clipPlane = nu...
D:\zippieland\player\src\xr\xr-rig.js                       224   getTwoHandedAimState(targetWorldPos) {               
{
  "schemaVersion": "1.0.0",
  "exhibitId": "temple",
  "title": "Temple of the Orb",
  "creator": "David R. Nadeau",
  "era": "1997",
  "description": "Vaulted gothic VRML 2.0 sanctuary resolving vault.wrl & column.wrl with an interactive levitating 
orb, counter-rotating cyan rings, flickering point light, and willow1.wav audio.",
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
      "path": "temple.wrl",
      "sha256": "168c298e854fe9025a9f193264da1b74efe9555a21abdecbfe8196e6e4a15796"
    }
  },
  "stats": {
    "meshes": 108,
    "texturesEmbedded": 5,
    "inlineFiles": 2,
    "glbBytes": 419820
  },
  "editionBindings": {
    "original": {
      "label": "Original (1997 Source-Faithful)",
      "source": "original/scene.glb",
      "notes": "Exact gothic vaults (ccw FALSE), marble columns, embedded 1997 JPG textures, and unlit glowing orb."
    },
    "enhancedLite": {
      "label": "Enhanced-Lite (Procedural PBR / Lighting / Shader Preview �?" Same Source Geometry)",
      "source": "original/scene.glb",
      "aiGeneratedMeshes": false,
      "notes": "Same sanctuary geometry with normal-mapped stone/marble, electric-cyan emissive rings, and live 
flickering OrbLight."
    }
  },
  "provenanceClaims": [
    {
      "tag": "RECOVERED",
      "claim": "Complete temple.wrl + inline vault.wrl (ccw FALSE) & column.wrl, 5 embedded JPG textures, and 
untouched willow1.wav."
    },
    {
      "tag": "NEW",
      "claim": "Interactive Orb activation controls, Enhanced-Lite normal-mapped vaults, and glowing emissive ring 
shader boost."
{
  "schemaVersion": "1.0.0",
  "exhibitId": "temple",
  "format": "vrml2",
  "coordinateBasis": {
    "source": "right-handed, Y-up, +Z out of screen, meters (VRML 2.0)",
    "canonical": "right-handed, Y-up, +Z out of screen, meters"
  },
  "viewpoints": [
    {
      "id": "entry",
      "label": "Nave & Orb",
      "position": [
        0,
        1.75,
        7.6
      ],
      "target": [
        0,
        1.75,
        0
      ]
    },
    {
      "id": "orbClose",
      "label": "Orb & Rings",
      "position": [
        2.1,
        1.82,
        2.35
      ],
      "target": [
        0,
        1.625,
        0
      ]
    },
    {
      "id": "vaults",
      "label": "Gothic Vaults",
      "position": [
        -4.2,
        1.1,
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
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function matchlines($file,$pattern) 
{Select-String -Path $file -Pattern $pattern | ForEach-Object {"$($_.LineNumber) $($_.Line)"}};function 
lines($file,$start,$end) {$i=$start;Get-Content $file | Select-Object -Skip ($start-1) -First ($end-$start+1) | 
ForEach-Object {"$i $_"; $i++}};$b="player/src/visuals/edition-binder.js";$m="player/src/main.js";$f="player/src/visual
s/first-touch.js";$q="tools/qa/capture_screenshots.py";lines "player/src/visuals/advanced-shaders.js" 411 450; lines 
"player/src/xr/xr-rig.js" 224 259; lines $b 535 548; lines $m 484 490; lines $m 1024 1035; lines $m 1230 1258;lines $f 
243 318;lines $f 1054 1086; lines $f 887 918;lines $q 20 50; lines $q 85 111; lines $m 565 586; matchlines $q 
'"'toast|qa_screenshots|\\.png.*glob|unlink'" in D:\zippieland
 succeeded in 265ms:
411 export function createDaylightSkyDome(clipPlane = null, style = 'daylight') {
412   const isGolden = style === 'golden';
413   const mat = new THREE.ShaderMaterial({
414     side: THREE.BackSide,
415     depthWrite: false,
416     clipping: Boolean(clipPlane),
417     clippingPlanes: clipPlane ? [clipPlane] : [],
418     uniforms: {
419       uTime: { value: 0 },
420       uSunDir: { value: new THREE.Vector3(isGolden ? 0.45 : 0.35, isGolden ? 0.28 : 0.52, -0.82).normalize() },
421       uZenith: { value: new THREE.Color(isGolden ? '#1a3562' : '#1b64be') },
422       uHorizon: { value: new THREE.Color(isGolden ? '#f2a46c' : '#a8d8f8') },
423       uGround: { value: new THREE.Color(isGolden ? '#2a2232' : '#4a6b42') },
424       uAuroraStrength: { value: 0.0 },
425       uStarStrength: { value: 0.0 },
426       uSunColor: { value: new THREE.Color('#fff5d6') },
427       uSunSize: { value: 0.996 },
428       uSunIntensity: { value: 1.4 },
429       uHaloIntensity: { value: 0.42 },
430       uHaloColor: { value: new THREE.Color('#ffe0a6') },
431     },
432     vertexShader: /* glsl */ `
433       #include <common>
434       #include <clipping_planes_pars_vertex>
435       varying vec3 vDir;
436       void main() {
437         vDir = normalize(position);
438         vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
439         gl_Position = projectionMatrix * mvPosition;
440         #include <clipping_planes_vertex>
441       }
442     `,
443     fragmentShader: /* glsl */ `
444       #include <common>
445       #include <clipping_planes_pars_fragment>
446       uniform float uTime;
447       uniform vec3 uSunDir;
448       uniform vec3 uZenith;
449       uniform vec3 uHorizon;
450       uniform vec3 uGround;
224   getTwoHandedAimState(targetWorldPos) {
225     if (!this.inVR || !this.leftController || !this.rightController) {
226       return { bothAiming: false, separationMeters: 0 };
227     }
228     if (!this.leftController.userData.inputSource || !this.rightController.userData.inputSource) {
229       return { bothAiming: false, separationMeters: 0 };
230     }
231     if (!this.leftController.visible || !this.rightController.visible) {
232       return { bothAiming: false, separationMeters: 0 };
233     }
234     const p0 = new THREE.Vector3();
235     const p1 = new THREE.Vector3();
236     const d0 = new THREE.Vector3(0, 0, -1);
237     const d1 = new THREE.Vector3(0, 0, -1);
238     const m = new THREE.Matrix4();
239     this.leftController.updateMatrixWorld(true);
240     this.rightController.updateMatrixWorld(true);
241     p0.setFromMatrixPosition(this.leftController.matrixWorld);
242     p1.setFromMatrixPosition(this.rightController.matrixWorld);
243     d0.applyMatrix4(m.identity().extractRotation(this.leftController.matrixWorld)).normalize();
244     d1.applyMatrix4(m.identity().extractRotation(this.rightController.matrixWorld)).normalize();
245     const t0 = targetWorldPos.clone().sub(p0).normalize();
246     const t1 = targetWorldPos.clone().sub(p1).normalize();
247     return {
248       bothAiming: d0.dot(t0) > 0.72 && d1.dot(t1) > 0.72,
249       separationMeters: p0.distanceTo(p1),
250     };
251   }
252 
253   _buildWristHud() {
254     const group = new THREE.Group();
255     group.position.set(0, 0.14, -0.05);
256     group.rotation.x = -0.65;
257 
258     const buttons = [
259       { id: 'toggleTimeLens', label: 'Time Lens', y: 0.135, color: '#ffcf56' },
535 function setGroupClipping(root, plane) {
536   root.traverse((obj) => {
537     if ((obj.isMesh || obj.isPoints || obj.isLine) && obj.material) {
538       const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
539       for (const m of mats) {
540         m.clippingPlanes = plane ? [plane] : [];
541         m.clipShadows = false;
542       }
543     }
544   });
545 }
546 
547 export async function loadBoundExhibit(exhibitId, renderer) {
548   const base = `/exhibits/${exhibitId}`;
484 function clearGroup(g) {
485   while (g.children.length > 0) g.remove(g.children[0]);
486 }
487 
488 // Single source of truth for Original-mode background & exposure across ALL 13 exhibits!
489 function getOriginalExhibitEnv(exhibitId, bound) {
490   switch (exhibitId) {
1024 function setPhotoMode(active, opts = {}) {
1025   state.photoMode = Boolean(active);
1026   const chromeFree = state.photoMode && Boolean(opts.chromeFree);
1027   document.body.classList.toggle('photo-mode', state.photoMode);
1028   document.body.classList.toggle('photo-mode-clean', chromeFree);
1029   const exitBtn = document.getElementById('btn-exit-photo');
1030   if (exitBtn) exitBtn.classList.toggle('hidden', !state.photoMode || chromeFree);
1031 }
1032 
1033 const elExitPhoto = document.getElementById('btn-exit-photo');
1034 if (elExitPhoto) elExitPhoto.addEventListener('click', () => setPhotoMode(false));
1035 
1230 }
1231 
1232 async function enterExhibit(exhibitId, opts = {}) {
1233   clearExhibit();
1234   if (state.hub) state.hub.group.visible = false;
1235   state.mode = 'exhibit';
1236   state.exhibitId = exhibitId;
1237   state.edition = opts.edition || 'enhanced';
1238   state.splitActive = Boolean(opts.split);
1239   state.splitRatio = opts.splitRatio ?? 0.5;
1240   state.simTime = 0;
1241 
1242   const bound = await loadBoundExhibit(exhibitId, renderer);
1243   state.bound = bound;
1244 
1245   exhibitStage.add(bound.originalRoot);
1246   exhibitStage.add(bound.originalExtrasGroup);
1247   exhibitStage.add(bound.enhancedRoot);
1248   exhibitStage.add(bound.enhancedExtrasGroup);
1249   exhibitStage.add(bound.xrayRoot);
1250   state.xrayActive = Boolean(opts.xray);
1251   bound.setXRay(state.xrayActive);
1252 
1253   buildExhibitLights(exhibitId, bound.sceneData);
1254 
1255   // Set up exhibit-specific decoupled simulation
1256   const actionButtons = [];
1257   if (exhibitId === 'hand') {
1258     document.body.classList.add('exhibit-hand');
243 }
244 
245 export class FirstTouchController {
246   constructor({ spatialAudio, hud, onStateChange }) {
247     this.spatialAudio = spatialAudio;
248     this.hud = hud;
249     this.onStateChange = onStateChange;
250 
251     this.phase = 'idle'; // idle | awakening | trails | pinch_universe | palm_constellation | recollection | 
silhouette | fade
252     this.elapsed = 0;
253     this.completedCount = 0;
254     this.sim = null;
255     this.bound = null;
256     this.root = null;
257 
258     this.ownedGeos = new Set();
259     this.ownedMats = new Set();
260     this.ownedTexs = new Set();
261 
262     // Scene sub-groups
263     this.trailsGroup = null;
264     this.universeGroup = null;
265     this.constellationGroup = null;
266     this.echoGroup = null;
267 
268     // Distal anchors & trails
269     this.anchors = []; // [{ segnum, role, name, color, threeColor, obj, localTip, history[], coreGeo, coreMat, 
haloGeo, haloMat, bead, beadMat, headErr, awakened }]
270     this.palmObj = null;
271     this.palmCenterLocal = new THREE.Vector3();
272     this.trailsVisible = false;
273 
274     // Universe parts
275     this.uSeed = null;
276     this.uIco = null;
277     this.uDodeca = null;
278     this.uRings = [];
279     this.uStars = null;
280     this.uSatellite = null;
281     this.pinchMidLocal = new THREE.Vector3();
282     this.pinchGapMeters = 0;
283     this.pinchMidErr = 0;
284 
285     // Constellation parts
286     this.landmarks = []; // [{ id, line, mat, spark, sparkMat, basePos, startPos }]
287     this.arcLines = [];
288     this.arcMats = [];
289 
290     // Silhouette echo
291     this.echoUniqueSegs = 0;
292     this.echoCoreMat = null;
293     this.echoHaloMat = null;
294     this.echoMinY = 0;
295     this.echoMaxY = 1;
296 
297     // Audio one-shot tracking
298     this.firedUniverseCue = false;
299     this.firedConstellationCue = false;
300     this.firedSilhouetteCue = false;
301     this.toastHidden = false;
302 
303     // Quest 3 XR hand gesture state machine
304     this.xrPinchHold = 0;
305     this.xrOpenHold = 0;
306     this.xrRearmHold = 0;
307     this.xrRearmed = true;
308     this.xrTrackingActive = false;
309     this.xrPendingOpen = false;
310     this.xrHasSeenPinch = false;
311 
312     // Reusable scratch vectors/matrices (zero per-frame allocations!)
313     this._v0 = new THREE.Vector3();
314     this._v1 = new THREE.Vector3();
315     this._v2 = new THREE.Vector3();
316     this._tan = new THREE.Vector3();
317     this._perp = new THREE.Vector3();
318     this._m0 = new THREE.Matrix4();
1054         for (const lm of this.landmarks) lm.startPos.copy(this.pinchMidLocal);
1055       }
1056 
1057       const palmPos = this._getPalmRootPos(this._v0);
1058       const expandU = smoothstep(5.00, 6.15, t);
1059       const recolU = t >= 8.20 ? smoothstep(8.20, 8.95, t) : 0;
1060       const lineAlpha = t < 8.20 ? smoothstep(5.00, 5.45, t) : (1 - smoothstep(8.20, 8.70, t));
1061       const arcAlpha = t < 8.20 ? smoothstep(5.75, 6.35, t) * 0.38 : (1 - smoothstep(8.20, 8.42, t)) * 0.38;
1062 
1063       for (let i = 0; i < this.landmarks.length; i++) {
1064         const lm = this.landmarks[i];
1065         const a = (i * Math.PI) / 3 + (t - 6.6) * 0.16;
1066         const tx = palmPos.x + 0.90 * Math.cos(a) + (i === 4 ? -0.11 : (i === 5 ? 0.08 : 0));
1067         const ty = palmPos.y + 0.51 + 0.40 * Math.sin(a) + Math.sin(t * 1.9 + i) * 0.012;
1068         const tz = palmPos.z + 0.25 + 0.05 * Math.sin(a);
1069 
1070         this._v1.set(tx, ty, tz);
1071         if (recolU > 0) {
1072           lm.line.position.lerpVectors(this._v1, palmPos, recolU);
1073           lm.line.scale.setScalar(Math.max(0.05, 1.0 - recolU * 0.92));
1074         } else {
1075           lm.line.position.lerpVectors(lm.startPos, this._v1, expandU);
1076           lm.line.scale.setScalar(0.18 + expandU * 0.82);
1077         }
1078         lm.line.rotation.y = Math.sin(t * 0.85 + i * 1.1) * 0.32;
1079         lm.line.rotation.x = Math.sin(t * 0.55 + i) * 0.08;
1080         lm.mat.opacity = lineAlpha * 0.96;
1081         lm.sparkMat.opacity = recolU > 0
1082           ? (1 - smoothstep(8.75, 8.98, t)) * 0.95
1083           : (0.28 + 0.14 * Math.sin(t * 4.0 + i)) * expandU;
1084       }
1085 
1086       for (let i = 0; i < this.arcLines.length; i++) {
887     // While XR pinch is actively held without a buffered open gesture, hold elapsed inside pinch_universe (<= 
4.95s)
888     const holdForXrOpen = this.xrTrackingActive && this.xrHasSeenPinch && !this.xrPendingOpen;
889     if (holdForXrOpen && this.elapsed >= 4.90) {
890       this.elapsed = 4.90;
891     } else {
892       this.elapsed += dt;
893     }
894     // Consume buffered opening gesture as soon as we enter palm_constellation
895     if (this.xrPendingOpen && this.elapsed >= 5.00) {
896       this.xrPendingOpen = false;
897       this.xrHasSeenPinch = false;
898     }
899     const t = this.elapsed;
900 
901     // Auto-hide startup toast by 1.6s (strictly hidden on 12b, 12c, 12d!)
902     if (!this.toastHidden && t >= 1.6) {
903       this.toastHidden = true;
904       this.hud?.hideToast?.();
905     }
906 
907     // Complete cleanly at 11.20s
908     if (t >= PHASE_DURATION) {
909       this.completedCount += 1;
910       this.dispose(this.bound, baseHandSim);
911       this.onStateChange?.('idle');
912       return;
913     }
914 
915     // Determine phase
916     if (t >= 10.40) this.phase = 'fade';
917     else if (t >= 9.00) this.phase = 'silhouette';
918     else if (t >= 8.20) this.phase = 'recollection';
20 OUT_DIR = REPO_ROOT / "qa_screenshots"
21 PORT = 4179
22 URL = f"http://127.0.0.1:{PORT}"
23 
24 
25 def wait_for_server(url: str, timeout: float = 25.0) -> None:
26     deadline = time.time() + timeout
27     while time.time() < deadline:
28         try:
29             with urllib.request.urlopen(url, timeout=1.5) as resp:
30                 if resp.status == 200:
31                     return
32         except Exception:
33             pass
34         time.sleep(0.25)
35     raise RuntimeError(f"Vite dev server did not respond at {url} within {timeout}s")
36 
37 
38 def kill_proc_tree(proc: subprocess.Popen) -> None:
39     if proc.poll() is not None:
40         return
41     if os.name == "nt":
42         subprocess.run(
43             ["taskkill", "/F", "/T", "/PID", str(proc.pid)],
44             stdout=subprocess.DEVNULL,
45             stderr=subprocess.DEVNULL,
46             check=False,
47         )
48     else:
49         proc.terminate()
50     try:
85     assertions: dict[str, object] = {}
86 
87     try:
88         wait_for_server(URL)
89         print(f"Vite dev server ready at {URL}")
90 
91         with sync_playwright() as p:
92             browser = p.chromium.launch(
93                 channel="chrome",
94                 headless=True,
95                 args=[
96                     "--enable-webgl",
97                     "--ignore-gpu-blocklist",
98                     "--use-gl=angle",
99                     "--use-angle=swiftshader",
100                     "--enable-unsafe-swiftshader",
101                 ],
102             )
103             context = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
104             page = context.new_page()
105 
106             page.on(
107                 "console",
108                 lambda msg: console_errors.append(msg.text) if msg.type == "error" else None,
109             )
110             page.on("pageerror", lambda err: page_errors.append(str(err)))
111 
565   } else if (id === 'hand') {
566     scene.background = new THREE.Color(showEnhEnv ? '#090e1f' : origEnv.bgHex);
567     scene.fog = null;
568     renderer.toneMappingExposure = showEnhEnv ? 1.15 : origEnv.exposure;
569   } else if (id === 'slabs') {
570     scene.background = new THREE.Color(showEnhEnv ? '#090c14' : origEnv.bgHex);
571     scene.fog = null;
572     renderer.toneMappingExposure = showEnhEnv ? 1.18 : origEnv.exposure;
573   } else if (id === 'castle') {
574     const mood = CASTLE_MOODS[state.castleMoodIdx] || CASTLE_MOODS[0];
575     scene.background = new THREE.Color(showEnhEnv ? mood.fog : origEnv.bgHex);
576     scene.fog = showEnhEnv ? new THREE.FogExp2(mood.fog, mood.fogDensity) : null;
577     renderer.toneMappingExposure = showEnhEnv ? 1.12 : origEnv.exposure;
578   } else if (id === 'temple') {
579     scene.background = new THREE.Color(origEnv.bgHex);
580     scene.fog = showEnhEnv ? new THREE.FogExp2('#071224', 0.032) : null;
581     renderer.toneMappingExposure = showEnhEnv ? 1.18 : origEnv.exposure;
582   } else if (id === 'stairway') {
583     scene.background = new THREE.Color(showEnhEnv ? '#0b0820' : origEnv.bgHex);
584     scene.fog = showEnhEnv ? new THREE.FogExp2('#0e0a24', 0.022) : null;
585     renderer.toneMappingExposure = showEnhEnv ? 1.16 : origEnv.exposure;
586   } else if (id === 'squisher') {
6 screenshots into qa_screenshots/, and cleanly tears down the server process tree.
20 OUT_DIR = REPO_ROOT / "qa_screenshots"
641             ft_12b_toast_hidden = page.evaluate("() => 
document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
650             ft_12c_toast_hidden = page.evaluate("() => 
document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
658             ft_12d_toast_hidden = page.evaluate("() => 
document.getElementById('toast-banner')?.classList?.contains('hidden') ?? true")
752                 "p12b_toast_hidden": ft_12b_toast_hidden,
754                 "p12c_toast_hidden": ft_12c_toast_hidden,
756                 "p12d_toast_hidden": ft_12d_toast_hidden,
793                 and ft_12b_toast_hidden is True
798                 and ft_12c_toast_hidden is True
805                 and ft_12d_toast_hidden is True
1200             # Re-enter cleanly for crisp screenshot with single PERFECT SQUISH! (no conflicting duplicate toast!)

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function matchlines($file,$pattern) 
{Select-String -Path $file -Pattern $pattern | ForEach-Object {"$($_.LineNumber) $($_.Line)"}};function 
lines($file,$start,$end) {$i=$start;Get-Content $file | Select-Object -Skip ($start-1) -First ($end-$start+1) | 
ForEach-Object {"$i $_"; $i++}};$b="player/src/visuals/edition-binder.js";$m="player/src/main.js";$f="player/src/visual
s/first-touch.js";$q="tools/qa/capture_screenshots.py";matchlines $f '"'new THREE.Vector3|_tmp|tmpV|tmpA'; lines "'$f 
1051 1070;lines $m 6220 6237;matchlines $q '"'setQaManualClock|screenshots.*=|\\.png\\W+\\)' |Select-Object -Last 
18;Get-Content 'player/node_modules/three/src/objects/Line.js' |Select-String 'computeLineDistances\\(' -Context 
0,26;git status --porcelain" in D:\zippieland
 succeeded in 258ms:
271     this.palmCenterLocal = new THREE.Vector3();
281     this.pinchMidLocal = new THREE.Vector3();
313     this._v0 = new THREE.Vector3();
314     this._v1 = new THREE.Vector3();
315     this._v2 = new THREE.Vector3();
316     this._tan = new THREE.Vector3();
317     this._perp = new THREE.Vector3();
347     const corner = new THREE.Vector3();
433       const localTip = new THREE.Vector3();
666         startPos: new THREE.Vector3(),
703     const vTmp = new THREE.Vector3();
747     const palmLocal = this._getPalmRootPos(new THREE.Vector3());
838       return new THREE.Vector3(v.x, v.y, v.z);
1228       const corner = new THREE.Vector3();
1051         [523.25, 587.33, 659.25, 783.99, 880.0].forEach((f, idx) => {
1052           this.spatialAudio?.playChime(f, [(idx - 2) * 0.2, 1.0, 0.2], 0.28 + idx * 0.04);
1053         });
1054         for (const lm of this.landmarks) lm.startPos.copy(this.pinchMidLocal);
1055       }
1056 
1057       const palmPos = this._getPalmRootPos(this._v0);
1058       const expandU = smoothstep(5.00, 6.15, t);
1059       const recolU = t >= 8.20 ? smoothstep(8.20, 8.95, t) : 0;
1060       const lineAlpha = t < 8.20 ? smoothstep(5.00, 5.45, t) : (1 - smoothstep(8.20, 8.70, t));
1061       const arcAlpha = t < 8.20 ? smoothstep(5.75, 6.35, t) * 0.38 : (1 - smoothstep(8.20, 8.42, t)) * 0.38;
1062 
1063       for (let i = 0; i < this.landmarks.length; i++) {
1064         const lm = this.landmarks[i];
1065         const a = (i * Math.PI) / 3 + (t - 6.6) * 0.16;
1066         const tx = palmPos.x + 0.90 * Math.cos(a) + (i === 4 ? -0.11 : (i === 5 ? 0.08 : 0));
1067         const ty = palmPos.y + 0.51 + 0.40 * Math.sin(a) + Math.sin(t * 1.9 + i) * 0.012;
1068         const tz = palmPos.z + 0.25 + 0.05 * Math.sin(a);
1069 
1070         this._v1.set(tx, ty, tz);
6220 }, { passive: true });
6221 
6222 window.addEventListener('keydown', (e) => {
6223   if (state.mode === 'hub' && state.hub) state.hub.notifyUserActivity?.();
6224   const k = e.key.toLowerCase();
6225   // Sprint 36: intercept Shift+G BEFORE byHotkey so plain G continues playing G4 (1.498x)!
6226   if (state.mode === 'exhibit' && state.exhibitId === 'keyboard' && e.shiftKey && k === 'g') {
6227     if (!e.repeat) triggerKeyboardMemory();
6228     e.preventDefault();
6229     return;
6230   }
6231   // When inside Synthesizer Keyboard, let musical hotkeys (A�?"K, W/E/T/Y/U) play notes without hijacking!
6232   if (state.exhibitId === 'keyboard' && state.keyboardSim?.byHotkey.has(k)) {
6233     if (e.repeat) return;
6234     const keyObj = state.keyboardSim.byHotkey.get(k);
6235     playVisitorKeyboardNote(keyObj.id);
6236     return;
6237   }
1979             page.screenshot(path=str(OUT_DIR / "01j_hub_portal_conductor.png"))
1980             print("Captured 01j_hub_portal_conductor.png")
2063             page.screenshot(path=str(OUT_DIR / "01k_hub_living_score.png"))
2064             print("Captured 01k_hub_living_score.png")
2132             page.screenshot(path=str(OUT_DIR / "01l_hub_symphony_of_thirty.png"))
2133             print("Captured 01l_hub_symphony_of_thirty.png")
2197             page.screenshot(path=str(OUT_DIR / "01m_hub_eternal_encore.png"))
2198             print("Captured 01m_hub_eternal_encore.png")
2277             page.screenshot(path=str(OUT_DIR / "01b_hub_passport_alive.png"))
2278             print("Captured 01b_hub_passport_alive.png")
2291             page.screenshot(path=str(OUT_DIR / "01c_hub_museum_awakens.png"))
2292             print("Captured 01c_hub_museum_awakens.png")
2300             page.screenshot(path=str(OUT_DIR / "01d_hub_museum_dreams.png"))
2301             print("Captured 01d_hub_museum_dreams.png")
2347             page.screenshot(path=str(OUT_DIR / "01e_hub_constellation_of_memory.png"))
2348             print("Captured 01e_hub_constellation_of_memory.png")
2365             page.screenshot(path=str(OUT_DIR / "01f_curator_closeup.png"))
2366             print("Captured 01f_curator_closeup.png")

> 	computeLineDistances() {
  
  		const geometry = this.geometry;
  
  		// we assume non-indexed geometry
  
  		if ( geometry.index === null ) {
  
  			const positionAttribute = geometry.attributes.position;
  			const lineDistances = [ 0 ];
  
  			for ( let i = 1, l = positionAttribute.count; i < l; i ++ ) {
  
  				_vStart.fromBufferAttribute( positionAttribute, i - 1 );
  				_vEnd.fromBufferAttribute( positionAttribute, i );
  
  				lineDistances[ i ] = lineDistances[ i - 1 ];
  				lineDistances[ i ] += _vStart.distanceTo( _vEnd );
  
  			}
  
  			geometry.setAttribute( 'lineDistance', new Float32BufferAttribute( lineDistances, 1 ) );
  
  		} else {
  
> 			warn( 'Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.' );
  
  		}
  
  		return this;
  
  	}
  
  	/**
  	 * Returns `true` if this line intersects the given frustum.
  	 *
  	 * @param {Frustum|FrustumArray} frustum - The frustum to test.
  	 * @return {boolean} Whether this line intersects the given frustum or not.
  	 */
  	intersectsFrustum( frustum ) {
  
  		return frustum.intersectsObject( this );
  
  	}
  
  	/**
  	 * Computes intersection points between a casted ray and this line.
  	 *
  	 * @param {Raycaster} raycaster - The raycaster.
  	 * @param {Array<Object>} intersects - The target array that holds the intersection points.
  	 */
  	raycast( raycaster, intersects ) {



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player
@'
import {readFileSync} from \"node:fs\";
import {GLTFLoader} from \"three/addons/loaders/GLTFLoader.js\";
import {PerspectiveCamera,Vector3,Box3} from \"three\";
const buf=readFileSync('../exhibits/castle/original/scene.glb');
const {scene,parser}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'');
scene.updateMatrixWorld(true);
let tris=0,verts=0;
scene.traverse(m=>{if("'!m.isMesh)return;const pos=m.geometry.attributes.position;const box=new Box3().setFromObject(m,
true);console.log(parser.associations.get(m).meshes,m.name,m.userData.geomType,box.getCenter(new 
Vector3()).toArray().map(v=>+v.toFixed(5)),box.getSize(new 
Vector3()).toArray().map(v=>+v.toFixed(5)));verts+=pos.count;tris+=(m.geometry.index?.count??pos.count)/3})
console.log(verts,tris);
const cam=new 
PerspectiveCamera(56,1.6,.08,1200);cam.position.set(0,62,145);cam.lookAt(0,96,-200);cam.updateMatrixWorld(true);
for(let a of [[0,-1.5,-144.7],[0,-1.5,-84.7],[0,-1.5,-72.7],[0,-1.5,-64.7],[-15,238.4,-205],[-15,248.4,-205],[0,-1.5,-1
16],[84,-1.5,-200],[-84,-1.5,-200],[0,8.4,-144.75]]){let p=new 
Vector3(...a).project(cam);console.log(a,Math.round((1+p.x)*720),Math.round((1-p.y)*450))}
'"'@ | node --input-type=module -" in D:\zippieland
 succeeded in 184ms:
0 shape_1 Box [ 0, -1.6, 0 ] [ 2000, 0.01, 2000 ]
1 shape_2 Cylinder [ 0, 18.4, -200 ] [ 100, 40, 100 ]
2 shape_3 Box [ 0, 8.4, -148 ] [ 30, 20, 6 ]
3 shape_4 Box [ 0, 3.4, -145 ] [ 10, 10, 0.5 ]
4 shape_5 Cylinder [ -15, 13.4, -145 ] [ 10, 30, 10 ]
5 shape_6 Cone [ -15, 38.4, -145 ] [ 16, 20, 16 ]
6 shape_7 Cylinder [ 15, 13.4, -145 ] [ 10, 30, 10 ]
7 shape_8 Cone [ 15, 38.4, -145 ] [ 16, 20, 16 ]
8 shape_9 Cylinder [ -15, 68.4, -205 ] [ 50, 60, 50 ]
9 shape_10 Cylinder [ -15, 138.4, -205 ] [ 30, 80, 30 ]
10 MainRoofCone Cone [ -15, 208.4, -205 ] [ 46, 60, 46 ]
11 shape_12 Cylinder [ 20, 88.4, -185 ] [ 30, 100, 30 ]
12 MainRoofCone_1 Cone [ 20, 168.4, -185 ] [ 46, 60, 46 ]
13 shape_14 Cylinder [ 20, 93.4, -170 ] [ 10, 30, 10 ]
14 shape_15 Cone [ 20, 73.40001, -170.00001 ] [ 10, 10.00001, 10 ]
15 shape_16 Cone [ 20, 118.4, -170 ] [ 16, 20, 16 ]
16 shape_17 Cylinder [ 50, 78.4, -200 ] [ 20, 80, 20 ]
17 shape_18 Cone [ 50, 28.40001, -200.00003 ] [ 20, 20.00003, 20 ]
18 shape_19 Cone [ 50, 138.4, -200 ] [ 30, 40, 30 ]
19 shape_20 Cylinder [ 60, 83.4, -200 ] [ 10, 30, 10 ]
20 shape_21 Cone [ 60, 63.40001, -200.00001 ] [ 10, 10.00001, 10 ]
21 shape_22 Cone [ 60, 108.4, -200 ] [ 16, 20, 16 ]
22 shape_23 Cylinder [ -35.36, 78.4, -164.64 ] [ 20, 80, 20 ]
23 shape_24 Cone [ -35.36, 28.40001, -164.64003 ] [ 20, 20.00003, 20 ]
24 shape_25 Cone [ -35.36, 138.4, -164.64 ] [ 30, 40, 30 ]
25 shape_26 Cylinder [ -42.43, 83.4, -157.57 ] [ 10, 30, 10 ]
26 shape_27 Cone [ -42.43, 63.40001, -157.57001 ] [ 10, 10.00001, 10 ]
27 shape_28 Cone [ -42.43, 108.4, -157.57 ] [ 16, 20, 16 ]
28 shape_29 Cylinder [ 0, 78.4, -250 ] [ 20, 80, 20 ]
29 shape_30 Cone [ 0, 28.40001, -250.00003 ] [ 20, 20.00003, 20 ]
30 shape_31 Cone [ 0, 138.4, -250 ] [ 30, 40, 30 ]
31 shape_32 Cylinder [ 0, 83.4, -260 ] [ 10, 30, 10 ]
32 shape_33 Cone [ 0, 63.40001, -260.00001 ] [ 10, 10.00001, 10 ]
33 shape_34 Cone [ 0, 108.4, -260 ] [ 16, 20, 16 ]
1960 1404
[ 0, -1.5, -144.7 ] 720 725
[ 0, -1.5, -84.7 ] 720 776
[ 0, -1.5, -72.7 ] 720 790
[ 0, -1.5, -64.7 ] 720 800
[ -15, 238.4, -205 ] 685 123
[ -15, 248.4, -205 ] 685 101
[ 0, -1.5, -116 ] 720 746
[ 84, -1.5, -200 ] 931 694
[ -84, -1.5, -200 ] 509 694
[ 0, 8.4, -144.75 ] 720 694

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player
@'
import {readFileSync} from \"node:fs\";
import {GLTFLoader} from \"three/addons/loaders/GLTFLoader.js\";
import {PerspectiveCamera,Vector3,Box3,DoubleSide,Raycaster} from \"three\";
const buf=readFileSync('../exhibits/castle/original/scene.glb');
const {scene,parser}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'');
scene.updateMatrixWorld(true);
const arr=[];scene.traverse(m=>{if(m.isMesh)arr[parser.associations.get(m).meshes]=m});
const cam=new 
PerspectiveCamera(56,1.6,.08,1200);cam.position.set(0,62,145);cam.lookAt(0,96,-200);cam.updateMatrixWorld(true);
const ray=new Raycaster();let cnt=0,vis=0;
for(const [i,ys] of [[4,[15]],[6,[15]],[8,[62]],[9,[120,155]],[11,[61,124]],[13,[93]],[16,[53,108]],[19,[85]],[22,[53,1
08]],[25,[85]],[28,[53,108]],[31,[85]]]){
const v=arr[i].getWorldPosition(new Vector3()),r=arr[i].geometry.boundingBox.max.x;
for(let y of ys){
let ok=[],blocked=[],visible=[];
for(let a=0;a<360;a+=r===5?90:45){
let theta=(a+7.5)*Math.PI/180;let dir=new Vector3(Math.sin(theta),0,Math.cos(theta));
let p=v.clone().setY(y).addScaledVector(dir,r*Math.cos(Math.PI/24)+.1);
ray.set(p,dir);ray.far=1000;if(ray.intersectObjects(arr).length>0){blocked.push(a);continue}
cnt++;ok.push(a);ray.set(cam.position,p.clone().sub(cam.position).normalize());ray.far=p.distanceTo(cam.position)-.01;i
f("'!ray.intersectObjects(arr).length){visible.push(a);vis++}
}console.log(i,y,'"'ok',ok.join(','),'excluded',blocked.join(','),'visible',visible.join(','))
}}
console.log(cnt,vis)
'@ | node --input-type=module -" in D:\zippieland
 succeeded in 240ms:
4 15 ok 0,270 excluded 90,180 visible 0,270
6 15 ok 0,90 excluded 180,270 visible 0
8 62 ok 0,90,135,180,225,270 excluded 45,315 visible 0
9 120 ok 0,135,180,225,270 excluded 45,90,315 visible 0
9 155 ok 0,90,135,180,225,270,315 excluded 45 visible 0,270,315
11 61 ok 0,45,90,135,180,315 excluded 225,270 visible 0,45,315
11 124 ok 0,45,135,270,315 excluded 90,180,225 visible 0,45,270,315
13 93 ok 0,90 excluded 180,270 visible 0
16 53 ok 0,45,90,135,180 excluded 225,270,315 visible 0,45
16 108 ok 0,45,135,180 excluded 90,225,270,315 visible 0,45
19 85 ok 0,90,180 excluded 270 visible 0
22 53 ok 0,45,180,225,270,315 excluded 90,135 visible 0,45,270,315
22 108 ok 0,45,180,225,270 excluded 90,135,315 visible 0,45
25 85 ok 0,270 excluded 90,180 visible 0,270
28 53 ok 90,135,180,225,270 excluded 0,45,315 visible 
28 108 ok 90,135,225,270,315 excluded 0,45,180 visible 
31 85 ok 90,180,270 excluded 0 visible 
73 29

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player
@'
import {readFileSync} from \"node:fs\";
import {GLTFLoader} from \"three/addons/loaders/GLTFLoader.js\";
import {PerspectiveCamera,Vector3,Box3,DoubleSide,Raycaster} from \"three\";
const buf=readFileSync('../exhibits/castle/original/scene.glb');
const {scene,parser}=await new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'');
scene.updateMatrixWorld(true);
const arr=[];scene.traverse(m=>{if(m.isMesh)arr[parser.associations.get(m).meshes]=m});
const cam=new 
PerspectiveCamera(56,1.6,.08,1200);cam.position.set(0,62,145);cam.lookAt(0,96,-200);cam.updateMatrixWorld(true);
const coll=arr.map(m=>{const c=m.clone();c.material=m.material.clone();c.material.side=DoubleSide;c.matrixAutoUpdate=fa
lse;c.matrix.copy(m.matrixWorld);c.updateMatrixWorld(true);return c});const ray=new Raycaster();let cnt=0,vis=0,bad=0;
for(const [i,ys] of [[4,[15]],[6,[15]],[8,[62]],[9,[120,155]],[11,[61,124]],[13,[93]],[16,[53,108]],[19,[85]],[22,[53,1
08]],[25,[85]],[28,[53,108]],[31,[85]]]){
const v=arr[i].getWorldPosition(new Vector3()),r=arr[i].geometry.boundingBox.max.x;
for(let y of ys){
let ok=[],blocked=[],visible=[];
for(let a=0;a<360;a+=r===5?90:45){
let theta=(a+7.5)*Math.PI/180;let dir=new Vector3(Math.sin(theta),0,Math.cos(theta));
let p=v.clone().setY(y).addScaledVector(dir,r*Math.cos(Math.PI/24)+.1);
ray.set(p,dir);ray.far=1000;if(ray.intersectObjects(coll).length>0){blocked.push(a);continue}
cnt++;ok.push(a);ray.set(cam.position,p.clone().sub(cam.position).normalize());ray.far=p.distanceTo(cam.position)-.01;i
f("'!ray.intersectObjects(coll).length){visible.push(a);vis++}
}console.log(i,y,'"'ok',ok.join(','),'visible',visible.join(','))
}}
console.log(cnt,vis)
'@ | node --input-type=module -" in D:\zippieland
 succeeded in 239ms:
4 15 ok 0,270 visible 0,270
6 15 ok 0,90 visible 0
8 62 ok 0,90,135,180,225,270 visible 0
9 120 ok 0,135,180,225,270 visible 0
9 155 ok 0,90,135,180,225,270,315 visible 0,270,315
11 61 ok 0,45,90,135,180,315 visible 0,45,315
11 124 ok 0,45,135,270,315 visible 0,45,270,315
13 93 ok 0,90 visible 0
16 53 ok 0,45,90,135,180 visible 0,45
16 108 ok 0,45,135,180 visible 0,45
19 85 ok 0,90,180 visible 0
22 53 ok 0,45,180,225,270,315 visible 0,45,270,315
22 108 ok 0,45,180,225,270 visible 0,45
25 85 ok 0,270 visible 0,270
28 53 ok 90,135,180,225,270 visible 
28 108 ok 90,135,225,270,315 visible 
31 85 ok 90,180,270 visible 
73 29

codex
I verified the Hero Citadel projection with the repo’s Three.js loader. A 72 m bridge ends near screen row 790, about 
60 px above the dock. I also tested window placement against the castle geometry and found 73 outward-facing 
positions, with 29 centers visible from Hero Citadel.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'function matchlines($file,$pattern) 
{Select-String -Path $file -Pattern $pattern | ForEach-Object {"$($_.LineNumber) $($_.Line)"}};function 
lines($file,$start,$end) {$i=$start;Get-Content $file | Select-Object -Skip ($start-1) -First ($end-$start+1) | 
ForEach-Object {"$i $_"; $i++}};$b="player/src/visuals/edition-binder.js";$m="player/src/main.js";$f="player/src/visual
s/first-touch.js";$q="tools/qa/capture_screenshots.py";lines $m 6158 6220;lines $m 6504 6517;lines $b 560 594; lines 
$q 2365 2395;matchlines '"'player/src/ui/hud.js' 'Toast|btn-vr|textContent =.*Split';matchlines "'$m '"'getState:|mode 
=== .exhibit. && state.bound'; git status --short" in D:\zippieland
 succeeded in 305ms:
6158       hud.showToast(`Inspected: ${title ? title + ' A� ' : ''}${plg || found.value}`);
6159     }
6160   }
6161 }
6162 
6163 let pointerDownPos = null;
6164 renderer.domElement.addEventListener('pointermove', (e) => {
6165   if (state.timeLensActive) {
6166     state.timeLensPos.x = e.clientX / window.innerWidth;
6167     state.timeLensPos.y = 1.0 - e.clientY / window.innerHeight;
6168   }
6169   if (state.mode === 'hub' && state.hub) {
6170     state.hub.notifyUserActivity?.();
6171     pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
6172     pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
6173     raycaster.setFromCamera(pointer, camera);
6174     const symPhase = state.hub.getSymphonyPhase?.();
6175     if (symPhase === 'conducting_30') {
6176       const portalHits = raycaster.intersectObjects(state.hub.portalTargets, false);
6177       const pFound = findHitUserData(portalHits, 'portalExhibitId');
6178       if (pFound) state.hub.queueSymphonyPortal?.(pFound.value);
6179       return;
6180     }
6181     const condPhase = state.hub.getPortalConductorPhase?.();
6182     if (condPhase === 'conducting') {
6183       const portalHits = raycaster.intersectObjects(state.hub.portalTargets, false);
6184       const pFound = findHitUserData(portalHits, 'portalExhibitId');
6185       state.hub.handleConductorRay?.('mouse', pFound ? pFound.value : null);
6186       return;
6187     }
6188     if (!state.hubStampLocked) {
6189       const hits = raycaster.intersectObjects(state.hub.passportTargets || [], false);
6190       const found = findHitUserData(hits, 'passportStampId');
6191       if (found && state.earnedStamps.has(found.value)) {
6192         state.hub.focusPassportStamp?.(found.value);
6193       } else if (state.hub.getPassportFocusState?.().focusedStampId) {
6194         state.hub.focusPassportStamp?.(null);
6195       }
6196     }
6197   }
6198 });
6199 renderer.domElement.addEventListener('pointerdown', (e) => {
6200   if (state.mode === 'hub' && state.hub) state.hub.notifyUserActivity?.();
6201   pointerDownPos = { x: e.clientX, y: e.clientY };
6202   pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
6203   pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
6204   raycaster.setFromCamera(pointer, camera);
6205   if (state.exhibitId === 'keyboard') handleRayInteraction(raycaster, 'down');
6206 });
6207 renderer.domElement.addEventListener('pointerup', (e) => {
6208   const dist = pointerDownPos ? Math.hypot(e.clientX - pointerDownPos.x, e.clientY - pointerDownPos.y) : 0;
6209   pointer.x = (e.clientX / window.innerWidth) * 2 - 1;
6210   pointer.y = -(e.clientY / window.innerHeight) * 2 + 1;
6211   raycaster.setFromCamera(pointer, camera);
6212   if (state.exhibitId === 'keyboard') {
6213     handleRayInteraction(raycaster, 'up');
6214   } else if (dist < 6) {
6215     handleRayInteraction(raycaster, 'click');
6216   }
6217 });
6218 renderer.domElement.addEventListener('wheel', () => {
6219   if (state.mode === 'hub' && state.hub) state.hub.notifyUserActivity?.();
6220 }, { passive: true });
6504           if (dist < 180) {
6505             const look = new THREE.Vector3();
6506             camera.getWorldDirection(look);
6507             if (look.dot(toWhale.normalize()) > 0.965) {
6508               ww.aimSeconds += dt;
6509               if (ww.aimSeconds >= 2.0) triggerWhaleAnswer();
6510             } else {
6511               ww.aimSeconds = Math.max(0, ww.aimSeconds - dt * 0.5);
6512             }
6513           }
6514         }
6515         const sonar = state.bound.fxRefs?.whaleSonarRing;
6516         if (ww.pulseFlash > 0) {
6517           ww.pulseFlash = Math.max(0, ww.pulseFlash - dt * 0.85);
560     exhibitId === 'car' ? 'daylight' :
561     exhibitId === 'ogre_gallery' ? 'monolith' : 'studio';
562   const envMap = buildProceduralEnvMap(renderer, envStyle);
563 
564   // Complementary screen-aligned world-space clip planes for Archaeologist's Split Lens
565   const originalClipPlane = new THREE.Plane(new THREE.Vector3(-1, 0, 0), 0);
566   const enhancedClipPlane = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);
567 
568   const originalRoot = gltf.scene;
569   originalRoot.name = `${exhibitId}_OriginalRoot`;
570   const enhancedRoot = gltf.scene.clone(true);
571   enhancedRoot.name = `${exhibitId}_EnhancedLiteRoot`;
572   const xrayRoot = gltf.scene.clone(true);
573   xrayRoot.name = `${exhibitId}_XRayRoot`;
574   xrayRoot.visible = false;
575 
576   const fxRefs = {
577     monolithFireMats: new Map(),
578     monolithDissolveUniforms: new Map(),
579     animatedShaderMats: [],
580     keyboardStageMat: null,
581     oceanSurface: null,
582   };
583 
584   const uwUniforms = exhibitId === 'scuba' ? createUnderwaterUniforms() : null;
585 
586   // Build Original materials
587   originalRoot.traverse((obj) => {
588     if (!obj.isMesh) return;
589     obj.userData.placementId = obj.parent?.userData?.placementId || obj.userData?.placementId || obj.name;
590     obj.userData.plgFile = obj.userData?.plgFile || obj.parent?.userData?.plgFile || '';
591     obj.userData.title = obj.userData?.title || obj.parent?.userData?.title || '';
592     obj.userData.role = obj.userData?.role || obj.parent?.userData?.role;
593     obj.userData.monolithId = obj.userData?.monolithId || obj.parent?.userData?.monolithId;
594     obj.userData.keyId = obj.userData?.keyId || obj.parent?.userData?.keyId;
2365             page.screenshot(path=str(OUT_DIR / "01f_curator_closeup.png"))
2366             print("Captured 01f_curator_closeup.png")
2367 
2368             browser.close()
2369     finally:
2370         kill_proc_tree(proc)
2371 
2372     report = {
2373         "console_errors": console_errors,
2374         "page_errors": page_errors,
2375         "assertions": assertions,
2376     }
2377     (OUT_DIR / "qa_report.json").write_text(json.dumps(report, indent=2) + "\n", encoding="utf-8")
2378 
2379     print("\n=== QA REPORT ===")
2380     print(json.dumps(report, indent=2))
2381 
2382     failed = False
2383     if console_errors:
2384         print(f"FAIL: {len(console_errors)} console error(s)")
2385         failed = True
2386     if page_errors:
2387         print(f"FAIL: {len(page_errors)} page error(s)")
2388         failed = True
2389     if not assertions.get("scuba_toggle_preserves_clock"):
2390         print("FAIL: SCUBA edition toggle did not preserve clock")
2391         failed = True
2392     if not assertions.get("monolith_mid_fade"):
2393         print("FAIL: Monolith slabs did not fade mid-range")
2394         failed = True
2395     if assertions.get("keyboard_g4_pitch") != 1.498:
34     this.elBtnVr = document.getElementById('btn-vr');
37     this.elToast = document.getElementById('toast-banner');
43     this._toastTimer = null;
153       this.elBadge.textContent = 'SPLIT LENS � Original | Enhanced-Lite (Same Source Geometry)';
180   showToast(text, durationMs = 2600) {
181     this.elToast.textContent = text;
182     this.elToast.classList.remove('hidden');
183     if (this._toastTimer) clearTimeout(this._toastTimer);
184     this._toastTimer = setTimeout(() => {
185       this.elToast.classList.add('hidden');
189   hideToast() {
190     if (this._toastTimer) {
191       clearTimeout(this._toastTimer);
192       this._toastTimer = null;
194     this.elToast?.classList.add('hidden');
6452   } else if (state.mode === 'exhibit' && state.bound) {
6805   getState: () => ({

codex
# Sprint 41 — The Kingdom Draws Itself

**1997 Fairy-tale Castle · David R. Nadeau · 0 Meshy credits · 0 AI meshes**

I inspected the requested files directly on `feat/overnight-webxr-vertical-slice`, decoded the GLB, loaded it through 
the repository’s Three.js `GLTFLoader`, and inspected both existing Castle screenshots.

**My design recommendation is a 14.4-second architectural awakening.** The visitor watches the castle reveal its own 
construction, from its surveyed foundations to its highest scarlet spire. The original castle remains visible 
throughout.

The repo is unchanged. This is the implementation specification.

---

## 1. Verified geometry — the actual castle

The GLB contains **34 meshes, 81 nodes, 1,960 vertices, 1,404 triangles and four materials**.

| Primitive | Count | Purpose |
|---|---:|---|
| Cylinder | 13 | Citadel, gate towers, main towers and turrets |
| Cone | 18 | 11 scarlet roofs and 7 inverted supports |
| Box | 3 | Meadow, gatehouse and doorway |

The `Castle` parent translation is `[0, -1.6, -200]`. All coordinates below are world-space meters, Y-up, with +Z 
toward the visitor.

### Exact cylindrical architecture

Mesh IDs are zero-based GLB mesh indices.

| Mesh | Structure | Center X, Y, Z | Radius | Height | Bottom → top Y |
|---:|---|---|---:|---:|---:|
| 1 | Citadel base | 0, 18.4, -200 | 50 | 40 | -1.6 → 38.4 |
| 4 | Left entrance | -15, 13.4, -145 | 5 | 30 | -1.6 → 28.4 |
| 6 | Right entrance | 15, 13.4, -145 | 5 | 30 | -1.6 → 28.4 |
| 8 | Great keep lower | -15, 68.4, -205 | 25 | 60 | 38.4 → 98.4 |
| 9 | Great keep upper | -15, 138.4, -205 | 15 | 80 | 98.4 → 178.4 |
| 11 | Eastern keep | 20, 88.4, -185 | 15 | 100 | 38.4 → 138.4 |
| 13 | Eastern turret | 20, 93.4, -170 | 5 | 30 | 78.4 → 108.4 |
| 16 | Right tower | 50, 78.4, -200 | 10 | 80 | 38.4 → 118.4 |
| 19 | Right turret | 60, 83.4, -200 | 5 | 30 | 68.4 → 98.4 |
| 22 | Front-left tower | -35.36, 78.4, -164.64 | 10 | 80 | 38.4 → 118.4 |
| 25 | Front-left turret | -42.43, 83.4, -157.57 | 5 | 30 | 68.4 → 98.4 |
| 28 | Rear tower | 0, 78.4, -250 | 10 | 80 | 38.4 → 118.4 |
| 31 | Rear turret | 0, 83.4, -260 | 5 | 30 | 68.4 → 98.4 |

### Exact scarlet roofs

Each roof shares its corresponding cylinder’s X/Z center.

| Roof mesh | Supporting cylinder | Radius | Height | Eave → tip Y |
|---:|---:|---:|---:|---:|
| 5, 7 | 4, 6 | 8 | 20 | 28.4 → 48.4 |
| 10 | 9 | 23 | 60 | 178.4 → **238.4** |
| 12 | 11 | 23 | 60 | 138.4 → 198.4 |
| 15 | 13 | 8 | 20 | 108.4 → 128.4 |
| 18, 24, 30 | 16, 22, 28 | 15 | 40 | 118.4 → 158.4 |
| 21, 27, 33 | 19, 25, 31 | 8 | 20 | 98.4 → 118.4 |

The remaining seven cones are inverted by approximately π around X.

- Mesh 14 has radius 5, height 10, center Y 73.4.
- Meshes 17, 23, 29 have radius 10, height 20, center Y 28.4.
- Meshes 20, 26, 32 have radius 5, height 10, center Y 63.4.

**Critical distinction:** Only the eleven upward-facing cones receive coronation effects and pennants.

### Ground and entrance

| Mesh | Center | Dimensions |
|---|---|---|
| 0 — Meadow | `[0,-1.6,0]` | `2000 × 0.01 × 2000` |
| 2 — Gatehouse | `[0,8.4,-148]` | `30 × 20 × 6` |
| 3 — Door | `[0,3.4,-145]` | `10 × 10 × 0.5` |

The door’s actual visitor-facing surface is **Z = -144.75**, spanning X ±5 and Y -1.6 through 8.4.

The meadow surface is **Y = -1.595**.

All round architecture uses 24 radial segments. Match that faceting for close-fitting procedural overlays.

---

## 2. Architecture

Create `player/src/visuals/castle-awakens.js`.

```js
export class CastleAwakensController {
  bind(bound) {}
  trigger() {}
  step(dt) {}
  cancel() {}
  dispose() {}
  isActive() {}
  getDebugState() {}
}
```

Follow the modular `FirstTouchController` pattern.

```text
enhancedExtrasGroup
├── Existing golden sky dome
├── Existing shadow decals
├── Existing doorway PointLight
├── CastleGroundPolish
│   ├── MeadowVariation
│   └── ContactShadows
└── CastleAwakensRoot
    ├── Survey
    ├── Masonry
    ├── Coronation
    ├── Pennants
    ├── Windows
    └── Drawbridge
```

### Implementation contract

- Read GLB transforms once at bind time using `updateMatrixWorld(true)` and geometry bounds.
- Cache immutable tower, roof, gatehouse and doorway descriptors.
- Validate the expected `13 / 11 / 7 / 3` primitive classification.
- Never modify source geometry, materials, transforms, `origNodes`, `enhNodes` or `xrayNodes`.
- Build all transient geometry once per activation.
- Animate through shader uniforms, draw ranges, instance attributes and preallocated arrays.
- Use shared geometry and instancing for windows, pennants and repeated architectural elements.
- Use depth-tested additive ribbons with `depthWrite: false`. Occluded towers remain occluded.
- No render targets, bloom composer, new dynamic lights or external assets.

Resource ownership:

```js
this.ownedGeos = new Set();
this.ownedMats = new Set();
this.ownedTexs = new Set();
```

Maintain separate ownership for persistent ground polish. On completion or cancellation, detach the transient root, 
dispose each owned resource exactly once, clear references and return to `idle`. On exhibit exit, dispose both groups.

**Performance target:** ≤24 additional draw calls during the performance, ≤3 for persistent polish, zero per-frame 
geometry or texture allocation.

### Eligibility

```js
function isCastleDrawEligible() {
  return state.mode === 'exhibit'
    && state.exhibitId === 'castle'
    && state.edition === 'enhanced'
    && !state.splitActive
    && !state.timeLensActive
    && !state.xrayActive
    && Boolean(state.bound);
}
```

Explicitly cancel and hide new polish when entering incompatible modes. `edition-binder.js` leaves 
`enhancedExtrasGroup` visible during Split, so parent visibility alone is insufficient.

### Integration points in `main.js`

| Existing location | Addition |
|---|---|
| Imports around line 21 | Import controller |
| `setXRay()` around 792 | Cancel and synchronize eligibility |
| `setEdition()` around 821 | Cancel on Original or Split |
| `clearExhibit()` around 912 | Dispose controller and polish |
| Castle actions around 1434 | Add `btn-castle-draw` |
| `setTimeLens()` around 5718 | Cancel immediately |
| Keyboard around 6315 | Non-repeating `G` toggle |
| Live update before 6577 | `castleAwakens.step(dt)` |
| QA `stepSim()` before 6875 | `castleAwakens.step(d)` |
| Debug API around 6935 | Trigger, cancel, state and isolation hooks |

Use elapsed simulation time throughout. No `performance.now()` animation dependencies.

### Controls

- **G / Draw (G)** starts the performance. Press again to cancel immediately.
- Existing `btn-castle-sky` and canvas clicks continue cycling skies.
- Preserve XR wrist **Action** for the existing sky interaction.
- Optional XR Draw gesture uses `getTwoHandedAimState()` targeting `[0,96,-200]`, separation >0.42 m, held for 0.65 
seconds.
- Latch after activation until aim is released. Reset on tracking loss, exhibit exit or incompatible edition.

Leave the Hero Citadel camera stationary and preserve unrestricted OrbitControls and headset movement.

---

## 3. Five-phase choreography

**Duration: 14.40 seconds.**

Palette: architectural gold `#FFD36A`, champagne `#FFF0BC`, cyan `#56E9FF`, window amber `#FFB647`, royal crimson 
`#D73548`.

### I. `survey` — 0.00–2.40 s

*An architect begins drawing on the landscape.*

At Y = -1.48:

- Trace the citadel’s radius-50 footprint from its front center in two opposing directions.
- Trace both radius-5 entry towers.
- Trace the gatehouse rectangle X ±15, Z -151 through -145.
- Add a fine gold compass ring centered `[0,-1.48,-200]`, radius 84.
- Incorporate 72 radial ticks, four longer cardinal marks and a rotating cyan survey needle.
- Let a champagne point travel along each active trace.

Keep foundation lines approximately 0.55–0.85 m wide, with a softer surrounding glow.

**Hero capture — 2.10 s**

`14b_castle_survey_blueprint.png`

Completed footprints, almost-complete compass, moving survey light, unaltered sunset.

### II. `masonry` — 2.40–5.60 s

*The building remembers how it was constructed.*

Use procedural cylindrical shells following the thirteen actual wall surfaces, offset outward by 0.12 m.

Render luminous courses at 5 m vertical spacing.

| Structure | Rise interval |
|---|---|
| Citadel, gatehouse and entry towers | 2.40–3.45 |
| Great keep lower, eastern keep, large towers | 3.05–4.65 |
| Upper keep and small turrets | 4.05–5.60 |

- **140 cylindrical courses** across the 700 m combined cylinder height.
- Four gatehouse courses following the rectangular perimeter.
- Break the lower front courses around the doorway’s X ±5 opening.
- Give the leading edge a brilliant champagne line.
- Leave completed courses at approximately 18% opacity.
- Fade the survey compass after 3.30 s.

Use continuous shader-driven reveal with `smoothstep`, avoiding a stack of independently animated torus meshes.

### III. `coronation` — 5.60–8.80 s

*Light climbs the architecture.*

Generate eleven paired gold/cyan helical ribbons.

```js
theta = startAngle + turns * Math.PI * 2 * u;
x = cx + (radius + 0.65) * Math.sin(theta);
y = bottom + height * u;
z = cz + (radius + 0.65) * Math.cos(theta);
```

Use 1.5 turns for entry towers and small turrets, 2.5 for large towers and 3.5 for the keeps. Follow the great keep’s 
radius change from 25 to 15 at Y = 98.4.

| Roof group | Ignition begins |
|---|---:|
| Entry roofs | 6.55 s |
| Four small turret roofs | 7.05 s |
| Three large tower roofs | 7.55 s |
| Eastern keep | 8.15 s |
| Tallest keep | 8.50 s |

Each ignition reveals a thin gold eave, six tapered luminous roof ribs and a brief tip flare. Preserve the underlying 
scarlet material.

The tallest flare must terminate at **`[-15,238.4,-205]`**.

**Hero capture — 8.10 s**

`14c_castle_coronation_spirals.png`

Eight smaller roofs are illuminated, both main spirals remain prominent, and the tallest spire is approaching its 
climax.

### IV. `kingdom` — 8.80–12.40 s

*The empty castle becomes inhabited.*

#### Eleven procedural pennants

Anchor directly to the eleven measured roof tips.

| Roof class | Flag dimensions | Mast height |
|---|---:|---:|
| Main keeps | 13 × 5 m | 10 m |
| Large towers | 9 × 3.6 m | 7 m |
| Entry and small turrets | 6 × 2.5 m | 5 m |

Use a shared subdivided swallowtail ribbon with anchored vertex-shader flutter. Alternate crimson/gold and cyan/gold. 
Unfurl from 8.80–10.20 s.

#### Seventy-three golden windows

I tested candidate window anchors against the loaded GLB with Three.js raycasting.

**73 outward-clear window centers are available, with 29 visible from Hero Citadel.**

Use these world-space window rows:

| Cylinder IDs | Window center Y |
|---|---|
| 4, 6 | 15 |
| 8 | 62 |
| 9 | 120, 155 |
| 11 | 61, 124 |
| 13 | 93 |
| 16, 22, 28 | 53, 108 |
| 19, 25, 31 | 85 |

Placement algorithm:

- Start at 7.5° to align with a GLB facet center.
- Sample every 45° for larger cylinders and every 90° for radius-5 cylinders.
- Use radial distance `r * cos(π/24) + 0.10`.
- Reject candidates whose outward ray intersects castle geometry.
- Cache the remaining anchors at bind time.

Use one instanced arched-window shader with warm cores and restrained amber halos. Ignite sequentially from the 
entrance upward between 9.10 and 11.45 s.

#### Drawbridge

Begin with the existing doorway.

- Arch vertical sides at X ±5.
- Spring line Y = 3.4.
- Semicircular crown radius 5, apex Y = 8.4.
- Outline plane Z = -144.60.
- Bridge rails start at `[±5,-1.46,-144.60]`.
- Extend **72 m toward +Z**, ending at Z = -72.60.
- Reveal twelve evenly spaced luminous crosspieces.
- Animate from 10.15–11.65 s.

I verified the projection with the actual 56° camera. The bridge endpoint lands around screen Y = 790 at 1440×900, 
leaving approximately 60 px clearance above the dock.

**Hero capture — 11.85 s**

`14d_castle_kingdom_alive.png`

All eleven pennants unfurled, windows illuminated, completed drawbridge, soft roof highlights and no competing survey 
graphics.

### V. `golden_hour` — 12.40–14.40 s

*The drawing gradually becomes the landscape again.*

| Interval | Dissolve |
|---|---|
| 12.40–13.00 | Remaining spirals and roof ribs |
| 12.65–13.45 | Bridge dissolves from visitor toward entrance |
| 13.00–14.00 | Windows extinguish in descending order |
| 13.30–14.30 | Pennants furl into their masts |
| 14.40 | Dispose transient root, return to idle |

Leave only the subtle enhanced ground polish.

`golden_hour` is the phase name. It must never force a sky change. A visitor starting under Electric Aurora finishes 
under Electric Aurora.

---

## 4. Castle backlog polish

### What already exists

`edition-binder.js:183–224` provides the enhanced meadow through a green `MeshStandardMaterial`, cloned sand maps 
repeated 95×95, and roughness 0.94.

Lines 755–798 already provide:

- Golden daylight shader dome.
- Four radial shadow decals at Y = -1.52.
- Amber doorway PointLight at `[0,4.5,-143.5]`.

Preserve all of these.

### Richer meadow

Add a world-space procedural variation overlay inside `CastleGroundPolish`.

| Noise scale | Contribution |
|---|---|
| 46 m | Broad meadow color patches |
| 11 m | Irregular grass clusters |
| 2.4 m | Restrained fine variation |

Use deterministic seeded noise, muted olive and moss colors, approximately ±8% luminance variation, distance 
attenuation and derivative-based filtering. Retain the existing ground texture detail.

### Contact shadows

Add tighter contact falloffs around actual ground and architectural intersections.

- Citadel base at `(0,-200)`, radius 50.
- Entry towers at `(±15,-145)`, radius 5.
- Gatehouse rectangular perimeter.
- Upper tower seating rings at Y = 38.4 where supporting surfaces exist.
- Great keep shoulder at Y = 98.4.

Use soft signed-distance falloffs with maximum additional opacity around 0.16–0.22. Avoid meadow shadows directly 
beneath elevated cantilevered turrets.

**Preservation decision:** Activate the new ground polish gradually during the first successful awakening, retaining 
it for that Castle visit. Fresh entry remains visually identical to the current staging. Cancel before completion 
restores the previous polish state. This resolves the tension between richer persistent ground treatment and clean 
legacy captures.

---

## 5. Three Astra #40c polish items

### A. Slightly stronger silhouette halo

`first-touch.js:1122`

```diff
- this.echoHaloMat.uniforms.uOpacity.value = appear * 0.36 * fadeOp;
+ this.echoHaloMat.uniforms.uOpacity.value = appear * 0.46 * fadeOp;
```

Keep the existing 1.008 halo scale and core untouched.

### B. Reuse dashed-arc distance buffers

After line 673:

```js
ag.setAttribute('lineDistance', new THREE.BufferAttribute(new Float32Array(13), 1).setUsage(THREE.DynamicDrawUsage));
```

Replace line 1099, `al.computeLineDistances()`, with:

```js
const ld = al.geometry.attributes.lineDistance;
for (let k = 1; k <= 12; k++) ld.setX(k, ld.getX(k - 1) + this._v1.fromBufferAttribute(attr, 
k).distanceTo(this._v2.fromBufferAttribute(attr, k - 1))); ld.needsUpdate = true;
```

The existing `_v1` and `_v2` scratch vectors are available. This eliminates six replacement distance attributes per 
constellation update.

### C. Render intermediate stress-test frames

`capture_screenshots.py:725–731`

Change the evaluation callback to `async () => {`, then replace the existing loop body with these two lines:

```js
const z = window.__ZIPPIELAND__; z.triggerFirstTouch(); z.stepSim(c % 2 ? 3.5 : 6.6); await new Promise(r => 
requestAnimationFrame(() => requestAnimationFrame(r)));
if (c % 2) z.cancelFirstTouch(); else z.stepSim(4.75);
```

This preserves five completions at 11.35 s and five cancellations at 3.5 s while ensuring intermediate resources 
actually reach the renderer.

---

## 6. Dock layout

Retain every existing control.

```text
Hub | Original Enhanced-Lite Split Lens |
Hero Citadel  1997 Entry View  Spire Overview |
Sky: Golden Sunset  Draw (G)  Lens (O) |
X-Ray  CRT | Audio Off  Enter VR
```

Add the new action immediately after `btn-castle-sky`.

```js
actionButtons.push({
  id: 'btn-castle-draw',
  label: 'Draw (G)',
  onClick: () => triggerCastleDraw(),
});
```

Keep its label constant during playback and use `.active` highlighting.

The existing screenshot places Enter VR’s right edge around **1207 px**. The new button should comfortably fit under 
1300 px with current styling. No global CSS tightening is warranted.

If needed, use Castle-only horizontal padding of 7 px.

Test all four sky labels, Enhanced, Split and audio on/off.

```js
vrRight <= 1438
dock.scrollWidth === dock.clientWidth
```

---

## 7. Exact QA specification

Add the Sprint 41 block immediately after the existing `14_castle_1997.png` capture and before Temple.

### Deterministic captures

Use `setQaManualClock(true)`, Hero Citadel viewpoint 0, fresh Golden Sunset staging and real DOM `G`.

| Simulation time | Increment | Expected phase | Filename |
|---:|---:|---|---|
| 2.10 | 2.10 | `survey` | `14b_castle_survey_blueprint.png` |
| 4.60 | 2.50 | `masonry` | Telemetry only |
| 8.10 | 3.50 | `coronation` | `14c_castle_coronation_spirals.png` |
| 11.85 | 3.75 | `kingdom` | `14d_castle_kingdom_alive.png` |
| 13.40 | 1.55 | `golden_hour` | Telemetry only |
| 14.55 | 1.15 | `idle` | Cleanup verification |

Wait at least two animation frames after every step. Keep all three signature captures free of toast banners.

### Debug hooks

```js
triggerCastleDraw()
cancelCastleDraw()
getCastleDrawState()
getCastleIsolationSnapshot()
```

Record detailed diagnostics under `assertions["castle_draws_state"]`.

### Required `castle_draws_proven` predicates

| Category | Required result |
|---|---|
| Topology | 34 meshes, 13 cylinders, 11 roofs, 7 inverted supports, 3 boxes |
| Eligibility | Original, Split, Time Lens and X-Ray triggers all return `false` |
| Desktop | Real G and dock button both start and cancel |
| Survey | Four foundation outlines, compass radius 84, 72 ticks |
| Masonry | 13 cylindrical walls, 140 courses, 4 gatehouse courses |
| Coronation | 11 spiral pairs, 8 ignited roofs at 8.10 s, 11 by kingdom |
| Kingdom | 11 pennants, 73 lit windows, 12 bridge crosspieces |
| Anchor fidelity | Maximum roof-tip and doorway anchor error ≤0.001 m |
| Bridge | Length 72 ±0.001 m, end Z = -72.60 ±0.001 |
| Camera | Position and target drift ≤0.001 m |
| Sky | Mood index and all controlled sky/light values preserved |
| Isolation | Original, Enhanced source and X-Ray transform/material snapshots unchanged |
| Interruption | Every incompatible mode immediately returns controller to `idle` |
| Completion | Exactly one completion before stress testing |
| Disposal | Transient root absent, owned geometry/material/texture counts all zero |
| Ground | Polish visible only in eligible Enhanced mode |
| Dock | Right edge ≤1438 and `scrollWidth === clientWidth` |
| Lens regression | Original Castle sky RGB `[22,45,94]`, tolerance ±2 |
| Stability | Zero console errors and page errors |

### Stress test

Run ten alternating completion/cancellation cycles under the manual clock.

1. Warm up one completed performance, including persistent ground resources.
2. Capture renderer memory baseline.
3. Trigger each cycle.
4. Render actual intermediate frames at 2.10, 8.10 and 11.85 seconds for completion cycles, and 4.60 seconds for 
cancellation cycles.
5. Finish or cancel, then render two frames.
6. Require exact baseline geometry and texture counts after all ten cycles.

Add a real failure gate alongside `first_touch_proven` around line 2555.

```python
if not assertions.get("castle_draws_proven"):
    print(f"FAIL: Sprint 41 Castle: {assertions.get('castle_draws_state')}")
    failed = True
```

### Preserve the two existing Castle PNGs

I verified both tracked files.

| Reference | Current size | SHA-256 prefix |
|---|---:|---|
| `14_castle_1997.png` | 566,711 B | `9A6FC45E8A7589E7` |
| `19_castle_aurora_night.png` | 562,330 B | `3A64E5441FFB9060` |

Both contain the existing dock. Screenshot 19 also contains the existing Electric Aurora toast.

**Protect the tracked PNGs from overwrite.** Capture fresh regression candidates in memory or a temporary QA 
directory, compare the world rendering independently of the changed dock, and verify both tracked files’ full hashes 
remain unchanged.

Preserve the existing Aurora sequence at lines 1491–1498, including fresh exhibit entry, mood index 2 and 
`stepSim(1.0)`.

### Sprint acceptance

- **75/75** expected PNGs, including the existing 72.
- `castle_draws_proven: true`
- `first_touch_proven: true`
- `castle_tl_sky_parity: true`
- `castle_aurora_captured: true`
- 13/13 converter tests.
- Successful player build.
- Zero console/page errors.
- Zero GPU resource growth across ten cycles.
- Meshy spend unchanged at **371/3,000 credits**, with **2,629 remaining**.

---

## 8. Sprint 42 design seed

### 1997 Temple of the Orb — *The Cathedral of Light*

**0 Meshy credits · Zero AI meshes**

The natural next world is Nadeau’s 108-mesh Temple, following the architectural language established in Sprint 41.

| Phase | Experience |
|---|---|
| Invocation | A fingertip-sized golden light awakens inside the existing orb |
| Resonance | The two real ring sets emit expanding cyan and champagne wavefronts |
| Procession | Sequential light climbs the existing marble columns |
| Vault | Procedural luminous tracery follows the actual gothic vault geometry |
| Benediction | The nave fills with restrained suspended starlight before returning to its original atmosphere |

Fold in the outstanding Temple ring-visibility polish. Preserve the existing Orb Keeper ritual, passport stamp, audio 
and source animation.

The signature hero shot should look upward from the nave as the orb appears to illuminate the cathedral’s entire 
structure.

---

**Astra recommendation: approve Sprint 41 for implementation.** The strongest moment will be the transition from the 
paired coronation spirals into the inhabited kingdom at 11.85 seconds. The measured geometry supports it beautifully, 
including the drawbridge clearance and eleven distinct spire tips.

The choreography, performance budgets and QA thresholds above are proposed acceptance criteria. Geometry and camera 
projections were verified directly. Implementation, rendering and runtime acceptance testing remain pending.
tokens used
67,529
# Sprint 41 — The Kingdom Draws Itself

**1997 Fairy-tale Castle · David R. Nadeau · 0 Meshy credits · 0 AI meshes**

I inspected the requested files directly on `feat/overnight-webxr-vertical-slice`, decoded the GLB, loaded it through the repository’s Three.js `GLTFLoader`, and inspected both existing Castle screenshots.

**My design recommendation is a 14.4-second architectural awakening.** The visitor watches the castle reveal its own construction, from its surveyed foundations to its highest scarlet spire. The original castle remains visible throughout.

The repo is unchanged. This is the implementation specification.

---

## 1. Verified geometry — the actual castle

The GLB contains **34 meshes, 81 nodes, 1,960 vertices, 1,404 triangles and four materials**.

| Primitive | Count | Purpose |
|---|---:|---|
| Cylinder | 13 | Citadel, gate towers, main towers and turrets |
| Cone | 18 | 11 scarlet roofs and 7 inverted supports |
| Box | 3 | Meadow, gatehouse and doorway |

The `Castle` parent translation is `[0, -1.6, -200]`. All coordinates below are world-space meters, Y-up, with +Z toward the visitor.

### Exact cylindrical architecture

Mesh IDs are zero-based GLB mesh indices.

| Mesh | Structure | Center X, Y, Z | Radius | Height | Bottom → top Y |
|---:|---|---|---:|---:|---:|
| 1 | Citadel base | 0, 18.4, -200 | 50 | 40 | -1.6 → 38.4 |
| 4 | Left entrance | -15, 13.4, -145 | 5 | 30 | -1.6 → 28.4 |
| 6 | Right entrance | 15, 13.4, -145 | 5 | 30 | -1.6 → 28.4 |
| 8 | Great keep lower | -15, 68.4, -205 | 25 | 60 | 38.4 → 98.4 |
| 9 | Great keep upper | -15, 138.4, -205 | 15 | 80 | 98.4 → 178.4 |
| 11 | Eastern keep | 20, 88.4, -185 | 15 | 100 | 38.4 → 138.4 |
| 13 | Eastern turret | 20, 93.4, -170 | 5 | 30 | 78.4 → 108.4 |
| 16 | Right tower | 50, 78.4, -200 | 10 | 80 | 38.4 → 118.4 |
| 19 | Right turret | 60, 83.4, -200 | 5 | 30 | 68.4 → 98.4 |
| 22 | Front-left tower | -35.36, 78.4, -164.64 | 10 | 80 | 38.4 → 118.4 |
| 25 | Front-left turret | -42.43, 83.4, -157.57 | 5 | 30 | 68.4 → 98.4 |
| 28 | Rear tower | 0, 78.4, -250 | 10 | 80 | 38.4 → 118.4 |
| 31 | Rear turret | 0, 83.4, -260 | 5 | 30 | 68.4 → 98.4 |

### Exact scarlet roofs

Each roof shares its corresponding cylinder’s X/Z center.

| Roof mesh | Supporting cylinder | Radius | Height | Eave → tip Y |
|---:|---:|---:|---:|---:|
| 5, 7 | 4, 6 | 8 | 20 | 28.4 → 48.4 |
| 10 | 9 | 23 | 60 | 178.4 → **238.4** |
| 12 | 11 | 23 | 60 | 138.4 → 198.4 |
| 15 | 13 | 8 | 20 | 108.4 → 128.4 |
| 18, 24, 30 | 16, 22, 28 | 15 | 40 | 118.4 → 158.4 |
| 21, 27, 33 | 19, 25, 31 | 8 | 20 | 98.4 → 118.4 |

The remaining seven cones are inverted by approximately π around X.

- Mesh 14 has radius 5, height 10, center Y 73.4.
- Meshes 17, 23, 29 have radius 10, height 20, center Y 28.4.
- Meshes 20, 26, 32 have radius 5, height 10, center Y 63.4.

**Critical distinction:** Only the eleven upward-facing cones receive coronation effects and pennants.

### Ground and entrance

| Mesh | Center | Dimensions |
|---|---|---|
| 0 — Meadow | `[0,-1.6,0]` | `2000 × 0.01 × 2000` |
| 2 — Gatehouse | `[0,8.4,-148]` | `30 × 20 × 6` |
| 3 — Door | `[0,3.4,-145]` | `10 × 10 × 0.5` |

The door’s actual visitor-facing surface is **Z = -144.75**, spanning X ±5 and Y -1.6 through 8.4.

The meadow surface is **Y = -1.595**.

All round architecture uses 24 radial segments. Match that faceting for close-fitting procedural overlays.

---

## 2. Architecture

Create `player/src/visuals/castle-awakens.js`.

```js
export class CastleAwakensController {
  bind(bound) {}
  trigger() {}
  step(dt) {}
  cancel() {}
  dispose() {}
  isActive() {}
  getDebugState() {}
}
```

Follow the modular `FirstTouchController` pattern.

```text
enhancedExtrasGroup
├── Existing golden sky dome
├── Existing shadow decals
├── Existing doorway PointLight
├── CastleGroundPolish
│   ├── MeadowVariation
│   └── ContactShadows
└── CastleAwakensRoot
    ├── Survey
    ├── Masonry
    ├── Coronation
    ├── Pennants
    ├── Windows
    └── Drawbridge
```

### Implementation contract

- Read GLB transforms once at bind time using `updateMatrixWorld(true)` and geometry bounds.
- Cache immutable tower, roof, gatehouse and doorway descriptors.
- Validate the expected `13 / 11 / 7 / 3` primitive classification.
- Never modify source geometry, materials, transforms, `origNodes`, `enhNodes` or `xrayNodes`.
- Build all transient geometry once per activation.
- Animate through shader uniforms, draw ranges, instance attributes and preallocated arrays.
- Use shared geometry and instancing for windows, pennants and repeated architectural elements.
- Use depth-tested additive ribbons with `depthWrite: false`. Occluded towers remain occluded.
- No render targets, bloom composer, new dynamic lights or external assets.

Resource ownership:

```js
this.ownedGeos = new Set();
this.ownedMats = new Set();
this.ownedTexs = new Set();
```

Maintain separate ownership for persistent ground polish. On completion or cancellation, detach the transient root, dispose each owned resource exactly once, clear references and return to `idle`. On exhibit exit, dispose both groups.

**Performance target:** ≤24 additional draw calls during the performance, ≤3 for persistent polish, zero per-frame geometry or texture allocation.

### Eligibility

```js
function isCastleDrawEligible() {
  return state.mode === 'exhibit'
    && state.exhibitId === 'castle'
    && state.edition === 'enhanced'
    && !state.splitActive
    && !state.timeLensActive
    && !state.xrayActive
    && Boolean(state.bound);
}
```

Explicitly cancel and hide new polish when entering incompatible modes. `edition-binder.js` leaves `enhancedExtrasGroup` visible during Split, so parent visibility alone is insufficient.

### Integration points in `main.js`

| Existing location | Addition |
|---|---|
| Imports around line 21 | Import controller |
| `setXRay()` around 792 | Cancel and synchronize eligibility |
| `setEdition()` around 821 | Cancel on Original or Split |
| `clearExhibit()` around 912 | Dispose controller and polish |
| Castle actions around 1434 | Add `btn-castle-draw` |
| `setTimeLens()` around 5718 | Cancel immediately |
| Keyboard around 6315 | Non-repeating `G` toggle |
| Live update before 6577 | `castleAwakens.step(dt)` |
| QA `stepSim()` before 6875 | `castleAwakens.step(d)` |
| Debug API around 6935 | Trigger, cancel, state and isolation hooks |

Use elapsed simulation time throughout. No `performance.now()` animation dependencies.

### Controls

- **G / Draw (G)** starts the performance. Press again to cancel immediately.
- Existing `btn-castle-sky` and canvas clicks continue cycling skies.
- Preserve XR wrist **Action** for the existing sky interaction.
- Optional XR Draw gesture uses `getTwoHandedAimState()` targeting `[0,96,-200]`, separation >0.42 m, held for 0.65 seconds.
- Latch after activation until aim is released. Reset on tracking loss, exhibit exit or incompatible edition.

Leave the Hero Citadel camera stationary and preserve unrestricted OrbitControls and headset movement.

---

## 3. Five-phase choreography

**Duration: 14.40 seconds.**

Palette: architectural gold `#FFD36A`, champagne `#FFF0BC`, cyan `#56E9FF`, window amber `#FFB647`, royal crimson `#D73548`.

### I. `survey` — 0.00–2.40 s

*An architect begins drawing on the landscape.*

At Y = -1.48:

- Trace the citadel’s radius-50 footprint from its front center in two opposing directions.
- Trace both radius-5 entry towers.
- Trace the gatehouse rectangle X ±15, Z -151 through -145.
- Add a fine gold compass ring centered `[0,-1.48,-200]`, radius 84.
- Incorporate 72 radial ticks, four longer cardinal marks and a rotating cyan survey needle.
- Let a champagne point travel along each active trace.

Keep foundation lines approximately 0.55–0.85 m wide, with a softer surrounding glow.

**Hero capture — 2.10 s**

`14b_castle_survey_blueprint.png`

Completed footprints, almost-complete compass, moving survey light, unaltered sunset.

### II. `masonry` — 2.40–5.60 s

*The building remembers how it was constructed.*

Use procedural cylindrical shells following the thirteen actual wall surfaces, offset outward by 0.12 m.

Render luminous courses at 5 m vertical spacing.

| Structure | Rise interval |
|---|---|
| Citadel, gatehouse and entry towers | 2.40–3.45 |
| Great keep lower, eastern keep, large towers | 3.05–4.65 |
| Upper keep and small turrets | 4.05–5.60 |

- **140 cylindrical courses** across the 700 m combined cylinder height.
- Four gatehouse courses following the rectangular perimeter.
- Break the lower front courses around the doorway’s X ±5 opening.
- Give the leading edge a brilliant champagne line.
- Leave completed courses at approximately 18% opacity.
- Fade the survey compass after 3.30 s.

Use continuous shader-driven reveal with `smoothstep`, avoiding a stack of independently animated torus meshes.

### III. `coronation` — 5.60–8.80 s

*Light climbs the architecture.*

Generate eleven paired gold/cyan helical ribbons.

```js
theta = startAngle + turns * Math.PI * 2 * u;
x = cx + (radius + 0.65) * Math.sin(theta);
y = bottom + height * u;
z = cz + (radius + 0.65) * Math.cos(theta);
```

Use 1.5 turns for entry towers and small turrets, 2.5 for large towers and 3.5 for the keeps. Follow the great keep’s radius change from 25 to 15 at Y = 98.4.

| Roof group | Ignition begins |
|---|---:|
| Entry roofs | 6.55 s |
| Four small turret roofs | 7.05 s |
| Three large tower roofs | 7.55 s |
| Eastern keep | 8.15 s |
| Tallest keep | 8.50 s |

Each ignition reveals a thin gold eave, six tapered luminous roof ribs and a brief tip flare. Preserve the underlying scarlet material.

The tallest flare must terminate at **`[-15,238.4,-205]`**.

**Hero capture — 8.10 s**

`14c_castle_coronation_spirals.png`

Eight smaller roofs are illuminated, both main spirals remain prominent, and the tallest spire is approaching its climax.

### IV. `kingdom` — 8.80–12.40 s

*The empty castle becomes inhabited.*

#### Eleven procedural pennants

Anchor directly to the eleven measured roof tips.

| Roof class | Flag dimensions | Mast height |
|---|---:|---:|
| Main keeps | 13 × 5 m | 10 m |
| Large towers | 9 × 3.6 m | 7 m |
| Entry and small turrets | 6 × 2.5 m | 5 m |

Use a shared subdivided swallowtail ribbon with anchored vertex-shader flutter. Alternate crimson/gold and cyan/gold. Unfurl from 8.80–10.20 s.

#### Seventy-three golden windows

I tested candidate window anchors against the loaded GLB with Three.js raycasting.

**73 outward-clear window centers are available, with 29 visible from Hero Citadel.**

Use these world-space window rows:

| Cylinder IDs | Window center Y |
|---|---|
| 4, 6 | 15 |
| 8 | 62 |
| 9 | 120, 155 |
| 11 | 61, 124 |
| 13 | 93 |
| 16, 22, 28 | 53, 108 |
| 19, 25, 31 | 85 |

Placement algorithm:

- Start at 7.5° to align with a GLB facet center.
- Sample every 45° for larger cylinders and every 90° for radius-5 cylinders.
- Use radial distance `r * cos(π/24) + 0.10`.
- Reject candidates whose outward ray intersects castle geometry.
- Cache the remaining anchors at bind time.

Use one instanced arched-window shader with warm cores and restrained amber halos. Ignite sequentially from the entrance upward between 9.10 and 11.45 s.

#### Drawbridge

Begin with the existing doorway.

- Arch vertical sides at X ±5.
- Spring line Y = 3.4.
- Semicircular crown radius 5, apex Y = 8.4.
- Outline plane Z = -144.60.
- Bridge rails start at `[±5,-1.46,-144.60]`.
- Extend **72 m toward +Z**, ending at Z = -72.60.
- Reveal twelve evenly spaced luminous crosspieces.
- Animate from 10.15–11.65 s.

I verified the projection with the actual 56° camera. The bridge endpoint lands around screen Y = 790 at 1440×900, leaving approximately 60 px clearance above the dock.

**Hero capture — 11.85 s**

`14d_castle_kingdom_alive.png`

All eleven pennants unfurled, windows illuminated, completed drawbridge, soft roof highlights and no competing survey graphics.

### V. `golden_hour` — 12.40–14.40 s

*The drawing gradually becomes the landscape again.*

| Interval | Dissolve |
|---|---|
| 12.40–13.00 | Remaining spirals and roof ribs |
| 12.65–13.45 | Bridge dissolves from visitor toward entrance |
| 13.00–14.00 | Windows extinguish in descending order |
| 13.30–14.30 | Pennants furl into their masts |
| 14.40 | Dispose transient root, return to idle |

Leave only the subtle enhanced ground polish.

`golden_hour` is the phase name. It must never force a sky change. A visitor starting under Electric Aurora finishes under Electric Aurora.

---

## 4. Castle backlog polish

### What already exists

`edition-binder.js:183–224` provides the enhanced meadow through a green `MeshStandardMaterial`, cloned sand maps repeated 95×95, and roughness 0.94.

Lines 755–798 already provide:

- Golden daylight shader dome.
- Four radial shadow decals at Y = -1.52.
- Amber doorway PointLight at `[0,4.5,-143.5]`.

Preserve all of these.

### Richer meadow

Add a world-space procedural variation overlay inside `CastleGroundPolish`.

| Noise scale | Contribution |
|---|---|
| 46 m | Broad meadow color patches |
| 11 m | Irregular grass clusters |
| 2.4 m | Restrained fine variation |

Use deterministic seeded noise, muted olive and moss colors, approximately ±8% luminance variation, distance attenuation and derivative-based filtering. Retain the existing ground texture detail.

### Contact shadows

Add tighter contact falloffs around actual ground and architectural intersections.

- Citadel base at `(0,-200)`, radius 50.
- Entry towers at `(±15,-145)`, radius 5.
- Gatehouse rectangular perimeter.
- Upper tower seating rings at Y = 38.4 where supporting surfaces exist.
- Great keep shoulder at Y = 98.4.

Use soft signed-distance falloffs with maximum additional opacity around 0.16–0.22. Avoid meadow shadows directly beneath elevated cantilevered turrets.

**Preservation decision:** Activate the new ground polish gradually during the first successful awakening, retaining it for that Castle visit. Fresh entry remains visually identical to the current staging. Cancel before completion restores the previous polish state. This resolves the tension between richer persistent ground treatment and clean legacy captures.

---

## 5. Three Astra #40c polish items

### A. Slightly stronger silhouette halo

`first-touch.js:1122`

```diff
- this.echoHaloMat.uniforms.uOpacity.value = appear * 0.36 * fadeOp;
+ this.echoHaloMat.uniforms.uOpacity.value = appear * 0.46 * fadeOp;
```

Keep the existing 1.008 halo scale and core untouched.

### B. Reuse dashed-arc distance buffers

After line 673:

```js
ag.setAttribute('lineDistance', new THREE.BufferAttribute(new Float32Array(13), 1).setUsage(THREE.DynamicDrawUsage));
```

Replace line 1099, `al.computeLineDistances()`, with:

```js
const ld = al.geometry.attributes.lineDistance;
for (let k = 1; k <= 12; k++) ld.setX(k, ld.getX(k - 1) + this._v1.fromBufferAttribute(attr, k).distanceTo(this._v2.fromBufferAttribute(attr, k - 1))); ld.needsUpdate = true;
```

The existing `_v1` and `_v2` scratch vectors are available. This eliminates six replacement distance attributes per constellation update.

### C. Render intermediate stress-test frames

`capture_screenshots.py:725–731`

Change the evaluation callback to `async () => {`, then replace the existing loop body with these two lines:

```js
const z = window.__ZIPPIELAND__; z.triggerFirstTouch(); z.stepSim(c % 2 ? 3.5 : 6.6); await new Promise(r => requestAnimationFrame(() => requestAnimationFrame(r)));
if (c % 2) z.cancelFirstTouch(); else z.stepSim(4.75);
```

This preserves five completions at 11.35 s and five cancellations at 3.5 s while ensuring intermediate resources actually reach the renderer.

---

## 6. Dock layout

Retain every existing control.

```text
Hub | Original Enhanced-Lite Split Lens |
Hero Citadel  1997 Entry View  Spire Overview |
Sky: Golden Sunset  Draw (G)  Lens (O) |
X-Ray  CRT | Audio Off  Enter VR
```

Add the new action immediately after `btn-castle-sky`.

```js
actionButtons.push({
  id: 'btn-castle-draw',
  label: 'Draw (G)',
  onClick: () => triggerCastleDraw(),
});
```

Keep its label constant during playback and use `.active` highlighting.

The existing screenshot places Enter VR’s right edge around **1207 px**. The new button should comfortably fit under 1300 px with current styling. No global CSS tightening is warranted.

If needed, use Castle-only horizontal padding of 7 px.

Test all four sky labels, Enhanced, Split and audio on/off.

```js
vrRight <= 1438
dock.scrollWidth === dock.clientWidth
```

---

## 7. Exact QA specification

Add the Sprint 41 block immediately after the existing `14_castle_1997.png` capture and before Temple.

### Deterministic captures

Use `setQaManualClock(true)`, Hero Citadel viewpoint 0, fresh Golden Sunset staging and real DOM `G`.

| Simulation time | Increment | Expected phase | Filename |
|---:|---:|---|---|
| 2.10 | 2.10 | `survey` | `14b_castle_survey_blueprint.png` |
| 4.60 | 2.50 | `masonry` | Telemetry only |
| 8.10 | 3.50 | `coronation` | `14c_castle_coronation_spirals.png` |
| 11.85 | 3.75 | `kingdom` | `14d_castle_kingdom_alive.png` |
| 13.40 | 1.55 | `golden_hour` | Telemetry only |
| 14.55 | 1.15 | `idle` | Cleanup verification |

Wait at least two animation frames after every step. Keep all three signature captures free of toast banners.

### Debug hooks

```js
triggerCastleDraw()
cancelCastleDraw()
getCastleDrawState()
getCastleIsolationSnapshot()
```

Record detailed diagnostics under `assertions["castle_draws_state"]`.

### Required `castle_draws_proven` predicates

| Category | Required result |
|---|---|
| Topology | 34 meshes, 13 cylinders, 11 roofs, 7 inverted supports, 3 boxes |
| Eligibility | Original, Split, Time Lens and X-Ray triggers all return `false` |
| Desktop | Real G and dock button both start and cancel |
| Survey | Four foundation outlines, compass radius 84, 72 ticks |
| Masonry | 13 cylindrical walls, 140 courses, 4 gatehouse courses |
| Coronation | 11 spiral pairs, 8 ignited roofs at 8.10 s, 11 by kingdom |
| Kingdom | 11 pennants, 73 lit windows, 12 bridge crosspieces |
| Anchor fidelity | Maximum roof-tip and doorway anchor error ≤0.001 m |
| Bridge | Length 72 ±0.001 m, end Z = -72.60 ±0.001 |
| Camera | Position and target drift ≤0.001 m |
| Sky | Mood index and all controlled sky/light values preserved |
| Isolation | Original, Enhanced source and X-Ray transform/material snapshots unchanged |
| Interruption | Every incompatible mode immediately returns controller to `idle` |
| Completion | Exactly one completion before stress testing |
| Disposal | Transient root absent, owned geometry/material/texture counts all zero |
| Ground | Polish visible only in eligible Enhanced mode |
| Dock | Right edge ≤1438 and `scrollWidth === clientWidth` |
| Lens regression | Original Castle sky RGB `[22,45,94]`, tolerance ±2 |
| Stability | Zero console errors and page errors |

### Stress test

Run ten alternating completion/cancellation cycles under the manual clock.

1. Warm up one completed performance, including persistent ground resources.
2. Capture renderer memory baseline.
3. Trigger each cycle.
4. Render actual intermediate frames at 2.10, 8.10 and 11.85 seconds for completion cycles, and 4.60 seconds for cancellation cycles.
5. Finish or cancel, then render two frames.
6. Require exact baseline geometry and texture counts after all ten cycles.

Add a real failure gate alongside `first_touch_proven` around line 2555.

```python
if not assertions.get("castle_draws_proven"):
    print(f"FAIL: Sprint 41 Castle: {assertions.get('castle_draws_state')}")
    failed = True
```

### Preserve the two existing Castle PNGs

I verified both tracked files.

| Reference | Current size | SHA-256 prefix |
|---|---:|---|
| `14_castle_1997.png` | 566,711 B | `9A6FC45E8A7589E7` |
| `19_castle_aurora_night.png` | 562,330 B | `3A64E5441FFB9060` |

Both contain the existing dock. Screenshot 19 also contains the existing Electric Aurora toast.

**Protect the tracked PNGs from overwrite.** Capture fresh regression candidates in memory or a temporary QA directory, compare the world rendering independently of the changed dock, and verify both tracked files’ full hashes remain unchanged.

Preserve the existing Aurora sequence at lines 1491–1498, including fresh exhibit entry, mood index 2 and `stepSim(1.0)`.

### Sprint acceptance

- **75/75** expected PNGs, including the existing 72.
- `castle_draws_proven: true`
- `first_touch_proven: true`
- `castle_tl_sky_parity: true`
- `castle_aurora_captured: true`
- 13/13 converter tests.
- Successful player build.
- Zero console/page errors.
- Zero GPU resource growth across ten cycles.
- Meshy spend unchanged at **371/3,000 credits**, with **2,629 remaining**.

---

## 8. Sprint 42 design seed

### 1997 Temple of the Orb — *The Cathedral of Light*

**0 Meshy credits · Zero AI meshes**

The natural next world is Nadeau’s 108-mesh Temple, following the architectural language established in Sprint 41.

| Phase | Experience |
|---|---|
| Invocation | A fingertip-sized golden light awakens inside the existing orb |
| Resonance | The two real ring sets emit expanding cyan and champagne wavefronts |
| Procession | Sequential light climbs the existing marble columns |
| Vault | Procedural luminous tracery follows the actual gothic vault geometry |
| Benediction | The nave fills with restrained suspended starlight before returning to its original atmosphere |

Fold in the outstanding Temple ring-visibility polish. Preserve the existing Orb Keeper ritual, passport stamp, audio and source animation.

The signature hero shot should look upward from the nave as the orb appears to illuminate the cathedral’s entire structure.

---

**Astra recommendation: approve Sprint 41 for implementation.** The strongest moment will be the transition from the paired coronation spirals into the inhabited kingdom at 11.85 seconds. The measured geometry supports it beautifully, including the drawbridge clearance and eleven distinct spire tips.

The choreography, performance budgets and QA thresholds above are proposed acceptance criteria. Geometry and camera projections were verified directly. Implementation, rendering and runtime acceptance testing remain pending.

