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
session id: 01a2bc6e-bed2-7e62-9f2d-574c21b9abb5
--------
user
You are Codex Astra performing read-only QA Review #37 Sign-Off for Zippieland Sprint 37 (1997 Squisher: "The Moment 
Before Impact", 0 Meshy credits, 37-slice Marey chronophotograph) + Sprint 36 adjacent-interval check + Symphony QA 
reload wait fix on branch feat/overnight-webxr-vertical-slice in d:\zippieland.

Please inspect directly:
1. qa_screenshots/17_squisher_1997.png (clean Perfect Boing! baseline preserved!)
2. qa_screenshots/17b_squisher_unfolding.png (unfolding from Squish Front)
3. qa_screenshots/17c_squisher_marey_37.png (hero shot — Pendulum Angle, fully suspended 37 luminous Fresnel glass 
slices!)
4. qa_screenshots/17d_squisher_collapse.png (mid-collapse toward impact from Squish Front)
5. player/src/main.js around squisherFreeze (dispose/build/trigger/stepSquisherFreeze & triggerSquishBoing hook)
6. tools/qa/capture_screenshots.py (intervals_ok, squisher_freeze_proven, 01l curatorLoaded wait)
7. qa_screenshots/qa_report.json (squisher_freeze_state, squisher_freeze_proven, keyboard_memory_state.intervals_ok, 
symphony_of_thirty_proven, console_errors, page_errors)

Verify specifically:
- Visual craft, legibility, Fresnel glass sheen, 37 countable slices (14 left + 14 right + 9 center crown), peak 
champagne slice over crimson squish, 1440 px dock fit (squisher_vr_right_px <= 1438)
- Exact analytic VRML sampling, T = 2n+1 cycle-locked convergence (lastConvergencePhaseError <= 0.08), freshly 
returned res.hit === 'perfect' hook, good/miss/locked produce NO freeze, manual G leaves score/combo/lastScoredCycle 
untouched and cancels silently
- §6 Archival Purity (10/10 streak #13!): Original/Split/Time Lens/X-Ray rejected, origUntouched === true, 
squisher_orig_emissive_zero === true, single shared geometry disposal (geometryCount: 0 after completion, cancel & 
10-cycle stress)
- Sprint 36 follow-up intervals_ok === true & 01l reload race fixed (symphony_of_thirty_proven: true)

Deliver a concise markdown QA report ending with:
- Verdict: GO or HOLD
- Scores (out of 10): 17b Unfolding, 17c Marey 37 Hero, 17d Collapse, Craft & Timing, Archival Purity, Overall Sprint 
37
- Any tiny non-blocking follow-up polish items to fold into Sprint 38 (1997 Stairway: "The Six Doors Remember", 0 cr)

codex
I’ll inspect the four captures, trace the freeze and scoring paths, and cross-check the saved QA results against the 
assertions before giving a GO or HOLD. I’ll keep the review read-only.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Get-Location; git --no-optional-locks 
status --short --branch; git log -1 --oneline; Get-ChildItem qa_screenshots/17*squisher*,qa_screenshots/qa_report.json 
| Select-Object Name,Length,LastWriteTime; rg -n "squisherFreeze|SquisherFreeze|triggerSquishBoing|squisher_freeze|inte
rvals_ok|curatorLoaded|squisher_vr_right_px|symphony_of_thirty_proven" player/src/main.js 
tools/qa/capture_screenshots.py' in D:\zippieland
 exited 1 in 315ms:

## feat/overnight-webxr-vertical-slice
 M player/src/main.js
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
 M qa_screenshots/10_room_1992.png
 M qa_screenshots/12_virtual_hand_1992.png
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
?? qa_screenshots/17b_squisher_unfolding.png
?? qa_screenshots/17c_squisher_marey_37.png
?? qa_screenshots/17d_squisher_collapse.png
?? research/Astra_Sprint37_Design.md
?? research/Astra_Sprint37_SquisherMarey_QA.md
f3d0c12 feat(keyboard): Sprint 36 'The Keys Remember' + audio/XR safety (9.7/10 GO, 0 cr)
Path         
----         
D:\zippieland

Name          : 17b_squisher_unfolding.png
Length        : 374575
LastWriteTime : 12/28/2026 3:32:07 AM


Name          : 17c_squisher_marey_37.png
Length        : 410260
LastWriteTime : 12/28/2026 3:32:07 AM


Name          : 17d_squisher_collapse.png
Length        : 306233
LastWriteTime : 12/28/2026 3:32:07 AM


Name          : 17_squisher_1997.png
Length        : 285505
LastWriteTime : 12/28/2026 3:32:06 AM


Name          : qa_report.json
Length        : 53508
LastWriteTime : 12/28/2026 3:34:52 AM

rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:2 char:201
+ ... /qa_report.json | Select-Object Name,Length,LastWriteTime; rg -n "squ ...
+                                                                ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path 
player/src/main.js,tools/qa/capture_screenshots.py -Pattern 'squisherFreeze|SquisherFreeze|triggerSquishBoing|squisher_
freeze|intervals_ok|curatorLoaded|squisher_vr_right_px|symphony_of_thirty_proven' | ForEach-Object { 
\""'$($_.LineNumber) $($_.Line)" }; Select-String -Path qa_screenshots/qa_report.json -Pattern 
'"'squisher|intervals_ok|symphony_of_thirty|console_errors|page_errors'" in D:\zippieland
 succeeded in 201ms:
260   squisherFreeze: {
668   if (state.xrayActive) cancelSquisherFreeze();
711   if (state.squisherFreeze.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
712     cancelSquisherFreeze();
779   disposeSquisherFreeze();
1336       onClick: () => triggerSquishBoing(),
1341       onClick: () => triggerSquisherFreeze({ manual: true }),
1679 function disposeSquisherFreeze() {
1680   const sf = state.squisherFreeze;
1710 function cancelSquisherFreeze() {
1711   const sf = state.squisherFreeze;
1713   disposeSquisherFreeze();
1729 function buildSquisherFreezeSculpture(bound) {
1730   const sf = state.squisherFreeze;
1731   disposeSquisherFreeze();
1735   root.name = 'SquisherFreezeRoot';
1739   // Shared geometries disposed ONCE in disposeSquisherFreeze()!
1926 function triggerSquisherFreeze({ manual = false } = {}) {
1939   const sf = state.squisherFreeze;
1941     if (manual) cancelSquisherFreeze();
1944   buildSquisherFreezeSculpture(state.bound);
1963 function stepSquisherFreeze() {
1964   const sf = state.squisherFreeze;
1967     cancelSquisherFreeze();
1981     disposeSquisherFreeze();
4305 function triggerSquishBoing(opts = {}) {
4311     if (res.hit === 'perfect' && !opts.suppressFreeze && state.squisherFreeze.phase === 'idle') {
4312       triggerSquisherFreeze({ manual: false });
4322   if (state.exhibitId === 'squisher') triggerSquishBoing();
4463     cancelSquisherFreeze();
4871     triggerSquishBoing();
5042     triggerSquisherFreeze({ manual: true });
5211       stepSquisherFreeze();
5580         stepSquisherFreeze();
5657   attemptSquishBoing: (opts) => triggerSquishBoing(opts),
5658   triggerSquisherFreeze: (opts) => triggerSquisherFreeze(opts),
5659   cancelSquisherFreeze: () => cancelSquisherFreeze(),
5660   getSquisherFreezeState: () => {
5661     const sf = state.squisherFreeze;
380             intervals_ok = (
393                 and intervals_ok
409                 "intervals_ok": intervals_ok,
694             sf_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
696             sf_split_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true 
})")
698             sf_tl_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
700             sf_xray_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
710             sf_unfold = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
718             sf_susp = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
726                 const sf = window.__ZIPPIELAND__.getSquisherFreezeState();
732                     const cur = window.__ZIPPIELAND__.getSquisherFreezeState();
738             sf_collapse = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
744             sf_done = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
751             sf_after_good = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
754             sf_after_miss = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
757             sf_manual_on = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
760             sf_manual_cancel = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
763                     window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true });
764                     window.__ZIPPIELAND__.cancelSquisherFreeze();
767             sf_stress = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
776             assertions["squisher_freeze_state"] = {
792                 "squisher_vr_right_px": squisher_vr_right,
794             assertions["squisher_freeze_proven"] = bool(
1306                 "() => { const c = window.__ZIPPIELAND__.getHubCommissionState(); return Boolean(c && 
c.astrolabeLoaded && c.curatorLoaded); }",
1312                 comm_state and comm_state.get("astrolabeLoaded") and comm_state.get("curatorLoaded") and 
len(comm_state.get("curatorClips", [])) >= 3
1593             page.wait_for_function("() => window.__ZIPPIELAND__.getHubCommissionState()?.curatorLoaded === true")
1639             assertions["symphony_of_thirty_proven"] = bool(
1997     if not assertions.get("symphony_of_thirty_proven"):
2018     if not assertions.get("squisher_freeze_proven"):
2019         print(f"FAIL: Sprint 37 Squisher Marey 37 failed: {assertions.get('squisher_freeze_state')}")

qa_screenshots\qa_report.json:2:  "console_errors": [],
qa_screenshots\qa_report.json:3:  "page_errors": [],
qa_screenshots\qa_report.json:419:      "intervals_ok": true,
qa_screenshots\qa_report.json:731:    "squisher_boing_pair": [
qa_screenshots\qa_report.json:735:    "squisher_single_hit_gate": true,
qa_screenshots\qa_report.json:736:    "squisher_orig_emissive_zero": true,
qa_screenshots\qa_report.json:737:    "squisher_judgement_cleared": true,
qa_screenshots\qa_report.json:738:    "squisher_state": {
qa_screenshots\qa_report.json:758:    "squisher_compressed": true,
qa_screenshots\qa_report.json:760:    "squisher_freeze_state": {
qa_screenshots\qa_report.json:869:      "squisher_vr_right_px": 1206.328125
qa_screenshots\qa_report.json:871:    "squisher_freeze_proven": true,
qa_screenshots\qa_report.json:890:    "squisher_tl_sky_rgb": [
qa_screenshots\qa_report.json:895:    "squisher_tl_sky_parity": true,
qa_screenshots\qa_report.json:1514:            "id": "squisher",
qa_screenshots\qa_report.json:1550:            "id": "squisher",
qa_screenshots\qa_report.json:1555:          "squisher",
qa_screenshots\qa_report.json:1592:            "id": "squisher",
qa_screenshots\qa_report.json:1597:          "squisher",
qa_screenshots\qa_report.json:1619:        "squisher",
qa_screenshots\qa_report.json:1725:          "squisher",
qa_screenshots\qa_report.json:1743:          "squisher",
qa_screenshots\qa_report.json:1783:        "squisher",
qa_screenshots\qa_report.json:1792:    "symphony_of_thirty_state": {
qa_screenshots\qa_report.json:1878:    "symphony_of_thirty_proven": true,
qa_screenshots\qa_report.json:1927:          "squisher",
qa_screenshots\qa_report.json:1940:          "squisher",
qa_screenshots\qa_report.json:1973:          "squisher",
qa_screenshots\qa_report.json:1986:          "squisher",



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$src = Get-Content -Encoding UTF8 
-LiteralPath player/src/main.js; foreach ($i in 255..282) { "{0} {1}" -f $i,$src[$i-1] }; foreach ($i in 1675..2070) { 
"{0} {1}" -f $i,$src[$i-1] }; foreach ($i in 4302..4319) { "{0} {1}" -f $i,$src[$i-1] }; foreach ($i in 5657..5698) { 
"{0} {1}" -f $i,$src[$i-1] }' in D:\zippieland
 succeeded in 162ms:
255     sharedEdgeGeo: null,
256     origExtrasBaseline: 0,
257     activeReplayCol: -1,
258     activeRippleT: 0,
259   },
260   squisherFreeze: {
261     phase: 'idle', // 'idle' | 'unfolding' | 'suspended' | 'collapsing'
262     startSimTime: 0,
263     targetImpactTime: 0,
264     manualTriggered: false,
265     freezesCompleted: 0,
266     chimeFiredCount: 0,
267     lastConvergencePhaseError: null,
268     root: null,
269     echoes: [], // exact 14 + 14 + 9 = 37 Marey silhouettes
270     sharedSphereGeo: null,
271     sharedContourGeo: null,
272     sharedStemGeo: null,
273     origExtrasBaseline: 0,
274   },
275   templeWelcome: {
276     knowsVisitor: false,
277     fired: false,
278     active: false,
279     entryDelay: 0,
280     elapsed: 0,
281     columns: [],
282     aisleLight: null,
1675 const SF_COLOR_REBOUND = new THREE.Color('#ac91ff');  // Ultraviolet rebound
1676 const SF_COLOR_CENTER = new THREE.Color('#ff70bc');   // Center rose ellipsoid
1677 const SF_COLOR_PEAK = new THREE.Color('#ffe49b');     // Peak champagne compression
1678 
1679 function disposeSquisherFreeze() {
1680   const sf = state.squisherFreeze;
1681   if (!sf) return;
1682   if (sf.root) {
1683     sf.root.traverse((o) => {
1684       if (o.material) o.material.dispose?.();
1685     });
1686     sf.root.parent?.remove(sf.root);
1687     sf.root = null;
1688   }
1689   if (sf.sharedSphereGeo) {
1690     sf.sharedSphereGeo.dispose();
1691     sf.sharedSphereGeo = null;
1692   }
1693   if (sf.sharedContourGeo) {
1694     sf.sharedContourGeo.dispose();
1695     sf.sharedContourGeo = null;
1696   }
1697   if (sf.sharedStemGeo) {
1698     sf.sharedStemGeo.dispose();
1699     sf.sharedStemGeo = null;
1700   }
1701   sf.echoes = [];
1702   sf.phase = 'idle';
1703   sf.startSimTime = 0;
1704   sf.targetImpactTime = 0;
1705   sf.manualTriggered = false;
1706   const btn = document.getElementById('btn-squisher-freeze');
1707   if (btn) btn.classList.remove('active');
1708 }
1709 
1710 function cancelSquisherFreeze() {
1711   const sf = state.squisherFreeze;
1712   if (!sf || sf.phase === 'idle') return false;
1713   disposeSquisherFreeze();
1714   return true;
1715 }
1716 
1717 function _evalSquisherSample(p) {
1718   const q = 1.0 - Math.abs(2.0 * p - 1.0);
1719   const aL = -0.5 + 0.3 * q;
1720   const aR = 0.5 - 0.3 * q;
1721   return {
1722     q,
1723     leftPos: new THREE.Vector3(Math.sin(aL) * SF_ARM_LEN, SF_PIVOT_Y - Math.cos(aL) * SF_ARM_LEN, 0),
1724     rightPos: new THREE.Vector3(Math.sin(aR) * SF_ARM_LEN, SF_PIVOT_Y - Math.cos(aR) * SF_ARM_LEN, 0),
1725     scale: new THREE.Vector3(1.0 - 0.5 * q, 1.0 + 0.4 * q, 1.0 + 0.4 * q),
1726   };
1727 }
1728 
1729 function buildSquisherFreezeSculpture(bound) {
1730   const sf = state.squisherFreeze;
1731   disposeSquisherFreeze();
1732   sf.origExtrasBaseline = bound.originalExtrasGroup?.children?.length ?? 0;
1733 
1734   const root = new THREE.Group();
1735   root.name = 'SquisherFreezeRoot';
1736   bound.enhancedExtrasGroup.add(root);
1737   sf.root = root;
1738 
1739   // Shared geometries disposed ONCE in disposeSquisherFreeze()!
1740   const sphereGeo = new THREE.SphereGeometry(1, 20, 14);
1741   const ringPts = [];
1742   for (let s = 0; s < 36; s++) {
1743     const a = (s / 36) * Math.PI * 2;
1744     ringPts.push(new THREE.Vector3(Math.cos(a), Math.sin(a), 0));
1745   }
1746   const contourGeo = new THREE.BufferGeometry().setFromPoints(ringPts);
1747   const stemGeo = new THREE.BufferGeometry().setFromPoints([
1748     new THREE.Vector3(0, 0, 0),
1749     new THREE.Vector3(0, 1, 0),
1750   ]);
1751   sf.sharedSphereGeo = sphereGeo;
1752   sf.sharedContourGeo = contourGeo;
1753   sf.sharedStemGeo = stemGeo;
1754 
1755   const glassVert = /* glsl */ `
1756     varying vec3 vNormalW;
1757     varying vec3 vWorldPos;
1758     void main() {
1759       vec4 wp = modelMatrix * vec4(position, 1.0);
1760       vWorldPos = wp.xyz;
1761       vNormalW = normalize(mat3(modelMatrix) * normal);
1762       gl_Position = projectionMatrix * viewMatrix * wp;
1763     }
1764   `;
1765   const glassFrag = /* glsl */ `
1766     uniform vec3 uColor;
1767     uniform float uAlpha;
1768     uniform float uBright;
1769     varying vec3 vNormalW;
1770     varying vec3 vWorldPos;
1771     void main() {
1772       vec3 V = normalize(cameraPosition - vWorldPos);
1773       float ndv = clamp(abs(dot(normalize(vNormalW), V)), 0.0, 1.0);
1774       float F = pow(1.0 - ndv, 2.4);
1775       float a = (0.14 + 0.62 * F) * uAlpha;
1776       vec3 col = uColor * (1.05 + F * 0.85) * uBright;
1777       gl_FragColor = vec4(col, a);
1778     }
1779   `;
1780 
1781   const impactLeft = _evalSquisherSample(0.5).leftPos;
1782   const impactRight = _evalSquisherSample(0.5).rightPos;
1783   const impactCenter = new THREE.Vector3(0, 0, 0);
1784   const pivot = new THREE.Vector3(0, SF_PIVOT_Y, 0);
1785 
1786   const addEcho = ({ groupName, p, targetPos, originPos, targetScale, color, isPeak, withStem }) => {
1787     const mat = new THREE.ShaderMaterial({
1788       uniforms: {
1789         uColor: { value: color.clone() },
1790         uAlpha: { value: 0 },
1791         uBright: { value: isPeak ? 1.32 : 1.0 },
1792       },
1793       vertexShader: glassVert,
1794       fragmentShader: glassFrag,
1795       transparent: true,
1796       depthTest: true,
1797       depthWrite: false,
1798       blending: THREE.NormalBlending,
1799       side: THREE.FrontSide,
1800     });
1801     const mesh = new THREE.Mesh(sphereGeo, mat);
1802     mesh.position.copy(originPos);
1803     mesh.scale.copy(targetScale).multiplyScalar(0.35);
1804     mesh.name = `SquisherEcho_${groupName}_${sf.echoes.length}`;
1805 
1806     const contourMat = new THREE.LineBasicMaterial({
1807       color: color.clone(),
1808       transparent: true,
1809       opacity: 0,
1810       depthWrite: false,
1811     });
1812     const contour = new THREE.LineLoop(contourGeo, contourMat);
1813     mesh.add(contour);
1814     root.add(mesh);
1815 
1816     let stem = null;
1817     let stemMat = null;
1818     if (withStem) {
1819       stemMat = new THREE.LineBasicMaterial({
1820         color: color.clone(),
1821         transparent: true,
1822         opacity: 0,
1823         depthWrite: false,
1824       });
1825       stem = new THREE.Line(stemGeo, stemMat);
1826       root.add(stem);
1827     }
1828 
1829     sf.echoes.push({
1830       groupName,
1831       p,
1832       originPos: originPos.clone(),
1833       targetPos: targetPos.clone(),
1834       targetScale: targetScale.clone(),
1835       pivot: withStem ? pivot : null,
1836       mesh,
1837       mat,
1838       contourMat,
1839       stem,
1840       stemMat,
1841       isPeak: Boolean(isPeak),
1842     });
1843   };
1844 
1845   // 14 Left Pendulum echoes (7 approach #56E9FF + 7 rebound #AC91FF)
1846   for (let i = 0; i < 7; i++) {
1847     const pA = i / 14;
1848     const sA = _evalSquisherSample(pA);
1849     const xFanA = 1.95 + 1.30 * (1.0 - sA.q);
1850     addEcho({
1851       groupName: 'left',
1852       p: pA,
1853       originPos: impactLeft,
1854       targetPos: new THREE.Vector3(sA.leftPos.x - xFanA, sA.leftPos.y + 0.95, -0.45),
1855       targetScale: new THREE.Vector3(0.22, 0.22, 0.22),
1856       color: SF_COLOR_APPROACH,
1857       isPeak: false,
1858       withStem: true,
1859     });
1860     const pR = 1.0 - i / 14;
1861     const sR = _evalSquisherSample(pR);
1862     const xFanR = 1.95 + 1.30 * (1.0 - sR.q);
1863     addEcho({
1864       groupName: 'left',
1865       p: pR,
1866       originPos: impactLeft,
1867       targetPos: new THREE.Vector3(sR.leftPos.x - xFanR, sR.leftPos.y + 1.85, 0.45),
1868       targetScale: new THREE.Vector3(0.22, 0.22, 0.22),
1869       color: SF_COLOR_REBOUND,
1870       isPeak: false,
1871       withStem: true,
1872     });
1873   }
1874 
1875   // 14 Right Pendulum echoes (7 approach #56E9FF + 7 rebound #AC91FF)
1876   for (let i = 0; i < 7; i++) {
1877     const pA = i / 14;
1878     const sA = _evalSquisherSample(pA);
1879     const xFanA = 1.95 + 1.30 * (1.0 - sA.q);
1880     addEcho({
1881       groupName: 'right',
1882       p: pA,
1883       originPos: impactRight,
1884       targetPos: new THREE.Vector3(sA.rightPos.x + xFanA, sA.rightPos.y + 0.95, -0.45),
1885       targetScale: new THREE.Vector3(0.22, 0.22, 0.22),
1886       color: SF_COLOR_APPROACH,
1887       isPeak: false,
1888       withStem: true,
1889     });
1890     const pR = 1.0 - i / 14;
1891     const sR = _evalSquisherSample(pR);
1892     const xFanR = 1.95 + 1.30 * (1.0 - sR.q);
1893     addEcho({
1894       groupName: 'right',
1895       p: pR,
1896       originPos: impactRight,
1897       targetPos: new THREE.Vector3(sR.rightPos.x + xFanR, sR.rightPos.y + 1.85, 0.45),
1898       targetScale: new THREE.Vector3(0.22, 0.22, 0.22),
1899       color: SF_COLOR_REBOUND,
1900       isPeak: false,
1901       withStem: true,
1902     });
1903   }
1904 
1905   // 9 Center Squishee Compression Crown ellipsoids (5th slice i=4 peak champagne #FFE49B!)
1906   for (let i = 0; i < 9; i++) {
1907     const pC = i / 8;
1908     const sC = _evalSquisherSample(pC);
1909     const cx = (i - 4) * 0.36;
1910     const cy = 2.65 + 0.28 * sC.q;
1911     const cz = 0.95 - 0.4 * cx;
1912     const isPeak = i === 4;
1913     addEcho({
1914       groupName: 'center',
1915       p: pC,
1916       originPos: impactCenter,
1917       targetPos: new THREE.Vector3(cx, cy, cz),
1918       targetScale: sC.scale.clone().multiplyScalar(0.20),
1919       color: isPeak ? SF_COLOR_PEAK : SF_COLOR_CENTER,
1920       isPeak,
1921       withStem: false,
1922     });
1923   }
1924 }
1925 
1926 function triggerSquisherFreeze({ manual = false } = {}) {
1927   if (
1928     state.mode !== 'exhibit' ||
1929     state.exhibitId !== 'squisher' ||
1930     state.edition !== 'enhanced' ||
1931     state.splitActive ||
1932     state.timeLensActive ||
1933     state.xrayActive ||
1934     !state.bound ||
1935     !state.squisherSim
1936   ) {
1937     return false;
1938   }
1939   const sf = state.squisherFreeze;
1940   if (sf.phase !== 'idle') {
1941     if (manual) cancelSquisherFreeze();
1942     return false;
1943   }
1944   buildSquisherFreezeSculpture(state.bound);
1945   const t0 = state.squisherSim.time;
1946   const minEnd = t0 + 4.0;
1947   const n = Math.ceil((minEnd - 1.0) / 2.0);
1948   sf.startSimTime = t0;
1949   sf.targetImpactTime = 2 * n + 1;
1950   sf.manualTriggered = Boolean(manual);
1951   sf.phase = 'unfolding';
1952   const btn = document.getElementById('btn-squisher-freeze');
1953   if (btn) btn.classList.add('active');
1954   if (manual) {
1955     hud.showToast('The Moment Before Impact - 37 slices suspended! (G to cancel)', 2800);
1956   }
1957   return true;
1958 }
1959 
1960 const _sfStemDir = new THREE.Vector3();
1961 const _sfUp = new THREE.Vector3(0, 1, 0);
1962 
1963 function stepSquisherFreeze() {
1964   const sf = state.squisherFreeze;
1965   if (!sf || state.exhibitId !== 'squisher' || sf.phase === 'idle') return;
1966   if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive || state.xrayActive || 
!state.squisherSim || !sf.root) {
1967     cancelSquisherFreeze();
1968     return;
1969   }
1970 
1971   const t = state.squisherSim.time;
1972   const elapsed = t - sf.startSimTime;
1973   const collapseStart = sf.targetImpactTime - 0.40;
1974 
1975   if (t >= sf.targetImpactTime) {
1976     sf.lastConvergencePhaseError = Number(Math.abs(state.squisherSim.phase - 0.5).toFixed(4));
1977     sf.freezesCompleted += 1;
1978     sf.chimeFiredCount += 1;
1979     spatialAudio.playChime(1320.0, [0, 0.8, 0], 0.20);
1980     xrRig.pulseHaptic?.('both', 0.20, 32);
1981     disposeSquisherFreeze();
1982     return;
1983   }
1984 
1985   if (t >= collapseStart) {
1986     sf.phase = 'collapsing';
1987   } else if (elapsed >= 0.60) {
1988     sf.phase = 'suspended';
1989   } else {
1990     sf.phase = 'unfolding';
1991   }
1992 
1993   let alphaMul = 1.0;
1994   let posBlend = 1.0;
1995   let scaleMul = 1.0;
1996   if (sf.phase === 'unfolding') {
1997     const u = THREE.MathUtils.clamp(elapsed / 0.60, 0, 1);
1998     const e = 1 - Math.pow(1 - u, 3);
1999     posBlend = e;
2000     scaleMul = THREE.MathUtils.lerp(0.35, 1.0, e);
2001     alphaMul = THREE.MathUtils.clamp(u * 1.35, 0, 1);
2002   } else if (sf.phase === 'collapsing') {
2003     const u = THREE.MathUtils.clamp((t - collapseStart) / 0.40, 0, 1);
2004     const e = u * u * (3 - 2 * u);
2005     posBlend = 1.0 - e;
2006     scaleMul = THREE.MathUtils.lerp(1.0, 0.30, e);
2007     alphaMul = Math.max(0.0, 1.0 - e * 0.92);
2008   }
2009 
2010   for (let i = 0; i < sf.echoes.length; i++) {
2011     const ec = sf.echoes[i];
2012     ec.mesh.position.lerpVectors(ec.originPos, ec.targetPos, posBlend);
2013     if (sf.phase === 'suspended') {
2014       ec.mesh.position.y += Math.sin(t * 2.2 + i * 0.32) * 0.025;
2015     }
2016     ec.mesh.scale.copy(ec.targetScale).multiplyScalar(scaleMul);
2017     ec.mat.uniforms.uAlpha.value = alphaMul * (ec.isPeak ? 1.24 : 1.0);
2018     ec.contourMat.opacity = alphaMul * (ec.isPeak ? 0.92 : 0.66);
2019     if (ec.stem && ec.stemMat && ec.pivot) {
2020       ec.stem.position.copy(ec.mesh.position);
2021       _sfStemDir.subVectors(ec.pivot, ec.mesh.position);
2022       const len = _sfStemDir.length();
2023       if (len > 0.01) {
2024         _sfStemDir.divideScalar(len);
2025         ec.stem.quaternion.setFromUnitVectors(_sfUp, _sfStemDir);
2026         ec.stem.scale.set(1, len, 1);
2027       }
2028       ec.stemMat.opacity = alphaMul * 0.22;
2029     }
2030   }
2031 }
2032 
2033 // Sprint 36: "The Keys Remember" - 1997 Keyboard 6x6 = 36 floating piano-key prisms (Enhanced only, 0 cr!)
2034 const KM_MAX_NOTES = 6;
2035 const KM_ROWS = 6;
2036 const KM_COL_START_HEX = new THREE.Color('#2cf0ff'); // Arctic cyan
2037 const KM_COL_END_HEX = new THREE.Color('#976bff');   // Electric violet
2038 const KM_GOLD_HEX = new THREE.Color('#ffcf56');      // Champagne gold sounding note
2039 const _kmTmpColor = new THREE.Color();
2040 
2041 function disposeKeyboardMemory() {
2042   const km = state.keyboardMemory;
2043   if (!km) return;
2044   if (km.root) {
2045     km.root.traverse((o) => {
2046       if (o.material) o.material.dispose?.();
2047     });
2048     km.root.parent?.remove(km.root);
2049     km.root = null;
2050   }
2051   if (km.sharedPrismGeo) {
2052     km.sharedPrismGeo.dispose();
2053     km.sharedPrismGeo = null;
2054   }
2055   if (km.sharedEdgeGeo) {
2056     km.sharedEdgeGeo.dispose();
2057     km.sharedEdgeGeo = null;
2058   }
2059   km.prisms = [];
2060   km.recordedNotes = [];
2061   km.replayedNotes = [];
2062   km.nextReplayIdx = 0;
2063   km.replayDuration = 0;
2064   km.phase = 'idle';
2065   km.phaseElapsed = 0;
2066   km.recordClock = 0;
2067   km.activeReplayCol = -1;
2068   km.activeRippleT = 0;
2069   const btn = document.getElementById('btn-keyboard-memory');
2070   if (btn) btn.classList.remove('active');
4302   }
4303 }
4304 
4305 function triggerSquishBoing(opts = {}) {
4306   const res = state.squisherSim?.attemptBoing();
4307   if (res) {
4308     const hz = res.hit === 'perfect' ? 880 : res.hit === 'good' ? 660 : res.hit === 'locked' ? 320 : 220;
4309     spatialAudio.playChime(hz, [0, 0.5, 0], 0.25);
4310     // Sprint 37: trigger ONLY on freshly returned res.hit === 'perfect' (never poll lastHitType!)
4311     if (res.hit === 'perfect' && !opts.suppressFreeze && state.squisherFreeze.phase === 'idle') {
4312       triggerSquisherFreeze({ manual: false });
4313     }
4314     // Avoid conflicting "Already scored" toast immediately after a successful hit!
4315     const suppressToast = res.hit === 'locked' && state.squisherSim && (state.squisherSim.time - 
state.squisherSim.lastHitAt) < 0.65;
4316     if (!suppressToast) hud.showToast(res.message, 2000);
4317   }
4318   return res;
4319 }
5657   attemptSquishBoing: (opts) => triggerSquishBoing(opts),
5658   triggerSquisherFreeze: (opts) => triggerSquisherFreeze(opts),
5659   cancelSquisherFreeze: () => cancelSquisherFreeze(),
5660   getSquisherFreezeState: () => {
5661     const sf = state.squisherFreeze;
5662     const uniqueTargets = new Set();
5663     let leftCount = 0;
5664     let rightCount = 0;
5665     let centerCount = 0;
5666     let allEchoesInFrustum = false;
5667     let minProjectedSepPx = 9999;
5668     let geometryCount = 0;
5669     if (sf.sharedSphereGeo) geometryCount += 1;
5670     if (sf.sharedContourGeo) geometryCount += 1;
5671     if (sf.sharedStemGeo) geometryCount += 1;
5672     if (sf.echoes.length > 0) {
5673       camera.updateMatrixWorld(true);
5674       const pm = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
5675       const fr = new THREE.Frustum().setFromProjectionMatrix(pm);
5676       allEchoesInFrustum = true;
5677       const proj = [];
5678       for (const ec of sf.echoes) {
5679         
uniqueTargets.add(`${ec.targetPos.x.toFixed(3)},${ec.targetPos.y.toFixed(3)},${ec.targetPos.z.toFixed(3)}`);
5680         if (ec.groupName === 'left') leftCount += 1;
5681         else if (ec.groupName === 'right') rightCount += 1;
5682         else if (ec.groupName === 'center') centerCount += 1;
5683         if (!fr.containsPoint(ec.mesh.position)) allEchoesInFrustum = false;
5684         const p2 = ec.mesh.position.clone().project(camera);
5685         proj.push([(p2.x * 0.5 + 0.5) * 1440, (-p2.y * 0.5 + 0.5) * 900]);
5686       }
5687       for (let i = 0; i < proj.length; i++) {
5688         for (let j = i + 1; j < proj.length; j++) {
5689           const d = Math.hypot(proj[i][0] - proj[j][0], proj[i][1] - proj[j][1]);
5690           if (d < minProjectedSepPx) minProjectedSepPx = d;
5691         }
5692       }
5693     } else {
5694       minProjectedSepPx = 0;
5695     }
5696     return {
5697       phase: sf.phase,
5698       echoCount: sf.echoes.length,

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$src = Get-Content -Encoding UTF8 
-LiteralPath tools/qa/capture_screenshots.py; foreach ($i in 364..410) { "{0} {1}" -f $i,$src[$i-1] }; foreach ($i in 
647..832) { "{0} {1}" -f $i,$src[$i-1] }; foreach ($i in 1580..1655) { "{0} {1}" -f $i,$src[$i-1] }' in D:\zippieland
 succeeded in 163ms:
364                 for (let i = 0; i < 13; i++) window.__ZIPPIELAND__.stepSim(0.1);
365             }""")
366             page.keyboard.press("Shift+G")
367             km_cancelled = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")
368             page.evaluate("""() => {
369                 for (let c = 0; c < 10; c++) {
370                     window.__ZIPPIELAND__.triggerKeyboardMemory();
371                     window.__ZIPPIELAND__.triggerKey('C4');
372                     window.__ZIPPIELAND__.cancelKeyboardMemory();
373                 }
374             }""")
375             km_stress = page.evaluate("() => window.__ZIPPIELAND__.getKeyboardMemoryState()")
376 
377             # Verify exact recorded vs replayed keyIds, onset offsets & 5 adjacent intervals (<= 0.14s tolerance)
378             rec_notes = km_fold.get("recordedNotes", []) if km_fold else []
379             rep_notes = km_fold.get("replayedNotes", []) if km_fold else []
380             intervals_ok = (
381                 len(rec_notes) == 6
382                 and len(rep_notes) == 6
383                 and all(
384                     abs((rep_notes[i]["offset"] - rep_notes[i - 1]["offset"]) - (rec_notes[i]["offset"] - 
rec_notes[i - 1]["offset"])) <= 0.14
385                     for i in range(1, 6)
386                 )
387             )
388             rhythm_ok = (
389                 len(rec_notes) == 6
390                 and len(rep_notes) == 6
391                 and all(rec_notes[i]["keyId"] == rep_notes[i]["keyId"] for i in range(6))
392                 and all(abs(rec_notes[i]["offset"] - rep_notes[i]["offset"]) <= 0.14 for i in range(6))
393                 and intervals_ok
394             )
395 
396             assertions["keyboard_memory_state"] = {
397                 "g_plain_pitch": g_plain_pitch,
398                 "orig_rejected": km_orig_rejected,
399                 "split_rejected": km_split_rejected,
400                 "tl_rejected": km_tl_rejected,
401                 "ascent": km_ascent,
402                 "full": km_full,
403                 "replay": km_replay,
404                 "fold": km_fold,
405                 "done": km_done,
406                 "cancelled": km_cancelled,
407                 "stress_10": km_stress,
408                 "rhythm_ok": rhythm_ok,
409                 "intervals_ok": intervals_ok,
410                 "keyboard_vr_right_px": kbd_vr_right,
647             assertions["temple_welcome_settled"] = bool(
648                 tw_end and tw_end.get("fired") is True and tw_end.get("active") is False and 
tw_end.get("bannerOpacity", 1) == 0
649             )
650 
651             # 16. 1997 The Stairway (stairwy.wrl - 2nd Festival Hub, Stairway of Secrets Six Seals!)
652             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('stairway', { edition: 'enhanced', viewpoint: 
0 })")
653             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'stairway'")
654             page.evaluate("() => { 
window.__ZIPPIELAND__.setDiscoveredWorlds(['temple','ogre_gallery','castle','monolith','slabs','figures']); 
window.__ZIPPIELAND__.stepSim(3.5); }")
655             wait_frames(page, 10)
656             st_anchors = page.evaluate("() => fetch('/exhibits/stairway/scene/scene.json').then(r => 
r.json()).then(d => d.anchors.length)")
657             st_seals = page.evaluate("() => window.__ZIPPIELAND__.getStairwaySealCount()")
658             assertions["stairway_anchors_count"] = st_anchors
659             assertions["stairway_seal_info"] = st_seals
660             assertions["stairway_seals_lit"] = st_seals["lit"]
661             assertions["stairway_aurora_active"] = bool(st_seals["lit"] == 6 and st_seals["celebration"] > 0.5)
662             page.screenshot(path=str(OUT_DIR / "16_stairway_hub_1997.png"))
663             print("Captured 16_stairway_hub_1997.png")
664 
665             # 17. 1997 The Squish Machine (single-hit gate + stale judgement clear + ball-accurate shadows!)
666             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('squisher', { edition: 'enhanced', viewpoint: 
0 })")
667             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'squisher'")
668             page.evaluate("() => { window.__ZIPPIELAND__.stepSim(1.0); }")
669             boing1 = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing({ suppressFreeze: true })")
670             boing2 = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing({ suppressFreeze: true })")
671             sq_state = page.evaluate("() => window.__ZIPPIELAND__.getSquisherState()")
672             sq_orig_em = page.evaluate("() => window.__ZIPPIELAND__.getSquisherOrigEmissives()")
673             assertions["squisher_boing_pair"] = [boing1["hit"] if boing1 else None, boing2["hit"] if boing2 else 
None]
674             assertions["squisher_single_hit_gate"] = bool(boing1 and boing2 and boing1["hit"] == "perfect" and 
boing2["hit"] == "locked" and sq_state["score"] == 100)
675             assertions["squisher_orig_emissive_zero"] = bool(len(sq_orig_em) > 0 and all(e[0] == 0 and e[1] == 0 
and e[2] == 0 for e in sq_orig_em))
676             # Verify stale judgement clears cleanly on next cycle
677             page.evaluate("() => { window.__ZIPPIELAND__.stepSim(1.1); }")
678             sq_next = page.evaluate("() => window.__ZIPPIELAND__.getSquisherState()")
679             assertions["squisher_judgement_cleared"] = bool(sq_next and sq_next["lastJudgement"] is None)
680             # Re-enter cleanly for crisp screenshot with single PERFECT SQUISH! (no conflicting duplicate toast!)
681             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('squisher', { edition: 'enhanced', viewpoint: 
0 })")
682             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'squisher'")
683             page.evaluate("() => { window.__ZIPPIELAND__.stepSim(1.0); window.__ZIPPIELAND__.attemptSquishBoing({ 
suppressFreeze: true }); }")
684             wait_frames(page, 6)
685             sq_shot_state = page.evaluate("() => window.__ZIPPIELAND__.getSquisherState()")
686             assertions["squisher_state"] = sq_shot_state
687             assertions["squisher_compressed"] = bool(sq_shot_state and sq_shot_state["squishScale"][0] < 0.85)
688             assertions["passport_count"] = page.evaluate("() => window.__ZIPPIELAND__.getPassportCount()")
689             page.screenshot(path=str(OUT_DIR / "17_squisher_1997.png"))
690             print("Captured 17_squisher_1997.png")
691 
692             # 17b-17d. SPRINT 37: 1997 SQUISHER - "THE MOMENT BEFORE IMPACT" (37-slice Marey chronophotograph!)
693             page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
694             sf_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
695             page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', true)")
696             sf_split_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true 
})")
697             page.evaluate("() => { window.__ZIPPIELAND__.setEdition('enhanced', false); 
window.__ZIPPIELAND__.setTimeLens(true); }")
698             sf_tl_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
699             page.evaluate("() => { window.__ZIPPIELAND__.setTimeLens(false); window.__ZIPPIELAND__.setXRay(true); 
}")
700             sf_xray_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true })")
701             page.evaluate("() => window.__ZIPPIELAND__.setXRay(false)")
702 
703             # Clean auto trigger on Perfect Boing! (and verify locked second Boing does not restart!)
704             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('squisher', { edition: 'enhanced', viewpoint: 
0 })")
705             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'squisher'")
706             page.evaluate("() => { window.__ZIPPIELAND__.stepSim(1.0); }")
707             sf_p1 = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing()")
708             sf_p2 = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing()")
709             page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.35)")
710             sf_unfold = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
711             squisher_vr_right = page.evaluate("() => 
document.getElementById('btn-vr')?.getBoundingClientRect()?.right ?? 9999")
712             wait_frames(page, 1)
713             page.screenshot(path=str(OUT_DIR / "17b_squisher_unfolding.png"))
714             print("Captured 17b_squisher_unfolding.png")
715 
716             # 17c hero shot: Pendulum Angle (viewpoint 1), fully suspended!
717             page.evaluate("() => { window.__ZIPPIELAND__.setCamera([6.8, 2.8, 7.2], [0, 1.4, 0]); 
window.__ZIPPIELAND__.stepSim(1.2); }")
718             sf_susp = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
719             wait_frames(page, 1)
720             page.screenshot(path=str(OUT_DIR / "17c_squisher_marey_37.png"))
721             print("Captured 17c_squisher_marey_37.png")
722 
723             # 17d mid-collapse from Squish Front right before targetImpactTime!
724             page.evaluate("""() => {
725                 window.__ZIPPIELAND__.setCamera([0, 2, 11.2], [0, 1.05, 0]);
726                 const sf = window.__ZIPPIELAND__.getSquisherFreezeState();
727                 const st = window.__ZIPPIELAND__.getSquisherState();
728                 // step close to targetImpactTime - 0.18
729                 let dtNeed = Math.max(0, (sf.targetImpactTime - 0.18) - (st ? st.phase : 0));
730                 // safer: query targetImpactTime relative to current stepSim time via loop while phase !== 
'collapsing'
731                 for (let k = 0; k < 40; k++) {
732                     const cur = window.__ZIPPIELAND__.getSquisherFreezeState();
733                     if (cur.phase === 'collapsing') break;
734                     window.__ZIPPIELAND__.stepSim(0.1);
735                 }
736                 window.__ZIPPIELAND__.stepSim(0.15);
737             }""")
738             sf_collapse = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
739             wait_frames(page, 1)
740             page.screenshot(path=str(OUT_DIR / "17d_squisher_collapse.png"))
741             print("Captured 17d_squisher_collapse.png")
742 
743             page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.45)")
744             sf_done = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
745 
746             # Non-perfect Boings produce NO freeze; manual G bypasses scoring & cancels silently!
747             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('squisher', { edition: 'enhanced', viewpoint: 
0 })")
748             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'squisher'")
749             page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.65)")
750             sf_good = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing()")
751             sf_after_good = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
752             page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.55)")
753             sf_miss = page.evaluate("() => window.__ZIPPIELAND__.attemptSquishBoing()")
754             sf_after_miss = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
755             sq_before_manual = page.evaluate("() => window.__ZIPPIELAND__.getSquisherState()")
756             page.keyboard.press("g")
757             sf_manual_on = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
758             sq_after_manual = page.evaluate("() => window.__ZIPPIELAND__.getSquisherState()")
759             page.keyboard.press("g")
760             sf_manual_cancel = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
761             page.evaluate("""() => {
762                 for (let c = 0; c < 10; c++) {
763                     window.__ZIPPIELAND__.triggerSquisherFreeze({ manual: true });
764                     window.__ZIPPIELAND__.cancelSquisherFreeze();
765                 }
766             }""")
767             sf_stress = page.evaluate("() => window.__ZIPPIELAND__.getSquisherFreezeState()")
768 
769             manual_score_unchanged = bool(
770                 sq_before_manual and sq_after_manual
771                 and sq_before_manual["score"] == sq_after_manual["score"]
772                 and sq_before_manual["combo"] == sq_after_manual["combo"]
773                 and sq_before_manual["lastScoredCycle"] == sq_after_manual["lastScoredCycle"]
774             )
775 
776             assertions["squisher_freeze_state"] = {
777                 "orig_rejected": sf_orig_rejected,
778                 "split_rejected": sf_split_rejected,
779                 "tl_rejected": sf_tl_rejected,
780                 "xray_rejected": sf_xray_rejected,
781                 "pair": [sf_p1["hit"] if sf_p1 else None, sf_p2["hit"] if sf_p2 else None],
782                 "unfold": sf_unfold,
783                 "suspended": sf_susp,
784                 "collapse": sf_collapse,
785                 "done": sf_done,
786                 "good_hit": sf_good["hit"] if sf_good else None,
787                 "miss_hit": sf_miss["hit"] if sf_miss else None,
788                 "manual_score_unchanged": manual_score_unchanged,
789                 "manual_on_phase": sf_manual_on["phase"] if sf_manual_on else None,
790                 "manual_cancel": sf_manual_cancel,
791                 "stress_10": sf_stress,
792                 "squisher_vr_right_px": squisher_vr_right,
793             }
794             assertions["squisher_freeze_proven"] = bool(
795                 sf_orig_rejected is False
796                 and sf_split_rejected is False
797                 and sf_tl_rejected is False
798                 and sf_xray_rejected is False
799                 and sf_p1 and sf_p1["hit"] == "perfect"
800                 and sf_p2 and sf_p2["hit"] == "locked"
801                 and sf_unfold and sf_unfold.get("phase") == "unfolding"
802                 and sf_susp and sf_susp.get("phase") == "suspended"
803                 and sf_susp.get("echoCount") == 37
804                 and sf_susp.get("uniqueTargetCount") == 37
805                 and sf_susp.get("leftCount") == 14
806                 and sf_susp.get("rightCount") == 14
807                 and sf_susp.get("centerCount") == 9
808                 and sf_susp.get("allEchoesInFrustum") is True
809                 and sf_susp.get("minProjectedSepPx", 0) > 4.0
810                 and sf_susp.get("origUntouched") is True
811                 and sf_collapse and sf_collapse.get("phase") == "collapsing"
812                 and sf_done and sf_done.get("phase") == "idle"
813                 and sf_done.get("freezesCompleted", 0) >= 1
814                 and sf_done.get("chimeFiredCount", 0) == 1
815                 and (sf_done.get("lastConvergencePhaseError") is not None and 
sf_done.get("lastConvergencePhaseError") <= 0.08)
816                 and sf_done.get("geometryCount") == 0
817                 and sf_good and sf_good["hit"] == "good" and sf_after_good and sf_after_good.get("phase") == "idle"
818                 and sf_miss and sf_miss["hit"] == "miss" and sf_after_miss and sf_after_miss.get("phase") == "idle"
819                 and manual_score_unchanged
820                 and sf_manual_on and sf_manual_on.get("phase") == "unfolding"
821                 and sf_manual_cancel and sf_manual_cancel.get("phase") == "idle"
822                 and sf_manual_cancel.get("chimeFiredCount") == sf_done.get("chimeFiredCount")
823                 and sf_manual_cancel.get("geometryCount") == 0
824                 and sf_stress and sf_stress.get("geometryCount") == 0 and sf_stress.get("origUntouched") is True
825                 and squisher_vr_right <= 1438
826             )
827 
828             # 18. Signature Interaction: 1992/1995 Time Lens + Museum-Wide Sky Parity!
829             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('scuba', { edition: 'enhanced', viewpoint: 0 
})")
830             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'scuba'")
831             page.evaluate("() => { window.__ZIPPIELAND__.stepSim(0.6); window.__ZIPPIELAND__.setTimeLens(true, 
0.44, 0.48, 0.25); }")
832             wait_frames(page, 8)
1580                 and ls_done.get("replayedOrder") == ls_expected_rev
1581                 and ls_done.get("replaysCompleted", 0) >= 1
1582                 and ls_done.get("trailGeometryCount") == 0
1583                 and ls_done.get("allPortalsRestored") is True
1584                 and ls_done.get("peakFillIntensity") == 1.65
1585                 and ls_done.get("curatorAction") == "idle"
1586                 and ls_cancelled_by_o and ls_cancelled_by_o.get("replaying") is False
1587                 and ls_reloaded and ls_reloaded.get("starCount") == 5
1588                 and bool(ls_storage_raw and ls_storage_raw == ls_storage_after)
1589             )
1590 
1591             # 01l. THE SYMPHONY OF THIRTY - 30 luminous halo beats, tempo bounds, 3D Golden Crown finale! (Sprint 
30!)
1592             # Ensure async Curator GLB finished loading after 01k's page.reload() so wave/bow animations trigger 
deterministically!
1593             page.wait_for_function("() => window.__ZIPPIELAND__.getHubCommissionState()?.curatorLoaded === true")
1594             page.keyboard.press("y")
1595             sym_start = page.evaluate("() => window.__ZIPPIELAND__.getSymphonyState()")
1596             page.keyboard.press("ArrowUp")
1597             sym_up = page.evaluate("() => window.__ZIPPIELAND__.getSymphonyState().tempo")
1598             sym_hi = page.evaluate("() => window.__ZIPPIELAND__.setSymphonyTempo(5.0)")
1599             sym_lo = page.evaluate("() => window.__ZIPPIELAND__.setSymphonyTempo(0.1)")
1600             page.evaluate("() => window.__ZIPPIELAND__.setSymphonyTempo(1.5)")
1601             page.evaluate("() => window.__ZIPPIELAND__.queueSymphonyPortal('castle')")
1602             page.mouse.click(250, 440)  # portal click while conducting_30 -> must stay in hub!
1603             sym_mode_after_click = page.evaluate("() => window.__ZIPPIELAND__.getState().mode")
1604             # At 1.5x tempo (90 BPM * 1.5 = 135 BPM -> 0.4444s/beat -> 30 beats = 13.333s)
1605             # Step 141 * 0.1 = 14.1s -> ~0.77s into crown_finale (exact Astra #30 shot!)
1606             page.evaluate("() => { for (let i = 0; i < 141; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
1607             sym_crown = page.evaluate("() => window.__ZIPPIELAND__.getSymphonyState()")
1608             wait_frames(page, 6)
1609             page.screenshot(path=str(OUT_DIR / "01l_hub_symphony_of_thirty.png"))
1610             print("Captured 01l_hub_symphony_of_thirty.png")
1611             # Finish 4.0s finale cleanly
1612             page.evaluate("() => { for (let i = 0; i < 42; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
1613             sym_done = page.evaluate("() => window.__ZIPPIELAND__.getSymphonyState()")
1614 
1615             # Mutual exclusion: pressing O during Symphony cancels Symphony cleanly!
1616             page.keyboard.press("y")
1617             page.keyboard.press("o")
1618             sym_cancelled_by_o = page.evaluate("() => window.__ZIPPIELAND__.getSymphonyState()")
1619             page.evaluate("() => { for (let i = 0; i < 124; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
1620 
1621             # 5-cycle cancel GPU disposal check
1622             for _ in range(5):
1623                 page.keyboard.press("y")
1624                 page.evaluate("() => window.__ZIPPIELAND__.stepSim(0.2)")
1625                 page.keyboard.press("y")
1626             sym_after_5 = page.evaluate("() => window.__ZIPPIELAND__.getSymphonyState()")
1627 
1628             assertions["symphony_of_thirty_state"] = {
1629                 "start": sym_start,
1630                 "tempo_up": sym_up,
1631                 "tempo_hi": sym_hi,
1632                 "tempo_lo": sym_lo,
1633                 "mode_after_click": sym_mode_after_click,
1634                 "crown": sym_crown,
1635                 "done": sym_done,
1636                 "cancelled_by_o": sym_cancelled_by_o,
1637                 "after_5_cycles": sym_after_5,
1638             }
1639             assertions["symphony_of_thirty_proven"] = bool(
1640                 sym_start and sym_start.get("phase") == "conducting_30"
1641                 and sym_start.get("haloGeometryCount") == 1
1642                 and sym_start.get("curatorAction") == "wave"
1643                 and sym_up == 1.15 and sym_hi == 1.8 and sym_lo == 0.6
1644                 and sym_mode_after_click == "hub"
1645                 and sym_crown and sym_crown.get("phase") == "crown_finale"
1646                 and sym_crown.get("beatsCompleted") == 30
1647                 and sym_crown.get("playedCount") == 30
1648                 and sym_crown.get("crownVisible") is True
1649                 and sym_crown.get("crownGeometryCount", 0) > 0
1650                 and sym_crown.get("peakFillIntensity", 0) > 4.5
1651                 and sym_crown.get("curatorAction") == "bow"
1652                 and sym_done and sym_done.get("phase") == "idle"
1653                 and sym_done.get("symphoniesCompleted", 0) >= 1
1654                 and sym_done.get("haloGeometryCount") == 0
1655                 and sym_done.get("crownGeometryCount") == 0

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$src = Get-Content -Encoding UTF8 
-LiteralPath qa_screenshots/qa_report.json; foreach ($i in 1..6) { "{0} {1}" -f $i,$src[$i-1] }; foreach ($i in 
731..871) { "{0} {1}" -f $i,$src[$i-1] }; foreach ($i in 1792..1847) { "{0} {1}" -f $i,$src[$i-1] }' in D:\zippieland
 succeeded in 164ms:
1 {
2   "console_errors": [],
3   "page_errors": [],
4   "assertions": {
5     "webgl2_active": true,
6     "scuba_bound_nodes": 168,
731     "squisher_boing_pair": [
732       "perfect",
733       "locked"
734     ],
735     "squisher_single_hit_gate": true,
736     "squisher_orig_emissive_zero": true,
737     "squisher_judgement_cleared": true,
738     "squisher_state": {
739       "phase": 0.6646,
740       "swing1Z": -0.2987,
741       "swing2Z": 0.2987,
742       "squishScale": [
743         0.6646,
744         1.2684,
745         1.2684
746       ],
747       "squishColor": [
748         0.6709,
749         0.1646,
750         0.3291
751       ],
752       "score": 100,
753       "combo": 1,
754       "lastScoredCycle": 0,
755       "lastJudgement": "PERFECT SQUISH! +100 (1\u00d7 combo)",
756       "lastHitType": "perfect"
757     },
758     "squisher_compressed": true,
759     "passport_count": 7,
760     "squisher_freeze_state": {
761       "orig_rejected": false,
762       "split_rejected": false,
763       "tl_rejected": false,
764       "xray_rejected": false,
765       "pair": [
766         "perfect",
767         "locked"
768       ],
769       "unfold": {
770         "phase": "unfolding",
771         "echoCount": 37,
772         "uniqueTargetCount": 37,
773         "leftCount": 14,
774         "rightCount": 14,
775         "centerCount": 9,
776         "allEchoesInFrustum": true,
777         "minProjectedSepPx": 23.59,
778         "targetImpactTime": 7,
779         "lastConvergencePhaseError": null,
780         "freezesCompleted": 0,
781         "chimeFiredCount": 0,
782         "geometryCount": 3,
783         "origUntouched": true
784       },
785       "suspended": {
786         "phase": "suspended",
787         "echoCount": 37,
788         "uniqueTargetCount": 37,
789         "leftCount": 14,
790         "rightCount": 14,
791         "centerCount": 9,
792         "allEchoesInFrustum": true,
793         "minProjectedSepPx": 12.68,
794         "targetImpactTime": 7,
795         "lastConvergencePhaseError": null,
796         "freezesCompleted": 0,
797         "chimeFiredCount": 0,
798         "geometryCount": 3,
799         "origUntouched": true
800       },
801       "collapse": {
802         "phase": "collapsing",
803         "echoCount": 37,
804         "uniqueTargetCount": 37,
805         "leftCount": 14,
806         "rightCount": 14,
807         "centerCount": 9,
808         "allEchoesInFrustum": true,
809         "minProjectedSepPx": 14.67,
810         "targetImpactTime": 7,
811         "lastConvergencePhaseError": null,
812         "freezesCompleted": 0,
813         "chimeFiredCount": 0,
814         "geometryCount": 3,
815         "origUntouched": true
816       },
817       "done": {
818         "phase": "idle",
819         "echoCount": 0,
820         "uniqueTargetCount": 0,
821         "leftCount": 0,
822         "rightCount": 0,
823         "centerCount": 0,
824         "allEchoesInFrustum": false,
825         "minProjectedSepPx": 0,
826         "targetImpactTime": 0,
827         "lastConvergencePhaseError": 0.0441,
828         "freezesCompleted": 1,
829         "chimeFiredCount": 1,
830         "geometryCount": 0,
831         "origUntouched": true
832       },
833       "good_hit": "good",
834       "miss_hit": "miss",
835       "manual_score_unchanged": true,
836       "manual_on_phase": "unfolding",
837       "manual_cancel": {
838         "phase": "idle",
839         "echoCount": 0,
840         "uniqueTargetCount": 0,
841         "leftCount": 0,
842         "rightCount": 0,
843         "centerCount": 0,
844         "allEchoesInFrustum": false,
845         "minProjectedSepPx": 0,
846         "targetImpactTime": 0,
847         "lastConvergencePhaseError": 0.0441,
848         "freezesCompleted": 1,
849         "chimeFiredCount": 1,
850         "geometryCount": 0,
851         "origUntouched": true
852       },
853       "stress_10": {
854         "phase": "idle",
855         "echoCount": 0,
856         "uniqueTargetCount": 0,
857         "leftCount": 0,
858         "rightCount": 0,
859         "centerCount": 0,
860         "allEchoesInFrustum": false,
861         "minProjectedSepPx": 0,
862         "targetImpactTime": 0,
863         "lastConvergencePhaseError": 0.0441,
864         "freezesCompleted": 1,
865         "chimeFiredCount": 1,
866         "geometryCount": 0,
867         "origUntouched": true
868       },
869       "squisher_vr_right_px": 1206.328125
870     },
871     "squisher_freeze_proven": true,
1792     "symphony_of_thirty_state": {
1793       "start": {
1794         "phase": "conducting_30",
1795         "beatsCompleted": 0,
1796         "totalBeats": 30,
1797         "tempo": 1,
1798         "finaleElapsed": 0,
1799         "crownVisible": false,
1800         "haloGeometryCount": 1,
1801         "crownGeometryCount": 0,
1802         "symphoniesCompleted": 0,
1803         "playedCount": 0,
1804         "peakFillIntensity": 1.65,
1805         "allPortalsRestored": true,
1806         "ringScale": 1,
1807         "curatorAction": "wave"
1808       },
1809       "tempo_up": 1.15,
1810       "tempo_hi": 1.8,
1811       "tempo_lo": 0.6,
1812       "mode_after_click": "hub",
1813       "crown": {
1814         "phase": "crown_finale",
1815         "beatsCompleted": 30,
1816         "totalBeats": 30,
1817         "tempo": 1.5,
1818         "finaleElapsed": 0.8,
1819         "crownVisible": true,
1820         "haloGeometryCount": 1,
1821         "crownGeometryCount": 27,
1822         "symphoniesCompleted": 0,
1823         "playedCount": 30,
1824         "peakFillIntensity": 5.462,
1825         "allPortalsRestored": false,
1826         "ringScale": 1.0323,
1827         "curatorAction": "bow"
1828       },
1829       "done": {
1830         "phase": "idle",
1831         "beatsCompleted": 0,
1832         "totalBeats": 30,
1833         "tempo": 1.5,
1834         "finaleElapsed": 0,
1835         "crownVisible": false,
1836         "haloGeometryCount": 0,
1837         "crownGeometryCount": 0,
1838         "symphoniesCompleted": 1,
1839         "playedCount": 30,
1840         "peakFillIntensity": 1.65,
1841         "allPortalsRestored": true,
1842         "ringScale": 1,
1843         "curatorAction": "idle"
1844       },
1845       "cancelled_by_o": {
1846         "phase": "idle",
1847         "beatsCompleted": 0,

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git ls-files | Select-String -Pattern 
'squisher|squish\\.wrl' | Select-Object -First 80; Select-String -Path player/src/main.js -Pattern 
'SF_ARM_LEN|SF_PIVOT|squisherSim|squisher.*[Vv]iew|Pendulum Angle|Squish Front'" in D:\zippieland
 succeeded in 230ms:

exhibits/squisher/credits/credits.json
exhibits/squisher/manifest.json
exhibits/squisher/original/scene.glb
exhibits/squisher/scene/scene.json
qa_screenshots/17_squisher_1997.png
sources/web3d_vrml2sourcebook/Siggraph98Course/Squisher.wrl
sources/web3d_vrml2sourcebook/Siggraph98Course/Squisher.x3d
sources/web3d_vrml2sourcebook/Siggraph98Course/originals/squisher.wrl
player\src\main.js:18:import { KeyboardSim, MonolithSim, SquisherSim, TempleOrbSim } from './sim/vrml-sim.js';
player\src\main.js:143:  squisherSim: null,
player\src\main.js:795:  state.squisherSim = null;
player\src\main.js:1303:    state.squisherSim = new SquisherSim(bound.sceneData);
player\src\main.js:1672:const SF_PIVOT_Y = 4.0;
player\src\main.js:1673:const SF_ARM_LEN = 4.0;
player\src\main.js:1723:    leftPos: new THREE.Vector3(Math.sin(aL) * SF_ARM_LEN, SF_PIVOT_Y - Math.cos(aL) * 
SF_ARM_LEN, 0),
player\src\main.js:1724:    rightPos: new THREE.Vector3(Math.sin(aR) * SF_ARM_LEN, SF_PIVOT_Y - Math.cos(aR) * 
SF_ARM_LEN, 0),
player\src\main.js:1784:  const pivot = new THREE.Vector3(0, SF_PIVOT_Y, 0);
player\src\main.js:1935:    !state.squisherSim
player\src\main.js:1945:  const t0 = state.squisherSim.time;
player\src\main.js:1966:  if (state.edition !== 'enhanced' || state.splitActive || state.timeLensActive || 
state.xrayActive || !state.squisherSim || !sf.root) {
player\src\main.js:1971:  const t = state.squisherSim.time;
player\src\main.js:1976:    sf.lastConvergencePhaseError = Number(Math.abs(state.squisherSim.phase - 0.5).toFixed(4));
player\src\main.js:4306:  const res = state.squisherSim?.attemptBoing();
player\src\main.js:4315:    const suppressToast = res.hit === 'locked' && state.squisherSim && (state.squisherSim.time 
- state.squisherSim.lastHitAt) < 0.65;
player\src\main.js:4478:  if (!state.squisherSim || !state.bound) return;
player\src\main.js:4479:  const st = state.squisherSim;
player\src\main.js:5209:    if (state.squisherSim) {
player\src\main.js:5210:      state.squisherSim.step(dt);
player\src\main.js:5578:      if (state.squisherSim) {
player\src\main.js:5579:        state.squisherSim.step(d);
player\src\main.js:5600:    if (state.squisherSim) applySquisherToVisuals();
player\src\main.js:5656:  getSquisherState: () => state.squisherSim?.getState() ?? null,



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command 'Get-Content 
sources/web3d_vrml2sourcebook/Siggraph98Course/originals/squisher.wrl; Get-Content exhibits/squisher/manifest.json; 
Select-String -Path player/src/sim/vrml-sim.js -Pattern "class SquisherSim" -Context 0,100; Get-Content 
research/Astra_Sprint37_Design.md -TotalCount 85' in D:\zippieland
 succeeded in 175ms:
#VRML V2.0 utf8
#
#  squisher.wrl
#  Squishy ball
#	by David R. Nadeau
#
#  This world illustrates the use of orientation, color, and position
#  interpolators.  The world contains left, center, and right balls.
#  The left and right balls swing back and forth, pivoting about a
#  common point above the center ball.  Each time the left and right
#  balls swing inward, striking the center ball, the center ball squishes
#  and turns red.
#
#  To make this effect, two orientation interpolators swing the left
#  and right balls back and forth.  A position interpolator's output
#  is used as a scale value to squish the center ball.  Finally, a
#  color interpolator repeatedly turns the center ball red, then blue.

WorldInfo {
    title "Squishy ball"
    info [ "Copyright (c) 1997, David R. Nadeau" ]
}

DEF Entry Viewpoint {
    position 0.0 1.6 10.0
    description "Entry View"
}

NavigationInfo {
    type [ "EXAMINE", "ANY" ]
    headlight TRUE
}

Background {
    skyColor [ 0.0 0.0 0.0 ]
}


#
# Center ball
#
Transform {
	center 0.0 4.0 0.0
	children [
		DEF Squishee Transform {
			children Shape {
				appearance Appearance {
					material DEF Coloree Material { }
				}
				geometry Sphere { }
			}
		}
		DEF Stick Transform {
			translation 0.0 2.0 0.0
			children Shape {
				appearance Appearance {
					material Material { }
				}
				geometry Cylinder {
					height 4.0
					radius 0.1
				}
			}
		}
	]
}

#
#  Left and right balls
#
DEF Swingee1 Transform {
	center 0.0 4.0 0.0
	children [
		DEF Ball Shape {
			appearance Appearance {
				material Material {
					diffuseColor 0.0 0.5 1.0
				}
			}
			geometry Sphere { }
		}
		USE Stick
	]
}
DEF Swingee2 Transform {
	center 0.0 4.0 0.0
	children [
		USE Ball
		USE Stick
	]
}


#
#  Animation
#
DEF Clock TimeSensor {
	cycleInterval 2.0
	loop TRUE
	startTime 1.0
	stopTime 0.0
}

DEF Swinger1 OrientationInterpolator {
	key [ 0.0, 0.5, 1.0 ]
	keyValue [
		0.0 0.0 1.0 -0.5,
		0.0 0.0 1.0 -0.2,
		0.0 0.0 1.0 -0.5,
	]
}

ROUTE Clock.fraction_changed TO Swinger1.set_fraction
ROUTE Swinger1.value_changed TO Swingee1.set_rotation

DEF Swinger2 OrientationInterpolator {
	key [ 0.0, 0.5, 1.0 ]
	keyValue [
		0.0 0.0 1.0  0.5,
		0.0 0.0 1.0  0.2,
		0.0 0.0 1.0  0.5,
	]
}

ROUTE Clock.fraction_changed TO Swinger2.set_fraction
ROUTE Swinger2.value_changed TO Swingee2.set_rotation

DEF Squisher PositionInterpolator {
	key [ 0.0, 0.5, 1.0 ]
	keyValue [
		1.0 1.0 1.0,
		0.5 1.4 1.4,
		1.0 1.0 1.0,
	]
}

ROUTE Clock.fraction_changed TO Squisher.set_fraction
ROUTE Squisher.value_changed TO Squishee.set_scale

DEF Colorer ColorInterpolator {
	key [ 0.0, 0.5, 1.0 ]
	keyValue [
		0.0 0.5 1.0,
		1.0 0.0 0.0,
		0.0 0.5 1.0,
	]
}

ROUTE Clock.fraction_changed TO Colorer.set_fraction
ROUTE Colorer.value_changed  TO Coloree.set_diffuseColor
{
  "schemaVersion": "1.0.0",
  "exhibitId": "squisher",
  "title": "The Squish Machine",
  "creator": "David R. Nadeau",
  "era": "1997",
  "description": "Two swinging balls crush a central sphere red and bulging every 2.0 s �?" turned into a playful VR 
timing mini-game with combo chimes!",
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
      "path": "squisher.wrl",
      "sha256": "f7685edc8c657b856f3f1a77d89236dfc6a78703aaabaf6839fdb50d8c4399d3"
    }
  },
  "stats": {
    "meshes": 6,
    "cycleSeconds": 2,
    "glbBytes": 71772
  },
  "editionBindings": {
    "original": {
      "label": "Original (1997 Source-Faithful)",
      "source": "original/scene.glb",
      "notes": "Exact VRML 2.0 pendulum balls, squash-and-stretch, and red/blue color interpolation."
    },
    "enhancedLite": {
      "label": "Enhanced-Lite (Procedural PBR / Lighting / Shader Preview �?" Same Source Geometry)",
      "source": "original/scene.glb",
      "aiGeneratedMeshes": false,
      "notes": "Same spheres & rods with glossy jelly/chrome PBR finish, arcade stage ring, and hit-peak combo chimes."
    }
  },
  "provenanceClaims": [
    {
      "tag": "RECOVERED",
      "claim": "Complete squisher.wrl pendulum hierarchy, Transform.center pivots, 2.0s TimeSensor, and 8 interpolator 
ROUTEs."
    },
    {
      "tag": "NEW",
      "claim": "Optional carnival timing combo game (Boing! at peak squish), arcade stage ring, and glossy jelly PBR 
materials."
    }
  ],
  "creditsRef": "web3d-vrml2sourcebook"
}

> player\src\sim\vrml-sim.js:337:export class SquisherSim {
  player\src\sim\vrml-sim.js:338:  constructor(sceneData) {
  player\src\sim\vrml-sim.js:339:    const cfg = sceneData?.squishAnimation || {};
  player\src\sim\vrml-sim.js:340:    this.cycleInterval = cfg.cycleInterval ?? 2.0;
  player\src\sim\vrml-sim.js:341:    this.time = 0;
  player\src\sim\vrml-sim.js:342:    this.phase = 0;
  player\src\sim\vrml-sim.js:343:    this.swing1Z = -0.5;
  player\src\sim\vrml-sim.js:344:    this.swing2Z = 0.5;
  player\src\sim\vrml-sim.js:345:    this.squishScale = [1.0, 1.0, 1.0];
  player\src\sim\vrml-sim.js:346:    this.squishColor = [0.0, 0.5, 1.0];
  player\src\sim\vrml-sim.js:347:    this.score = 0;
  player\src\sim\vrml-sim.js:348:    this.combo = 0;
  player\src\sim\vrml-sim.js:349:    this.lastJudgement = null;
  player\src\sim\vrml-sim.js:350:    this.lastScoredCycle = -1;
  player\src\sim\vrml-sim.js:351:    this.lastHitType = null;
  player\src\sim\vrml-sim.js:352:    this.lastHitAt = -10;
  player\src\sim\vrml-sim.js:353:  }
  player\src\sim\vrml-sim.js:354:
  player\src\sim\vrml-sim.js:355:  step(deltaSeconds) {
  player\src\sim\vrml-sim.js:356:    const dt = Math.max(0, Math.min(0.25, deltaSeconds));
  player\src\sim\vrml-sim.js:357:    this.time += dt;
  player\src\sim\vrml-sim.js:358:    this.phase = (this.time % this.cycleInterval) / this.cycleInterval;
  player\src\sim\vrml-sim.js:359:    const curCycle = Math.floor(this.time / this.cycleInterval);
  player\src\sim\vrml-sim.js:360:    if (curCycle > this.lastScoredCycle && this.phase < 0.15 && this.lastJudgement 
!== null) {
  player\src\sim\vrml-sim.js:361:      this.lastJudgement = null;
  player\src\sim\vrml-sim.js:362:      this.lastHitType = null;
  player\src\sim\vrml-sim.js:363:    }
  player\src\sim\vrml-sim.js:364:    // Triangle wave 0 -> 1 -> 0 peaking at phase = 0.5 (exact VRML key [0.0, 0.5, 
1.0])
  player\src\sim\vrml-sim.js:365:    const peak = this.phase <= 0.5 ? this.phase * 2 : (1.0 - this.phase) * 2;
  player\src\sim\vrml-sim.js:366:    this.swing1Z = -0.5 + peak * 0.3;
  player\src\sim\vrml-sim.js:367:    this.swing2Z = 0.5 - peak * 0.3;
  player\src\sim\vrml-sim.js:368:    this.squishScale = [1.0 - peak * 0.5, 1.0 + peak * 0.4, 1.0 + peak * 0.4];
  player\src\sim\vrml-sim.js:369:    this.squishColor = [peak, 0.5 * (1.0 - peak), 1.0 - peak];
  player\src\sim\vrml-sim.js:370:  }
  player\src\sim\vrml-sim.js:371:
  player\src\sim\vrml-sim.js:372:  attemptBoing() {
  player\src\sim\vrml-sim.js:373:    const curCycle = Math.floor(this.time / this.cycleInterval);
  player\src\sim\vrml-sim.js:374:    if (curCycle === this.lastScoredCycle) {
  player\src\sim\vrml-sim.js:375:      return {
  player\src\sim\vrml-sim.js:376:        hit: 'locked',
  player\src\sim\vrml-sim.js:377:        points: 0,
  player\src\sim\vrml-sim.js:378:        combo: this.combo,
  player\src\sim\vrml-sim.js:379:        message: 'Already scored this squish - wait for next swing!',
  player\src\sim\vrml-sim.js:380:      };
  player\src\sim\vrml-sim.js:381:    }
  player\src\sim\vrml-sim.js:382:    this.lastScoredCycle = curCycle;
  player\src\sim\vrml-sim.js:383:    this.lastHitAt = this.time;
  player\src\sim\vrml-sim.js:384:    const distFromPeak = Math.abs(this.phase - 0.5);
  player\src\sim\vrml-sim.js:385:    if (distFromPeak <= 0.12) {
  player\src\sim\vrml-sim.js:386:      this.combo += 1;
  player\src\sim\vrml-sim.js:387:      const pts = 100 * this.combo;
  player\src\sim\vrml-sim.js:388:      this.score += pts;
  player\src\sim\vrml-sim.js:389:      this.lastHitType = 'perfect';
  player\src\sim\vrml-sim.js:390:      this.lastJudgement = `PERFECT SQUISH! +${pts} (${this.combo}x combo)`;
  player\src\sim\vrml-sim.js:391:      return { hit: 'perfect', points: pts, combo: this.combo, message: 
this.lastJudgement };
  player\src\sim\vrml-sim.js:392:    }
  player\src\sim\vrml-sim.js:393:    if (distFromPeak <= 0.24) {
  player\src\sim\vrml-sim.js:394:      this.combo += 1;
  player\src\sim\vrml-sim.js:395:      const pts = 50 * this.combo;
  player\src\sim\vrml-sim.js:396:      this.score += pts;
  player\src\sim\vrml-sim.js:397:      this.lastHitType = 'good';
  player\src\sim\vrml-sim.js:398:      this.lastJudgement = `Nice Boing! +${pts} (${this.combo}x combo)`;
  player\src\sim\vrml-sim.js:399:      return { hit: 'good', points: pts, combo: this.combo, message: 
this.lastJudgement };
  player\src\sim\vrml-sim.js:400:    }
  player\src\sim\vrml-sim.js:401:    this.combo = 0;
  player\src\sim\vrml-sim.js:402:    this.lastHitType = 'miss';
  player\src\sim\vrml-sim.js:403:    this.lastJudgement = `Missed peak (phase ${this.phase.toFixed(2)}) - try at 
0.50!`;
  player\src\sim\vrml-sim.js:404:    return { hit: 'miss', points: 0, combo: 0, message: this.lastJudgement };
  player\src\sim\vrml-sim.js:405:  }
  player\src\sim\vrml-sim.js:406:
  player\src\sim\vrml-sim.js:407:  getState() {
  player\src\sim\vrml-sim.js:408:    return {
  player\src\sim\vrml-sim.js:409:      phase: Number(this.phase.toFixed(4)),
  player\src\sim\vrml-sim.js:410:      swing1Z: Number(this.swing1Z.toFixed(4)),
  player\src\sim\vrml-sim.js:411:      swing2Z: Number(this.swing2Z.toFixed(4)),
  player\src\sim\vrml-sim.js:412:      squishScale: this.squishScale.map((v) => Number(v.toFixed(4))),
  player\src\sim\vrml-sim.js:413:      squishColor: this.squishColor.map((v) => Number(v.toFixed(4))),
  player\src\sim\vrml-sim.js:414:      score: this.score,
  player\src\sim\vrml-sim.js:415:      combo: this.combo,
  player\src\sim\vrml-sim.js:416:      lastScoredCycle: this.lastScoredCycle,
  player\src\sim\vrml-sim.js:417:      lastJudgement: this.lastJudgement,
  player\src\sim\vrml-sim.js:418:      lastHitType: this.lastHitType,
  player\src\sim\vrml-sim.js:419:    };
  player\src\sim\vrml-sim.js:420:  }
  player\src\sim\vrml-sim.js:421:}
codex : OpenAI Codex v0.180.0-alpha.5.1
At line:19 char:11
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
session id: 01a2bc5f-f0bb-7503-81e2-79ad479d9dbc
--------
user
You are Codex Astra consulting on Sprint 37 for Zippieland (d:\zippieland, branch feat/overnight-webxr-vertical-slice, 
0 Meshy credits, zero AI meshes per 6).

Sprint 36 (1997 Keyboard: 'The Keys Remember') just shipped at f3d0c12 with GO (9.7/10, 07b/07c 9.9/10, Craft & Audio 
Safety 9.8/10, 10/10 Archival Purity x12, 60/60 screenshots, 0 errors).

Sprint 37 is your own proposal: **1997 Squisher: "The Moment Before Impact"** (0 cr):
- Enhanced-only procedural addition strictly inside bound.enhancedExtrasGroup (Original 1997 squisher.wrl & 
originalExtrasGroup untouched, preserving the exact 2.0s VRML pendulum + ColorInterpolator simulation & 
single-hit-per-cycle Boing! scoring!)
- Triggered automatically on a **Perfect Boing! hit** (OR manually via **G / 'Freeze (G)'** hotkey/button so visitors 
& VR users can also summon it on demand in Enhanced mode!)
- Releases **37 procedural translucent freeze-frame silhouettes** (chronophotography / Marey strobe!) tracing the 
pendulums' approach, compression, and rebound across one full 2.0s cycle into a luminous kinetic sculpture around the 
live machine
- Holds briefly as a crystalline suspended sculpture (allowing visitors to walk around / inspect the 37-slice 
chronophotograph!), then collapses all 37 echoes cleanly back into the next impact with a subtle chime/haptic pulse 
and full GPU disposal!
- Also folding in your non-blocking Sprint 36 follow-up: explicit inter-note interval comparisons alongside 
onset-offset assertions in Keyboard Memory QA.

Please inspect qa_screenshots/17_squisher_1997.png and player/src/sim/vrml-sim.js (SquisherSim) directly, and in <= 12 
tight bullet points give:
1. Exact 37-silhouette allocation (e.g., how to distribute the 37 translucent slices across Left Pendulum, Right 
Pendulum, and Center Squishee ellipsoid + spatial offset/fan so all 37 silhouettes read cleanly like �tienne-Jules 
Marey chronophotography without turning into muddy soup!)
2. Best palette, Fresnel/glass shader or translucent material + wireframe rim, and state-machine phase timing 
(synchronized cleanly to the 2.0s cycle!)
3. Key mutual exclusion, disposal & QA assertions (target 63/63 screenshots, Enter VR <= 1438px, 10/10 Archival Purity 
x13)
4. Your favorite 0-credit idea to queue for Sprint 38 (e.g. 1992 Demo Room, 1992 Virtual Hand, OGRE Gallery, 1996 Slab 
World, 1997 Castle, or 1997 Stairway)!

codex
I'll inspect the Squisher screenshot and simulation, then check the player controls and QA code so the proposal fits 
the existing behavior.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git status --short --branch; git log -1 
--oneline; Get-Item qa_screenshots/17_squisher_1997.png; Select-String -Path player/src/sim/vrml-sim.js -Pattern 
'SquisherSim' -Context 10,125" in D:\zippieland
 succeeded in 267ms:
## feat/overnight-webxr-vertical-slice
?? research/Astra_Sprint37_Design.md
f3d0c12 feat(keyboard): Sprint 36 'The Keys Remember' + audio/XR safety (9.7/10 GO, 0 cr)


    Directory: D:\zippieland\qa_screenshots


Mode                 LastWriteTime         Length Name                                                                 
----                 -------------         ------ ----                                                                 
-a----        12/28/2026   3:03 AM         284739 17_squisher_1997.png                                                 

IgnoreCase : True
LineNumber : 337
Line       : export class SquisherSim {
Filename   : vrml-sim.js
Path       : D:\zippieland\player\src\sim\vrml-sim.js
Pattern    : SquisherSim
Context    : Microsoft.PowerShell.Commands.MatchInfoContext
Matches    : {0}




exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-Content player/src/sim/vrml-sim.js | 



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$src = Get-Content -Encoding UTF8 
-LiteralPath player/src/main.js; foreach ($i in 657..677) { "{0} {1}" -f $i,$src[$i-1] }; foreach ($i in 699..718) { 
"{0} {1}" -f $i,$src[$i-1] }; foreach ($i in 768..791) { "{0} {1}" -f $i,$src[$i-1] }; foreach ($i in 4450..4522) { 
"{0} {1}" -f $i,$src[$i-1] }; foreach ($i in 5034..5047) { "{0} {1}" -f $i,$src[$i-1] }; foreach ($i in 5547..5559) { 
"{0} {1}" -f $i,$src[$i-1] }; foreach ($i in 5696..5718) { "{0} {1}" -f $i,$src[$i-1] }' in D:\zippieland
 succeeded in 171ms:
657     state.origLightsGroup.add(dO);
658 
659     state.enhLightsGroup.add(new THREE.HemisphereLight('#b5dcff', '#3a4a2e', 1.35));
660     const sun = new THREE.DirectionalLight('#fff6dc', 2.35);
661     sun.position.set(180, 280, 160);
662     state.enhLightsGroup.add(sun);
663   }
664 }
665 
666 function setXRay(enabled) {
667   state.xrayActive = Boolean(enabled);
668   if (state.xrayActive) cancelSquisherFreeze();
669   if (state.bound) state.bound.setXRay(state.xrayActive);
670   let pillHtml = '';
671   if (state.xrayActive && state.bound) {
672     const s = state.bound.manifest.stats || {};
673     const extra = state.exhibitId === 'scuba'
674       ? ` � BARREL.PLG: 24v/44t � WHEEL.PLG: 40v/56t � SAIL.PLG: 11vx3 
(userep=${state.vm?.nodes.get(state.bound.sceneData.placements.find((p) => 
p.plgFile?.toUpperCase().includes('SAIL.PLG'))?.id)?.activeRep ?? 1})`
675       : '';
676     pillHtml = `<b>X-RAY POLYGON ARCHAEOLOGY</b><br/>`
677       + `GLB Geometry: ${state.bound.totalSceneVerts.toLocaleString()} verts � 
${state.bound.totalSceneTris.toLocaleString()} tris`
699   if (state.dragonPuppet.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
700     cancelDragonPuppets();
701   }
702   if (state.carWind.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
703     cancelCarWind();
704   }
705   if (state.monolithBlink.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
706     cancelMonolithBlink();
707   }
708   if (state.keyboardMemory.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
709     cancelKeyboardMemory();
710   }
711   if (state.squisherFreeze.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
712     cancelSquisherFreeze();
713   }
714   const tlBtn = document.getElementById('btn-time-lens');
715   if (tlBtn) tlBtn.classList.remove('active');
716   state.edition = mode;
717   state.splitActive = Boolean(splitActive);
718   state.bound.setEditionMode(state.edition, state.splitActive);
768 }
769 
770 function clearExhibit() {
771   hud.hideToast?.();
772   clearGroup(exhibitStage);
773   clearGroup(state.highlightGroup);
774   disposeLookingGlass();
775   disposeDragonPuppets();
776   disposeCarWind();
777   disposeMonolithBlink();
778   disposeKeyboardMemory();
779   disposeSquisherFreeze();
780   state.monolithFacadeMatsOrig.clear();
781   state.monolithFacadeMatsEnh.clear();
782   state.keyboardMeshesOrig.clear();
783   state.keyboardMeshesEnh.clear();
784   state.keyboardBaseY.clear();
785   state.selectedBoneChain = [];
786   if (state.bound) {
787     state.bound.dispose();
788     state.bound = null;
789   }
790   state.vm = null;
791   state.monolithSim = null;
4450       gl_FragColor = vec4(col, alpha);
4451     }
4452   `,
4453 });
4454 timeLensScene.add(new THREE.Mesh(new THREE.PlaneGeometry(2, 2), timeLensMat));
4455 
4456 function setTimeLens(active) {
4457   state.timeLensActive = Boolean(active);
4458   if (state.timeLensActive) {
4459     state.splitActive = false;
4460     cancelWhaleLookingGlass();
4461     cancelMonolithBlink();
4462     cancelKeyboardMemory();
4463     cancelSquisherFreeze();
4464   }
4465   const btn = document.getElementById('btn-time-lens');
4466   if (btn) btn.classList.toggle('active', state.timeLensActive);
4467   xrRig.setTimeLensVisible(state.timeLensActive);
4468   state.bound?.setEditionMode(state.edition, state.splitActive);
4469   syncLightingAndBg();
4470   if (state.timeLensActive) {
4471     xrRig.pulseHaptic('left', 0.35, 45);
4472     const era = state.bound?.manifest?.era || '1990s';
4473     hud.showToast(`Time Lens (${era}) active - sweep to peel back to the original!`);
4474   }
4475 }
4476 
4477 function applySquisherToVisuals() {
4478   if (!state.squisherSim || !state.bound) return;
4479   const st = state.squisherSim;
4480   for (const defMap of [state.bound.origDefs, state.bound.enhDefs, state.bound.xrayDefs]) {
4481     if (!defMap) continue;
4482     const sw1 = defMap.get('Swingee1');
4483     const sw2 = defMap.get('Swingee2');
4484     const sq = defMap.get('Squishee');
4485     if (sw1) sw1.rotation.z = st.swing1Z;
4486     if (sw2) sw2.rotation.z = st.swing2Z;
4487     if (sq) sq.scale.set(...st.squishScale);
4488   }
4489   const [r, g, b] = st.squishColor;
4490   // Original mode: diffuse color only (source-faithful, ZERO decorative emission!)
4491   for (const m of state.squisheeMatsOrig) {
4492     m.color.setRGB(r, g, b);
4493   }
4494   // Enhanced-Lite mode: diffuse + subtle glossy glow
4495   for (const m of state.squisheeMatsEnh) {
4496     m.color.setRGB(r, g, b);
4497     if (m.emissive) m.emissive.setRGB(r * 0.45, g * 0.15, b * 0.25);
4498   }
4499   const fx = state.bound.fxRefs;
4500   if (fx?.squisherShadows && state.squisherBallMeshes) {
4501     const tmp = new THREE.Vector3();
4502     const { swing1, swing2, center } = state.squisherBallMeshes;
4503     if (swing1) {
4504       swing1.updateWorldMatrix(true, false);
4505       swing1.getWorldPosition(tmp);
4506       fx.squisherShadows.swing1.position.set(tmp.x, -1.535, tmp.z);
4507     }
4508     if (swing2) {
4509       swing2.updateWorldMatrix(true, false);
4510       swing2.getWorldPosition(tmp);
4511       fx.squisherShadows.swing2.position.set(tmp.x, -1.535, tmp.z);
4512     }
4513     if (center) {
4514       center.updateWorldMatrix(true, false);
4515       center.getWorldPosition(tmp);
4516       fx.squisherShadows.center.position.set(tmp.x, -1.535, tmp.z);
4517       fx.squisherShadows.center.scale.set(1.15 * st.squishScale[0], 1.15, 1.0);
4518     }
4519   }
4520   if (fx?.squisherRingMat) {
4521     const sinceHit = st.time - st.lastHitAt;
4522     if (sinceHit >= 0 && sinceHit < 0.45 && (st.lastHitType === 'perfect' || st.lastHitType === 'good')) {
5034     triggerWhaleLookingGlass();
5035   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'figures') {
5036     triggerDragonPuppets();
5037   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'car') {
5038     triggerCarWind();
5039   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'monolith') {
5040     triggerMonolithBlink();
5041   } else if (k === 'g' && !e.repeat && state.mode === 'exhibit' && state.exhibitId === 'squisher') {
5042     triggerSquisherFreeze({ manual: true });
5043   } else if (/^[1-5]$/.test(k) && state.mode === 'exhibit') {
5044     applyViewpoint(parseInt(k, 10) - 1);
5045   }
5046 });
5047 window.addEventListener('keyup', (e) => {
5547     boundRepGroupCount: state.bound?.boundRepGroupCount ?? 0,
5548     cameraPos: camera.position.toArray(),
5549     cameraTarget: controls.target.toArray(),
5550   }),
5551   enterHub: () => enterHub(),
5552   enterExhibit: (id, opts) => enterExhibit(id, opts),
5553   setEdition: (ed, split) => setEdition(ed, split),
5554   setSplitRatio: (r) => {
5555     state.splitRatio = r;
5556     hud.updateEditionUI(state.edition, state.splitActive, state.splitRatio);
5557   },
5558   setCamera: (pos, target) => {
5559     camera.position.set(...pos);
5696     return {
5697       phase: sf.phase,
5698       echoCount: sf.echoes.length,
5699       uniqueTargetCount: uniqueTargets.size,
5700       leftCount,
5701       rightCount,
5702       centerCount,
5703       allEchoesInFrustum,
5704       minProjectedSepPx: Number(minProjectedSepPx.toFixed(2)),
5705       targetImpactTime: sf.targetImpactTime,
5706       lastConvergencePhaseError: sf.lastConvergencePhaseError,
5707       freezesCompleted: sf.freezesCompleted,
5708       chimeFiredCount: sf.chimeFiredCount,
5709       geometryCount,
5710       origUntouched: Boolean((state.bound?.originalExtrasGroup?.children?.length ?? 0) === (sf.origExtrasBaseline 
?? 0)),
5711     };
5712   },
5713   getPassportCount: () => state.discoveredWorlds.size,
5714   getEarnedStamps: () => [...state.earnedStamps],
5715   focusPassportStamp: (id) => {
5716     state.hubStampLocked = Boolean(id);
5717     return state.hub?.focusPassportStamp?.(id) ?? false;
5718   },

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path 
exhibits/squisher/scene/scene.json -Pattern 'Pendulum Angle|Squish Front' -Context 2,15; Select-String -Path 
player/src/main.js -Pattern 'const dt =|let dt =|const d = Math.min|setCamera:|setEdition:|setXRay:'; "'$a = 
(Get-Content -Raw qa_screenshots/qa_report.json | ConvertFrom-Json).assertions; $a.keyboard_memory_state.fold | 
ConvertTo-Json -Depth 4; $a.PSObject.Properties | Where-Object { $_.Name -match '"'proven"'$|keyboard_memory'"' -and 
"'$_.Value -is [bool] } | Select-Object Name,Value; (Get-ChildItem qa_screenshots/*.png).Count; Get-Command node; 
Test-Path player/node_modules/three' in D:\zippieland
 succeeded in 322ms:

  exhibits\squisher\scene\scene.json:10:    {
  exhibits\squisher\scene\scene.json:11:      "id": "entry",
> exhibits\squisher\scene\scene.json:12:      "label": "Squish Front",
  exhibits\squisher\scene\scene.json:13:      "position": [
  exhibits\squisher\scene\scene.json:14:        0,
  exhibits\squisher\scene\scene.json:15:        2,
  exhibits\squisher\scene\scene.json:16:        11.2
  exhibits\squisher\scene\scene.json:17:      ],
  exhibits\squisher\scene\scene.json:18:      "target": [
  exhibits\squisher\scene\scene.json:19:        0,
  exhibits\squisher\scene\scene.json:20:        1.05,
  exhibits\squisher\scene\scene.json:21:        0
  exhibits\squisher\scene\scene.json:22:      ]
  exhibits\squisher\scene\scene.json:23:    },
  exhibits\squisher\scene\scene.json:24:    {
  exhibits\squisher\scene\scene.json:25:      "id": "oblique",
> exhibits\squisher\scene\scene.json:26:      "label": "Pendulum Angle",
  exhibits\squisher\scene\scene.json:27:      "position": [
  exhibits\squisher\scene\scene.json:28:        6.8,
  exhibits\squisher\scene\scene.json:29:        2.8,
  exhibits\squisher\scene\scene.json:30:        7.2
  exhibits\squisher\scene\scene.json:31:      ],
  exhibits\squisher\scene\scene.json:32:      "target": [
  exhibits\squisher\scene\scene.json:33:        0,
  exhibits\squisher\scene\scene.json:34:        1.4,
  exhibits\squisher\scene\scene.json:35:        0
  exhibits\squisher\scene\scene.json:36:      ]
  exhibits\squisher\scene\scene.json:37:    },
  exhibits\squisher\scene\scene.json:38:    {
  exhibits\squisher\scene\scene.json:39:      "id": "close",
  exhibits\squisher\scene\scene.json:40:      "label": "Impact Zone",
  exhibits\squisher\scene\scene.json:41:      "position": [
player\src\main.js:329:  onSetEdition: (ed) => setEdition(ed, false),
player\src\main.js:5107:  const dt = Math.min(0.05, (now - lastTime) / 1000);
player\src\main.js:5553:  setEdition: (ed, split) => setEdition(ed, split),
player\src\main.js:5558:  setCamera: (pos, target) => {
player\src\main.js:5567:      const d = Math.min(0.1, rem);
player\src\main.js:5642:  setXRay: (v) => setXRay(v),
{
    "phase":  "folding",
    "phaseElapsed":  0.648,
    "recordedCount":  6,
    "recordedNotes":  [
                          {
                              "keyId":  "C4",
                              "pitch":  1,
                              "offset":  0,
                              "col":  0
                          },
                          {
                              "keyId":  "E4",
                              "pitch":  1.26,
                              "offset":  0.3,
                              "col":  1
                          },
                          {
                              "keyId":  "G4",
                              "pitch":  1.498,
                              "offset":  0.8,
                              "col":  2
                          },
                          {
                              "keyId":  "Fs4",
                              "pitch":  1.414,
                              "offset":  1.9442,
                              "col":  3
                          },
                          {
                              "keyId":  "A5",
                              "pitch":  1.682,
                              "offset":  2.2442,
                              "col":  4
                          },
                          {
                              "keyId":  "C5",
                              "pitch":  2,
                              "offset":  2.6442,
                              "col":  5
                          }
                      ],
    "replayedNotes":  [
                          {
                              "keyId":  "C4",
                              "pitch":  1,
                              "offset":  0.1
                          },
                          {
                              "keyId":  "E4",
                              "pitch":  1.26,
                              "offset":  0.3
                          },
                          {
                              "keyId":  "G4",
                              "pitch":  1.498,
                              "offset":  0.9
                          },
                          {
                              "keyId":  "Fs4",
                              "pitch":  1.414,
                              "offset":  1.9944
                          },
                          {
                              "keyId":  "A5",
                              "pitch":  1.682,
                              "offset":  2.2944
                          },
                          {
                              "keyId":  "C5",
                              "pitch":  2,
                              "offset":  2.6944
                          }
                      ],
    "prismCount":  36,
    "uniqueTargetCount":  36,
    "allPrismsInFrustum":  true,
    "activeReplayCol":  -1,
    "memoriesCompleted":  0,
    "geometryCount":  2,
    "origUntouched":  true
}

Name  : scuba_motion_proven
Value : True


Name  : monolith_blink_proven
Value : True


Name  : keyboard_memory_proven
Value : True


Name  : dragon_puppets_proven
Value : True


Name  : car_wind_proven
Value : True


Name  : temple_welcome_proven
Value : True


Name  : squisher_freeze_proven
Value : True


Name  : whale_welcome_proven
Value : True


Name  : whale_looking_glass_proven
Value : True


Name  : gap_wing2_demos_proven
Value : True


Name  : midnight_performance_proven
Value : True


Name  : midnight_encore_proven
Value : True


Name  : gap_archival_fade_proven
Value : True


Name  : gap_high_five_proven
Value : True


Name  : gap_wave_back_proven
Value : True


Name  : hub_maestro_bow_proven
Value : True


Name  : maestro_constellation_proven
Value : True


Name  : curators_duet_proven
Value : True


Name  : portal_orchestra_proven
Value : True


Name  : portal_conductor_proven
Value : True


Name  : living_score_proven
Value : True


Name  : symphony_of_thirty_proven
Value : True


Name  : eternal_encore_proven
Value : True


Name  : hub_passport_alive_proven
Value : True


Name  : hub_homecoming_proven
Value : True


Name  : hub_dream_proven
Value : True


Name  : hub_constellation_proven
Value : True


Name  : hub_curator_wave_proven
Value : True

63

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
                     

True



codex
The four captures and saved report agree on the 37 slices, and the dock clears the limit by about 232 px. I spotted 
one small mismatch in 17c’s selected camera button. I’ll also check disposal and locked hits independently in memory, 
without changing the captures.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path player/src/main.js 
-Pattern 'function clearGroup|function applyViewpoint|function setEdition|const SF_' -Context 0,11; Get-Content 
player/src/sim/vrml-sim.js -TotalCount 16; Get-Content -LiteralPath player/package.json -TotalCount 40; git diff 
--stat -- player/src/main.js tools/qa/capture_screenshots.py; node --check player/src/main.js" in D:\zippieland
 succeeded in 259ms:

> player\src\main.js:358:function clearGroup(g) {
  player\src\main.js:359:  while (g.children.length > 0) g.remove(g.children[0]);
  player\src\main.js:360:}
  player\src\main.js:361:
  player\src\main.js:362:// Single source of truth for Original-mode background & exposure across ALL 13 exhibits!
  player\src\main.js:363:function getOriginalExhibitEnv(exhibitId, bound) {
  player\src\main.js:364:  switch (exhibitId) {
  player\src\main.js:365:    case 'scuba':
  player\src\main.js:366:      return { bgHex: bound?.sceneData?.globals?.skyColorDecoded?.hex || '#00009c', exposure: 
1.0 };
  player\src\main.js:367:    case 'monolith': return { bgHex: '#030510', exposure: 1.05 };
  player\src\main.js:368:    case 'keyboard': return { bgHex: '#141822', exposure: 1.0 };
  player\src\main.js:369:    case 'figures': return { bgHex: '#1e3d1e', exposure: 1.0 };
> player\src\main.js:689:function setEdition(mode, splitActive = false) {
  player\src\main.js:690:  if (state.mode === 'gap') return;
  player\src\main.js:691:
  player\src\main.js:692:  if (state.mode !== 'exhibit' || !state.bound) return;
  player\src\main.js:693:  const t0 = performance.now();
  player\src\main.js:694:  // Synchronous single-frame swap - NEVER resets simulation clocks, sail frames, or audio!
  player\src\main.js:695:  state.timeLensActive = false;
  player\src\main.js:696:  if (state.lookingGlass.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
  player\src\main.js:697:    cancelWhaleLookingGlass();
  player\src\main.js:698:  }
  player\src\main.js:699:  if (state.dragonPuppet.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
  player\src\main.js:700:    cancelDragonPuppets();
> player\src\main.js:754:function applyViewpoint(index) {
  player\src\main.js:755:  const vps =
  player\src\main.js:756:    state.mode === 'gap' && state.gapChamber
  player\src\main.js:757:      ? state.gapChamber.viewpoints || []
  player\src\main.js:758:      : state.bound?.sceneData?.viewpoints || [];
  player\src\main.js:759:  const vp = vps[index];
  player\src\main.js:760:  if (!vp) return;
  player\src\main.js:761:  state.viewpointIndex = index;
  player\src\main.js:762:  state.currentRideActive = false;
  player\src\main.js:763:  camera.position.set(...vp.position);
  player\src\main.js:764:  controls.target.set(...vp.target);
  player\src\main.js:765:  controls.update();
> player\src\main.js:1672:const SF_PIVOT_Y = 4.0;
> player\src\main.js:1673:const SF_ARM_LEN = 4.0;
> player\src\main.js:1674:const SF_COLOR_APPROACH = new THREE.Color('#56e9ff'); // Ice cyan approach
> player\src\main.js:1675:const SF_COLOR_REBOUND = new THREE.Color('#ac91ff');  // Ultraviolet rebound
> player\src\main.js:1676:const SF_COLOR_CENTER = new THREE.Color('#ff70bc');   // Center rose ellipsoid
> player\src\main.js:1677:const SF_COLOR_PEAK = new THREE.Color('#ffe49b');     // Peak champagne compression
  player\src\main.js:1678:
  player\src\main.js:1679:function disposeSquisherFreeze() {
  player\src\main.js:1680:  const sf = state.squisherFreeze;
  player\src\main.js:1681:  if (!sf) return;
  player\src\main.js:1682:  if (sf.root) {
  player\src\main.js:1683:    sf.root.traverse((o) => {
  player\src\main.js:1684:      if (o.material) o.material.dispose?.();
  player\src\main.js:1685:    });
  player\src\main.js:1686:    sf.root.parent?.remove(sf.root);
  player\src\main.js:1687:    sf.root = null;
  player\src\main.js:1688:  }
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
      loop: Boolean(m.loop),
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
warning: in the working copy of 'player/src/main.js', LF will be replaced by CRLF the next time Git touches it
warning: in the working copy of 'tools/qa/capture_screenshots.py', LF will be replaced by CRLF the next time Git 
touches it
 player/src/main.js              | 461 +++++++++++++++++++++++++++++++++++++++-
 tools/qa/capture_screenshots.py | 159 +++++++++++++-
 2 files changed, 612 insertions(+), 8 deletions(-)



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "@'
import {readFileSync} from 'node:fs';
import assert from 'node:assert/strict';
import * as THREE from './player/node_modules/three/build/three.module.js';
import {SquisherSim} from './player/src/sim/vrml-sim.js';
const src=readFileSync('player/src/main.js','utf8').split(/\\r?\\n/);
const part=(a,b)=>src.slice(a-1,b).join('\\n');
const sim=new SquisherSim(JSON.parse(readFileSync('exhibits/squisher/scene/scene.json','utf8')));
const state={mode:'exhibit',exhibitId:'squisher',edition:'enhanced',bound:{enhancedExtrasGroup:new 
THREE.Group(),originalExtrasGroup:new THREE.Group()},squisherSim:sim,...Function('return ({'+part(260,274)+'})')()};
const sf=state.squisherFreeze;
let chimes=[],pulses=0;
const 
f=Function('THREE','state','document','hud','spatialAudio','xrRig',part(1672,2031)+'\\n'+part(4305,4319)+'\\nreturn {bo
ing:triggerSquishBoing,trigger:triggerSquisherFreeze,step:stepSquisherFreeze,sample:_evalSquisherSample}')(THREE,state,
{getElementById:()=>null},{showToast:()=>{}},{playChime:hz=>chimes.push(hz)},{pulseHaptic:()=>pulses++});
const manual=()=>f.trigger({manual:true});
function advance(t){while(t>1e-10){const d=Math.min(t,.05);sim.step(d);f.step();t-=d}}
function idle(){assert.equal(sf.phase,'idle');assert.equal(sf.root,null);assert.equal(sf.echoes.length,0);for(const k 
of ['sharedSphereGeo','sharedContourGeo','sharedStemGeo'])assert.equal(sf[k],null);assert.equal(state.bound.enhancedExt
rasGroup.children.length,0);assert.equal(state.bound.originalExtrasGroup.children.length,0)}
const counts=new Map();
function observe(){const geos=new 
Set();sf.root.traverse(o=>{if(o.geometry)geos.add(o.geometry)});assert.equal(geos.size,3);for(const g of 
geos){counts.set(g,0);g.addEventListener('dispose',()=>counts.set(g,counts.get(g)+1))}}
advance(1);assert.equal(f.boing().hit,'perfect');observe();const 
root=sf.root;assert.equal(f.boing().hit,'locked');assert.equal(sf.root,root);
for(const e of sf.echoes){const sample=f.sample(e.p);const ref=new SquisherSim();for(let 
i=0;i<8;i++)ref.step(e.p/4);for(const [k,ang] of 
[['leftPos',ref.swing1Z],['rightPos',ref.swing2Z]])assert.ok(sample[k].distanceTo(new 
THREE.Vector3(0,-4,0).applyAxisAngle(new THREE.Vector3(0,0,1),ang).add(new 
THREE.Vector3(0,4,0)))<1e-10);assert.ok(sample.scale.distanceTo(new THREE.Vector3(...ref.squishScale))<1e-10)}
assert.equal(sf.echoes.length,37);assert.equal(sf.echoes.filter(e=>e.isPeak).length,1);
assert.equal(sf.targetImpactTime%2,1);advance(sf.targetImpactTime-sim.time+.06);idle();assert.ok(sf.lastConvergencePhas
eError<=.08);assert.equal(pulses,1);
advance(1.6);assert.equal(f.boing().hit,'good');idle();advance(1.55);assert.equal(f.boing().hit,'miss');idle();
advance(2.8);assert.equal(f.boing({suppressFreeze:true}).hit,'perfect');idle();assert.equal(f.boing().hit,'locked');idl
e();
const before=sim.getState(),num=chimes.length;
for(let i=0;i<11;i++){assert.ok(manual());observe();manual();idle()}
for(const [key,value] of Object.entries({edition:'original',splitActive:true,timeLensActive:true,xrayActive:true})){
 const v=state[key];assert.ok(manual());observe();state[key]=value;f.step();idle();assert.equal(manual(),false);idle();
state[key]=v;
}
assert.deepEqual(sim.getState(),before);assert.equal(num,chimes.length);assert.equal(pulses,1);assert.ok([...counts.val
ues()].every(n=>n===1));
const a=JSON.parse(readFileSync('qa_screenshots/qa_report.json','utf8')).assertions;
const {recordedNotes:r,replayedNotes:p}=a.keyboard_memory_state.fold;
const errs=r.slice(1).map((v,i)=>Math.abs((v.offset-r[i].offset)-(p[i+1].offset-p[i].offset)).toFixed(4));
console.log('PASS. Sampled 37 poses, locked active/idle, good/miss, manual toggle, 10 cancels, 4 live exclusions. 
Geometry instances disposed exactly once:',counts.size,'adjacent interval errors (s):',errs);
'@ | node --input-type=module" in D:\zippieland
 succeeded in 177ms:
PASS. Sampled 37 poses, locked active/idle, good/miss, manual toggle, 10 cancels, 4 live exclusions. Geometry 
instances disposed exactly once: 48 adjacent interval errors (s): [ '0.1000', '0.1000', '0.0498', '0.0000', '0.0000' ]

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$src = Get-Content -Encoding UTF8 
-LiteralPath player/src/main.js; foreach ($i in 760..768) { "{0} {1}" -f $i,$src[$i-1] }; foreach ($i in 5558..5569) { 
"{0} {1}" -f $i,$src[$i-1] }' in D:\zippieland
 succeeded in 123ms:
760   if (!vp) return;
761   state.viewpointIndex = index;
762   state.currentRideActive = false;
763   camera.position.set(...vp.position);
764   controls.target.set(...vp.target);
765   controls.update();
766   if (xrRig.inVR) xrRig.setRigPosition(vp.position[0], Math.max(0, vp.position[1] - 1.55), vp.position[2]);
767   hud.setActiveViewpointButton(index);
768 }
5558   setCamera: (pos, target) => {
5559     camera.position.set(...pos);
5560     controls.target.set(...target);
5561     controls.update();
5562   },
5563   triggerMonolith: (id) => state.monolithSim?.trigger(id),
5564   stepSim: (sec) => {
5565     let rem = Math.max(0, sec);
5566     while (rem > 1e-6) {
5567       const d = Math.min(0.1, rem);
5568       rem -= d;
5569       state.simTime += d;

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git diff -U0 -- player/src/main.js | 
Select-String -Pattern '"'^@@|''^-[''^-]'"'; Select-String -Path tools/qa/capture_screenshots.py -Pattern 
'page.reload\\(|ls_reloaded|squisher_orig_emissive_zero' | Select-Object -Last 8; Select-String -Path 
player/src/main.js -Pattern 'setViewpoint|applyViewpoint|viewpointIndex' | Select-Object -Last 12" in D:\zippieland
 succeeded in 200ms:
warning: in the working copy of 'player/src/main.js', LF will be replaced by CRLF the next time Git touches it

@@ -259,0 +260,15 @@ const state = {
@@ -652,0 +668 @@ function setXRay(enabled) {
@@ -694,0 +711,3 @@ function setEdition(mode, splitActive = false) {
@@ -759,0 +779 @@ function clearExhibit() {
@@ -1315 +1335 @@ async function enterExhibit(exhibitId, opts = {}) {
-      label: 'Boing! (Hit Peak)',
@@ -1317,0 +1338,5 @@ async function enterExhibit(exhibitId, opts = {}) {
@@ -1645,0 +1671,362 @@ function stepWhaleWelcome(dt) {
@@ -3918 +4305 @@ function stepOrbRitual(dt, isCharging) {
-function triggerSquishBoing() {
@@ -3922,0 +4310,4 @@ function triggerSquishBoing() {
@@ -4071,0 +4463 @@ function setTimeLens(active) {
@@ -4648,0 +5041,2 @@ window.addEventListener('keydown', (e) => {
@@ -4816,0 +5211 @@ renderer.setAnimationLoop(() => {
@@ -5183 +5578,4 @@ window.__ZIPPIELAND__ = {
-      if (state.squisherSim) state.squisherSim.step(d);
@@ -5259 +5657,56 @@ window.__ZIPPIELAND__ = {
-  attemptSquishBoing: () => triggerSquishBoing(),
tools\qa\capture_screenshots.py:675:            assertions["squisher_orig_emissive_zero"] = bool(len(sq_orig_em) > 0 
and all(e[0] == 0 and e[1] == 0 and e[2] == 0 for e in sq_orig_em))
tools\qa\capture_screenshots.py:1553:            page.reload(wait_until="domcontentloaded")
tools\qa\capture_screenshots.py:1555:            ls_reloaded = page.evaluate("() => 
window.__ZIPPIELAND__.getLivingScoreState()")
tools\qa\capture_screenshots.py:1565:                "reloaded": ls_reloaded,
tools\qa\capture_screenshots.py:1587:                and ls_reloaded and ls_reloaded.get("starCount") == 5
tools\qa\capture_screenshots.py:1592:            # Ensure async Curator GLB finished loading after 01k's page.reload() 
so wave/bow animations trigger deterministically!
tools\qa\capture_screenshots.py:1687:            page.reload(wait_until="domcontentloaded")
tools\qa\capture_screenshots.py:1917:    if not assertions.get("squisher_orig_emissive_zero"):
player\src\main.js:131:  viewpointIndex: 0,
player\src\main.js:335:  onSelectViewpoint: (idx) => applyViewpoint(idx),
player\src\main.js:754:function applyViewpoint(index) {
player\src\main.js:761:  state.viewpointIndex = index;
player\src\main.js:1080:  applyViewpoint(0);
player\src\main.js:1139:          applyViewpoint(4);
player\src\main.js:1361:  applyViewpoint(opts.viewpoint ?? 0);
player\src\main.js:5044:    applyViewpoint(parseInt(k, 10) - 1);
player\src\main.js:5748:  setGapViewpoint: (idx) => applyViewpoint(idx),



codex
# QA Review #37 — Sprint 37 Sign-Off
**1997 Squisher · “The Moment Before Impact”**  
`feat/overnight-webxr-vertical-slice` · 0 Meshy credits

## Visual review

| Capture | Assessment |
|---|---|
| **17 — Baseline** | Clean Perfect Boing preserved. Crisp compression, readable scoring, no intrusive echoes. |
| **17b — Unfolding** | Beautiful bilateral symmetry. Cyan and ultraviolet trajectories separate clearly beneath the 
rose crown. |
| **17c — Marey 37** | Outstanding hero composition. Luminous Fresnel rims, convincing glass transparency and a 
champagne peak suspended above the crimson squish. All 37 silhouettes are distinguishable. |
| **17d — Collapse** | Strong visual convergence. Receding echoes reinforce the imminent impact without obscuring the 
machine. |

## Technical verification

| Check | Result |
|---|---|
| Analytic VRML sampling | ✅ Matches original interpolators and pivot geometry |
| Slice allocation | ✅ 14 left + 14 right + 9 center, 37 unique targets |
| Hero visibility | ✅ All in frustum, 12.68 px minimum center separation |
| 1440 px dock | ✅ 1206.33 px ≤ 1438 px |
| Cycle-locked convergence | ✅ T = 7.0 s, phase error 0.0441 ≤ 0.08 |
| Fresh Perfect-only hook | ✅ Good, miss and locked cannot trigger a freeze |
| Manual G | ✅ Score, combo and lastScoredCycle preserved, silent cancellation |
| Shared geometry disposal | ✅ 3 active → 0 after completion, cancellation and 10-cycle stress |
| §6 Archival Purity | ✅ All four exclusions enforced, `origUntouched: true`, original emissive zero |
| Sprint 36 intervals | ✅ All five pass, maximum error 0.1000 s ≤ 0.14 s |
| Symphony reload fix | ✅ `curatorLoaded` awaited before Y, wave → bow → idle confirmed |
| Regression report | ✅ 63 captures, zero console errors, zero page errors |

Both `squisher_freeze_proven` and `symphony_of_thirty_proven` are **true**.

I also independently exercised the implementation in memory, confirming all 37 analytic samples and exactly-once 
disposal across 48 geometry instances. The browser results come from the saved QA run. No files were changed.

## Verdict — 🟢 GO

**Archival Purity maintains its 10/10 streak for the 13th consecutive review.**

| Category | Score |
|---|---:|
| 17b Unfolding | 9.8/10 |
| 17c Marey 37 Hero | 9.9/10 |
| 17d Collapse | 9.6/10 |
| Craft & Timing | 9.8/10 |
| Archival Purity | 10/10 |
| **Overall Sprint 37** | **9.8/10** |

### Tiny non-blocking polish for Sprint 38
*1997 Stairway — “The Six Doors Remember” · 0 cr*

- Capture 17c through the viewpoint selector so **Pendulum Angle** highlights correctly. The current camera 
coordinates are correct, but the dock still highlights Squish Front.
- Consider slightly brighter trailing rims during collapse to retain more luminous detail against the blue pendulums.
- Add an explicit original-emissive assertion during suspension to strengthen the existing archival regression 
coverage.

**Signed off. Sprint 37 is ready to ship.**
tokens used
47,054
# QA Review #37 — Sprint 37 Sign-Off
**1997 Squisher · “The Moment Before Impact”**  
`feat/overnight-webxr-vertical-slice` · 0 Meshy credits

## Visual review

| Capture | Assessment |
|---|---|
| **17 — Baseline** | Clean Perfect Boing preserved. Crisp compression, readable scoring, no intrusive echoes. |
| **17b — Unfolding** | Beautiful bilateral symmetry. Cyan and ultraviolet trajectories separate clearly beneath the rose crown. |
| **17c — Marey 37** | Outstanding hero composition. Luminous Fresnel rims, convincing glass transparency and a champagne peak suspended above the crimson squish. All 37 silhouettes are distinguishable. |
| **17d — Collapse** | Strong visual convergence. Receding echoes reinforce the imminent impact without obscuring the machine. |

## Technical verification

| Check | Result |
|---|---|
| Analytic VRML sampling | ✅ Matches original interpolators and pivot geometry |
| Slice allocation | ✅ 14 left + 14 right + 9 center, 37 unique targets |
| Hero visibility | ✅ All in frustum, 12.68 px minimum center separation |
| 1440 px dock | ✅ 1206.33 px ≤ 1438 px |
| Cycle-locked convergence | ✅ T = 7.0 s, phase error 0.0441 ≤ 0.08 |
| Fresh Perfect-only hook | ✅ Good, miss and locked cannot trigger a freeze |
| Manual G | ✅ Score, combo and lastScoredCycle preserved, silent cancellation |
| Shared geometry disposal | ✅ 3 active → 0 after completion, cancellation and 10-cycle stress |
| §6 Archival Purity | ✅ All four exclusions enforced, `origUntouched: true`, original emissive zero |
| Sprint 36 intervals | ✅ All five pass, maximum error 0.1000 s ≤ 0.14 s |
| Symphony reload fix | ✅ `curatorLoaded` awaited before Y, wave → bow → idle confirmed |
| Regression report | ✅ 63 captures, zero console errors, zero page errors |

Both `squisher_freeze_proven` and `symphony_of_thirty_proven` are **true**.

I also independently exercised the implementation in memory, confirming all 37 analytic samples and exactly-once disposal across 48 geometry instances. The browser results come from the saved QA run. No files were changed.

## Verdict — 🟢 GO

**Archival Purity maintains its 10/10 streak for the 13th consecutive review.**

| Category | Score |
|---|---:|
| 17b Unfolding | 9.8/10 |
| 17c Marey 37 Hero | 9.9/10 |
| 17d Collapse | 9.6/10 |
| Craft & Timing | 9.8/10 |
| Archival Purity | 10/10 |
| **Overall Sprint 37** | **9.8/10** |

### Tiny non-blocking polish for Sprint 38
*1997 Stairway — “The Six Doors Remember” · 0 cr*

- Capture 17c through the viewpoint selector so **Pendulum Angle** highlights correctly. The current camera coordinates are correct, but the dock still highlights Squish Front.
- Consider slightly brighter trailing rims during collapse to retain more luminous detail against the blue pendulums.
- Add an explicit original-emissive assertion during suspension to strengthen the existing archival regression coverage.

**Signed off. Sprint 37 is ready to ship.**
