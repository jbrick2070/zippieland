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
**1992-94 OGRE & PRISM Sculpture Garden — "The Sculptures Remember Their Making"** (0 Meshy credits, zero AI meshes, 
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
1. Exact 5-phase choreography (~12.0s–13.5s, silent OR subtle harmonic clicks — recommend silent or single quiet tone, 
specify):
   - Survey (6 PRISM columns + lintel architectural drafting grid, colonnade measurement ticks, courtyard ground ring)
   - Vertices (amber/gold pinpoint vertices synced live to the rotating Enhanced sculptures without touching original 
transforms!)
   - Edges (luminous polygon wireframe edges tracing the actual rotating geometries — explain how to sync cheaply via 
Matrix4 into enhancedExtrasGroup so all 16 turntable tracks stay silky smooth!)
   - Faces (brief translucent palette-colored facet bloom revealing David Boeren & Chris Hand's 1992-94 REND386 
polygon craft)
   - Exhibition (all 12 plinths + optionally 4 domestic plinths breathe together in a calm sunset-gold wave, then 
gracefully dissolve)
2. Persistent Enhanced-only courtyard polish? (e.g. subtle limestone/terrazzo floor reflection cues, plinth contact 
shadows, or rim contrast — keep it restrained so 11_ogre_gallery.png stays byte-identical if captured BEFORE enabling 
or clearly gated!)
3. Exact trigger controls (G key, Make (G) button, optional XR gesture), mutual exclusion (Original/Split/Time 
Lens/X-Ray), and dock compacting so Enter VR stays <= 1438px.
4. Exact 3 new QA screenshot filenames (e.g., 11b, 11c, 11d) + viewpoint + phase timestamps so every phase looks 
dramatic and unmistakably distinct!
5. Brief Sprint 44 design seed (one remaining exhibit that hasn't had its "Remember" showcase yet — check which of the 
13 exhibits haven't!).

Keep the spec concise, actionable, and grounded in the actual repo files.

codex
I’ll check the gallery loader, dock, QA script, and existing showcases so the spec fits the current branch and 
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
1196       hud.showToast('1992 REMEMBERS YOU. � The hand waves back.', 3400);
1220       if (cue.act === 1) hud.showToast('The Midnight Performance � 24 s Cathedral Symphony begun!', 3400);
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
902       ? ` � BARREL.PLG: 24v/44t � WHEEL.PLG: 40v/56t � SAIL.PLG: 11vx3 
(userep=${state.vm?.nodes.get(state.bound.sceneData.placements.find((p) => 
p.plgFile?.toUpperCase().includes('SAIL.PLG'))?.id)?.activeRep ?? 1})`
905       + `GLB Geometry: ${state.bound.totalSceneVerts.toLocaleString()} verts � 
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
    this.elSubtitle.textContent = `${manifest.creator} � ${manifest.era} � ${manifest.format.toUpperCase()}`;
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
overwrites `11_ogre_gallery.png` on every run. I’ll specify where to sample the live poses and how to protect all six 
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
  player\src\main.js:6378:      hud.showToast('The Portal Conductor � Sweep portals for 8s! (G to cancel)', 3400);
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
# Sprint 43 — The Sculptures Remember Their Making
**1992–94 · OGRE & PRISM Sculpture Garden · Enhanced-Lite**

> For thirteen seconds, the courtyard remembers the moment when a handful of coordinates became a world.

**Astra recommendation — GO.** This should be Zippieland’s most geometrically authentic showcase yet. Let the visitor 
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

### I — Survey · 0.00–2.40 s

*Chris Hand's architecture reveals its mathematical origins.*

- **0.00–0.65** — A fine, elliptical surveying line expands across the courtyard floor, centered at `(0, 0.012, 
-0.8)`, reaching radii 12.2 × 5.8 m.
- **0.35–1.65** — Six cyan drafting outlines climb the PRISM columns, center pair first, then the middle pair, then 
the outer pair, staggered by 160 ms.
- **0.80–1.95** — Horizontal measurement ticks appear every 0.25 m, with longer ivory ticks at whole meters.
- **1.35–2.20** — The 17 m lintel draws outward from its midpoint. A faint 0.5 m architectural grid resolves behind 
the portico.

Trace the actual fluted profiles. Keep the drafting plane translucent enough for the sunset to remain visible.

Hold the completed drawing briefly, then fade it through 3.20 s.

### II — Vertices · 2.40–4.80 s

*The sculptures remember their coordinates.*

Gold pinpoints ignite directly on recovered sculpture vertices.

- Begin with the central buoy, shark, cog and spider.
- Propagate symmetrically toward both wings.
- Reach the four Domestic Cabinet objects by 4.15 s.
- Use tiny ivory cores with soft amber falloff, approximately 2–4 screen pixels at normal viewing distance.
- Sustain a quiet constellation across all 16 rotating objects.

The points remain locked to the turning sculptures. No airborne particles, random glitter or detached trails.

**Signature moment:** the spider becomes a constellation that still walks around its own axis.

### III — Edges · 4.80–7.40 s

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

### IV — Faces · 7.40–9.60 s

*David Boeren's palette returns.*

A translucent wash of recovered REND386 color fills the wireframe facets.

- Reveal faces in the same deterministic construction order as their edges.
- Peak around 8.65 s at approximately 35–42% opacity.
- Retain fine ivory seam highlights.
- Let the colored facets settle back into the Enhanced materials through 10.65 s.

Read the actual palette metadata from `material.userData.srgb`, which `edition-binder.js` already preserves.

Use unlit, vertex-colored overlay geometry with controlled transparency. Avoid global bloom, exposure changes and 
additional scene lights.

### V — Exhibition · 9.60–12.80 s

*The finished collection takes a collective breath.*

All 16 plinths participate.

- **9.60–10.55** — Thin gold perimeter lines awaken on the plinth tops in a center-outward wave.
- **10.55–11.35** — All plinths breathe together once, accompanied by soft pools of reflected gold at their feet.
- **11.35–12.30** — The architectural survey line returns in gold and gently contracts.
- **12.30–12.80** — Everything dissolves to the untouched garden.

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

**Recommendation — understated contact shadows, unlocked after the first completed performance.**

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
| `1–5` | Change viewpoints without interrupting the performance |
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

**Hard QA gate at 1440 × 900, DPR 1**

- Enter VR right edge ≤ 1438 px.
- `scrollWidth === clientWidth`.
- All five viewpoints visible.
- Verify Enhanced idle, Enhanced active, Original and Split.

---

## 5. Three new hero screenshots

Use the actual viewpoints in `exhibits/ogre_gallery/scene/scene.json` and the existing manual QA clock.

| Filename | Viewpoint | Time | Composition |
|---|---|---:|---|
| `11b_ogre_prism_survey.png` | 4 · PRISM Colonnade | **2.20 s** | Six drafted columns, measured lintel, luminous 
architectural grid against the sunset |
| `11c_ogre_living_wireframe.png` | 2 · Sci-Fi Wing | **6.35 s** | Intricate spider, geometric Eye and sword with 
amber vertices and completed cyan edges |
| `11d_ogre_golden_exhibition.png` | 0 · Sculpture Courtyard | **10.55 s** | All 16 illuminated plinths, residual 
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
| Synchronization | Maximum sampled world-space anchor error ≤ 0.0001 m |
| Turntables | All 16 advance during playback and cancellation |
| Transform purity | Match a deterministic VM-only control run at identical simulation times |
| Edition isolation | All four incompatible modes reject and interrupt |
| Lifecycle | Ten rendered cycles alternating completion and cancellation |
| Cleanup | Zero transient ownership, detached transient root, zero duplicate disposals |
| GPU memory | Stable after warmup, accounting for gated persistent polish |
| Audio | Zero additional chime starts |
| Archive | All six SHA-256 checks pass before and after |
| Dock | Exact fit at 1440 × 900 |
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

## 8. Sprint 44 seed — The Room Remembers Its Inhabitant

**1992 REND386 Demo Room · Bernie Roehl · `ROOM5.WLD`**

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

1. **Threshold** — Thin light traces the recovered doorways and window frames.
2. **Footsteps** — A restrained sequence of floor impressions crosses the Main Hall.
3. **Work** — The reconstructed `DESK3.PLG` and `SHELF.PLG` illuminate piece by piece.
4. **Presence** — Metalman's silhouette appears as a luminous reflection in the room's architectural surfaces.
5. **Departure** — Light withdraws beneath the door, leaving a final 100 mm line pointing toward the existing Gap 
entrance.

Suggested control `Visit (G)`. Preserve the existing Gap button and both authentic animation tracks.

This would complete the **13-of-13 individual exhibit showcase collection** at zero additional Meshy cost.

---

**Astra verdict — Sprint 43 is ready for implementation.** Its defining achievement should be that every glowing 
vertex, every connecting edge and every colored facet belongs to the recovered sculpture beneath it.

I verified the topology, integration points and archival hashes against the current branch. This is a design 
specification only. No repository files were changed, and the proposed rendering and QA gates remain to be implemented 
and tested.
tokens used
49,825
# Sprint 43 — The Sculptures Remember Their Making
**1992–94 · OGRE & PRISM Sculpture Garden · Enhanced-Lite**

> For thirteen seconds, the courtyard remembers the moment when a handful of coordinates became a world.

**Astra recommendation — GO.** This should be Zippieland’s most geometrically authentic showcase yet. Let the visitor witness the actual construction of early polygonal art, from architectural measurements through vertices, edges, colored faces and finally the finished exhibition.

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

Use a restrained visual vocabulary of drafting cyan `#83E5F5`, incandescent amber `#FFD078`, warm ivory `#FFF0CA` and sunset gold `#F5B968`. Preserve the recovered REND386 colors for the actual sculptures.

### I — Survey · 0.00–2.40 s

*Chris Hand's architecture reveals its mathematical origins.*

- **0.00–0.65** — A fine, elliptical surveying line expands across the courtyard floor, centered at `(0, 0.012, -0.8)`, reaching radii 12.2 × 5.8 m.
- **0.35–1.65** — Six cyan drafting outlines climb the PRISM columns, center pair first, then the middle pair, then the outer pair, staggered by 160 ms.
- **0.80–1.95** — Horizontal measurement ticks appear every 0.25 m, with longer ivory ticks at whole meters.
- **1.35–2.20** — The 17 m lintel draws outward from its midpoint. A faint 0.5 m architectural grid resolves behind the portico.

Trace the actual fluted profiles. Keep the drafting plane translucent enough for the sunset to remain visible.

Hold the completed drawing briefly, then fade it through 3.20 s.

### II — Vertices · 2.40–4.80 s

*The sculptures remember their coordinates.*

Gold pinpoints ignite directly on recovered sculpture vertices.

- Begin with the central buoy, shark, cog and spider.
- Propagate symmetrically toward both wings.
- Reach the four Domestic Cabinet objects by 4.15 s.
- Use tiny ivory cores with soft amber falloff, approximately 2–4 screen pixels at normal viewing distance.
- Sustain a quiet constellation across all 16 rotating objects.

The points remain locked to the turning sculptures. No airborne particles, random glitter or detached trails.

**Signature moment:** the spider becomes a constellation that still walks around its own axis.

### III — Edges · 4.80–7.40 s

*The coordinates discover their neighbors.*

Draw luminous line segments between the actual vertices, progressively revealing each sculpture's polygonal structure.

- Sweep upward through each sculpture's local height.
- Use pale cyan edges against the remaining amber vertices.
- Reach complete wireframes at 6.25 s.
- Reduce vertex brightness to 35% as the connecting lines mature.
- Hold the complete structure through 7.10 s.

The Eye should become an exceptionally clean geometric jewel, contrasting with the intricate spider and space station.

Keep depth testing enabled. The illuminated edges should describe visible surfaces without turning every sculpture into a transparent X-Ray cloud.

### IV — Faces · 7.40–9.60 s

*David Boeren's palette returns.*

A translucent wash of recovered REND386 color fills the wireframe facets.

- Reveal faces in the same deterministic construction order as their edges.
- Peak around 8.65 s at approximately 35–42% opacity.
- Retain fine ivory seam highlights.
- Let the colored facets settle back into the Enhanced materials through 10.65 s.

Read the actual palette metadata from `material.userData.srgb`, which `edition-binder.js` already preserves.

Use unlit, vertex-colored overlay geometry with controlled transparency. Avoid global bloom, exposure changes and additional scene lights.

### V — Exhibition · 9.60–12.80 s

*The finished collection takes a collective breath.*

All 16 plinths participate.

- **9.60–10.55** — Thin gold perimeter lines awaken on the plinth tops in a center-outward wave.
- **10.55–11.35** — All plinths breathe together once, accompanied by soft pools of reflected gold at their feet.
- **11.35–12.30** — The architectural survey line returns in gold and gently contracts.
- **12.30–12.80** — Everything dissolves to the untouched garden.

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

The last two counts come from exact position deduplication within each individual sculpture, including across its material primitives.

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

One important repository detail is that the 16 turntables are driven by `Vr386VM` using `scene.json` animation instructions. The GLB itself contains no embedded animation clips.

**Leave the VM and its existing transform application completely alone.**

### Build once, follow cheaply

Resolve the 16 placement IDs from the `#turntable` tracks using `bound.enhNodes`.

For each placement, traverse its Enhanced child meshes once, transform geometry into placement-local coordinates, then prepare three owned buffers.

- `THREE.Points` containing deduplicated positions.
- `THREE.LineSegments` containing deduplicated triangle edges.
- `THREE.Mesh` containing palette-colored triangles.

Preserve the recovered triangle topology, including coplanar triangulation edges. Avoid relying on `EdgesGeometry` crease filtering, which would omit some of the structure being celebrated.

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

This requires one inverse and 16 matrix multiplications per active frame. All three overlay layers inherit their carrier's current pose.

**Rendering budget**

- Zero per-frame geometry reconstruction or vertex transformation loops.
- Zero per-frame buffer allocations.
- Preordered buffers and `setDrawRange()` for progressive reveals.
- Shared materials where practical.
- At most 48 sculpture overlay draw calls, with inactive layers hidden.
- `depthTest: true`, `depthWrite: false`, small controlled depth bias.
- No postprocessing passes.

Wire synchronization into both the normal rendering path and the end of `window.__ZIPPIELAND__.stepSim()` after `applyVmToVisuals()`.

Never reparent, pause, reset, rescale or independently animate a source sculpture.

---

## 3. Persistent courtyard polish

**Recommendation — understated contact shadows, unlocked after the first completed performance.**

The existing screenshot has an attractive sunset and a very flat floor. Grounding the plinths would deliver the largest improvement for the least visual intervention.

| Element | Treatment |
|---|---|
| Plinth contact | 16 soft, square-falloff shadows, approximately 1.85 m wide |
| Shadow color | Warm charcoal, maximum opacity 0.14 |
| Floor offset | Approximately 0.008 m above the floor |
| Plinth rim | Fine champagne highlight, maximum opacity 0.09 |
| Geometry | Shared procedural geometry and instancing |
| Activation | After the first natural completion, current visit only |

Hide these completely during Original, Split, Time Lens and X-Ray. Remove them on exhibit exit. Cancellation before the first completion earns no persistent polish.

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
| `1–5` | Change viewpoints without interrupting the performance |
| Second activation after completion | Replay from Survey |
| XR | Keep the performance XR-compatible. Defer a dedicated gesture. |

I would keep this one completely silent, including the finale. Its subject is visual construction, and silence distinguishes it from the musical showcases.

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

Entering any incompatible mode immediately cancels and disposes the transient performance. Returning to Enhanced restores eligibility without automatic replay.

Use `btn-ogre-make`, with `.active` during playback and native `disabled` while ineligible.

### Compact dock

Register the button in the existing REND386 exhibit branch, alongside Figures, Car and Room. Preserve every existing viewpoint label.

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

The existing 1440 px archival screenshot actually has comfortable horizontal breathing room. These changes provide additional margin without shrinking typography.

**Hard QA gate at 1440 × 900, DPR 1**

- Enter VR right edge ≤ 1438 px.
- `scrollWidth === clientWidth`.
- All five viewpoints visible.
- Verify Enhanced idle, Enhanced active, Original and Split.

---

## 5. Three new hero screenshots

Use the actual viewpoints in `exhibits/ogre_gallery/scene/scene.json` and the existing manual QA clock.

| Filename | Viewpoint | Time | Composition |
|---|---|---:|---|
| `11b_ogre_prism_survey.png` | 4 · PRISM Colonnade | **2.20 s** | Six drafted columns, measured lintel, luminous architectural grid against the sunset |
| `11c_ogre_living_wireframe.png` | 2 · Sci-Fi Wing | **6.35 s** | Intricate spider, geometric Eye and sword with amber vertices and completed cyan edges |
| `11d_ogre_golden_exhibition.png` | 0 · Sculpture Courtyard | **10.55 s** | All 16 illuminated plinths, residual palette facets, shared golden breath |

For `11d`, keep enough face color through 10.65 s to photograph the transition between Faces and Exhibition.

Use real viewpoint button clicks so HUD selection agrees with the camera. Freeze simulation using `setQaManualClock(true)`, advance by deterministic deltas and wait two rendered frames before each capture.

Additionally assert pure Vertices at **4.30 s** and peak Faces at **8.65 s** without writing extra PNGs.

---

## 6. Astra #42/#42b carryovers

### A. Archival PNG protection

**Priority P0.** `tools/qa/capture_screenshots.py` currently overwrites `11_ogre_gallery.png` unconditionally at line 583.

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

The new dock button necessarily changes a fresh screenshot of the gallery. Preserving the committed archival file is therefore essential.

### B. Temple Ritual and pending-welcome regression

Extend the existing Sprint 42 section in `capture_screenshots.py`.

| Regression | Test | Required result |
|---|---|---|
| Ritual interruption | Start Cathedral, advance 1.5 s, call `chargeTempleRitual(0.2)` | Cathedral idle, transient root removed, positive charge |
| Ritual exclusion | Attempt Cathedral during partial charge | Rejected |
| Ritual completion | Continue charging through activation | Authentic Orb active, Cathedral inactive |
| Pending welcome | Enable manual clock before returning as Orb Keeper, attempt Cathedral at 0.10 s | `welcomePending === true`, trigger rejected |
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

Include transient geometries, materials, textures, instanced meshes, persistent Temple rims and gallery contact-shadow resources.

Keep the existing ownership sets. Preserve counters across cancellation and rebinding so cleanup errors remain observable.

Add an isolated synthetic test that sends the same disposable object through the guard twice and verifies exactly one actual disposal and one detected duplicate.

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
| Synchronization | Maximum sampled world-space anchor error ≤ 0.0001 m |
| Turntables | All 16 advance during playback and cancellation |
| Transform purity | Match a deterministic VM-only control run at identical simulation times |
| Edition isolation | All four incompatible modes reject and interrupt |
| Lifecycle | Ten rendered cycles alternating completion and cancellation |
| Cleanup | Zero transient ownership, detached transient root, zero duplicate disposals |
| GPU memory | Stable after warmup, accounting for gated persistent polish |
| Audio | Zero additional chime starts |
| Archive | All six SHA-256 checks pass before and after |
| Dock | Exact fit at 1440 × 900 |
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

## 8. Sprint 44 seed — The Room Remembers Its Inhabitant

**1992 REND386 Demo Room · Bernie Roehl · `ROOM5.WLD`**

I checked all 13 exhibits against the existing showcase controls and sprint history.

| Coverage | Exhibits |
|---|---|
| Existing individual showcases | SCUBA, Figures, Car, Monolith, Keyboard, Squisher, Stairway, Slabs, Hand, Castle, Temple |
| Sprint 43 | OGRE & PRISM |
| **Remaining individual showcase** | **1992 Demo Room** |

The Room already hosts the Museum in the Gap entrance, but still lacks its own standalone `G`-key remembrance.

### *The Room Remembers Its Inhabitant*

An invisible visitor returns to the earliest furnished virtual world.

1. **Threshold** — Thin light traces the recovered doorways and window frames.
2. **Footsteps** — A restrained sequence of floor impressions crosses the Main Hall.
3. **Work** — The reconstructed `DESK3.PLG` and `SHELF.PLG` illuminate piece by piece.
4. **Presence** — Metalman's silhouette appears as a luminous reflection in the room's architectural surfaces.
5. **Departure** — Light withdraws beneath the door, leaving a final 100 mm line pointing toward the existing Gap entrance.

Suggested control `Visit (G)`. Preserve the existing Gap button and both authentic animation tracks.

This would complete the **13-of-13 individual exhibit showcase collection** at zero additional Meshy cost.

---

**Astra verdict — Sprint 43 is ready for implementation.** Its defining achievement should be that every glowing vertex, every connecting edge and every colored facet belongs to the recovered sculpture beneath it.

I verified the topology, integration points and archival hashes against the current branch. This is a design specification only. No repository files were changed, and the proposed rendering and QA gates remain to be implemented and tested.
