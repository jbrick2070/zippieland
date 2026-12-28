codex : OpenAI Codex v0.180.0-alpha.5.1
At line:50 char:18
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
session id: 01a2bd3c-2707-7640-baa8-f434c7e8e20d
--------
user
You are Codex Astra designing **Milestone Sprint 44** for Zippieland (D:\zippieland), branch 
feat/overnight-webxr-vertical-slice:
**1992 REND386 Demo Room (Bernie Roehl, June 1992, ROOM5.WLD) — "The Room Remembers Its Inhabitant"**
(0 Meshy credits, zero AI meshes, Enhanced-only procedural layer inside enhancedExtrasGroup; completes ALL 
**13-of-13** individual exhibit showcases!).

Verified exact GLB topology & coordinates of exhibits/room/original/scene.glb (just inspected in Node):
- Totals: 215 meshes, 2,220 verts, 740 tris, 49 top-level nodes
- 4 Viewpoints:
  - vp 0 'Gallery & Metalman': pos [7.6, 1.55, -2], target [2.8, 1.15, -2.6]
  - vp 1 'Main Hall & Desk': pos [3.2, 1.55, -6.2], target [3.4, 0.7, -9.8]
  - vp 2 'Sunroom & Sofa': pos [4.2, 1.65, -9.2], target [6.5, 1, -12]
  - vp 3 'Exterior Road': pos [14.5, 3.6, -4.8], target [5.5, 1.4, -7.2]
- 2 Authentic Vr386VM animation tracks (MUST keep spinning untouched!):
  - ROOM5.WLD#task_51: spins ROOM5.WLD#40 (alias c6, CCONE6.PLG) at [7.5, 0.547, -1.4]
  - ROOM5.WLD#task_52: spins ROOM5.WLD#43 (alias mh, METHEAD.PLG, child of ROOM5.WLD#42 BLOCK.PLG) at [4.7, 1.401, 
-4.1]
- Key exact coordinates:
  - METALMAN.FIG (ROOM5WLD#50, 66 meshes): center [1.4, 1.025, -1.2], min [1.335, 0.125, -1.59], max [1.465, 1.925, 
-0.81]
  - BLOCK.PLG (ROOM5WLD#42, sculpbase): min [4.4, 0.001, -4.4], max [5.0, 1.001, -3.8] (top Y=1.001) + child 
METHEAD.PLG (ROOM5WLD#43, mh): min [4.44, 1.101, -4.34], max [4.96, 1.701, -3.86] -> EXACT 100mm Gap at Y=1.001..1.101 
centered at (4.7, 1.051, -4.1)!
  - DESK3.PLG (ROOM5WLD#44, 3 meshes): min [3.4, 0, -10.399], max [5.558, 0.935, -9.68]
  - BALL6.PLG (ROOM5WLD#49, 15 meshes on desk): center [4.2, 1.3, -10.0]
  - LAMP.PLG (ROOM5WLD#45, 3 meshes): center [0.7, 1.0, -9.5]
  - VWLOGO.PLG (ROOM5WLD#32): center [4.5, 1.8, -10.418]
  - SHELF.PLG (#33 [0.25,1.31,-6.8], #34 [4.25,1.31,-12.55], #35 [8.55,1.31,-7.0])
  - SOFA.PLG (#41 [7.549,0.53,-11.642]), RUG.PLG (#29 [7.0,0.002,-8.5])
  - Windows: BIGWIN (#11 x=8.8 z=-4.8..0, #15 x=2.4 z=-12.8..-10.4), WINDOW1 (#20 x=0.8..4.0 z=-2.8), WINDOW2 (#23 
x=5.6 z=-10.4..-7.2)
  - Note: in GLB node names dots are stripped (ROOM5WLD#50) while scene.json / bound.enhNodes uses ROOM5.WLD#50 — 
verify bound.enhNodes keys in repo!
- Archival PNGs to protect (expand ARCHIVAL_SHA256 from 6 -> 8!):
  - 10_room_1992.png: fe2f9b2ab32743a3ee9d771e3a0360129c410c60472a269466dbe4b9923322e4
  - 10b_room_hall_desk.png: 4a2e5dc1405dde6dd9822c9693138d1e70651b68811e006063ad61d53fc381de

Please also fold in all 3 Astra #43 non-blocking carryovers:
1. Remove the redundant second syncTransforms() call during normal rendered playback in main.js (already called inside 
sculpturesRemember.step()).
2. Restore courtyard polish synchronously when disabling X-Ray in setXRay() in main.js.
3. Strengthen Temple QA in capture_screenshots.py by asserting Cathedral is active immediately before Ritual 
interruption and explicitly gating duplicateDisposals === 0 in cathedral_light_proven & temple_regression_proven.

Please design a crisp, museum-grade, emotionally unforgettable **Sprint 44** spec covering:
1. Exact 5-phase choreography (~12.8s–13.5s, silent, zero camera moves, zero text banners):
   - I. Threshold (doorways/passageways & window frames traced in warm architectural drafting light)
   - II. Footsteps (restrained luminous floor impressions walking from Gallery through the corner passage into the 
Main Hall toward the Desk & Lamp)
   - III. Work (recovered DESK3.PLG, BALL6.PLG, LAMP.PLG, VWLOGO.PLG, and SHELF.PLG illuminate piece by piece from 
actual recovered GLB geometry!)
   - IV. Presence (Metalman's 66-mesh silhouette awakens as a quiet luminous architectural reflection/projection 
across the Gallery walls & floor — never mutating ROOM5.WLD#50!)
   - V. Departure (light withdraws across the floor toward the magenta BLOCK.PLG & spinning METHEAD.PLG, resolving 
into a razor-sharp glowing **100 mm cyan seam** suspended inside the exact Y=1.001..1.101 air gap pointing directly to 
the Museum in the Gap entrance!)
2. Persistent Enhanced-only Room polish (unlocked after first natural completion, current visit only, hidden in 
Original/Split/Time Lens/X-Ray) — e.g. subtle glowing 100 mm cyan seam whisper inside BLOCK/METHEAD + faint warm lamp 
pool on floor!
3. Exact controls (G / Visit (G) button alongside existing Enter 100mm Gap ✦ button, dock fit at 1440x900), mutual 
exclusion, and disposal instrumentation (_disposeOnce WeakSet).
4. Exact 3 new QA hero screenshots (e.g., 10c, 10d, 10e) + exact viewpoints & timestamps (bringing collection 81 -> 84 
PNGs!).
5. Brief **Sprint 45** seed! Now that ALL **13-of-13** individual exhibits have their own signature Enhanced 
remembrance showcase, what is the coolest, highest-impact next milestone for Zippieland VR/desktop (0 cr or smart 
Meshy use within 2,629 cr remaining)?

Keep it concise, concrete, and verified against the actual repo.

codex
I’ll check the Room assets, viewer controls, and screenshot tests against the branch, then use those findings to pin 
down the choreography and acceptance criteria.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git status --short --branch; Get-ChildItem 
-Name; rg --files -g 'AGENTS.md' -g 'main.js' -g 'capture_screenshots.py' -g '*[Tt]emple*' -g '*[Rr]emember*' -g 
'*ROOM5*' -g '*room*png' | Select-Object -First 100" in D:\zippieland
 exited 1 in 263ms:
## feat/overnight-webxr-vertical-slice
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
At line:2 char:51
+ git status --short --branch; Get-ChildItem -Name; rg --files -g 'AGEN ...
+                                                   ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git log -3 --oneline; git ls-files | 
Select-String -Pattern 'AGENTS.md|main.js"'$|capture_screenshots.py|[Rr]emember|ROOM5|room.*png|''^player/[''^/]+$'"'; 
Get-ChildItem player/src -Name; Get-ChildItem exhibits/room -Recurse -File | Select-Object FullName,Length; 
(Get-ChildItem qa_screenshots -Filter *.png).Count; Get-FileHash qa_screenshots/*room*png | Format-List; Get-Command 
node,python" in D:\zippieland
 succeeded in 342ms:
a952987 feat(ogre): Sprint 43 'The Sculptures Remember Their Making' + 3 carryovers (Astra #43 GO 9.8/10, 81 PNGs, 0 
cr)
21f00b4 feat(temple): Sprint 42 'The Cathedral of Light' + TempleRingRims (Astra #42b GO 9.8/10, 78 PNGs, 0 cr)
70cd40b feat(castle): Sprint 41 'The Kingdom Draws Itself' + First Touch polish (Astra #41b GO 9.8/10, 75 PNGs, 0 cr)

player/index.html
player/package-lock.json
player/package.json
player/src/main.js
player/src/visuals/sculptures-remember.js
player/studio-ref.html
player/vite.config.js
qa_screenshots/03b_scuba_whale_remembers.png
qa_screenshots/10_room_1992.png
qa_screenshots/10b_room_hall_desk.png
qa_screenshots/15b_temple_remembers.png
research/Astra_Sprint14_WhaleRemembers_QA.md
research/Astra_Sprint18_TempleRemembers_QA.md
sources/rend386/rend386_core/demo4/ROOM/ROOM5.WLD
tools/qa/capture_screenshots.py
audio
gap
hub
sim
ui
visuals
xr
main.js
studio-ref.js
style.css

FullName : D:\zippieland\exhibits\room\manifest.json
Length   : 2569


FullName : D:\zippieland\exhibits\room\credits\credits.json
Length   : 1953


FullName : D:\zippieland\exhibits\room\original\scene.glb
Length   : 236776


FullName : D:\zippieland\exhibits\room\scene\scene.json
Length   : 98741

81




Algorithm : SHA256
Hash      : 4A2E5DC1405DDE6DD9822C9693138D1E70651B68811E006063AD61D53FC381DE
Path      : D:\zippieland\qa_screenshots\10b_room_hall_desk.png

Algorithm : SHA256
Hash      : FE2F9B2AB32743A3EE9D771E3A0360129C410C60472A269466DBE4B9923322E4
Path      : D:\zippieland\qa_screenshots\10_room_1992.png




CommandType     Name                                               Version    Source                                   
-----------     ----                                               -------    ------                                   
Application     node.exe                                           25.9.0.0   C:\Program Files\nodejs\node.exe         
Application     python.exe                                         3.10.11... C:\Users\jeffr\AppData\Local\Programs\...



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git grep -n -Ei 
'enhNodes|sculpturesRemember|courtyard|setXRay|room\\b|enterGap|keyg|case .g.|enhancedExtrasGroup|cathedralLight' -- 
player/src/main.js; Get-Content exhibits/room/manifest.json; Get-Content 
sources/rend386/rend386_core/demo4/ROOM/ROOM5.WLD" in D:\zippieland
 succeeded in 147ms:
player/src/main.js:24:import { SculpturesRememberController } from './visuals/sculptures-remember.js';
player/src/main.js:388:  onToggleXRay: () => setXRay(!state.xrayActive),
player/src/main.js:421:const cathedralLight = new CathedralOfLightController({
player/src/main.js:423:  onStateChange: () => syncCathedralLightBtn(),
player/src/main.js:426:function isCathedralLightModeAllowed() {
player/src/main.js:438:function isCathedralLightEligible() {
player/src/main.js:443:  return isCathedralLightModeAllowed() && !welcomeBlocking && !ritualBlocking && !orbBlocking;
player/src/main.js:446:function syncCathedralLightBtn() {
player/src/main.js:449:    btn.disabled = !isCathedralLightEligible() && !cathedralLight.isActive();
player/src/main.js:450:    btn.classList.toggle('active', cathedralLight.isActive());
player/src/main.js:454:function triggerCathedralLight() {
player/src/main.js:455:  if (cathedralLight.isActive()) {
player/src/main.js:456:    cancelCathedralLight();
player/src/main.js:459:  if (!isCathedralLightEligible()) return false;
player/src/main.js:460:  const ok = cathedralLight.trigger();
player/src/main.js:461:  syncCathedralLightBtn();
player/src/main.js:465:function cancelCathedralLight() {
player/src/main.js:466:  const ok = cathedralLight.cancel();
player/src/main.js:467:  syncCathedralLightBtn();
player/src/main.js:471:const sculpturesRemember = new SculpturesRememberController({
player/src/main.js:491:    btn.disabled = !isOgreMakeModeAllowed() && !sculpturesRemember.isActive();
player/src/main.js:492:    btn.classList.toggle('active', sculpturesRemember.isActive());
player/src/main.js:497:  if (sculpturesRemember.isActive()) {
player/src/main.js:502:  const ok = sculpturesRemember.trigger();
player/src/main.js:509:  const ok = sculpturesRemember.cancel(allowed);
player/src/main.js:510:  sculpturesRemember.syncPersistentPolish(allowed);
player/src/main.js:600:    state.handSim.applyToNodeMap(state.bound.enhNodes);
player/src/main.js:606:    firstTouch.sim?.applyToNodeMap(state.bound.enhNodes);
player/src/main.js:616:      state.handSim.applyToNodeMap(state.bound.enhNodes);
player/src/main.js:634:    case 'room': return { bgHex: '#000000', exposure: 1.0 };
player/src/main.js:694:  } else if (id === 'room') {
player/src/main.js:808:  } else if (exhibitId === 'room') {
player/src/main.js:929:function setXRay(enabled) {
player/src/main.js:937:    cancelCathedralLight();
player/src/main.js:942:  syncCathedralLightBtn();
player/src/main.js:944:  if (state.bound) state.bound.setXRay(state.xrayActive);
player/src/main.js:1000:    cancelCathedralLight();
player/src/main.js:1011:  syncCathedralLightBtn();
player/src/main.js:1013:  sculpturesRemember.syncPersistentPolish(isOgreMakeModeAllowed());
player/src/main.js:1078:  cathedralLight.dispose();
player/src/main.js:1079:  sculpturesRemember.dispose();
player/src/main.js:1230:async function enterGapChamber(opts = {}) {
player/src/main.js:1338:      { label: '1992 Room', onClick: () => enterExhibit('room', { edition: 'enhanced', 
viewpoint: 0 }) },
player/src/main.js:1404:  exhibitStage.add(bound.enhancedExtrasGroup);
player/src/main.js:1407:  bound.setXRay(state.xrayActive);
player/src/main.js:1483:    } else if (exhibitId === 'room') {
player/src/main.js:1487:        onClick: () => enterGapChamber({ descent: true }),
player/src/main.js:1491:      sculpturesRemember.bind(bound);
player/src/main.js:1580:    cathedralLight.bind(bound);
player/src/main.js:1585:        cancelCathedralLight();
player/src/main.js:1594:        cancelCathedralLight();
player/src/main.js:1601:      onClick: () => triggerCathedralLight(),
player/src/main.js:1702:  syncCathedralLightBtn();
player/src/main.js:1704:  if (state.xrayActive) setXRay(true);
player/src/main.js:1899:  return whaleP ? state.bound.enhNodes.get(whaleP.id) : null;
player/src/main.js:1929:  bound.enhancedExtrasGroup.add(bubbles);
player/src/main.js:1954:  bound.enhancedExtrasGroup.add(banner);
player/src/main.js:2111:  bound.enhancedExtrasGroup.add(root);
player/src/main.js:2778:  bound.enhancedExtrasGroup.add(root);
player/src/main.js:3175:  bound.enhancedExtrasGroup.add(root);
player/src/main.js:3528:  state.bound.enhancedExtrasGroup.add(root);
player/src/main.js:3900:  bound.enhancedExtrasGroup.add(root);
player/src/main.js:4380:  return frameP ? state.bound.enhNodes.get(frameP.id) : null;
player/src/main.js:4458:  bound.enhancedExtrasGroup.add(rg);
player/src/main.js:4489:  bound.enhancedExtrasGroup.add(pg);
player/src/main.js:4523:  bound.enhancedExtrasGroup.add(banner);
player/src/main.js:4750:        const n = state.bound.enhNodes.get(p.id);
player/src/main.js:4766:  bound.enhancedExtrasGroup.add(fg);
player/src/main.js:4847:  bound.enhancedExtrasGroup.add(banner);
player/src/main.js:5136:  bound.enhancedExtrasGroup.add(ringMesh);
player/src/main.js:5160:  bound.enhancedExtrasGroup.add(trailPoints);
player/src/main.js:5194:  bound.enhancedExtrasGroup.add(banner);
player/src/main.js:5445:    bound.enhancedExtrasGroup.add(ring);
player/src/main.js:5451:  bound.enhancedExtrasGroup.add(aisleLight);
player/src/main.js:5512:  bound.enhancedExtrasGroup.add(banner);
player/src/main.js:5720:    if (cathedralLight.isActive()) cancelCathedralLight();
player/src/main.js:5745:  syncCathedralLightBtn();
player/src/main.js:5768:    cancelCathedralLight();
player/src/main.js:5914:    cancelCathedralLight();
player/src/main.js:5919:  syncCathedralLightBtn();
player/src/main.js:5920:  sculpturesRemember.syncPersistentPolish(isOgreMakeModeAllowed());
player/src/main.js:6049:  cathedralLight.syncRingRims(Boolean(
player/src/main.js:6056:    && !cathedralLight.isActive()
player/src/main.js:6087:  const activeNodes = state.edition === 'original' ? state.bound.origNodes : 
state.bound.enhNodes;
player/src/main.js:6119:    const eObj = state.bound.enhNodes.get(p.id);
player/src/main.js:6213:      else if (stampHit.value === 'time_traveler' || stampHit.value === 'midnight_maestro') 
enterGapChamber({ descent: true });
player/src/main.js:6265:      enterExhibit('room', { edition: 'enhanced', viewpoint: 0 });
player/src/main.js:6333:    cancelCathedralLight();
player/src/main.js:6487:    if (state.mode === 'exhibit') setXRay(!state.xrayActive);
player/src/main.js:6521:    triggerCathedralLight();
player/src/main.js:6669:      sculpturesRemember.step(dt, isOgreMakeModeAllowed());
player/src/main.js:6670:      sculpturesRemember.syncTransforms();
player/src/main.js:6689:      cathedralLight.step(dt, isCathedralLightModeAllowed() && !state.templeWelcome.active && 
!state.templeOrbSim.active);
player/src/main.js:6691:      syncCathedralLightBtn();
player/src/main.js:6753:        const wNode = whaleP ? state.bound.enhNodes.get(whaleP.id) : null;
player/src/main.js:6761:        const fNode = frameP ? state.bound.enhNodes.get(frameP.id) : null;
player/src/main.js:6830:      state.bound.enhancedExtrasGroup.visible = false;
player/src/main.js:6843:      state.bound.enhancedExtrasGroup.visible = true;
player/src/main.js:6860:      state.bound.enhancedExtrasGroup.visible = false;
player/src/main.js:6870:      state.bound.enhancedExtrasGroup.visible = true;
player/src/main.js:6896:    state.bound.enhancedExtrasGroup.visible = true;
player/src/main.js:6914:    state.bound.enhancedExtrasGroup.visible = false;
player/src/main.js:6975:    state.bound.enhancedExtrasGroup.visible = false;
player/src/main.js:6990:    state.bound.enhancedExtrasGroup.visible = true;
player/src/main.js:7083:        cathedralLight.step(d, isCathedralLightModeAllowed() && !state.templeWelcome.active && 
!(state.templeOrbSim?.active));
player/src/main.js:7084:        syncCathedralLightBtn();
player/src/main.js:7097:        sculpturesRemember.step(d, isOgreMakeModeAllowed());
player/src/main.js:7104:    if (state.exhibitId === 'ogre_gallery') sculpturesRemember.syncTransforms();
player/src/main.js:7111:      state.handSim.applyToNodeMap(state.bound.enhNodes);
player/src/main.js:7150:  setXRay: (v) => setXRay(v),
player/src/main.js:7184:      enh: pick(state.bound?.enhNodes),
player/src/main.js:7250:    cancelCathedralLight();
player/src/main.js:7254:  triggerCathedralLight: () => triggerCathedralLight(),
player/src/main.js:7255:  cancelCathedralLight: () => cancelCathedralLight(),
player/src/main.js:7256:  getCathedralLightState: () => ({
player/src/main.js:7257:    ...cathedralLight.getDebugState(),
player/src/main.js:7267:    ...sculpturesRemember.getDebugState(),
player/src/main.js:7387:  enterGapChamber: (opts = {}) => enterGapChamber(opts),
player/src/main.js:7579:    const wObj = whaleP ? state.bound.enhNodes.get(whaleP.id) : null;
player/src/main.js:7580:    const whObj = wheelP ? state.bound.enhNodes.get(wheelP.id) : null;
player/src/main.js:7593:    if (!state.bound || state.exhibitId !== 'room') return null;
player/src/main.js:7597:      const obj = p ? state.bound.enhNodes.get(p.id) : null;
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
      "source": "original/scene.glb",
      "notes": "Direct conversion using COLORS.DOC / ogre41_COLOR.DOC palette and flat REND386 shading."
    },
    "enhancedLite": {
      "label": "Enhanced-Lite (Procedural PBR / Lighting / Shader Preview �?" Same Source Geometry)",
      "source": "original/scene.glb",
      "aiGeneratedMeshes": false,
      "notes": "Uses the exact same source geometry, pivots, hierarchy, and motions with procedural PBR textures, 
lighting, and shader effects."
    }
  },
  "provenanceClaims": [
    {
      "tag": "RECOVERED",
      "claim": "Complete June 1992 ROOM5.WLD with 28 PLGs, METALMAN.FIG, surfacedef/surfacemap mappings, 10 
floor/ceiling polyobjs, and 2 sculspin tasks."
    },
    {
      "tag": "RECONSTRUCTED",
      "claim": "0.001 m/unit world scale from WORLDSCALE 1.0 and OGRE COLOR.DOC palette profile."
    },
    {
      "tag": "NEW",
      "claim": "Enhanced-Lite procedural plaster/brick/wood/metal PBR materials and warm architectural gallery 
lighting."
    }
  ],
  "uncertaintyLogCount": 0,
  "creditsRef": "rend386-demo4"
}
# A sample set of rooms

# Created by Bernie Roehl, June 1992
# for use with the REND386 package.

# For more information, contact broehl@sunee.uwaterloo.ca

worldscale 1.0	        # 1.0 mm per unit

hither            10    # anything closer than this gets clipped
yon         20000000    # anything farther than this doesn't get rendered

start 0,1600,0 0,0,0 2  # starting location, orientation and zoom
start 7800,1600,1300 -77,0,0 2

ambient 76

# Surface definitions:

surfacedef plaster   0x1fd8
surfacedef brick     0x11ff
surfacedef wood      0x12df
surfacedef painted   0x13f8
surfacedef glass1    0x3e00
surfacedef glass2    0x3a00
surfacedef tin       12
surfacedef carpet    0x4a
surfacedef greypaint 239
surfacedef bright    255
surfacedef grain     0x14e8
surfacedef artwork   4
surfacedef beige     0xfd
surfacedef blue      8    #123
surfacedef red       9    #123
surfacedef orange    10    #123
surfacedef cobble    239
surfacedef marble    0x1Df8
surfacedef steel1    0x28eF
surfacedef steel2    0x25eF
surfacedef teak      0x12ff
surfacedef mirror    0x2a00
surfacedef uglypaint 12


# Surface mappings:

surfacemap single1
surface 1 plaster

surfacemap single2
surface 1 brick

surfacemap single3
surface 1 wood

surfacemap double1
surface 1 painted
surface 2 brick

surfacemap double2
surface 1 brick
surface 2 painted

surfacemap double3
surface 2 plaster
surface 1 painted

surfacemap double4
surface 2 plaster
surface 1 brick

surfacemap wind1
surface 1 plaster
surface 2 glass1
surface 3 brick
surface 4 mirror
surface 5 tin

surfacemap wind2
surface 1 painted
surface 2 glass1
surface 3 tin
surface 4 glass2
surface 5 wood


surfacemap floorgrey
surface 1 carpet

surfacemap ceilgrey
surface 1 greypaint

surfacemap roadcolors
surface 1 cobble

surfacemap rugcolors
surface 1 beige
surface 2 blue
surface 3 red
surface 4 orange

surfacemap piccolors
surface 1 grain
surface 2 artwork
surface 3 mirror
surface 4 marble
surface 5 steel2

surfacemap pic2colors
surface 1 teak
surface 2 mirror

surfacemap basecolors
surface 1 marble
surface 2 marble
surface 3 marble
surface 4 marble
surface 5 marble
surface 6 marble

surfacemap sculptcolors
surface 1 steel1
surface 2 steel2

# Splits and associated surfaces:

split 0,0,0 0,1,0        0   # 0  (floor plane)
polyobj 4 carpet 800,0,0      800,0,2800   4000,0,2800  4000,0,0
polyobj 6 carpet 4000,0,2800  4000,0,4800  5600,0,4800  8800,0,4800  8800,0,0    4000,0,0
polyobj 6 carpet 0,0,4800     0,0,10400    2400,0,10400 5600,0,10400 5600,0,4800 4000,0,4800
polyobj 4 carpet 5600,0,10400 8800,0,10400 8800,0,4800  5600,0,4800
polyobj 5 carpet 2400,0,12800 8800,0,12800 8800,0,10400 5600,0,10400 2400,0,10400

split 0,2400,0 0,1,0    12   #    (ceiling plane)
polyobj 4 greypaint 4000,2400,0     4000,2400,2800	800,2400,2800   800,2400,0
polyobj 6 greypaint 4000,2400,0     8800,2400,0     8800,2400,4800  5600,2400,4800  4000,2400,4800  4000,2400,2800
polyobj 6 greypaint 4000,2400,4800  5600,2400,4800  5600,2400,10400 2400,2400,10400 0,2400,10400    0,2400,4800
polyobj 4 greypaint 5600,2400,4800  8800,2400,4800  8800,2400,10400 5600,2400,10400
polyobj 5 greypaint 2400,2400,10400 5600,2400,10400 8800,2400,10400 8800,2400,12800 2400,2400,12800


split 8800,1,0 1,0,0     1   # 1
object bigwin 1,1,1 0,0,0     8800,0,0        0  wind2
object wall1  80,48,4 0,90,0 8800,0,12800    0  single3   fixed  # H

split 0,1,0 0,0,1        2   # 2
object wall1  80,48,4  0,180,0 8800,0,0       0  single2   fixed  # I

split 0,1,10400 0,0,1    3   # 3
object wall2  56,48,4  0,0,0   0,0,10400      0  double1   fixed  # B

split 2401,10,11000 1,0,0 4   # 4
object bigwin 1,1,0.5 0,180,0 2400,0,12800    0  wind2     fixed  # F

split 2500,1,12800 0,0,1 5   # 5
object wall1  64,48,4  0,0,0   2400,0,12800   0  single1   fixed  # G

split 0,1,4000 1,0,0     6   # 6
object wall1  56,48,4  0,-90,0  0,0,4800       0  single1   fixed  # A

split 100,1,4800 0,0,1   7   # 7
object wall2  56,48,4  0,0,0   0,0,4800       0  double2   fixed  # C

split 4000,1,2000 1,0,0  8   # 8
object wall2  20,48,4  0,-90,0  4000,0,2800    0  double1   fixed  # L

split 800,1,2800 0,0,1   9   # 9
object window1 32,48,4 0,0,0   800,0,2800     0  wind2     fixed  # K

split 5600,1,5000 1,0,0 10   # 10
object wall2  8,48,4   0,-90,0  5600,0,4800    0  double4   fixed  # E
object wall2  16,12,4  0,-90,0  5600,1800,5600 0  double4   fixed  # M
object window2 32,48,4 0,90,0 5600,0,10400   0  wind1     fixed  # D

split 800,1,0 1,0,0     11   # 11
object wall1  28,48,4  0,-90,0  800,0,0        0  single1   fixed  # J

split 3000,1430,11000 0,1,0 13 # shelf 3 split
#split 6000,1430,3000  0,1,0 14 # shelf 1 split
split 6000,1430,6000 0,1,0 13  # shelf 4 split


split 3000,1430,6000 0,1,0 13  # shelf 2 split
#split 3000,850,9000 0,1,0 13   # desk split

endsplits


# Areas:

#area 200,10,5000     Office-lo
#area 200,1100,5000 	 Office-med
area 200,1500,5000 	 Office
area 6800,10,8000  	 Hall-lo
area 6800,1500,8000	 Hall-hi
area 1000,10,1000  	 Gallery
#area 6800,10,2000    Playroom-lo
area 6800,1500,2000  Playroom-hi
area 7000,10,11000   Sunroom-lo
area 7000,1500,11000 Sunroom-hi
area 1000,10,3000    Backyard
area 0,10,11000      Forest
area 9000,10,8000    Outside1
area 4000,10,-1000   Outside2
area 7000,10,15000   Outside3
area -100,10,100     Outside4
area 0,-100,0        Underground
area 0,2500,0        Sky

# A road outside:

object floor   40,1,20  0,0,0   8800,0,6000     0  roadcolors fixed
object floor   40,1,20  0,-45,0  12800,0,6000    0  roadcolors fixed
object floor   40,1,20  0,-90,0  15628,0,8828    0  roadcolors fixed
object floor   400,1,20 0,0,0   13628,0,12828   0  roadcolors fixed

# Now for some furnishings:

object rug     10,1,10  0,-90,0  7500,1,7500     0  rugcolors
object art     20,20,1  0,180,0 6500,1200,5     0  piccolors
object picture 20,20,1  0,180,0 4000,1200,4805  0  pic2colors
object vwlogo  6,6,6    0,180,0   4500,1800,10406   0  pic2colors


#object shelf 1,2,3 0,0,0 4550,1400,4800   256  . fixed
object shelf 4,2,2 0,-90,0 0,1400,5800     256  . fixed
object shelf 3,2,2 0,0,0 3500,1400,12800  256  . fixed
object shelf 4,2,2 0,90,0 8800,1400,8000 256  . fixed

# The following were all created using IRIT:

# A small forest:
object tree2     12,12,12        0,0,0     800,1,12000   0
object tree2     8,8,8           0,0,0    -800,1,14000   0
object tree2     14,16,14        0,0,0   -1200,1,19000   0

# A big fir tree:
object fir2 1,1,1  0,0,0  12000,0,3800 256 . fixed

# A toy:
object c6=ccone6  .05,.05,.05  0,0,0    7500,50,1400   0

# Some furniture:
object sofa       1,1,1           0,45,0  6500,1,12000   0  sofacolors
object sculpbase=block 6,10,6     0,0,0    4400,1,3800    0  basecolors
object mh=methead  4,4,4        0,180,0   300,1100,300    0 . sculpbase
object desk3 1.5,1.3,1 0,0,0 3400,0,9680  256 . fixed
object lamp .1,.1,.1 0,0,0 700,0,9500 256

#stuff on shelves, etc

object cone6    .02,.02,.02  0,0,0   4250,1440,12500   0
object metlcube 2,5,3        0,-30,0  8500,1440,7000    0
object wedge    3,2,3        0,-30,0   700,1440,6000    256
object ball6    6,6,6        0,0,0   4200,1000,10000   0

#el roboto:

figure metalman 1.3,1.5,1.3 0,-90,0 1400,800,1200

# Tasks:

#task spinner 50 c6;1,2,4,6,7,8,9,10
task sculspin 25 c6;0,-15,0
#task sculspin 25 sculpture;0,8,0
task sculspin 25 mh;0,8,0

# End of sample file

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git grep -nE 'enhNodes|function 
bind|gltfNode' -- player/src/visuals | Select-Object -First 60; git grep -nE 'room|ARCHIVAL_SHA256|cathedral_light_prov
en|temple_regression_proven|duplicateDisposals|ritual_interrupt|ogre_make|1440' -- tools/qa/capture_screenshots.py; 
Get-Content player/src/main.js | Select-Object -Index ((470..510)+(928..948)+(1475..1506)+(6488..6547)+(7590..7615)); 
Get-ChildItem player/src/ui -Name; Test-Path player/node_modules/three" in D:\zippieland
 succeeded in 272ms:
player/src/visuals/edition-binder.js:647:  const enhNodes = new Map();
player/src/visuals/edition-binder.js:678:  indexHierarchy(enhancedRoot, enhNodes, enhReps, enhDefs);
player/src/visuals/edition-binder.js:1309:    enhNodes,
player/src/visuals/first-touch.js:391:    const placementObjSet = new Set(bound.enhNodes.values());
player/src/visuals/first-touch.js:398:      this.palmObj = bound.enhNodes.get(palmSeg.placementId) || null;
player/src/visuals/first-touch.js:422:    // Apply initial pose to enhNodes before sampling initial trail positions
player/src/visuals/first-touch.js:423:    this.sim.applyToNodeMap(bound.enhNodes);
player/src/visuals/first-touch.js:430:      const obj = seg ? bound.enhNodes.get(seg.placementId) : null;
player/src/visuals/first-touch.js:700:    const placementObjSet = new Set(this.bound.enhNodes.values());
player/src/visuals/first-touch.js:712:      const obj = this.bound.enhNodes.get(seg.placementId);
player/src/visuals/first-touch.js:886:  /** Advance one substep (<= 1/60s), updating temporary sim, enhNodes, and all 
visuals. */
player/src/visuals/first-touch.js:948:    this.sim.applyToNodeMap(this.bound.enhNodes);
player/src/visuals/first-touch.js:1221:      baseHandSim.applyToNodeMap(bound.enhNodes);
player/src/visuals/sculptures-remember.js:416:      const node = bound.enhNodes?.get(id) ?? 
bound.enhancedRoot.getObjectByName(id);
tools/qa/capture_screenshots.py:26:ARCHIVAL_SHA256 = {
tools/qa/capture_screenshots.py:39:    for name, expected in ARCHIVAL_SHA256.items():
tools/qa/capture_screenshots.py:136:            context = browser.new_context(viewport={"width": 1440, "height": 900}, 
device_scale_factor=1)
tools/qa/capture_screenshots.py:591:            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('room', { 
edition: 'enhanced', viewpoint: 0 })")
tools/qa/capture_screenshots.py:592:            page.wait_for_function("() => 
window.__ZIPPIELAND__.getState().exhibitId === 'room' && window.__ZIPPIELAND__.getState().vmTicks > 0")
tools/qa/capture_screenshots.py:596:            assertions["room_metalman_check"] = mm_check
tools/qa/capture_screenshots.py:599:                assertions["room_metalman_connected"] = (py < cy < hy) and (0.4 < 
(hy - cy) < 0.85)
tools/qa/capture_screenshots.py:601:                assertions["room_metalman_connected"] = False
tools/qa/capture_screenshots.py:602:            page.screenshot(path=str(OUT_DIR / "10_room_1992.png"))
tools/qa/capture_screenshots.py:603:            print("Captured 10_room_1992.png")
tools/qa/capture_screenshots.py:606:            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('room', { 
edition: 'enhanced', viewpoint: 1 })")
tools/qa/capture_screenshots.py:608:            page.screenshot(path=str(OUT_DIR / "10b_room_hall_desk.png"))
tools/qa/capture_screenshots.py:609:            print("Captured 10b_room_hall_desk.png")
tools/qa/capture_screenshots.py:811:            assertions["ogre_make_state"] = og_state_compact
tools/qa/capture_screenshots.py:812:            assertions["ogre_make_proven"] = bool(
tools/qa/capture_screenshots.py:830:                and og_done.get("duplicateDisposals") == 0 and 
og_done.get("disposals", 0) > 0
tools/qa/capture_screenshots.py:837:                and og_stress.get("duplicateDisposals") == 0
tools/qa/capture_screenshots.py:1633:            assertions["cathedral_light_proven"] = bool(
tools/qa/capture_screenshots.py:1699:            assertions["temple_regression_proven"] = bool(
tools/qa/capture_screenshots.py:2014:                px_tl = im.getpixel((int(1440 * 0.44), int(900 * 0.36)))
tools/qa/capture_screenshots.py:2016:                px_orig = orig_im.getpixel((int(1440 * 0.44), int(900 * 0.36)))
tools/qa/capture_screenshots.py:2027:                c_px = 
Image.open(io.BytesIO(c_bytes)).convert("RGB").getpixel((int(1440 * 0.20), int(900 * 0.28)))
tools/qa/capture_screenshots.py:2036:                sq_px = 
Image.open(io.BytesIO(sq_bytes)).convert("RGB").getpixel((int(1440 * 0.20), int(900 * 0.28)))
tools/qa/capture_screenshots.py:2122:            assertions["scuba_dock_fits_1440"] = bool(scuba_vr_right <= 1438)
tools/qa/capture_screenshots.py:2352:            assertions["gap_dock_fits_1440"] = bool(vr_btn_right <= 1440)
tools/qa/capture_screenshots.py:3059:    if not assertions.get("room_metalman_connected"):
tools/qa/capture_screenshots.py:3060:        print(f"FAIL: Metalman connectedness check failed: 
{assertions.get('room_metalman_check')}")
tools/qa/capture_screenshots.py:3149:    if not assertions.get("midnight_encore_proven") or not 
assertions.get("gap_dock_fits_1440") or not assertions.get("hub_maestro_bow_proven"):
tools/qa/capture_screenshots.py:3211:    if not assertions.get("cathedral_light_proven"):
tools/qa/capture_screenshots.py:3214:    if not assertions.get("temple_regression_proven"):
tools/qa/capture_screenshots.py:3217:    if not assertions.get("ogre_make_proven"):
tools/qa/capture_screenshots.py:3218:        print(f"FAIL: Sprint 43 OGRE Make failed: 
{assertions.get('ogre_make_state')}")
const sculpturesRemember = new SculpturesRememberController({
  hud,
  onStateChange: () => syncOgreMakeBtn(),
});

function isOgreMakeModeAllowed() {
  return (
    state.mode === 'exhibit' &&
    state.exhibitId === 'ogre_gallery' &&
    state.edition === 'enhanced' &&
    !state.splitActive &&
    !state.timeLensActive &&
    !state.xrayActive &&
    Boolean(state.bound)
  );
}

function syncOgreMakeBtn() {
  const btn = document.getElementById('btn-ogre-make');
  if (btn) {
    btn.disabled = !isOgreMakeModeAllowed() && !sculpturesRemember.isActive();
    btn.classList.toggle('active', sculpturesRemember.isActive());
  }
}

function triggerOgreMake() {
  if (sculpturesRemember.isActive()) {
    cancelOgreMake();
    return true;
  }
  if (!isOgreMakeModeAllowed()) return false;
  const ok = sculpturesRemember.trigger();
  syncOgreMakeBtn();
  return ok;
}

function cancelOgreMake() {
  const allowed = isOgreMakeModeAllowed();
  const ok = sculpturesRemember.cancel(allowed);
  sculpturesRemember.syncPersistentPolish(allowed);
  syncOgreMakeBtn();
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
      ? ` A� BARREL.PLG: 24v/44t A� WHEEL.PLG: 40v/56t A� SAIL.PLG: 11vA-3 
(userep=${state.vm?.nodes.get(state.bound.sceneData.placements.find((p) => 
p.plgFile?.toUpperCase().includes('SAIL.PLG'))?.id)?.activeRep ?? 1})`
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
        label: 'Enter 100mm Gap �o�',
        onClick: () => enterGapChamber({ descent: true }),
      });
    } else if (exhibitId === 'ogre_gallery') {
      document.body.classList.add('exhibit-ogre_gallery');
      sculpturesRemember.bind(bound);
      actionButtons.push({
        id: 'btn-ogre-make',
        label: 'Make (G)',
        onClick: () => triggerOgreMake(),
      });
    }
  } else if (exhibitId === 'monolith') {
    state.monolithSim = new MonolithSim(bound.sceneData);
    // Index facade materials in both editions for single-frame fade sync
    bound.originalRoot.traverse((o) => {
      if (o.isMesh && o.material?.userData?.role === 'monolith_facade') {
        state.monolithFacadeMatsOrig.set(o.material.userData.monolithId, o.material);
      }
    });
    bound.enhancedRoot.traverse((o) => {
      if (o.isMesh && o.material?.userData?.role === 'monolith_facade') {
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
  if (state.mode === 'hub') {
    hud.renderInspector(
      {
        title: 'Zippieland Festival Hub',
        provenanceClaims: [
          { tag: 'NEW', claim: 'Cyberdelic projection booth with glowing portals & live GLB mini-previews.' },
          { tag: 'RECOVERED', claim: 'Provenance plaques populated directly from credits/ASSET_LEDGER.csv.' },
        ],
  },
  getMetalmanCheck: () => {
    if (!state.bound || state.exhibitId !== 'room') return null;
    const out = {};
    for (const alias of ['metalman.pelvis', 'metalman.chest', 'metalman.head', 'metalman.left upper arm', 
'metalman.right upper arm']) {
      const p = state.bound.sceneData.placements.find((x) => x.alias === alias);
      const obj = p ? state.bound.enhNodes.get(p.id) : null;
      if (obj) {
        const v = new THREE.Vector3();
        obj.getWorldPosition(v);
        out[alias] = v.toArray();
      }
    }
    return out;
  },
  highlightFigureChain: (alias) => highlightFigureChain(alias),
  triggerDragonPuppets: () => triggerDragonPuppets(),
  cancelDragonPuppets: () => cancelDragonPuppets(),
  getDragonPuppetState: () => {
    const dp = state.dragonPuppet;
    const dLw1 = getFiguresNode('dgn.lw1');
    return {
      phase: dp.phase,
      elapsed: Number(dp.elapsed.toFixed(3)),
      wingAngleRad: Number(dp.wingAngleRad.toFixed(4)),
      liftM: Number(dp.liftM.toFixed(4)),
hud.js
True

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-Content 
player/src/visuals/edition-binder.js | Select-Object -Index (642..687); Get-Content tools/qa/capture_screenshots.py | 
Select-Object -Index ((20..59)+(586..615)+(1584..1718)); git grep -n -Ei 'dock|ogre_gallery|enter-gap' -- 
player/src/style.css player/src/ui/hud.js; git grep -nE 
'PerspectiveCamera|applyViewpoint|stepTime|stepFixed|setPaused|\\.vm\\.' -- player/src/main.js | Select-Object -Last 
55" in D:\zippieland
 succeeded in 239ms:
  });

  // Index logical nodes + multi-rep children via glTF extras (IMMUNE to GLTFLoader name sanitization!)
  const origNodes = new Map();
  const enhNodes = new Map();
  const xrayNodes = new Map();
  const origReps = new Map(); // placementId -> Map<runtimeOrdinal, Object3D>
  const enhReps = new Map();
  const xrayReps = new Map();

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
OUT_DIR = REPO_ROOT / "qa_screenshots"
PORT = 4179
URL = f"http://127.0.0.1:{PORT}"

# Carryover A (Astra #42/#42b): Pinned SHA-256 archival baselines (never overwritten by QA)
ARCHIVAL_SHA256 = {
    "11_ogre_gallery.png": "ec94337f1f01c57302fa9abcffb9ae6ea236ff4042e4aa9fe8b0263cdde4e506",
    "12_virtual_hand_1992.png": "c2789474448b59858d0d8720a9ed39b09326aa08df19ff3244a6d074f306124d",
    "14_castle_1997.png": "9a6fc45e8a7589e7dc9a702f46621134193d2e4d27ced8f5c5df8d3bd2b603b4",
    "15_temple_orb_1997.png": "439bb093641d6e89f012db2071888a1c0a10764b95dc582919ca43a774406244",
    "15b_temple_remembers.png": "7511f8cd92beda0f9c4a464d2da7026cafc8db91e7c36f6ef29bed0b6a8caaa3",
    "19_castle_aurora_night.png": "3a64e5441ffb9060d34e5d5c68e0d3600c987213933d79e073150d8a38e7eb45",
}


def verify_archival_hashes(stage: str) -> tuple[bool, dict]:
    results = {}
    all_ok = True
    for name, expected in ARCHIVAL_SHA256.items():
        path = OUT_DIR / name
        if not path.exists():
            results[name] = {"expected": expected, "actual": None, "ok": False, "stage": stage}
            all_ok = False
            continue
        actual = hashlib.sha256(path.read_bytes()).hexdigest()
        ok = actual == expected
        results[name] = {"expected": expected, "actual": actual, "ok": ok, "stage": stage}
        if not ok:
            all_ok = False
    return all_ok, results


def wait_for_server(url: str, timeout: float = 25.0) -> None:
    deadline = time.time() + timeout
    while time.time() < deadline:
        try:
            with urllib.request.urlopen(url, timeout=1.5) as resp:
                if resp.status == 200:
                    return
        except Exception:
                and car_vr_right <= 1438
            )

            # 10. 1992 REND386 Demo Room (ROOM5.WLD w/ CONNECTED Metalman!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('room', { edition: 'enhanced', viewpoint: 0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'room' && 
window.__ZIPPIELAND__.getState().vmTicks > 0")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.2)")
            wait_frames(page, 10)
            mm_check = page.evaluate("() => window.__ZIPPIELAND__.getMetalmanCheck()")
            assertions["room_metalman_check"] = mm_check
            if mm_check and all(k in mm_check for k in ("metalman.pelvis", "metalman.chest", "metalman.head")):
                py, cy, hy = mm_check["metalman.pelvis"][1], mm_check["metalman.chest"][1], 
mm_check["metalman.head"][1]
                assertions["room_metalman_connected"] = (py < cy < hy) and (0.4 < (hy - cy) < 0.85)
            else:
                assertions["room_metalman_connected"] = False
            page.screenshot(path=str(OUT_DIR / "10_room_1992.png"))
            print("Captured 10_room_1992.png")

            # 10b. 1992 Demo Room Main Hall (proves DESK3.PLG & SHELF.PLG multipart reconstruction!)
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('room', { edition: 'enhanced', viewpoint: 1 })")
            wait_frames(page, 10)
            page.screenshot(path=str(OUT_DIR / "10b_room_hall_desk.png"))
            print("Captured 10b_room_hall_desk.png")

            # 11. OGRE 5.0 & PRISM Classical Sculpture Garden (+ Domestic VR Cabinet!)
            # Archival baseline protected via pinned SHA-256 (never overwritten).
            page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('ogre_gallery', { edition: 'enhanced', viewpoint: 
0 })")
            page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'ogre_gallery' && 
window.__ZIPPIELAND__.getState().vmTicks > 0")
            page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.0)")
            wait_frames(page, 10)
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
                "p15d_toast_hidden": cl_15d_toast_hidden,
                "p15e": cl_15e,
                "p15e_toast_hidden": cl_15e_toast_hidden,
                "done": cl_done,
                "chimes_delta": cl_chimes_after - cl_chimes_before,
                "btn_phase": cl_btn_phase,
                "btn_cancel": cl_btn_cancel,
                "interrupts": cl_interrupts,
                "orb_prio": cl_orb_prio,
                "mem_base": cl_mem_stress_base,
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
player/src/style.css:375:/* Bottom Dock */
player/src/style.css:376:#hud-dock {
player/src/style.css:396:.dock-group {
player/src/style.css:404:.dock-group:last-child {
player/src/style.css:409:.dock-btn {
player/src/style.css:488:body.photo-mode #hud-dock,
player/src/style.css:522:.dock-btn:hover {
player/src/style.css:527:.dock-btn.active {
player/src/style.css:533:.dock-btn-vr {
player/src/style.css:539:.dock-btn-vr:hover {
player/src/style.css:544:body.exhibit-hand #hud-dock .dock-btn {
player/src/style.css:605:/* Sprint 43: Compact dock layout for OGRE & PRISM Sculpture Garden (5 viewpoints + Make (G)) 
*/
player/src/style.css:606:body.exhibit-ogre_gallery #hud-dock {
player/src/style.css:609:body.exhibit-ogre_gallery #hud-dock .dock-group {
player/src/style.css:613:body.exhibit-ogre_gallery #hud-dock .dock-btn {
player/src/ui/hud.js:100:        b.className = 'dock-btn' + (i === 0 ? ' active' : '');
player/src/ui/hud.js:119:        b.className = 'dock-btn';
player/src/ui/hud.js:137:    this.elViewControls.querySelectorAll('.dock-btn').forEach((btn) => {
player/src/main.js:43:const camera = new THREE.PerspectiveCamera(56, window.innerWidth / window.innerHeight, 0.08, 
1200);
player/src/main.js:386:  onSelectViewpoint: (idx) => applyViewpoint(idx),
player/src/main.js:1048:function applyViewpoint(index) {
player/src/main.js:1382:  applyViewpoint(0);
player/src/main.js:1448:          applyViewpoint(4);
player/src/main.js:1706:  applyViewpoint(opts.viewpoint ?? 0);
player/src/main.js:1714:    state.vm.step(exhibitId === 'figures' ? 0.65 : 0.05);
player/src/main.js:1736:  state.vm.vars.set('onboard', 1);
player/src/main.js:1738:  if (keyP) state.vm.setSelected(keyP.id, true);
player/src/main.js:6116:    const xf = state.vm.getNodeRhTransform(p.id);
player/src/main.js:6525:    applyViewpoint(parseInt(k, 10) - 1);
player/src/main.js:6563:    tel.push(['vmTicks', String(state.vm.ticks)]);
player/src/main.js:6565:    if (sail) tel.push(['sail.userep', String(state.vm.nodes.get(sail.id)?.activeRep)]);
player/src/main.js:6566:    if (state.vm.attachedCarrierId) {
player/src/main.js:6567:      tel.push(['currentZone', state.vm.nodes.get(state.vm.attachedCarrierId)?.alias || 
'none']);
player/src/main.js:6663:      state.vm.setProbePosMeters(headPos.x, headPos.y, headPos.z);
player/src/main.js:6664:      state.vm.step(dt);
player/src/main.js:6666:      if (state.vm.poptext) hud.showToast(state.vm.poptext, 1200);
player/src/main.js:7032:      return sail ? state.vm.nodes.get(sail.id)?.activeRep ?? null : null;
player/src/main.js:7061:      if (state.vm) state.vm.step(d);
player/src/main.js:7388:  setGapViewpoint: (idx) => applyViewpoint(idx),

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player; @'
import * as T from 'three';import fs from 'node:fs';import {GLTFLoader} from 
'three/examples/jsm/loaders/GLTFLoader.js';
let dir='../exhibits/room/', 
data=JSON.parse(fs.readFileSync(dir+'scene/scene.json')),buf=fs.readFileSync(dir+'original/scene.glb'),scene=(await 
new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')).scene;scene.updateMatrixWor
ld(true);
let nodes=new Map();scene.traverse(o=>{let 
u=o.userData;if(u.placementId&&u.runtimeOrdinal==null&&"'!nodes.has(u.placementId))nodes.set(u.placementId,o)});let 
get=i=>nodes.get('"'ROOM5.WLD#'+i),v=a=>a.toArray().map(x=>+x.toFixed(4)).join(','),box=o=>{let b=new 
T.Box3().setFromObject(o,true);return v(b.min)+' : '+v(b.max)};
let m=0,p=0,t=0;scene.traverse(o=>{if(o.isMesh){m++;let g=o.geometry;p+=g.attributes.position.count;t+=(g.index||g.attr
ibutes.position).count/3}});console.log(m,p,t,scene.children.length,nodes.size,data.viewpoints, data.animationTracks);
for(let i=11;i<=50;i++){let o=get(i);if("'!o)continue;let a=[];o.traverse(c=>{if(c.isMesh)a.push(c)});console.log(i,o.n
ame,a.length,box(o));if([18,19,20,22,23,44].includes(i))for(let c of a)console.log('"'   ',box(c),c.material.name)}
console.log([...nodes.keys()].slice(-18))
'@ | node --input-type=module" in D:\zippieland
 succeeded in 244ms:
215 2220 740 49 51 [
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
] undefined
11 ROOM5WLD#11 2 8.8,0,-4.8 : 8.8,2.4,0
12 ROOM5WLD#12 1 8.8,0,-12.8 : 8.8,2.4,-4.8
13 ROOM5WLD#13 1 0.8,0,0 : 8.8,2.4,0
14 ROOM5WLD#14 2 0,0,-10.4 : 5.6,2.4,-10.4
15 ROOM5WLD#15 2 2.4,0,-12.8 : 2.4,2.4,-10.4
16 ROOM5WLD#16 1 2.4,0,-12.8 : 8.8,2.4,-12.8
17 ROOM5WLD#17 1 0,0,-10.4 : 0,2.4,-4.8
18 ROOM5WLD#18 2 0,0,-4.8 : 5.6,2.4,-4.8
    0,0,-4.8 : 5.6,2.4,-4.8 r386_lit_flat_0x11ff_m_ds
    0,0,-4.8 : 5.6,2.4,-4.8 r386_lit_flat_0x13f8_m_ds
19 ROOM5WLD#19 2 4,0,-4.8 : 4,2.4,-2.8
    4,0,-4.8 : 4,2.4,-2.8 r386_lit_flat_0x13f8_m_ds
    4,0,-4.8 : 4,2.4,-2.8 r386_lit_flat_0x11ff_m_ds
20 ROOM5WLD#20 2 0.8,0,-2.8 : 4,2.4,-2.8
    0.8,0,-2.8 : 4,2.4,-2.8 r386_lit_flat_0x13f8_m_ds
    1.92,1.2,-2.8 : 2.88,1.92,-2.8 r386_transparent_pattern_0x3e00_m_ds
21 ROOM5WLD#21 2 5.6,0,-5.6 : 5.6,2.4,-4.8
22 ROOM5WLD#22 2 5.6,1.8,-7.2 : 5.6,2.4,-5.6
    5.6,1.8,-7.2 : 5.6,2.4,-5.6 r386_lit_flat_0x11ff_m_ds
    5.6,1.8,-7.2 : 5.6,2.4,-5.6 r386_lit_flat_0x1fd8_m_ds
23 ROOM5WLD#23 4 5.6,0,-10.4 : 5.6,2.4,-7.2
    5.6,0,-10.4 : 5.6,2.4,-7.2 r386_lit_flat_0x1fd8_m_ds
    5.6,1.2,-9.28 : 5.6,1.92,-8.32 r386_transparent_pattern_0x3e00_m_ds
    5.6,0,-10.4 : 5.6,2.4,-7.2 r386_lit_flat_0x11ff_m_ds
    5.6,1.2,-9.28 : 5.6,1.92,-8.32 r386_metallic_0x2a00_m_ds
24 ROOM5WLD#24 1 0.8,0,-2.8 : 0.8,2.4,0
25 ROOM5WLD#25 1 8.8,0,-8 : 12.8,0,-6
26 ROOM5WLD#26 1 11.3858,0,-10.2426 : 15.6284,0,-6
27 ROOM5WLD#27 1 13.628,0,-12.828 : 15.628,0,-8.828
28 ROOM5WLD#28 1 13.628,0,-14.828 : 53.628,0,-12.828
29 ROOM5WLD#29 4 6.5,0.001,-9.5 : 7.5,0.002,-7.5
30 ROOM5WLD#30 5 4.5,1.2,-0.005 : 6.5,2.2,-0.003
31 ROOM5WLD#31 2 2,1.2,-4.805 : 4,2.2,-4.804
32 ROOM5WLD#32 2 4.02,1.62,-10.43 : 4.98,1.98,-10.406
33 ROOM5WLD#33 12 0,1.2,-7.8 : 0.5,1.42,-5.8
34 ROOM5WLD#34 12 3.5,1.2,-12.8 : 5,1.42,-12.3
35 ROOM5WLD#35 12 8.3,1.2,-8 : 8.8,1.42,-6
36 ROOM5WLD#36 2 0.02,0.001,-12.72 : 1.58,2.401,-11.28
37 ROOM5WLD#37 2 -1.32,0.001,-14.48 : -0.28,1.601,-13.52
38 ROOM5WLD#38 2 -2.11,0.001,-19.84 : -0.29,3.201,-18.16
39 ROOM5WLD#39 2 11,0,-4.666 : 13,3.7,-2.934
40 ROOM5WLD#40 7 7.0531,0.0447,-1.899 : 7.9468,1.0499,-0.9009
41 ROOM5WLD#41 4 6.4802,0.001,-12.7071 : 8.6199,1.059,-10.5752
42 ROOM5WLD#42 9 4.4,0.001,-4.4 : 5,1.701,-3.8
43 ROOM5WLD#43 3 4.44,1.101,-4.34 : 4.96,1.701,-3.86
44 ROOM5WLD#44 3 3.4,0,-10.399 : 5.5585,0.9347,-9.68
    3.4,0.8047,-10.399 : 5.5585,0.9347,-9.68 r386_lit_flat_0x19a8_n_ds
    4.696,0,-10.399 : 5.5585,0.8047,-9.68 r386_lit_flat_0x19b0_n_ds
    3.4,0,-10.399 : 3.55,0.8047,-9.68 r386_lit_flat_0x19c0_n_ds
45 ROOM5WLD#45 3 0.2,0,-9.933 : 1.2,2,-9.067
46 ROOM5WLD#46 1 4.0713,1.4379,-12.6996 : 4.4287,1.84,-12.3004
47 ROOM5WLD#47 6 8.35,1.44,-7.3598 : 8.6732,1.94,-7
48 ROOM5WLD#48 5 0.1015,1.44,-7.0366 : 0.6587,1.638,-6.367
49 ROOM5WLD#49 15 3.81,1,-10.36 : 4.59,1.6,-9.64
50 ROOM5WLD#50 66 1.335,0.125,-1.59 : 1.465,1.925,-0.81
[
  'ROOM5.WLD#44',
  'ROOM5.WLD#45',
  'ROOM5.WLD#46',
  'ROOM5.WLD#47',
  'ROOM5.WLD#48',
  'ROOM5.WLD#49',
  'ROOM5.WLD#50',
  'ROOM5.WLD#50.pelvis',
  'ROOM5.WLD#50.pelvis.chest',
  'ROOM5.WLD#50.pelvis.chest.head',
  'ROOM5.WLD#50.pelvis.chest.left upper arm',
  'ROOM5.WLD#50.pelvis.chest.left upper arm.left forearm',
  'ROOM5.WLD#50.pelvis.chest.right upper arm',
  'ROOM5.WLD#50.pelvis.chest.right upper arm.right forearm',
  'ROOM5.WLD#50.pelvis.left thigh',
  'ROOM5.WLD#50.pelvis.left thigh.left calf',
  'ROOM5.WLD#50.pelvis.right thigh',
  'ROOM5.WLD#50.pelvis.right thigh.right calf'
]

codex
I confirmed the dotted `ROOM5.WLD#…` keys and both archival hashes. The wall at `z = −4.8` changes the walking route, 
so I’ll check the opening and the hero sightlines against the actual triangles.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player; @'
import * as T from 'three';import fs from 'node:fs';import {GLTFLoader} from 
'three/examples/jsm/loaders/GLTFLoader.js';
let dir='../exhibits/room/', 
data=JSON.parse(fs.readFileSync(dir+'scene/scene.json')),buf=fs.readFileSync(dir+'original/scene.glb'),scene=(await 
new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')).scene;scene.updateMatrixWor
ld(true);
let nodes=new Map();scene.traverse(o=>{let 
u=o.userData;if(u.placementId&&u.runtimeOrdinal==null&&"'!nodes.has(u.placementId))nodes.set(u.placementId,o)});let 
get=i=>nodes.get('"'ROOM5.WLD#'+i),v=a=>a.toArray().map(x=>+x.toFixed(4)).join(','),box=o=>{let b=new 
T.Box3().setFromObject(o,true);return v(b.min)+' : '+v(b.max)};
for(let i of [11,15,18,32,42,43])get(i).traverse(o=>{if(o.isMesh){let pos=o.geometry.attributes.position,a=[];for(let 
n=0;n<pos.count;n++)a.push(v(new 
T.Vector3().fromBufferAttribute(pos,n).applyMatrix4(o.matrixWorld)));console.log(i,[...new Set(a)].join('  '))}})
scene.traverse(o=>{if(o.isMesh)o.material.side=T.DoubleSide});
for(let [idx,coords] of [[0,[[4.7,1.051,-4.1],[.804,1.025,-2.1],[.804,1.025,-1.2],[.804,1.025,-2.55]]],[1,[[4.5,1.8,-10
.418],[.7,1,-9.5],[4.2,1.3,-10],[4.25,1.31,-12.55]]]]){
let vp=data.viewpoints[idx],c=new T.PerspectiveCamera(56,1.6,.08,1200);c.position.fromArray(vp.position);c.lookAt(...vp
.target);c.updateMatrixWorld();for(let a of coords){let pt=new T.Vector3(...a),s=pt.clone().project(c),r=new T.Raycaste
r(c.position,pt.clone().sub(c.position).normalize(),0,pt.distanceTo(c.position)+.002);console.log(a,Math.round(720*(1+s
.x)),Math.round(450*(1-s.y)),r.intersectObject(scene,true).slice(0,5).map(h=>[h.object.parent.name,v(h.point)]))}}
console.log(Object.keys(data))
'@ | node --input-type=module" in D:\zippieland
 succeeded in 222ms:
11 8.8,0.8,-4.2  8.8,0.8,-0.6  8.8,2.1,-0.6  8.8,2.1,-4.2
11 8.8,0.8,-0.6  8.8,0.8,0  8.8,2.1,0  8.8,2.1,-0.6  8.8,0.8,-4.8  8.8,0.8,-4.2  8.8,2.1,-4.2  8.8,2.1,-4.8  8.8,2.4,0 
 8.8,2.4,-4.8  8.8,0,-4.8  8.8,0,0
15 2.4,0.8,-10.7  2.4,0.8,-12.5  2.4,2.1,-12.5  2.4,2.1,-10.7
15 2.4,0.8,-12.5  2.4,0.8,-12.8  2.4,2.1,-12.8  2.4,2.1,-12.5  2.4,0.8,-10.4  2.4,0.8,-10.7  2.4,2.1,-10.7  
2.4,2.1,-10.4  2.4,2.4,-12.8  2.4,2.4,-10.4  2.4,0,-10.4  2.4,0,-12.8
18 0,0,-4.8  5.6,0,-4.8  5.6,2.4,-4.8  0,2.4,-4.8
18 5.6,0,-4.8  0,0,-4.8  0,2.4,-4.8  5.6,2.4,-4.8
32 4.98,1.98,-10.43  4.98,1.62,-10.43  4.02,1.62,-10.43  4.02,1.98,-10.43
32 4.68,1.65,-10.406  4.8,1.95,-10.406  4.86,1.95,-10.406  4.74,1.65,-10.406  4.56,1.95,-10.406  4.62,1.95,-10.406  
4.32,1.65,-10.406  4.44,1.95,-10.406  4.5,1.95,-10.406  4.38,1.65,-10.406  4.26,1.95,-10.406  4.32,1.95,-10.406  
4.2,1.65,-10.406  4.26,1.65,-10.406  4.08,1.95,-10.406  4.14,1.95,-10.406
42 5,0.001,-4.4  4.4,0.001,-4.4  4.4,1.001,-4.4  5,1.001,-4.4
42 5,1.001,-4.4  4.4,1.001,-4.4  4.4,1.001,-3.8  5,1.001,-3.8
42 5,1.001,-3.8  4.4,1.001,-3.8  4.4,0.001,-3.8  5,0.001,-3.8
42 4.4,0.001,-3.8  4.4,0.001,-4.4  5,0.001,-4.4  5,0.001,-3.8
42 4.4,0.001,-4.4  4.4,0.001,-3.8  4.4,1.001,-3.8  4.4,1.001,-4.4
42 5,1.001,-3.8  5,0.001,-3.8  5,0.001,-4.4  5,1.001,-4.4
42 4.78,1.461,-3.948  4.72,1.401,-3.912  4.78,1.341,-3.876  4.68,1.401,-3.912  4.62,1.461,-3.948  4.62,1.341,-3.876
42 4.44,1.701,-4.1  4.588,1.301,-4.34  4.588,1.101,-4.22  4.588,1.501,-4.22  4.588,1.501,-3.98  4.588,1.301,-3.86  
4.588,1.101,-3.98  4.96,1.701,-4.1  4.812,1.101,-4.22  4.812,1.301,-4.34  4.812,1.501,-4.22  4.812,1.501,-3.98  
4.812,1.301,-3.86  4.812,1.101,-3.98
42 4.588,1.101,-4.22  4.588,1.301,-4.34  4.812,1.301,-4.34  4.812,1.101,-4.22  4.588,1.501,-4.22  4.812,1.501,-4.22  
4.588,1.501,-3.98  4.812,1.501,-3.98  4.588,1.301,-3.86  4.812,1.301,-3.86  4.588,1.101,-3.98  4.812,1.101,-3.98
43 4.78,1.461,-3.948  4.72,1.401,-3.912  4.78,1.341,-3.876  4.68,1.401,-3.912  4.62,1.461,-3.948  4.62,1.341,-3.876
43 4.44,1.701,-4.1  4.588,1.301,-4.34  4.588,1.101,-4.22  4.588,1.501,-4.22  4.588,1.501,-3.98  4.588,1.301,-3.86  
4.588,1.101,-3.98  4.96,1.701,-4.1  4.812,1.101,-4.22  4.812,1.301,-4.34  4.812,1.501,-4.22  4.812,1.501,-3.98  
4.812,1.301,-3.86  4.812,1.101,-3.98
43 4.588,1.101,-4.22  4.588,1.301,-4.34  4.812,1.301,-4.34  4.812,1.101,-4.22  4.588,1.501,-4.22  4.812,1.501,-4.22  
4.588,1.501,-3.98  4.812,1.501,-3.98  4.588,1.301,-3.86  4.812,1.301,-3.86  4.588,1.101,-3.98  4.812,1.101,-3.98
[ 4.7, 1.051, -4.1 ] 1181 514 []
[ 0.804, 1.025, -2.1 ] 627 446 []
[ 0.804, 1.025, -1.2 ] 512 447 []
[ 0.804, 1.025, -2.55 ] 683 445 []
[ 4.5, 1.8, -10.418 ] 939 198 [
  [ 'ROOM5WLD#14mesh', '4.4945,1.7989,-10.4' ],
  [ 'ROOM5WLD#14mesh', '4.4945,1.7989,-10.4' ]
]
[ 0.7, 1, -9.5 ] 11 400 [ [ 'ROOM5WLD#45mesh', '0.7227,1.005,-9.4701' ] ]
[ 4.2, 1.3, -10 ] 895 308 [ [ 'ROOM5WLD#49mesh', '4.1089,1.3228,-9.6537' ] ]
[ 4.25, 1.31, -12.55 ] 814 284 [
  [ 'ROOM5WLD#14mesh', '3.8945,1.3913,-10.4' ],
  [ 'ROOM5WLD#14mesh', '3.8945,1.3913,-10.4' ]
]
[
  'schemaVersion',  'exhibitId',
  'format',         'coordinateBasis',
  'globals',        'lights',
  'cameras',        'viewpoints',
  'splits',         'placements',
  'polyobjs',       'figures',
  'animations',     'duplicateAliases',
  'surfaceDefs',    'plgCatalog',
  'sourceFiles',    'diagnostics',
  'uncertaintyLog'
]

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-ChildItem exhibits -Name; Get-ChildItem 
player/src/hub -Name; Get-ChildItem player/src/xr -Name; Get-Content player/src/main.js | Select-Object -Index 
((1046..1079)+(1229..1254)+(6649..6678)+(7048..7065)+(7093..7107)+(7253..7276)); git grep -nE 
'duplicateDisposals|_disposeOnce|syncTransforms|syncPersistentPolish|isActive\\(' -- 
player/src/visuals/sculptures-remember.js player/src/visuals/cathedral*; git grep -inE '13/13|12/13|13 of 13|12 of 
13|Sprint 43|Sprint 44|passport|procession|tour mode|grand tour' -- README.md MORNING_REPORT.md 
SPRINT_IMPROVEMENT_PLAN.md | Select-Object -First 28" in D:\zippieland
 exited 1 in 258ms:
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
festival-hub.js
xr-rig.js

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
  disposeSquisherFreeze();
  disposeStairwayMemory();
  disposeSlabLightMemory();
  firstTouch.dispose(state.bound, state.handSim);
  castleAwakens.dispose();
  cathedralLight.dispose();
  sculpturesRemember.dispose();
  document.body.classList.remove('exhibit-hand');
async function enterGapChamber(opts = {}) {
  const useDescent = Boolean(opts.descent) && !renderer.xr.isPresenting;
  if (useDescent) playGapDescentCurtain();
  clearExhibit();
  if (state.hub) state.hub.group.visible = false;
  state.mode = 'gap';
  state.exhibitId = 'gap';
  state.edition = 'enhanced';
  state.splitActive = false;
  state.timeLensActive = false;
  state.simTime = 0;
  state.gapHousingVisible = true;
  const gc = await buildGapChamber({
    knowsVisitor: state.earnedStamps.has('time_traveler'),
    knowsMaestro: state.earnedStamps.has('midnight_maestro'),
    onHighFive: handleGapHighFiveRewards,
    onWaveBack: () => {
      spatialAudio.playChime(659.25, [-5.1, 2.15, -2.0], 0.24);
      hud.showToast('1992 REMEMBERS YOU. A� The hand waves back.', 3400);
    },
    onWing2Demo: (info) => {
      spatialAudio.playChime(info.chimeHz || 440, info.position, 0.28);
      xrRig.pulseHaptic('both', 0.35, 70);
      if (info.focusCamera && !renderer.xr.isPresenting && info.camera) {
        camera.position.set(...info.camera.position);
        controls.target.set(...info.camera.target);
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
  triggerCathedralLight: () => triggerCathedralLight(),
  cancelCathedralLight: () => cancelCathedralLight(),
  getCathedralLightState: () => ({
    ...cathedralLight.getDebugState(),
    welcomeActive: Boolean(state.templeWelcome.active),
    welcomePending: Boolean(state.templeWelcome.knowsVisitor && !state.templeWelcome.fired),
    orbActive: Boolean(state.templeOrbSim?.active),
    camPos: [Number(camera.position.x.toFixed(4)), Number(camera.position.y.toFixed(4)), 
Number(camera.position.z.toFixed(4))],
    camTarget: [Number(controls.target.x.toFixed(4)), Number(controls.target.y.toFixed(4)), 
Number(controls.target.z.toFixed(4))],
  }),
  triggerOgreMake: () => triggerOgreMake(),
  cancelOgreMake: () => cancelOgreMake(),
  getOgreMakeState: () => ({
    ...sculpturesRemember.getDebugState(),
    btnDisabled: Boolean(document.getElementById('btn-ogre-make')?.disabled),
    btnActive: Boolean(document.getElementById('btn-ogre-make')?.classList.contains('active')),
  }),
  getSquisherState: () => state.squisherSim?.getState() ?? null,
  attemptSquishBoing: (opts) => triggerSquishBoing(opts),
  triggerSquisherFreeze: (opts) => triggerSquisherFreeze(opts),
  cancelSquisherFreeze: () => cancelSquisherFreeze(),
  getSquisherFreezeState: () => {
    const sf = state.squisherFreeze;
    const uniqueTargets = new Set();
player/src/visuals/cathedral-of-light.js:116:    this.duplicateDisposals = 0;
player/src/visuals/cathedral-of-light.js:161:  _disposeOnce(resource) {
player/src/visuals/cathedral-of-light.js:164:      this.duplicateDisposals += 1;
player/src/visuals/cathedral-of-light.js:172:  isActive() {
player/src/visuals/cathedral-of-light.js:354:    this._disposeOnce(this.rimGeo);
player/src/visuals/cathedral-of-light.js:355:    this._disposeOnce(this.rimMat);
player/src/visuals/cathedral-of-light.js:364:    if (!activeAllowed || this.isActive()) {
player/src/visuals/cathedral-of-light.js:386:    if (this.isActive()) {
player/src/visuals/cathedral-of-light.js:755:    if (!eligible && this.isActive()) {
player/src/visuals/cathedral-of-light.js:759:    if (!this.isActive() || !this.root) return;
player/src/visuals/cathedral-of-light.js:892:    if (!this.isActive() && !this.root) return false;
player/src/visuals/cathedral-of-light.js:903:    for (const inst of this.ownedInstances) this._disposeOnce(inst);
player/src/visuals/cathedral-of-light.js:904:    for (const g of this.ownedGeos) this._disposeOnce(g);
player/src/visuals/cathedral-of-light.js:905:    for (const m of this.ownedMats) this._disposeOnce(m);
player/src/visuals/cathedral-of-light.js:906:    for (const t of this.ownedTexs) this._disposeOnce(t);
player/src/visuals/cathedral-of-light.js:983:      duplicateDisposals: this.duplicateDisposals,
player/src/visuals/sculptures-remember.js:273:    this.duplicateDisposals = 0;
player/src/visuals/sculptures-remember.js:311:  _disposeOnce(resource) {
player/src/visuals/sculptures-remember.js:314:      this.duplicateDisposals += 1;
player/src/visuals/sculptures-remember.js:322:  isActive() {
player/src/visuals/sculptures-remember.js:527:    for (const r of this.polishResources) this._disposeOnce(r);
player/src/visuals/sculptures-remember.js:533:  syncPersistentPolish(allowed) {
player/src/visuals/sculptures-remember.js:535:    this.polishGroup.visible = Boolean(allowed && this.polishUnlocked && 
!this.isActive());
player/src/visuals/sculptures-remember.js:540:    if (this.isActive()) {
player/src/visuals/sculptures-remember.js:561:    this.syncTransforms();
player/src/visuals/sculptures-remember.js:873:  syncTransforms() {
player/src/visuals/sculptures-remember.js:887:      if (this.isActive()) this.cancel();
player/src/visuals/sculptures-remember.js:888:      this.syncPersistentPolish(false);
player/src/visuals/sculptures-remember.js:891:    if (!this.isActive()) {
player/src/visuals/sculptures-remember.js:892:      this.syncPersistentPolish(true);
player/src/visuals/sculptures-remember.js:909:      this.syncPersistentPolish(true);
player/src/visuals/sculptures-remember.js:916:    this.syncTransforms();
player/src/visuals/sculptures-remember.js:1004:    if (!this.isActive() && !this.root) return false;
player/src/visuals/sculptures-remember.js:1006:    this.syncPersistentPolish(allowPolish);
player/src/visuals/sculptures-remember.js:1016:    for (const inst of this.ownedInstances) this._disposeOnce(inst);
player/src/visuals/sculptures-remember.js:1017:    for (const g of this.ownedGeos) this._disposeOnce(g);
player/src/visuals/sculptures-remember.js:1018:    for (const m of this.ownedMats) this._disposeOnce(m);
player/src/visuals/sculptures-remember.js:1019:    for (const t of this.ownedTexs) this._disposeOnce(t);
player/src/visuals/sculptures-remember.js:1104:      duplicateDisposals: this.duplicateDisposals,
MORNING_REPORT.md:22:# Run converter, VR386 VM, joint-registration, VRML2 & determinism tests (13/13)
MORNING_REPORT.md:40:- 1997 The Stairway (2nd Hub): **Stairway of Secrets** (6 floating Seal crowns, persistent 
`localStorage` Discovery Passport & cascading aurora celebration!)
MORNING_REPORT.md:41:- Virtual SCUBA: **Whale Whisperer** (aim 2s / click whale → 3D spatial pulse, sonar ring & 
`whale_whisperer` passport stamp!)
MORNING_REPORT.md:52:  - **Sprint 43 — *1992–94 OGRE & PRISM Sculpture Garden: "The Sculptures Remember Their Making"* 
(`0 cr`, Enhanced OGRE Gallery `1992–1994`):** Press **`G`** or click **`Make (G)`** (`btn-ogre-make`, compact 
`body.exhibit-ogre_gallery` dock: Enhanced/Active **`1244.81 px`**, Split **`1290.81 px`**, `scrollW === clientW`)! 
Modular `player/src/visuals/sculptures-remember.js` strictly validates the authentic GLB (`63` meshes, `11,076` verts, 
`3,764` tris, `16` `#turntable` placements, `39` primitive meshes, **`1,821` distinct positions**, **`4,671` distinct 
nonzero triangle edges**, **`3,092` palette triangles**, `6` PRISM columns, `1` lintel, `16` plinths) and choreographs 
a **12.8 s silent 5-phase awakening (`chimes_delta: 0`)** locked via zero-allocation `Matrix4` carriers (`maxSyncErr: 
0`, `quat_diffs: 0.0` across all 6 timestamps, `16/16` turntables advancing!): **Survey** (`11b`: **`9.8/10`**, 6 
fluted cyan PRISM outlines, `0.25 m`/`1.0 m` ticks, `0.5 m` portico grid, lintel & ellipse) → **Vertices** (`1,821` 
amber/ivory points) → **Edges** (`11c`: **`9.9/10`**, `4,671` pale cyan polygon edges locked to spinning 
spider/buoy/tiki/shark/genie/eye) → **Faces** (`3,092` recovered REND386 palette facets) → **Exhibition** (`11d`: 
**`9.7/10`**, `16` double sunset-gold plinth rims & soft foot pools, unlocking persistent Enhanced-only courtyard 
contact shadows)! All **3 Astra #42/#42b carryovers landed (`10/10` · `9.8/10` · `10/10`)**: (A) pinned 6-file 
`ARCHIVAL_SHA256` pre/post check (`11/12/14/15/15b/19`, write paths removed), (B) explicit Temple Ritual interruption 
& pending-welcome regressions, (C) real `_disposeOnce()` `WeakSet` guard on both Cathedral (`3,946` disposals, `0` 
dupes) & SculpturesRemember (`3,308` disposals, `0` dupes; synthetic double-dispose test verified `1/1/1` on both!). 
GPU memory **`2133/82 === 2133/82`**, **`81/81` PNGs**, `13/13` converter tests (`406.8 ms`), **`Astra #43 🟢 GO` 
(`9.8/10` · Craft `9.9/10` · Archival Purity `10/10` ×19)**.
MORNING_REPORT.md:53:  - **Sprint 42 — *1997 Temple of the Orb: "The Cathedral of Light"* (`0 cr`, Enhanced Temple 
`1997`):** Press **`G`**, click **`Light (G)`** (`btn-temple-light`) inside David R. Nadeau's 108-mesh sanctuary 
(`dock Enhanced 1249.29 px`, `Split 1295.79 px`, `scrollW === clientW`)! Modular 
`player/src/visuals/cathedral-of-light.js` strictly validates the authentic GLB (`108` meshes, `12` columns on exact 
canonical `[2,4,4,2]` grid, `20` `Vault` nodes, `5` `VaultedCeiling` bays, `4` rings, `maxAnchorErr = 3.87e-8 ≤ 
0.001`) and choreographs a **12.0 s silent 5-phase awakening (`chimes_delta: 0`)**: **Invocation** (golden spark & 
pedestal filament) → **Resonance** (`15c`: **`9.8/10`**, waves exact `[3.02, 2.3, 1.58, 0.86]`) → **Procession** 
(`[2,4,4,2]` marble columns climbing north) → **Vault** (`15d`: **`9.9/10`**, `20` ribs / `20` diag seams / `5` apex 
jewels) → **Benediction** (`15e`: **`9.7/10`**, `192` seeded dust motes)! Adds persistent Enhanced-only 
**`TempleRingRims`** (`4` torus outlines following `RingSet1`/`RingSet2` via `updateWorldMatrix(true, false)`, 
`0.000000000 m` lag / `3.11e-15` max matrix error across 30/60/90 FPS, **`9.9/10`**, suppressed during 
Cathedral/Welcome/Split/Original/Time Lens/X-Ray!), relocates `castle-awakens.js` `maxAnchorErr = 0` above 
`_buildPennants()`, single-disposes `219/219` transient + `2/2` rim resources (10-cycle rendered stress **`3001/114 
=== 3001/114`**), preserves all 5 baselines (`12/14/15/15b/19`) byte-identical, and earns **Astra #42b `🟢 GO` 
(`9.8/10` · Craft & Disposal Safety `9.9/10` · Archival Purity `10/10` ×18)**!
MORNING_REPORT.md:57:  - **Sprint 38 — *1997 Stairway: "The Six Doors Remember"* (`0 cr`, Enhanced Stairway `1997`):** 
Press **`G`** / click **`Doors (G)`** / XR wrist **`Action`** (dock tightened to `Seals 6/6 | Doors (G)`, `Enter VR` 
right edge **`1271.99 px ≤ 1438 px`**)! Uses read-only cached GLB tread centers & door Box3s (`edition-binder.js`) to 
launch **6 destination-colored jewel-bright footprint trails** (`temple` cyan, `ogre_gallery` rose, `castle` orange, 
`monolith` amber, `slabs` gold, `figures` magenta) across **`42` unique `Stair` treads (`57` impressions)** with 
persistent `88%` afterglow & rising sparkle beacons. At each landing, **24 lateral passport-stamp constellation 
slots** bloom around the unanimated Seal center (`0/24` hollow silver silhouettes at 0 stamps in `16c`; `24/0` glowing 
whale-fluke/orbital-ring/hand/conductor-star glyphs in `16d`), finishing in **two synchronized `2.4 s` harmonic 
breaths (`b = 1.0`)** across all 6 doorway outlines without touching Seals, `uCelebration`, or `discoveredWorlds`! 
Also fixed **stale `Time Lens active` toast** (`hud.hideToast()` on `setTimeLens(false)`) and **all 3 Astra #37 
Squisher polish items** (`Pendulum Angle`/`Squish Front` dock highlights on `17c`/`17d`, brighter collapse trailing 
rims, `squisher_orig_emissive_zero_during_suspension: true`).
MORNING_REPORT.md:61:  - **Sprint 34 — *1994 Car Ride: "The Wind Remembers"* (`0 cr`, Enhanced Car Ride `c. 1994`):** 
Press **`G`** / click **`Wind (G)`** (shortened `Start Ignition Key` → `Ignition`, `Enter VR` right edge `1239.09 px ≤ 
1438 px`)! Oriented to verified **`CAR.WLD#2`** local axes (`-X` forward, `+Z` driver side, `+Y` up): a bold 
translucent cyan polygonal wind ribbon (`TubeGeometry`, `r = 0.24`, `NormalBlending`) sweeps alongside the cobalt 
roadster's flank, folding into a forward-pointing origami **Paper Airplane** (`rotateY(-Math.PI/2)`, crisp cyan crease 
lines, glowing tail spark, `scale 2.15`) that races overhead in open sky and swoops gently onto the dashboard 
(`sculpting → racing → landing → idle`, `THE WIND REMEMBERS` banner, `disposeCarWind()` GPU cleanup, Original & Split 
Lens rejected). Also resolved **all 4 Astra #33 polish items** (strict `=== 30` `loadPassport()` without `.slice(0, 
30)`, smooth `heroCatchStart`/`heroLastPos` firefly handoff, effective `fireflyCount`, explicit `catching` QA 
assertion).
MORNING_REPORT.md:66:  - **Sprint 29 — *The Living Score* (`0 cr`):** Persists every completed Portal Conductor 
performance (`localStorage` key `zippieland_living_score`, aligned `CONDUCTOR_MAX_NOTES = 32` — zero silent note 
loss!) as a luminous overhead star constellation spaced by rhythm (`y = 9.05..9.77`, cleanly below orbital rings, 
hidden when a Passport card is focused!). Press **`F`** in Hub (or click the constellation) to have the Curator bow 
and retrace your stars **backward in gold** with an additive `TubeGeometry` ribbon, matching portal fill pulses 
(`peakFillIntensity: 5.051`, `ringScale: 1.03`), spatial chimes, gentle WebXR haptics, full `O`/`G`/`J`/`F` 
mutual-exclusion guards (`cancelled_by_o`), and verified **full `page.reload()` persistence** (`starCount: 5`). Folded 
in ALL 4 Astra #28 polish items: **baton tip idle sparkle** (`01j` jumped `9.4 → 9.7/10`!), **phase-synced toasts**, 
**cooldown-only repeated same-portal clicks (`bypassHover: true`)**, and **zero-allocation pooled XR raycasters & 
entry objects** (`XrRig._rayEntryPool`)!
MORNING_REPORT.md:70:  - **Sprint 25 — *The Maestro's Constellation* (`0 cr`):** Persists the visitor's latest Encore 
composition in `localStorage` (`zippieland_maestro_song`, max 32 notes) and renders it above the Hub orbital rings as 
a personal clickable musical-staff constellation (4 tiered relic rows, diamond cores, timestamp-interpolated traveling 
spark, GPU-disposed rebuilds, clickable caption banner beneath the 4-pill Living Passport, Curator `wave → bow`, 
spatial chimes harmonized in fifths, guarded against overlapping *Museum Dreams*).
MORNING_REPORT.md:71:  - **Sprint 24 — *The Midnight Encore* (`0 cr`):** Interactive `8.0 s` record (`1–4` keys / Wing 
2 click) + `8.0 s` harmonized-in-fifths replay cathedral orchestra with live colored note-pip banner, per-relic dais 
ripples, zero emissive override on `squisher.wrl`, persistent 4th Living Passport stamp (**`★ MIDNIGHT MAESTRO`**), 
balanced 4-pill Hub banner w/ `measureText()` auto-fit, and celebratory Hub Curator bow on return!
MORNING_REPORT.md:81:## 2. Verified Exhibit Packages (**13/13 Built** in 149 ms)
MORNING_REPORT.md:103:### Converter, VM & Determinism Suite (`npm run test:converter` — **13/13 PASS**, 396 ms)
MORNING_REPORT.md:125:- **Museum in the Gap Wing 1+2 & Sprints 11–41:** `gap_chamber_active: true`, 
`gap_commission_status: { crown, hand, eye, leviathan, first_body, sunday_machine, heartbeat: true }`, 
`gap_wing2_commissioned: true`, `gap_wing2_demos_proven: true`, `midnight_performance_proven: true`, 
`midnight_encore_proven: true`, `maestro_constellation_proven: true`, `curators_duet_proven: true` (real DOM `j` + 
mid-duet `j` guard + real `1/3/4` + 4 bridges + `songImmutable: true` + `ringScale: 1.047`), `portal_orchestra_proven: 
true` (real DOM `o` + mid-wave `o` guard + `litCount: 13` + `peakFillIntensity: 7.812` + `ringScale: 1.0495` + 
`curatorAction: "bow"` + `allPortalsRestored: true`), `portal_conductor_proven: true` (real DOM `g` + hover/cooldown 
debounce + real DOM portal click consumed + XR ray parity + LIFO `replayedOrder: 
["squisher","castle","scuba","figures","scuba"]` + `mirror_ok: true` + `peakFillIntensity: 6.4` + `ringScale: 1.036` + 
empty recovery + 10-cycle GPU disposal `trailGeometryCount: 0` + `allPortalsRestored: true`), `living_score_proven: 
true` (aligned `32`-note cap, `click_repeat: [true, cooldown, true]`, `peakFillIntensity: 5.051`, `ringScale: 1.03`, 
`cancelled_by_o: true`, `reloaded: { visible: true, starCount: 5 }`, `persisted: true`, `trailGeometryCount: 0`, 
`allPortalsRestored: true`), `symphony_of_thirty_proven: true` (real DOM `y`, tempo `1.15` / `[0.6, 1.8]`, portal 
click consumed, `beatsCompleted: 30`, `playedCount: 30`, `crownVisible: true`, `crownGeometryCount: 27`, 
`peakFillIntensity: 5.462`, `ringScale: 1.0323`, `cancelled_by_o: true`, 5-cycle GPU teardown `haloGeometryCount: 0, 
crownGeometryCount: 0`, `allPortalsRestored: true`), `eternal_encore_proven: true` (`savedCount: 30`, 
`replayedPortals: 30`, `eternal_salute`, `ringScale: 1.0511`, `reloaded: { savedCount: 30 }`, `partial_rejected: 
false`, `overlength_rejected: false`, `cancelled_by_o: true`, `persisted: true`, `haloGeometryCount: 0, 
crownGeometryCount: 0`, `allPortalsRestored: true`), `whale_looking_glass_proven: true` (orig rejected, `blowing → 
drifting → peering → returning → idle`, `origUntouched: true`, `scuba_dock_fits_1440: true`, `cancelled_by_tl: true`), 
`dragon_puppets_proven: true` (orig rejected, `awakening → sneezing 24 fireflies → catching → offering`, 
`heroHaloVisible: true`, `origUntouched: true`, clean restore), `car_wind_proven: true` (orig rejected, `sculpting → 
racing → landing → idle`, `planeInFrustum: true` on `09b` & `09c`, `origUntouched: true`, `car_vr_right_px: 1239.09`), 
`monolith_blink_proven: true` (orig/split/TL rejected, `35` unique shards `9+12+14`, `18+17` glyph, 
`maxConvergenceError: 0`, `allGlyphInFrustum: true`, `heartbeatCount: 2` auto & gesture, 10-cycle stress 
`geometryCount: 0`, `monolith_vr_right_px: 1269.40`), `keyboard_memory_proven: true` (plain `G` plays `G4 @ 1.498×`, 
orig/split/TL rejected, `36` unique prisms `6×6`, `allPrismsInFrustum: true`, `rhythm_ok: true`, `intervals_ok: true` 
max `0.10 s`, mid-replay `Shift+G` cancel & 10-cycle stress `geometryCount: 0`, `keyboard_vr_right_px: 1230.34`), 
`squisher_freeze_proven: true` (orig/split/TL/X-Ray rejected, `37` unique slices `14+14+9`, `minProjectedSepPx: 
12.68`, `lastConvergencePhaseError: 0.0441`, `chimeFiredCount: 1`, `squisher_orig_emissive_zero_during_suspension: 
true`, good/miss/locked produce none, manual `G` preserves score/combo & cancels silently, 10-cycle stress 
`geometryCount: 0`, `squisher_vr_right_px: 1206.33`), `stairway_memory_proven: true` (orig/split/TL/X-Ray rejected, 
`6` routes, `42` unique treads, `57` impressions, `24` stamp slots `0/24` silver in `16c` & `24/0` earned in `16d`, 
`6` door outlines, `breathValue: 1.0`, ordered Anchor `targetExhibitId` verified before & after, 10-cycle stress `0` 
geos/`0` texs, `stairway_vr_right_px: 1271.99`), `slab_light_memory_proven: true`, `slab_carryover_proven: true` 
(orig/split/TL/X-Ray rejected, exact ordered `7` arrivals, `0.0 m` contact & beam-base errors, Cyan shadow & Magenta 
emissive active, `13c` zero white ribbon/spark, `3` emissive / `3` transparent reactions, `7` return filaments, 
`unityVisible: true`, `origUntouched: true`, Headlight toggle verified `false → true`, mid-flight `g` cancel & 
10-cycle stress `0` geos/`0` texs, `slabs_vr_right_px: 1223.86`), `first_touch_proven: true` (orig/split/TL/X-Ray 
rejected, `5` distal tips, `maxTrailHeadError: 0`, `pinchGapMeters: 0.285`, `pinchMidErr: 0`, `6/6` landmarks `inView: 
true` `minCenterSepPx: 219.5`, `11`-seg echo `0.46` halo, `wave_orig_diff_20fps: 0.0`, `wave_xray_diff_20fps: 0.0`, 
`enh_restore_diff: 0.0`, all `6` mid-universe cancels `true`, `chimes_delta: 0`, `12` baseline preserved `174,854 B`, 
10-cycle rendered-frame stress `2645/89 === 2645/89`, dock Enh `1243.51 px` / Split `1290.01 px`, synthetic 
real-`trigger()` XR test PASS), `castle_draws_proven: true` (orig/split/TL/X-Ray rejected, `34/13/11/7/3` topology, 
`140` derived courses, `11` spiral pairs, `9`→`11` roofs, `11` pennants, `73` exact outward-clear windows, `72 m` 
drawbridge, `iso_ok: true`, `cam_drift: 0`, `moodIdx: 0` preserved, `10/10` `InstancedMesh` disposes, 10-cycle 
rendered-frame stress `2689/92 === 2689/92`, `14`/`19` baselines preserved, dock Enh `1240.27 px` / Split `1286.77 
px`), `gap_dock_fits_1440: true`, `hub_maestro_bow_proven: true` (`act4` all 4 active + `floorWaveAlpha > 0.05` + 
`emissiveZero: true`, `act5` `housingAlpha: 0` + `accentLightsMaxIntensity: 0`, `settled` `active: false` + 
`housingAlpha: 1`), `gap_wing2_gaze_no_restart: true` (`preCount: 4 → midCount: 5 → endActive: false, endCount: 5, 
latchedKey: "first_body"`), `gap_archival_pure_chrome_free: true` (`accentLightsMaxIntensity: 0`, `btn-exit-photo: 
"none"`), `gap_architecture_loaded: true` (`{ arch: true, oculus: true, plinth: true }`), `gap_triptych_commissioned: 
true`, `gap_breath_pair: [true, false]`, `gap_breath_enforced: true`, `gap_housing_mid_alpha: 0.3333`, 
`gap_housing_end_alpha: 0`, `gap_archival_fade_proven: true`, `gap_high_five_proximity_stamped: true`, 
`gap_high_five_proven: true`, `gap_wave_back_proven: true`, `whale_welcome_proven: true` (`bannerOpacity: 1`), 
`temple_welcome_proven: true` (`eyeAlignment: 1`, `orbScale: 2.9086`, `columnsLit: 10`, `bannerOpacity: 1`), 
`temple_welcome_orig_untouched: true` (`origOrbScale: 0.01`), `temple_welcome_settled: true`, 
`hub_passport_alive_proven: true`, `hub_passport_cleared: true`, `hub_homecoming_proven: true` (`sparkVisible: true`, 
`ringScale: 1.0441`), `hub_dream_proven: true`, `hub_dream_keydown_interrupted: true`, 
`hub_dream_pointerdown_interrupted: true`, `hub_dream_no_repeat_multi: true`, `hub_dream_interrupted: true`, 
`hub_commissions_loaded: true` (`astrolabeLoaded: true`, `curatorLoaded: true`, 3 Mixamo clips), 
`hub_constellation_proven: true` (`cometsVisible: true`, `bannerOpacity: 1`, `curatorAction: "bow"`), 
`hub_constellation_settled: true` (`curatorAction: "idle"`), `hub_curator_wave_proven: true`, `restored_stamps: 
["orb_keeper", "whale_whisperer", "time_traveler"]`
MORNING_REPORT.md:126:- **Reload Persistence:** `passport_restored_count: 8`, `restored_stamps: ["orb_keeper", 
"whale_whisperer"]` (`passport_restored_ok: true`)
MORNING_REPORT.md:133:1. [01_hub.png](qa_screenshots/01_hub.png) — 13-Portal Festival Hub (**`9.0/10`** w/ Astrolabe 
Centerpiece, Curator Automaton, pill-badged 3-stamp Living Passport banner!)
MORNING_REPORT.md:134:   - [01b_hub_passport_alive.png](qa_screenshots/01b_hub_passport_alive.png) — **The Passport 
Comes Alive** (**`9.3/10`**, enlarged VR memory-card typography inside orbital rings + curved portal tether!)
MORNING_REPORT.md:176:    - [16d_stairway_six_doors_harmony.png](qa_screenshots/16d_stairway_six_doors_harmony.png) — 
**The Six Doors Remember · Peak Harmony** (**`9.9/10`!!**, 6 breathing colored door outlines + 24 glowing passport 
stamp glyphs beneath the aurora, `Enter VR` unclipped at `1272 px`!)
MORNING_REPORT.md:209:6. **Consult #6 (Sprint E1 + E2 QA):** 
[research/Astra_SprintE_Visual_QA.md](research/Astra_SprintE_Visual_QA.md) — **8.2/10 — GO for Sprint E3, HOLD public 
VR release** (Temple **9.1/10**, Time Lens **8.6/10**, Squish Machine **8.4/10**, Castle Electric Aurora **6.7/10**). 
Caught Original Temple emissive drop, Squisher double-hit, passport restore gap, and aurora sky shader need. (All 
resolved in Sprint E3!)
MORNING_REPORT.md:218:15. **Consult #15 (Sprint 15 *The Passport Comes Alive* QA):** 
[research/Astra_Sprint15_PassportAlive_QA.md](research/Astra_Sprint15_PassportAlive_QA.md) — **`9.5/10` OVERALL · 
`9.6/10` `01b` · `9.5/10` `03b` · `9.4/10` Hub (+0.6!) — 🟢 GO!**
SPRINT_IMPROVEMENT_PLAN.md:4:**Status:** **Sprints A–E3, F1, G0–G3 & Sprints 11–43 COMPLETE** (13 cleared Tier-A 
exhibits + **Gap Sanctuary Wing 1+2 Cathedral w/ Interactive Demos, 24 s Midnight Performance & Encore Orchestra** + 
**Hub Meshy Commissions, 4-Stamp Living Passport, Maestro's Constellation, Curator's Duet, Portal Orchestra, Portal 
Conductor, Living Score, Symphony of Thirty & Eternal Encore** + **Enhanced SCUBA Whale's Looking Glass** + **1995 
Figures Dragon's Shadow Puppets** + **1994 Car Ride: The Wind Remembers** + **1997 Monolith: The Monolith Blinks** + 
**1997 Keyboard: The Keys Remember** + **1997 Squisher: The Moment Before Impact** + **1997 Stairway: The Six Doors 
Remember** + **1996 Slab World: The Seven Ways Light Remembers** + **1992 Virtual Hand: The First Touch** + **1997 
Fairy-tale Castle: The Kingdom Draws Itself** + **1997 Temple of the Orb: The Cathedral of Light** + **1992–94 OGRE & 
PRISM: The Sculptures Remember Their Making**, 13/13 automated tests, **81 verified screenshots**, 0 console/page 
errors, 43 CLI Astra read-only reviews — **`10/10` Archival Purity × 19**, **Overall Sprint 43 `9.8/10`**, `11c` & 
`Craft` **`9.9/10`**, **`371 / 3,000 cr`**).  
SPRINT_IMPROVEMENT_PLAN.md:49:- Added persistent `localStorage` **Discovery Passport** write foundation 
(`zippieland_passport`, `passport_count: 13`).
SPRINT_IMPROVEMENT_PLAN.md:60:- **P1 — Discovery Passport Restore + Stairway of Secrets:** Restores 
`zippieland_passport` & `zippieland_stamps` from `localStorage` across reload (`8` restored), 6 floating Seal crowns 
above doorways, `ALL 6 SEALS AWAKENED` banner & cascading aurora (`celebration: 0.9832`, **8.3/10**).
SPRINT_IMPROVEMENT_PLAN.md:70:- **Living Passport Hub:** High-DPI `1024×240` portal banners w/ era/author/`✓ 
DISCOVERED` pills, emerald discovered rings & floating overview banner (**8.6/10**).
SPRINT_IMPROVEMENT_PLAN.md:98:- Unified **`onHighFive` reward callback** ensuring **WebXR controller proximity**, 
click, `T` hotkey, and dock button all fire chime + haptics + persistent **`time_traveler`** (`★ ONE TOUCH`) stamp on 
the 3-stamp Living Passport Hub (`01_hub.png`, verified by `gap_high_five_proximity_stamped: true`).
SPRINT_IMPROVEMENT_PLAN.md:103:- Enlarged Living Passport Hub banner (`10.6 × 1.66` at `z = -9.8`) celebrating all 3 
stamps (`★ WHALE WHISPERER · ★ ORB KEEPER · ★ ONE TOUCH`).
SPRINT_IMPROVEMENT_PLAN.md:107:- Upgraded Living Passport Hub banner (`12.2 × 1.92` at `z = -8.6`) with dark framed 
pill badges around all 3 earned stamps (`★ WHALE WHISPERER`, `★ ORB KEEPER`, `★ ONE TOUCH`).
SPRINT_IMPROVEMENT_PLAN.md:109:### ✅ Sprint 15 — *The Passport Comes Alive* (`0` cr, Astra #15: **`9.5/10` overall · 
`9.6/10` `01b` · `9.4/10` Hub · 🟢 GO**)
SPRINT_IMPROVEMENT_PLAN.md:110:- Interactive floating commemorative memory cards positioned inside the orbital rings 
(`y: 10.45, z: -7.2`) with **zero portal or pill occlusion**, curved luminous Bezier tether dropping to the linked 
portal, pulsing portal fill light, hover / `0.45 s` WebXR gaze dwell, and click fast-travel to SCUBA, Temple, or The 
Museum in the Gap (`hub_passport_alive_proven: true`).

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git grep -nE 
'duplicateDisposals|_disposeOnce|syncTransforms|syncPersistentPolish|isActive\\(|active:|phase:' -- 
player/src/visuals/sculptures-remember.js player/src/visuals/cathedral*; Get-Content SPRINT_IMPROVEMENT_PLAN.md -Tail 
24 | ForEach-Object { "'$_.Substring(0,[Math]::Min(330,$_.Length)) }; Get-Content player/src/main.js | Select-Object 
-Index ((804..824)+(6080..6141)); git grep -n '"'function clearGroup\\|btn-vr\\|btn-enter-vr' -- player/src/main.js 
player/index.html tools/qa/capture_screenshots.py | Select-Object -First 9" in D:\zippieland
 exited 1 in 358ms:
player/src/visuals/cathedral-of-light.js:116:    this.duplicateDisposals = 0;
player/src/visuals/cathedral-of-light.js:161:  _disposeOnce(resource) {
player/src/visuals/cathedral-of-light.js:164:      this.duplicateDisposals += 1;
player/src/visuals/cathedral-of-light.js:172:  isActive() {
player/src/visuals/cathedral-of-light.js:354:    this._disposeOnce(this.rimGeo);
player/src/visuals/cathedral-of-light.js:355:    this._disposeOnce(this.rimMat);
player/src/visuals/cathedral-of-light.js:364:    if (!activeAllowed || this.isActive()) {
player/src/visuals/cathedral-of-light.js:386:    if (this.isActive()) {
player/src/visuals/cathedral-of-light.js:755:    if (!eligible && this.isActive()) {
player/src/visuals/cathedral-of-light.js:759:    if (!this.isActive() || !this.root) return;
player/src/visuals/cathedral-of-light.js:892:    if (!this.isActive() && !this.root) return false;
player/src/visuals/cathedral-of-light.js:903:    for (const inst of this.ownedInstances) this._disposeOnce(inst);
player/src/visuals/cathedral-of-light.js:904:    for (const g of this.ownedGeos) this._disposeOnce(g);
player/src/visuals/cathedral-of-light.js:905:    for (const m of this.ownedMats) this._disposeOnce(m);
player/src/visuals/cathedral-of-light.js:906:    for (const t of this.ownedTexs) this._disposeOnce(t);
player/src/visuals/cathedral-of-light.js:946:      phase: this.phase,
player/src/visuals/cathedral-of-light.js:983:      duplicateDisposals: this.duplicateDisposals,
player/src/visuals/sculptures-remember.js:273:    this.duplicateDisposals = 0;
player/src/visuals/sculptures-remember.js:311:  _disposeOnce(resource) {
player/src/visuals/sculptures-remember.js:314:      this.duplicateDisposals += 1;
player/src/visuals/sculptures-remember.js:322:  isActive() {
player/src/visuals/sculptures-remember.js:527:    for (const r of this.polishResources) this._disposeOnce(r);
player/src/visuals/sculptures-remember.js:533:  syncPersistentPolish(allowed) {
player/src/visuals/sculptures-remember.js:535:    this.polishGroup.visible = Boolean(allowed && this.polishUnlocked && 
!this.isActive());
player/src/visuals/sculptures-remember.js:540:    if (this.isActive()) {
player/src/visuals/sculptures-remember.js:561:    this.syncTransforms();
player/src/visuals/sculptures-remember.js:873:  syncTransforms() {
player/src/visuals/sculptures-remember.js:887:      if (this.isActive()) this.cancel();
player/src/visuals/sculptures-remember.js:888:      this.syncPersistentPolish(false);
player/src/visuals/sculptures-remember.js:891:    if (!this.isActive()) {
player/src/visuals/sculptures-remember.js:892:      this.syncPersistentPolish(true);
player/src/visuals/sculptures-remember.js:909:      this.syncPersistentPolish(true);
player/src/visuals/sculptures-remember.js:916:    this.syncTransforms();
player/src/visuals/sculptures-remember.js:1004:    if (!this.isActive() && !this.root) return false;
player/src/visuals/sculptures-remember.js:1006:    this.syncPersistentPolish(allowPolish);
player/src/visuals/sculptures-remember.js:1016:    for (const inst of this.ownedInstances) this._disposeOnce(inst);
player/src/visuals/sculptures-remember.js:1017:    for (const g of this.ownedGeos) this._disposeOnce(g);
player/src/visuals/sculptures-remember.js:1018:    for (const m of this.ownedMats) this._disposeOnce(m);
player/src/visuals/sculptures-remember.js:1019:    for (const t of this.ownedTexs) this._disposeOnce(t);
player/src/visuals/sculptures-remember.js:1076:      phase: this.phase,
player/src/visuals/sculptures-remember.js:1104:      duplicateDisposals: this.duplicateDisposals,
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:2 char:253
+ ... | ForEach-Object { $_.Substring(0,[Math]::Min(330,$_.Length)) }; Get- ...
+                        ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
    const cE = new THREE.DirectionalLight('#2cf0ff', 0.75);
    cE.position.set(8, 4, -8);
    state.enhLightsGroup.add(cE);
  } else if (exhibitId === 'room') {
    state.origLightsGroup.add(new THREE.AmbientLight('#e8ecff', 1.15));
    const dO = new THREE.DirectionalLight('#ffffff', 1.35);
    dO.position.set(4, 5, -3);
    state.origLightsGroup.add(dO);

    state.enhLightsGroup.add(new THREE.HemisphereLight('#d6e6ff', '#4b3b2c', 1.2));
    const interior1 = new THREE.PointLight('#fff0d4', 24, 18, 1.1);
    interior1.position.set(3.2, 2.2, -2.5);
    state.enhLightsGroup.add(interior1);
    const interior2 = new THREE.PointLight('#cce8ff', 22, 18, 1.1);
    interior2.position.set(6.2, 2.2, -9.5);
    state.enhLightsGroup.add(interior2);
    const sunExt = new THREE.DirectionalLight('#fff6e0', 1.8);
    sunExt.position.set(16, 12, -6);
    state.enhLightsGroup.add(sunExt);
  } else if (exhibitId === 'ogre_gallery') {
    state.origLightsGroup.add(new THREE.AmbientLight('#d9e4ff', 1.0));
  hud.showToast(`Highlighted bone chain: ${state.selectedBoneChain.map((n) => n.alias || n.kind).join(' �+' ')}`);
}

function updateBoneChainVisuals() {
  clearGroup(state.highlightGroup);
  if (state.exhibitId !== 'figures' || state.selectedBoneChain.length === 0 || !state.bound) return;
  const activeNodes = state.edition === 'original' ? state.bound.origNodes : state.bound.enhNodes;
  const pts = [];
  for (const seg of state.selectedBoneChain) {
    const obj = activeNodes.get(seg.id);
    if (!obj) continue;
    const wp = new THREE.Vector3();
    obj.getWorldPosition(wp);
    pts.push(wp);
    const sphere = new THREE.Mesh(
      new THREE.SphereGeometry(0.055, 10, 10),
      new THREE.MeshBasicMaterial({ color: '#ffcf56', depthTest: false })
    );
    sphere.position.copy(wp);
    sphere.renderOrder = 20;
    state.highlightGroup.add(sphere);
  }
  if (pts.length >= 2) {
    const line = new THREE.Line(
      new THREE.BufferGeometry().setFromPoints(pts),
      new THREE.LineBasicMaterial({ color: '#2cf0ff', depthTest: false })
    );
    line.renderOrder = 19;
    state.highlightGroup.add(line);
  }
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
  for (const m of state.monolithSim.monoliths) {
    const mo = state.monolithFacadeMatsOrig.get(m.id);
player/index.html:102:          <button id="btn-vr" class="dock-btn dock-btn-vr" title="Enter WebXR VR">Enter 
VR</button>
player/src/main.js:621:function clearGroup(g) {
tools/qa/capture_screenshots.py:249:            monolith_vr_right = page.evaluate("() => 
document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999")
tools/qa/capture_screenshots.py:349:            kbd_vr_right = page.evaluate("() => 
document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999")
tools/qa/capture_screenshots.py:545:            car_vr_right = page.evaluate("() => 
document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999")
tools/qa/capture_screenshots.py:645:                return { vrRight: 
document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: 
dock?.clientWidth ?? 0, vps };
tools/qa/capture_screenshots.py:652:                return { vrRight: 
document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: 
dock?.clientWidth ?? 0 };
tools/qa/capture_screenshots.py:659:                return { vrRight: 
document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: 
dock?.clientWidth ?? 0 };
tools/qa/capture_screenshots.py:674:                return { vrRight: 
document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999, scrollW: dock?.scrollWidth ?? 0, clientW: 
dock?.clientWidth ?? 0, active: Boolean(btn?.classList.contains('active')) };

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-Content player/src/main.js | 
Select-Object -Index (620..627); Get-Content player/src/visuals/cathedral-of-light.js | Select-Object -Index 
((170..175)+(940..959)); Get-ChildItem player/src/sim -Name; git grep -n -i 'sculspin' -- player/src; git grep -n 
'onSelect\\|trigger\\|selectstart\\|squeeze' -- player/src/xr/xr-rig.js; Get-Content package.json; Get-Content 
player/package.json; git grep -n 'enhancedRoot.add\\|room' -- player/src/visuals/edition-binder.js" in D:\zippieland
 succeeded in 265ms:
function clearGroup(g) {
  while (g.children.length > 0) g.remove(g.children[0]);
}

// Single source of truth for Original-mode background & exposure across ALL 13 exhibits!
function getOriginalExhibitEnv(exhibitId, bound) {
  switch (exhibitId) {
    case 'scuba':

  isActive() {
    return this.phase !== 'idle';
  }

  bind(bound) {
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
hand-rig.js
vrml-sim.js
player/src/xr/xr-rig.js:5: * - Touch Plus / Hand Tracking ray pointers & pinch/trigger selection
player/src/xr/xr-rig.js:6: * - Parabolic teleport arc + landing ring (left thumbstick forward/back or squeeze)
player/src/xr/xr-rig.js:58:      ctrl.addEventListener('selectstart', () => this._onSelect(ctrl));
player/src/xr/xr-rig.js:319:  _onSelect(ctrl) {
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
player/src/visuals/edition-binder.js:69:  if (exhibitId === 'room' && (f.includes('shelf') || f.includes('desk') || 
f.includes('wall1'))) return 'wood';
player/src/visuals/edition-binder.js:350:  const isRoomDoubleWall = exhibitId === 'room' && (fLower.includes('wall2') 
|| fLower.includes('window'));
player/src/visuals/edition-binder.js:386:    if (exhibitId !== 'room') {
player/src/visuals/edition-binder.js:390:    const woodNS = exhibitId === 'scuba' ? (isScubaBarrel || isScubaWheel ? 
1.15 : 0.95) : exhibitId === 'room' ? 0.06 : 0.6;
player/src/visuals/edition-binder.js:393:    mat.roughness = isScubaWheel ? 0.42 : exhibitId === 'scuba' ? 0.60 : 
exhibitId === 'room' ? 0.80 : 0.72;
player/src/visuals/edition-binder.js:417:  } else if (exhibitId === 'room' && (fLower.includes('wall') || 
fLower.includes('window'))) {

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player; @'
import * as T from 'three';import fs from 'node:fs';import {GLTFLoader} from 
'three/examples/jsm/loaders/GLTFLoader.js';
let dir='../exhibits/room/', 
data=JSON.parse(fs.readFileSync(dir+'scene/scene.json')),buf=fs.readFileSync(dir+'original/scene.glb'),scene=(await 
new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')).scene;scene.updateMatrixWor
ld(true);
let nodes=new Map();scene.traverse(o=>{let 
u=o.userData;if(u.placementId&&u.runtimeOrdinal==null&&"'!nodes.has(u.placementId))nodes.set(u.placementId,o)});let 
get=i=>nodes.get('"'ROOM5.WLD#'+i),v=a=>a.toArray().map(x=>+x.toFixed(4)).join(','),box=o=>{let b=new 
T.Box3().setFromObject(o,true);return v(b.min)+' : '+v(b.max)};
console.log(JSON.stringify(data.animations).slice(0,1400)); let a=[[1.45,-1.2],[3.48,-1.54],[4.65,-2.32],[5.94,-3.14],[
6.07,-4.97],[6.03,-6.33],[5.15,-6.53],[3.87,-7.65],[3.1,-9.14]];console.log(a.slice(1).reduce((s,[x,z],i)=>s+Math.hypot
(x-a[i][0],z-a[i][1]),0))
'@ | node --input-type=module" in D:\zippieland
 succeeded in 231ms:
[{"id":"ROOM5.WLD#task_51","rate":25,"periodTicks":7,"periodSeconds":0.03888888888888889,"sourceFile":"ROOM5.WLD","incl
udeInstancePath":"ROOM5.WLD","lineNumber":264,"trackIndex":0,"initialState":"spin","states":[{"name":"spin","lineNumber
":264,"instructions":[{"kind":"do","verb":"step","targetAlias":"c6","targetPlacementId":"ROOM5.WLD#40","args":[null,nul
l,null,0,-60,0],"arms":[],"lineNumber":264,"sourceFile":"ROOM5.WLD","raw":"task sculspin 25 c6;0,-15,0"}]}]},{"id":"ROO
M5.WLD#task_52","rate":25,"periodTicks":7,"periodSeconds":0.03888888888888889,"sourceFile":"ROOM5.WLD","includeInstance
Path":"ROOM5.WLD","lineNumber":266,"trackIndex":1,"initialState":"spin","states":[{"name":"spin","lineNumber":266,"inst
ructions":[{"kind":"do","verb":"step","targetAlias":"mh","targetPlacementId":"ROOM5.WLD#43","args":[null,null,null,0,32
,0],"arms":[],"lineNumber":266,"sourceFile":"ROOM5.WLD","raw":"task sculspin 25 mh;0,8,0"}]}]}]
12.468666685445314

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git grep -n -i 'sculspin\\|class Vr386VM' 
-- shared; Get-Content player/src/xr/xr-rig.js | Select-Object -Index (318..344); Get-Content player/src/main.js | 
Select-Object -Index (979..1016); git grep -n -E 'phase =|invocation' -- player/src/visuals/cathedral-of-light.js | 
Select-Object -First 16" in D:\zippieland
 succeeded in 250ms:
shared/vr386-vm.js:31:export class Vr386VM {
  _onSelect(ctrl) {
    this.tempMatrix.identity().extractRotation(ctrl.matrixWorld);
    this.raycaster.ray.origin.setFromMatrixPosition(ctrl.matrixWorld);
    this.raycaster.ray.direction.set(0, 0, -1).applyMatrix4(this.tempMatrix);

    // Check wrist HUD first
    if (this.wristPanel.visible) {
      const hits = this.raycaster.intersectObjects(this.wristButtons, false);
      if (hits.length > 0) {
        const act = hits[0].object.userData.wristAction;
        if (act === 'toggleTimeLens') this.callbacks.onToggleTimeLens?.();
        else if (act === 'toggleEdition') this.callbacks.onToggleEdition?.();
        else if (act === 'toggleSplit') this.callbacks.onToggleSplit?.();
        else if (act === 'returnHub') this.callbacks.onReturnHub?.();
        else if (act === 'exhibitAction') this.callbacks.onExhibitAction?.();
        else if (act === 'toggleSnap') {
          this.snapAngleDeg = this.snapAngleDeg === 30 ? 45 : 30;
          this._updateWristSnapLabel();
        }
        return;
      }
    }

    // Forward to scene interaction handler (portals, monoliths, keyboard, figures)
    this.callbacks.onRaySelect?.(this.raycaster);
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
player/src/visuals/cathedral-of-light.js:112:    this.phase = 'idle'; // idle | invocation | resonance | procession | 
vault | benediction
player/src/visuals/cathedral-of-light.js:406:    this.phase = 'invocation';
player/src/visuals/cathedral-of-light.js:414:    this.onStateChange?.('invocation');
player/src/visuals/cathedral-of-light.js:776:    if (t >= 9.60) this.phase = 'benediction';
player/src/visuals/cathedral-of-light.js:777:    else if (t >= 7.00) this.phase = 'vault';
player/src/visuals/cathedral-of-light.js:778:    else if (t >= 4.00) this.phase = 'procession';
player/src/visuals/cathedral-of-light.js:779:    else if (t >= 1.20) this.phase = 'resonance';
player/src/visuals/cathedral-of-light.js:780:    else this.phase = 'invocation';
player/src/visuals/cathedral-of-light.js:927:    this.phase = 'idle';

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git grep -n -E 
'onExhibitAction|exhibitAction|ExhibitAction|setWrist|triggerOgreMake' -- player/src/main.js player/src/xr/xr-rig.js; 
Get-Content shared/vr386-vm.js -TotalCount 65; git grep -n 'vm = new' -- player/src/main.js; git status --short 
--branch" in D:\zippieland
 succeeded in 227ms:
player/src/main.js:405:  onExhibitAction: () => triggerPrimaryExhibitAction(),
player/src/main.js:496:function triggerOgreMake() {
player/src/main.js:1495:        onClick: () => triggerOgreMake(),
player/src/main.js:5764:function triggerPrimaryExhibitAction() {
player/src/main.js:6523:    triggerOgreMake();
player/src/main.js:7264:  triggerOgreMake: () => triggerOgreMake(),
player/src/xr/xr-rig.js:264:      { id: 'exhibitAction', label: 'Action', y: -0.14, color: '#38f2b8' },
player/src/xr/xr-rig.js:333:        else if (act === 'exhibitAction') this.callbacks.onExhibitAction?.();
/**
 * Shared clean-room VR386 deterministic animation VM.
 * Used identically by both Node unit tests and the Three.js WebXR Player.
 *
 * Fixed simulation clock: 180 Hz internal ticks (independent of display refresh rate).
 * Handles all 8 SCUBA verbs:
 *   userep, step, postest, attach, moveto (3-arg & 6-arg), rotlimit, sensor, rottest
 * Plus Figures verbs:
 *   poslimit, timer
 * Plus Car Ride verbs:
 *   if, set, selected, deselect, poptext
 */

export const FIXED_TICK_HZ = 180;
export const FIXED_DT = 1 / FIXED_TICK_HZ;

function normZero(n) {
  return Object.is(n, -0) || Math.abs(n) < 1e-12 ? 0 : n;
}

function insideBox(pos, minX, minY, minZ, maxX, maxY, maxZ) {
  if (minX !== null && minX !== undefined && pos[0] < minX) return false;
  if (minY !== null && minY !== undefined && pos[1] < minY) return false;
  if (minZ !== null && minZ !== undefined && pos[2] < minZ) return false;
  if (maxX !== null && maxX !== undefined && pos[0] > maxX) return false;
  if (maxY !== null && maxY !== undefined && pos[1] > maxY) return false;
  if (maxZ !== null && maxZ !== undefined && pos[2] > maxZ) return false;
  return true;
}

export class Vr386VM {
  constructor(sceneData, options = {}) {
    this.sceneData = sceneData;
    this.worldScale = sceneData.coordinateBasis?.worldScaleMetersPerUnit ?? 0.001;
    this.enableSensors = options.enableSensors ?? true;

    this.time = 0;
    this.ticks = 0;
    this._accum = 0;

    // Logical node states keyed by placement ID
    this.nodes = new Map();
    for (const p of sceneData.placements || []) {
      this.nodes.set(p.id, {
        id: p.id,
        alias: p.alias,
        kind: p.kind,
        posRaw: [...(p.rawTransform?.pos || [0, 0, 0])],
        rotDegRaw: [...(p.rawTransform?.rotDeg || [0, 0, 0])],
        initialPosRaw: [...(p.rawTransform?.pos || [0, 0, 0])],
        initialRotDegRaw: [...(p.rawTransform?.rotDeg || [0, 0, 0])],
        activeRep: p.isMulti ? 1 : 1, // 1-based runtimeOrdinal (0 = auto)
        selected: false,
        attached: false,
      });
    }

    // Track states in declaration order
    this.tracks = (sceneData.animations || []).map((anim) => {
      const stateMap = new Map();
      for (const s of anim.states || []) stateMap.set(s.name, s);
      return {
        id: anim.id,
        rate: anim.rate,
        periodTicks: Math.max(1, anim.periodTicks || Math.round(FIXED_TICK_HZ / (anim.rate || 1))),
player/src/main.js:1437:    state.vm = new Vr386VM(bound.sceneData, { enableSensors: true });
## feat/overnight-webxr-vertical-slice

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Get-Content player/src/main.js | 
Select-Object -Index ((5763..5798)+(1696..1724))' in D:\zippieland
 succeeded in 217ms:
  bound.setEditionMode(state.edition, state.splitActive);
  syncLightingAndBg();
  hud.setExhibitMode(bound.manifest, bound.sceneData.viewpoints || [], state.edition, state.splitActive, 
state.splitRatio, actionButtons);
  syncFirstTouchBtn();
  syncCastleDrawBtn();
  syncCathedralLightBtn();
  syncOgreMakeBtn();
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
function triggerPrimaryExhibitAction() {
  if (state.exhibitId === 'squisher') triggerSquishBoing();
  else if (state.exhibitId === 'castle') cycleCastleMood();
  else if (state.exhibitId === 'temple') {
    cancelCathedralLight();
    state.templeOrbSim?.trigger();
    hud.showToast('Temple Orb awakened �?" 12s cyan resonance cycle!');
  } else if (state.exhibitId === 'scuba') triggerWhaleAnswer();
  else if (state.exhibitId === 'slabs') setSlabsHeadlight(!state.slabsHeadlightOn);
  else if (state.exhibitId === 'monolith') state.monolithSim?.resetAll();
  else if (state.exhibitId === 'stairway') triggerStairwayMemory();
  else if (state.exhibitId === 'hand') triggerFirstTouch();
}

// 1992 Handheld Time Lens: renders Original 1990s pass into offscreen linear target,
// bypasses ACES on Original sky pixels for exact 1:1 RGB parity, and composites a crisp
// saturated cyan-to-gold bezel + soft outer glow!
let timeLensRT = null;
const timeLensScene = new THREE.Scene();
const timeLensCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
const timeLensMat = new THREE.ShaderMaterial({
  transparent: true,
  depthTest: false,
  depthWrite: false,
  toneMapped: false,
  uniforms: {
    uTex: { value: null },
    uOrigBgSrgb: { value: new THREE.Vector3(0, 0, 156 / 255) },
    uOrigExposure: { value: 1.0 },
    uResolution: { value: new THREE.Vector2(1440, 900) },
    uCenter: { value: new THREE.Vector2(0.5, 0.5) },
    uRadius: { value: 0.24 },
    uAspect: { value: 16 / 9 },
    uBubbleMode: { value: 0.0 },
    uTime: { value: 0.0 },
  },

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player; @'
import * as T from 'three';import fs from 'node:fs';import {GLTFLoader} from 
'three/examples/jsm/loaders/GLTFLoader.js';
let dir='../exhibits/room/', 
data=JSON.parse(fs.readFileSync(dir+'scene/scene.json')),buf=fs.readFileSync(dir+'original/scene.glb'),scene=(await 
new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')).scene;scene.updateMatrixWor
ld(true);
let nodes=new Map();scene.traverse(o=>{let 
u=o.userData;if(u.placementId&&u.runtimeOrdinal==null&&"'!nodes.has(u.placementId))nodes.set(u.placementId,o)});let 
get=i=>nodes.get('"'ROOM5.WLD#'+i),v=a=>a.toArray().map(x=>+x.toFixed(4)).join(','),box=o=>{let b=new 
T.Box3().setFromObject(o,true);return v(b.min)+' : '+v(b.max)};
import {Vr386VM} from '../shared/vr386-vm.js';let vm=new Vr386VM(data);vm.step(.05);for(let 
i=0;i<=132;i++){if(i)vm.step(.1);if([0,10,35,66,90,124,132].includes(i)){for(let p of data.placements){let o=nodes.get(
p.id),xf=vm.getNodeRhTransform(p.id);if(o&&xf){o.position.fromArray(xf.position);o.quaternion.fromArray(xf.quaternion)}
}scene.updateMatrixWorld(true);console.log(i,vm.ticks,get(40).quaternion.y,get(43).quaternion.y,box(get(43)),box(get(50
)))}}
'@ | node --input-type=module" in D:\zippieland
 succeeded in 211ms:
0 9 0.02617694830787316 -0.9999025240093042 4.4401,1.101,-4.343 : 4.9599,1.701,-3.857 1.335,0.125,-1.59 : 
1.465,1.925,-0.81
10 189 0.5224985647159501 -0.9573194975320676 4.4739,1.101,-4.3619 : 4.9261,1.701,-3.8381 1.335,0.125,-1.59 : 
1.465,1.925,-0.81
35 639 0.9588197348681888 -0.5475632234925094 4.4352,1.101,-4.3383 : 4.9648,1.701,-3.8617 1.335,0.125,-1.59 : 
1.465,1.925,-0.81
66 1197 -0.3338068592337278 0.28234145684305306 4.4758,1.101,-4.3624 : 4.9242,1.701,-3.8376 1.335,0.125,-1.59 : 
1.465,1.925,-0.81
90 1629 -0.9996573249755591 0.8171448983352948 4.4363,1.101,-4.3449 : 4.9637,1.701,-3.8551 1.335,0.125,-1.59 : 
1.465,1.925,-0.81
124 2241 0.23344536385603254 0.9443763702373372 4.4632,1.101,-4.3577 : 4.9368,1.701,-3.8423 1.335,0.125,-1.59 : 
1.465,1.925,-0.81
132 2385 0.6087614290088622 0.8480480961561757 4.4352,1.101,-4.3337 : 4.9648,1.701,-3.8663 1.335,0.125,-1.59 : 
1.465,1.925,-0.81

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Set-Location player; @'
import * as T from 'three';import fs from 'node:fs';import {GLTFLoader} from 
'three/examples/jsm/loaders/GLTFLoader.js';
let dir='../exhibits/room/', 
data=JSON.parse(fs.readFileSync(dir+'scene/scene.json')),buf=fs.readFileSync(dir+'original/scene.glb'),scene=(await 
new GLTFLoader().parseAsync(buf.buffer.slice(buf.byteOffset,buf.byteOffset+buf.length),'')).scene;scene.updateMatrixWor
ld(true);
let nodes=new Map();scene.traverse(o=>{let 
u=o.userData;if(u.placementId&&u.runtimeOrdinal==null&&"'!nodes.has(u.placementId))nodes.set(u.placementId,o)});let 
get=i=>nodes.get('"'ROOM5.WLD#'+i),v=a=>a.toArray().map(x=>+x.toFixed(4)).join(','),box=o=>{let b=new 
T.Box3().setFromObject(o,true);return v(b.min)+' : '+v(b.max)};
scene.traverse(o=>{if(o.isMesh)o.material.side=T.DoubleSide});
let a=[[1.72,-1.2],[3.48,-1.54],[4.65,-2.32],[5.94,-3.14],[6.07,-4.97],[6.03,-6.33],[5.15,-6.53],[3.87,-7.65],[3.1,-9.1
4]].map(([x,z])=>new T.Vector3(x,.004,z)),d=[0];a.slice(1).forEach((p,i)=>d.push(d[i]+p.distanceTo(a[i])));let 
hits=[],floors=0;for(let j=0;j<=400;j++){let s=j*d.at(-1)/400,k=Math.max(1,d.findIndex(v=>v>=s)),p=a[k-1].clone().lerp(
a[k],(s-d[k-1])/(d[k]-d[k-1])),v=a[k].clone().sub(a[k-1]).normalize();for(let off of [-.22,0,.22]){let 
q=p.clone().addScaledVector(new T.Vector3(-v.z,0,v.x),off),ray=new T.Raycaster(q,new 
T.Vector3(0,-1,0),0,.01);floors+=+"'!!ray.intersectObject(scene,true).length;ray.set(q,v);ray.far=.04;for(let h of 
ray.intersectObject(scene,true))hits.push(h.object.parent.name)}}
console.log(d,floors,hits);for(let i of [1,2,3,4,5])console.log(scene.children[i-1].name,box(scene.children[i-1]))
'"'@ | node --input-type=module" in D:\zippieland
 succeeded in 280ms:
[
  0,
  1.7925400971805345,
  3.1987050946114906,
  4.727266509798986,
  6.561878185331441,
  7.922466293467037,
  8.824907427281316,
  10.52573075731886,
  12.202930805017404
] 1203 []
ROOM5WLD#11 8.8,0,-4.8 : 8.8,2.4,0
ROOM5WLD#12 8.8,0,-12.8 : 8.8,2.4,-4.8
ROOM5WLD#13 0.8,0,0 : 8.8,2.4,0
ROOM5WLD#14 0,0,-10.4 : 5.6,2.4,-10.4
ROOM5WLD#15 2.4,0,-12.8 : 2.4,2.4,-10.4

codex
The proposed path passed all 1,203 floor checks. I also found that the VW logo sits behind the desk wall from 
viewpoint 1. I’ll specify a light projection from its recovered triangles so the logo reads without moving the 
original or drawing through walls.
codex
# Sprint 44 — The Room Remembers Its Inhabitant

**1992 REND386 Demo Room · Bernie Roehl · June 1992**  
**13.2 seconds · 0 Meshy credits · 0 AI meshes · 13/13 showcases**

**Astra recommendation — GO for implementation.**

The last individual showcase should be the most intimate. Someone once occupied this room. The architecture remembers 
their arrival, their work, their shape and, finally, their absence.

The last thing left behind is the smallest space in the museum.

## 1. Repository verification

Verified against `feat/overnight-webxr-vertical-slice`, HEAD `a952987`, including a fresh Three.js GLB inspection and 
Vr386VM simulation.

| Finding | Verified result |
|---|---|
| Recovered topology | 215 meshes · 2,220 vertices · 740 triangles · 49 roots |
| `bound.enhNodes` | **Dotted IDs**, indexed through `userData.placementId` in `edition-binder.js:657` |
| Metalman | `ROOM5.WLD#50` contains 66 descendant meshes |
| Work geometry | 59 meshes across seven placements |
| Spinning sculptures | Both VM tracks advance independently throughout 13.2 seconds |
| Air gap | Exactly 100 mm, invariant under METHEAD rotation |
| Archival collection | 81 PNGs, both supplied Room hashes match |

**Three important discoveries from the actual geometry**

- Wall `#18` completely closes `z = −4.8` through `x = 5.6`. Footsteps must travel around its eastern end, then 
through the opening beneath `#22`.
- `VWLOGO.PLG` sits behind wall `#14` from viewpoint 1. Project its recovered lettering onto the visible wall surface.
- `#42` includes `#43` as a child. Calculate the pedestal bounds from its six own meshes, excluding the three METHEAD 
meshes.

## 2. The five-phase choreography

**Visual language** — warm ivory `#FFE4AE`, drawing-board gold `#FFD078`, and cyan `#68F6FF` reserved for the ending. 
Silent throughout. No camera animation, banners, particles, floating labels or global lighting changes.

| Phase | Time | Signature moment |
|---|---:|---|
| I. Threshold | 0.00–2.10 | The architecture recognizes an arrival |
| II. Footsteps | 2.10–5.30 | An invisible occupant walks through the house |
| III. Work | 5.30–7.90 | The desk remembers being used |
| IV. Presence | 7.90–10.70 | Metalman casts a memory of himself |
| V. Departure | 10.70–13.20 | The entire remembrance contracts into 100 mm |

### I. Threshold — 0.00–2.10s

A hairline of warm drafting light travels along the Gallery floor perimeter, rises through the corners and traces the 
openings.

- **0.00–0.65** — Gallery floor and wall junctions.
- **0.65–1.45** — Window apertures `#20`, `#11`, `#23`, `#15`.
- **1.45–2.10** — Corner passage `#19 → #18 → #21 → #22`.

Use the actual transparent-pane boundaries, excluding triangulation diagonals. WINDOW1's aperture, for example, is 
`x=1.92…2.88`, `y=1.20…1.92`, `z=−2.8`.

Render 5 mm world-space ribbons with a restrained 22 mm feather. Let each completed line settle to 12% intensity.

### II. Footsteps — 2.10–5.30s

**Sixteen alternating heel-and-toe impressions**, appearing as a compressed memory of walking. The heel lands first, 
the forefoot follows 70 ms later. Each impression fades over 850 ms.

Use this verified 12.20 m polyline, sampled by distance in XZ metres.

```text
(1.72, -1.20) → (3.48, -1.54) → (4.65, -2.32)
(5.94, -3.14) → (6.07, -4.97) → (6.03, -6.33)
(5.15, -6.53) → (3.87, -7.65) → (3.10, -9.14)
```

- Floor height `y=0.004`.
- Impression size `0.095 × 0.245 m`, alternating lateral offset `±0.085 m`.
- Arrival interval `0.20 s`.
- Hold the last pair briefly, facing the desk.

I sampled the route and its lateral margins against the recovered GLB. **1,203/1,203 floor probes passed.**

### III. Work — 5.30–7.90s

The room recalls an ordinary afternoon.

| Start | Recovered placement | Treatment |
|---:|---|---|
| 5.30 | `#45` LAMP · 3 meshes | Warmth climbs the stem into the shade, opening a floor pool |
| 5.65 | `#44` DESK3 · 3 meshes | Left support, cabinet, then tabletop assemble in light |
| 6.10 | `#49` BALL6 · 15 meshes | Facets illuminate in ascending geometric order |
| 6.55 | `#32` VWLOGO · 2 meshes | Recovered lettering resolves onto the wall |
| 6.85 | `#33–35` SHELF · 36 meshes | Three shelves answer in succession |
| 7.45 | All 59 meshes | Brief, perfectly still composition |

Create overlays from transformed source triangles and genuine feature edges. For the logo, flatten the recovered 
lettering onto `z=−10.396`, retaining its original XY coordinates.

Keep normal depth testing. Shelves in adjoining rooms illuminate in their actual locations.

### IV. Presence — 7.90–10.70s

**The emotional centerpiece.**

The desk light softens. A warm reflection travels back into the Gallery. Metalman's familiar disconnected geometric 
limbs appear to acquire a second existence in the architecture.

- **7.90–8.55** — Project the feet and legs across the floor.
- **8.55–9.35** — The pelvis, chest and arms resolve upward on the Gallery's end wall.
- **9.35–10.05** — The head appears last. Hold the entire silhouette absolutely still.
- **10.05–10.70** — Withdraw the reflection downward, leaving the feet for one final beat.

**Projection specification**

- Harvest all 66 descendant meshes from `ROOM5.WLD#50`.
- Orthographically project their actual YZ profiles onto wall `#24`, at `x=0.804`.
- Center the reflection at `z=−2.10`, offset from the authentic figure so both are legible in viewpoint 0.
- Scale the silhouette uniformly by `1.13×`, anchored at floor level.
- Continue its elongated reflection onto the floor, with a faint secondary spill along the adjoining wall.
- Use a soft translucent amber interior and a crisp ivory contour. Preserve the recognizable articulation gaps.

Never modify Metalman's geometry, materials, transforms, visibility or hierarchy.

### V. Departure — 10.70–13.20s

All remaining warmth recedes across the floor toward the magenta pedestal.

| Time | Action |
|---|---|
| 10.70–11.35 | Footsteps extinguish in reverse order. Architectural lines retreat. |
| 11.35–11.85 | A final warm filament reaches the pedestal and rises along its edges. |
| 11.85–12.15 | Warm light turns cyan and contracts into the air beneath METHEAD. |
| 12.15–12.85 | **Hold the impossibly sharp 100 mm revelation.** |
| 12.85–13.20 | Fade seamlessly into the persistent whisper. |

**The seam geometry**

```text
Center       [4.700, 1.051, -4.100]
Air gap      Y = 1.001 … 1.101 m
Core         0.420 × 0.006 m horizontal cyan ribbon
Halo         0.440 × 0.038 m feathered envelope
End marks    96 mm vertical drafting strokes
Clearance    2 mm inside each gap boundary
```

Use two perpendicular horizontal ribbons or a shallow continuous perimeter so the seam reads from oblique viewpoints 
and in stereo. Keep all luminous geometry strictly within the gap.

At viewpoint 0, the seam center projects to approximately **(1181, 514)** at 1440×900, with an unobstructed sightline.

Give the existing **Enter 100mm Gap ✦** button one synchronized cyan border pulse during the hold. No automatic 
transition.

The visitor decides whether to enter.

## 3. Persistent Enhanced polish

Unlock after the **first natural completion**, for the current Room visit only.

| Element | Resting treatment |
|---|---|
| Cyan seam | 16% of finale intensity, extremely subtle 5.6 s breathing cycle |
| Lamp pool | Warm elliptical floor wash centered at `[0.7, 0.004, −9.5]`, radii `0.62 × 0.48 m`, 9% opacity |

- Hide during replay, Original, Split, Time Lens and X-Ray.
- Restore synchronously when returning to eligible Enhanced mode.
- Cancellation before the first completion earns nothing.
- Cancellation after an earlier completion restores the existing polish.
- Dispose and reset on exhibit exit. No passport or `localStorage` writes.

## 4. Implementation contract

New module **`player/src/visuals/room-remembers.js`** exporting `RoomRemembersController`, following Sprint 43's 
controller pattern.

```js
bind(bound)
trigger()
step(dt, eligible)
cancel(allowPolish)
syncPersistentPolish(allowed)
isActive()
getDebugState()
dispose()
```

Both transient and persistent roots belong exclusively to `bound.enhancedExtrasGroup`.

### Controls and integration

| Input | Behavior |
|---|---|
| `G`, ignoring repeat | Start or cancel Visit |
| `Visit (G)` | `#btn-room-visit`, immediately before `#btn-enter-gap` |
| WebXR wrist Action | Same Visit toggle through `triggerPrimaryExhibitAction()` |
| Enter 100mm Gap ✦ | Cancel Visit, dispose Room, preserve existing descent behavior |
| Viewpoint selection | Continue choreography without restarting |
| Original / Split / Lens / X-Ray | Immediately cancel and suppress polish |
| Hub / exhibit switch | Full disposal and reset |

Use the existing dock styling initially. The archival Room screenshot shows approximately 156 px of horizontal margin 
on each side. Apply Room-scoped compact CSS only if required.

**Dock acceptance** at 1440×900 in Enhanced and Split — all four viewpoint buttons visible, both actions visible, 
`#btn-vr.right ≤ 1438`, `scrollWidth === clientWidth`.

Wire both normal playback and `__ZIPPIELAND__.stepSim()`. Preserve the existing VM stepping and `applyVmToVisuals()` 
sequence.

### Resource ownership

- Build source-derived geometry once per activation.
- Batch architectural lines, footsteps and projection surfaces.
- No per-frame geometry creation or render targets.
- Target **≤24 additional draw calls** at peak, ≤4 at rest.
- Separate transient and polish ownership sets.
- `_disposeOnce(resource)` guarded by a controller-lifetime `WeakSet`, incrementing `duplicateDisposals` on repeated 
attempts.
- Never dispose borrowed GLB geometry, materials or textures.

Expose `triggerRoomVisit()`, `cancelRoomVisit()` and `getRoomVisitState()` through the existing QA interface.

## 5. Three hero captures — 81 → 84 PNGs

Use `setQaManualClock(true)` before Room entry, a fresh activation for each capture, deterministic `stepSim(t)` and 
settled render frames.

| Filename | Viewpoint | Time | Composition |
|---|---|---:|---|
| **`10c_room_work.png`** | 1 · Main Hall & Desk | **7.45 s** | Illuminated desk, faceted ball, recovered logo and 
lamp warmth |
| **`10d_room_presence.png`** | 0 · Gallery & Metalman | **9.70 s** | Authentic Metalman alongside his full 
architectural reflection |
| **`10e_room_100mm_seam.png`** | 0 · Gallery & Metalman | **12.45 s** | Magenta pedestal, authentic spinning head and 
cyan seam |

Retain the normal museum HUD. No toast or inspector obscuring the composition.

**10d is the emotional hero. 10e is the signature museum image.**

### Archival protection

Expand `ARCHIVAL_SHA256` from six to eight entries in `tools/qa/capture_screenshots.py`.

```python
"10_room_1992.png": "fe2f9b2ab32743a3ee9d771e3a0360129c410c60472a269466dbe4b9923322e4",
"10b_room_hall_desk.png": "4a2e5dc1405dde6dd9822c9693138d1e70651b68811e006063ad61d53fc381de",
```

Remove the existing screenshot writes at lines 602 and 608. Retain `room_metalman_connected` and verify all eight 
hashes before and after QA.

### Mandatory QA gates

Add `room_visit_proven`, `room_polish_proven` and `room_regression_proven` as hard-failing assertions.

- All five phases, 16 impressions, 59 work meshes, 66 Metalman meshes and four window apertures proven.
- Seam center error ≤0.1 mm, recovered gap `0.100 ± 0.0001 m`.
- Camera position and target unchanged throughout playback.
- Both sculpture quaternions advance and match an independently stepped VM baseline.
- Source geometry, materials, hierarchy and Metalman transforms unchanged.
- No additional chimes, toasts or automatic navigation.
- All rejection, interruption, replay and polish-restoration paths proven.
- Ten alternating completion/cancellation cycles with rendered frames and stable warmed renderer geometry/texture 
counts.
- Zero transient resources after completion or cancellation, zero polish resources after exit, `duplicateDisposals === 
0`.
- Four viewpoints remain usable. Verify Gap entry during playback.
- 84 PNGs, eight archival hashes intact, zero console/page errors, existing tests and production build green.

## 6. Astra #43 carryovers — include all three

| File | Required change |
|---|---|
| `main.js:6670` | Remove the redundant rendered-frame `sculpturesRemember.syncTransforms()`. Retain the manual-clock 
post-VM synchronization at line 7104. |
| `main.js:929` | In `setXRay()`, call `sculpturesRemember.syncPersistentPolish(isOgreMakeModeAllowed())` 
synchronously after updating X-Ray state. Apply equivalent Room handling. |
| `capture_screenshots.py:1633–1699` | Assert Cathedral trigger succeeded, phase is `resonance` and `rootPresent` is 
true at 1.5 s immediately before Ritual charging. Explicitly require zero duplicate disposals in both Cathedral and 
Temple regression gates, including stress, interruption and recovery snapshots. |

All three carryovers are confirmed against the current source.

---

## 7. Sprint 45 seed — *The Museum Remembers Your Journey*

**The first museum-wide remembrance. 0 credits.**

Now that every individual world has its own signature moment, give the visitor a way to see the journey they 
personally made.

Return to the Festival Hub and invoke **Recollect (G)**. Thirteen miniature, source-derived architectural memories 
assemble around the existing Astrolabe in the visitor's discovery order.

A whale surfaces. The dragon unfolds. The castle draws itself. The Cathedral rises. Metalman's cyan seam opens.

Each miniature is a selectable, three-dimensional memory. Reach toward one in VR or click it on desktop to return 
directly to that exhibit's showcase.

- Reuse recovered geometry and existing procedural motifs.
- Record showcase completions separately from the existing Discovery Passport.
- Support partial collections from the first completed showcase.
- At 13/13, unite the thirteen memories into a miniature living museum.
- Preserve existing Portal Orchestra, Living Score and Eternal Encore interactions through explicit mutual exclusion.

**Save all 2,629 remaining Meshy credits.** The recovered worlds themselves are now the collection worth displaying.

---

**Sprint 44 target — 13/13 signature showcases · 84 PNGs · 8 protected archives · 0 credits.**

This is a repository-verified design specification. Implementation, rendered hero captures and runtime acceptance 
testing remain pending. No repository files were changed.
tokens used
53,177
# Sprint 44 — The Room Remembers Its Inhabitant

**1992 REND386 Demo Room · Bernie Roehl · June 1992**  
**13.2 seconds · 0 Meshy credits · 0 AI meshes · 13/13 showcases**

**Astra recommendation — GO for implementation.**

The last individual showcase should be the most intimate. Someone once occupied this room. The architecture remembers their arrival, their work, their shape and, finally, their absence.

The last thing left behind is the smallest space in the museum.

## 1. Repository verification

Verified against `feat/overnight-webxr-vertical-slice`, HEAD `a952987`, including a fresh Three.js GLB inspection and Vr386VM simulation.

| Finding | Verified result |
|---|---|
| Recovered topology | 215 meshes · 2,220 vertices · 740 triangles · 49 roots |
| `bound.enhNodes` | **Dotted IDs**, indexed through `userData.placementId` in `edition-binder.js:657` |
| Metalman | `ROOM5.WLD#50` contains 66 descendant meshes |
| Work geometry | 59 meshes across seven placements |
| Spinning sculptures | Both VM tracks advance independently throughout 13.2 seconds |
| Air gap | Exactly 100 mm, invariant under METHEAD rotation |
| Archival collection | 81 PNGs, both supplied Room hashes match |

**Three important discoveries from the actual geometry**

- Wall `#18` completely closes `z = −4.8` through `x = 5.6`. Footsteps must travel around its eastern end, then through the opening beneath `#22`.
- `VWLOGO.PLG` sits behind wall `#14` from viewpoint 1. Project its recovered lettering onto the visible wall surface.
- `#42` includes `#43` as a child. Calculate the pedestal bounds from its six own meshes, excluding the three METHEAD meshes.

## 2. The five-phase choreography

**Visual language** — warm ivory `#FFE4AE`, drawing-board gold `#FFD078`, and cyan `#68F6FF` reserved for the ending. Silent throughout. No camera animation, banners, particles, floating labels or global lighting changes.

| Phase | Time | Signature moment |
|---|---:|---|
| I. Threshold | 0.00–2.10 | The architecture recognizes an arrival |
| II. Footsteps | 2.10–5.30 | An invisible occupant walks through the house |
| III. Work | 5.30–7.90 | The desk remembers being used |
| IV. Presence | 7.90–10.70 | Metalman casts a memory of himself |
| V. Departure | 10.70–13.20 | The entire remembrance contracts into 100 mm |

### I. Threshold — 0.00–2.10s

A hairline of warm drafting light travels along the Gallery floor perimeter, rises through the corners and traces the openings.

- **0.00–0.65** — Gallery floor and wall junctions.
- **0.65–1.45** — Window apertures `#20`, `#11`, `#23`, `#15`.
- **1.45–2.10** — Corner passage `#19 → #18 → #21 → #22`.

Use the actual transparent-pane boundaries, excluding triangulation diagonals. WINDOW1's aperture, for example, is `x=1.92…2.88`, `y=1.20…1.92`, `z=−2.8`.

Render 5 mm world-space ribbons with a restrained 22 mm feather. Let each completed line settle to 12% intensity.

### II. Footsteps — 2.10–5.30s

**Sixteen alternating heel-and-toe impressions**, appearing as a compressed memory of walking. The heel lands first, the forefoot follows 70 ms later. Each impression fades over 850 ms.

Use this verified 12.20 m polyline, sampled by distance in XZ metres.

```text
(1.72, -1.20) → (3.48, -1.54) → (4.65, -2.32)
(5.94, -3.14) → (6.07, -4.97) → (6.03, -6.33)
(5.15, -6.53) → (3.87, -7.65) → (3.10, -9.14)
```

- Floor height `y=0.004`.
- Impression size `0.095 × 0.245 m`, alternating lateral offset `±0.085 m`.
- Arrival interval `0.20 s`.
- Hold the last pair briefly, facing the desk.

I sampled the route and its lateral margins against the recovered GLB. **1,203/1,203 floor probes passed.**

### III. Work — 5.30–7.90s

The room recalls an ordinary afternoon.

| Start | Recovered placement | Treatment |
|---:|---|---|
| 5.30 | `#45` LAMP · 3 meshes | Warmth climbs the stem into the shade, opening a floor pool |
| 5.65 | `#44` DESK3 · 3 meshes | Left support, cabinet, then tabletop assemble in light |
| 6.10 | `#49` BALL6 · 15 meshes | Facets illuminate in ascending geometric order |
| 6.55 | `#32` VWLOGO · 2 meshes | Recovered lettering resolves onto the wall |
| 6.85 | `#33–35` SHELF · 36 meshes | Three shelves answer in succession |
| 7.45 | All 59 meshes | Brief, perfectly still composition |

Create overlays from transformed source triangles and genuine feature edges. For the logo, flatten the recovered lettering onto `z=−10.396`, retaining its original XY coordinates.

Keep normal depth testing. Shelves in adjoining rooms illuminate in their actual locations.

### IV. Presence — 7.90–10.70s

**The emotional centerpiece.**

The desk light softens. A warm reflection travels back into the Gallery. Metalman's familiar disconnected geometric limbs appear to acquire a second existence in the architecture.

- **7.90–8.55** — Project the feet and legs across the floor.
- **8.55–9.35** — The pelvis, chest and arms resolve upward on the Gallery's end wall.
- **9.35–10.05** — The head appears last. Hold the entire silhouette absolutely still.
- **10.05–10.70** — Withdraw the reflection downward, leaving the feet for one final beat.

**Projection specification**

- Harvest all 66 descendant meshes from `ROOM5.WLD#50`.
- Orthographically project their actual YZ profiles onto wall `#24`, at `x=0.804`.
- Center the reflection at `z=−2.10`, offset from the authentic figure so both are legible in viewpoint 0.
- Scale the silhouette uniformly by `1.13×`, anchored at floor level.
- Continue its elongated reflection onto the floor, with a faint secondary spill along the adjoining wall.
- Use a soft translucent amber interior and a crisp ivory contour. Preserve the recognizable articulation gaps.

Never modify Metalman's geometry, materials, transforms, visibility or hierarchy.

### V. Departure — 10.70–13.20s

All remaining warmth recedes across the floor toward the magenta pedestal.

| Time | Action |
|---|---|
| 10.70–11.35 | Footsteps extinguish in reverse order. Architectural lines retreat. |
| 11.35–11.85 | A final warm filament reaches the pedestal and rises along its edges. |
| 11.85–12.15 | Warm light turns cyan and contracts into the air beneath METHEAD. |
| 12.15–12.85 | **Hold the impossibly sharp 100 mm revelation.** |
| 12.85–13.20 | Fade seamlessly into the persistent whisper. |

**The seam geometry**

```text
Center       [4.700, 1.051, -4.100]
Air gap      Y = 1.001 … 1.101 m
Core         0.420 × 0.006 m horizontal cyan ribbon
Halo         0.440 × 0.038 m feathered envelope
End marks    96 mm vertical drafting strokes
Clearance    2 mm inside each gap boundary
```

Use two perpendicular horizontal ribbons or a shallow continuous perimeter so the seam reads from oblique viewpoints and in stereo. Keep all luminous geometry strictly within the gap.

At viewpoint 0, the seam center projects to approximately **(1181, 514)** at 1440×900, with an unobstructed sightline.

Give the existing **Enter 100mm Gap ✦** button one synchronized cyan border pulse during the hold. No automatic transition.

The visitor decides whether to enter.

## 3. Persistent Enhanced polish

Unlock after the **first natural completion**, for the current Room visit only.

| Element | Resting treatment |
|---|---|
| Cyan seam | 16% of finale intensity, extremely subtle 5.6 s breathing cycle |
| Lamp pool | Warm elliptical floor wash centered at `[0.7, 0.004, −9.5]`, radii `0.62 × 0.48 m`, 9% opacity |

- Hide during replay, Original, Split, Time Lens and X-Ray.
- Restore synchronously when returning to eligible Enhanced mode.
- Cancellation before the first completion earns nothing.
- Cancellation after an earlier completion restores the existing polish.
- Dispose and reset on exhibit exit. No passport or `localStorage` writes.

## 4. Implementation contract

New module **`player/src/visuals/room-remembers.js`** exporting `RoomRemembersController`, following Sprint 43's controller pattern.

```js
bind(bound)
trigger()
step(dt, eligible)
cancel(allowPolish)
syncPersistentPolish(allowed)
isActive()
getDebugState()
dispose()
```

Both transient and persistent roots belong exclusively to `bound.enhancedExtrasGroup`.

### Controls and integration

| Input | Behavior |
|---|---|
| `G`, ignoring repeat | Start or cancel Visit |
| `Visit (G)` | `#btn-room-visit`, immediately before `#btn-enter-gap` |
| WebXR wrist Action | Same Visit toggle through `triggerPrimaryExhibitAction()` |
| Enter 100mm Gap ✦ | Cancel Visit, dispose Room, preserve existing descent behavior |
| Viewpoint selection | Continue choreography without restarting |
| Original / Split / Lens / X-Ray | Immediately cancel and suppress polish |
| Hub / exhibit switch | Full disposal and reset |

Use the existing dock styling initially. The archival Room screenshot shows approximately 156 px of horizontal margin on each side. Apply Room-scoped compact CSS only if required.

**Dock acceptance** at 1440×900 in Enhanced and Split — all four viewpoint buttons visible, both actions visible, `#btn-vr.right ≤ 1438`, `scrollWidth === clientWidth`.

Wire both normal playback and `__ZIPPIELAND__.stepSim()`. Preserve the existing VM stepping and `applyVmToVisuals()` sequence.

### Resource ownership

- Build source-derived geometry once per activation.
- Batch architectural lines, footsteps and projection surfaces.
- No per-frame geometry creation or render targets.
- Target **≤24 additional draw calls** at peak, ≤4 at rest.
- Separate transient and polish ownership sets.
- `_disposeOnce(resource)` guarded by a controller-lifetime `WeakSet`, incrementing `duplicateDisposals` on repeated attempts.
- Never dispose borrowed GLB geometry, materials or textures.

Expose `triggerRoomVisit()`, `cancelRoomVisit()` and `getRoomVisitState()` through the existing QA interface.

## 5. Three hero captures — 81 → 84 PNGs

Use `setQaManualClock(true)` before Room entry, a fresh activation for each capture, deterministic `stepSim(t)` and settled render frames.

| Filename | Viewpoint | Time | Composition |
|---|---|---:|---|
| **`10c_room_work.png`** | 1 · Main Hall & Desk | **7.45 s** | Illuminated desk, faceted ball, recovered logo and lamp warmth |
| **`10d_room_presence.png`** | 0 · Gallery & Metalman | **9.70 s** | Authentic Metalman alongside his full architectural reflection |
| **`10e_room_100mm_seam.png`** | 0 · Gallery & Metalman | **12.45 s** | Magenta pedestal, authentic spinning head and cyan seam |

Retain the normal museum HUD. No toast or inspector obscuring the composition.

**10d is the emotional hero. 10e is the signature museum image.**

### Archival protection

Expand `ARCHIVAL_SHA256` from six to eight entries in `tools/qa/capture_screenshots.py`.

```python
"10_room_1992.png": "fe2f9b2ab32743a3ee9d771e3a0360129c410c60472a269466dbe4b9923322e4",
"10b_room_hall_desk.png": "4a2e5dc1405dde6dd9822c9693138d1e70651b68811e006063ad61d53fc381de",
```

Remove the existing screenshot writes at lines 602 and 608. Retain `room_metalman_connected` and verify all eight hashes before and after QA.

### Mandatory QA gates

Add `room_visit_proven`, `room_polish_proven` and `room_regression_proven` as hard-failing assertions.

- All five phases, 16 impressions, 59 work meshes, 66 Metalman meshes and four window apertures proven.
- Seam center error ≤0.1 mm, recovered gap `0.100 ± 0.0001 m`.
- Camera position and target unchanged throughout playback.
- Both sculpture quaternions advance and match an independently stepped VM baseline.
- Source geometry, materials, hierarchy and Metalman transforms unchanged.
- No additional chimes, toasts or automatic navigation.
- All rejection, interruption, replay and polish-restoration paths proven.
- Ten alternating completion/cancellation cycles with rendered frames and stable warmed renderer geometry/texture counts.
- Zero transient resources after completion or cancellation, zero polish resources after exit, `duplicateDisposals === 0`.
- Four viewpoints remain usable. Verify Gap entry during playback.
- 84 PNGs, eight archival hashes intact, zero console/page errors, existing tests and production build green.

## 6. Astra #43 carryovers — include all three

| File | Required change |
|---|---|
| `main.js:6670` | Remove the redundant rendered-frame `sculpturesRemember.syncTransforms()`. Retain the manual-clock post-VM synchronization at line 7104. |
| `main.js:929` | In `setXRay()`, call `sculpturesRemember.syncPersistentPolish(isOgreMakeModeAllowed())` synchronously after updating X-Ray state. Apply equivalent Room handling. |
| `capture_screenshots.py:1633–1699` | Assert Cathedral trigger succeeded, phase is `resonance` and `rootPresent` is true at 1.5 s immediately before Ritual charging. Explicitly require zero duplicate disposals in both Cathedral and Temple regression gates, including stress, interruption and recovery snapshots. |

All three carryovers are confirmed against the current source.

---

## 7. Sprint 45 seed — *The Museum Remembers Your Journey*

**The first museum-wide remembrance. 0 credits.**

Now that every individual world has its own signature moment, give the visitor a way to see the journey they personally made.

Return to the Festival Hub and invoke **Recollect (G)**. Thirteen miniature, source-derived architectural memories assemble around the existing Astrolabe in the visitor's discovery order.

A whale surfaces. The dragon unfolds. The castle draws itself. The Cathedral rises. Metalman's cyan seam opens.

Each miniature is a selectable, three-dimensional memory. Reach toward one in VR or click it on desktop to return directly to that exhibit's showcase.

- Reuse recovered geometry and existing procedural motifs.
- Record showcase completions separately from the existing Discovery Passport.
- Support partial collections from the first completed showcase.
- At 13/13, unite the thirteen memories into a miniature living museum.
- Preserve existing Portal Orchestra, Living Score and Eternal Encore interactions through explicit mutual exclusion.

**Save all 2,629 remaining Meshy credits.** The recovered worlds themselves are now the collection worth displaying.

---

**Sprint 44 target — 13/13 signature showcases · 84 PNGs · 8 protected archives · 0 credits.**

This is a repository-verified design specification. Implementation, rendered hero captures and runtime acceptance testing remain pending. No repository files were changed.
