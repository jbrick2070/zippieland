codex : OpenAI Codex v0.180.0-alpha.5.1
At line:22 char:11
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
session id: 01a2bc22-f044-7e73-aceb-c6cc72157fc2
--------
user
You are Codex Astra performing read-only QA Review #34 Sign-Off for Zippieland Sprint 34 (1994 Car Ride: "The Wind 
Remembers", 0 Meshy credits) on branch feat/overnight-webxr-vertical-slice in d:\zippieland.

Please inspect directly:
1. qa_screenshots/09b_car_wind_airplane.png (the reframed true 3/4 driver-side profile shot using CAR.WLD#2 frame's 
real local axes: -X forward, +Z driver side, +Y up)
2. player/src/main.js around carWind (lines 1585-1940 and getCarWindState around lines 4520-4570)
3. tools/qa/capture_screenshots.py around 09b_car_wind_airplane.png and dragon_puppets_proven catching check
4. qa_screenshots/qa_report.json (car_wind_state, car_wind_proven, dragon_puppets_state, console_errors, page_errors)

Note: the 4 Astra #33 polish items were also applied in this sprint (loadPassport strict === 30 without .slice(0,30), 
heroCatchStart/heroLastPos smooth firefly handoff, effective fireflyCount, explicit catching QA check).

Check specifically:
- Visual quality, readability, framing, and charm of 09b_car_wind_airplane.png (full cobalt roadster nose-to-tail, 
sweeping cyan polygonal wind ribbon alongside door, forward-pointing origami paper airplane flying cleanly above 
cockpit, THE WIND REMEMBERS banner, 1440 px bottom dock / Enter VR unclipped)
- Axis correctness (-X forward, +Z driver side, rotateY(-PI/2) nose alignment), eased landing pitch/roll, full GPU 
disposal in disposeCarWind(), Original mode rejection & origUntouched === true (§6 Archival Purity streak: 10/10)
- QA assertions (planeInFrustum, car_vr_right_px <= 1438, catching assertion, 0 console/page errors)

Deliver a concise markdown QA report ending with:
- Verdict: GO or HOLD
- Scores (out of 10): 09b Visual & Framing, Craft & Motion, Archival Purity, Overall Sprint 34
- Any tiny non-blocking follow-up polish items to fold into Milestone Sprint 35 (1997 Monolith: "The Monolith Blinks", 
0 cr)

codex
I’ll check the saved screenshot, implementation, and QA report against your sign-off criteria, keeping the workspace 
read-only.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Get-Location
git --no-optional-locks branch --show-current
git --no-optional-locks log -1 --oneline
Get-Item qa_screenshots/09b_car_wind_airplane.png,player/src/main.js,tools/qa/capture_screenshots.py,qa_screenshots/qa_
report.json | Select-Object FullName,Length,LastWriteTime
rg -n 'carWind|CarWind|heroCatchStart|heroLastPos|fireflyCount|loadPassport' player/src/main.js
rg -n 'car_wind|car_vr_right_px|dragon_puppets|catching|console_errors|page_errors' tools/qa/capture_screenshots.py" 
in D:\zippieland
 exited 1 in 302ms:

feat/overnight-webxr-vertical-slice
b204345 Sprint 33: The Dragon's Shadow Puppets (1995 Figures puppet theatre, 52 PNGs & 10/10 purity)
Path         
----         
D:\zippieland

FullName      : D:\zippieland\qa_screenshots\09b_car_wind_airplane.png
Length        : 265769
LastWriteTime : 12/28/2026 2:09:07 AM


FullName      : D:\zippieland\player\src\main.js
Length        : 182412
LastWriteTime : 12/28/2026 2:08:01 AM


FullName      : D:\zippieland\tools\qa\capture_screenshots.py
Length        : 107331
LastWriteTime : 12/28/2026 2:08:01 AM


FullName      : D:\zippieland\qa_screenshots\qa_report.json
Length        : 40063
LastWriteTime : 12/28/2026 2:12:06 AM

rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:6 char:1
+ rg -n 'carWind|CarWind|heroCatchStart|heroLastPos|fireflyCount|loadPa ...
+ ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 
rg : The term 'rg' is not recognized as the name of a cmdlet, function, script file, or operable program. Check the 
spelling of the name, or if a path was included, verify that the path is correct and try again.
At line:7 char:1
+ rg -n 'car_wind|car_vr_right_px|dragon_puppets|catching|console_error ...
+ ~~
    + CategoryInfo          : ObjectNotFound: (rg:String) [], CommandNotFoundException
    + FullyQualifiedErrorId : CommandNotFoundException
 



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git --no-optional-locks status --short -- 
player/src/main.js tools/qa/capture_screenshots.py qa_screenshots/09b_car_wind_airplane.png 
qa_screenshots/qa_report.json
Select-String -Path player/src/main.js -Pattern 'carWind|CarWind|heroCatchStart|heroLastPos|fireflyCount|loadPassport' 
| ForEach-Object {\""'$($_.LineNumber) $($_.Line)"}
Select-String -Path tools/qa/capture_screenshots.py -Pattern 
'"'car_wind|car_vr_right_px|dragon_puppets|catching|console_errors|page_errors' | ForEach-Object {\""'$($_.LineNumber) 
$($_.Line)"}
Select-String -Path qa_screenshots/qa_report.json -Pattern 
'"'car_wind|car_vr_right_px|dragon_puppets|catching|console_errors|page_errors|purity|origUntouched|09b' | 
ForEach-Object {\""'$($_.LineNumber) $($_.Line)"}' in D:\zippieland
 succeeded in 203ms:
 M player/src/main.js
 M qa_screenshots/qa_report.json
 M tools/qa/capture_screenshots.py
?? qa_screenshots/09b_car_wind_airplane.png
57 function loadPassport() {
114 const initialPassport = loadPassport();
202     heroCatchStart: new THREE.Vector3(),
203     heroLastPos: new THREE.Vector3(),
205   carWind: {
649   if (state.carWind.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
650     cancelCarWind();
713   disposeCarWind();
1104         onClick: () => triggerCarWind(),
1106       initCarWindFx(bound);
1586 function disposeCarWind() {
1587   const cw = state.carWind;
1697 function initCarWindFx(bound) {
1698   disposeCarWind();
1699   const cw = state.carWind;
1703   rg.name = 'CarWindRibbonGroup';
1775 function cancelCarWind() {
1776   const cw = state.carWind;
1794 function triggerCarWind() {
1796   const cw = state.carWind;
1798     cancelCarWind();
1826 function stepCarWind(dt) {
1827   const cw = state.carWind;
1830     cancelCarWind();
1928     cancelCarWind();
2211       dp.heroCatchStart.copy(dp.heroLastPos); // Astra #33 polish: seamless catch trajectory!
2284           dp.heroLastPos.copy(ff.mesh.position);
2287           ff.mesh.position.lerpVectors(dp.heroCatchStart, _dpHandPos, cu);
3714     triggerCarWind();
3958       stepCarWind(dt);
4249       if (state.exhibitId === 'car') stepCarWind(d);
4522       fireflyCount: dp.fireflyGroup?.visible ? dp.fireflies.filter((f) => f.mesh.visible).length : 0,
4531   triggerCarWind: () => triggerCarWind(),
4532   cancelCarWind: () => cancelCarWind(),
4533   getCarWindState: () => {
4534     const cw = state.carWind;
83     console_errors: list[str] = []
84     page_errors: list[str] = []
108                 lambda msg: console_errors.append(msg.text) if msg.type == "error" else None,
110             page.on("pageerror", lambda err: page_errors.append(str(err)))
237             page.screenshot(path=str(OUT_DIR / "08b_figures_dragon_puppets.png"))
238             print("Captured 08b_figures_dragon_puppets.png")
241             assertions["dragon_puppets_state"] = {
245                 "catching": dp_catch,
249             assertions["dragon_puppets_proven"] = bool(
253                 and dp_catch and dp_catch.get("phase") == "catching" and dp_catch.get("heroHaloVisible") is True
295             page.screenshot(path=str(OUT_DIR / "09b_car_wind_airplane.png"))
296             print("Captured 09b_car_wind_airplane.png")
301             assertions["car_wind_state"] = {
307                 "car_vr_right_px": car_vr_right,
309             assertions["car_wind_proven"] = bool(
1477         "console_errors": console_errors,
1478         "page_errors": page_errors,
1487     if console_errors:
1488         print(f"FAIL: {len(console_errors)} console error(s)")
1490     if page_errors:
1491         print(f"FAIL: {len(page_errors)} page error(s)")
1633     if not assertions.get("dragon_puppets_proven"):
1634         print(f"FAIL: Sprint 33 Dragon Shadow Puppets failed: {assertions.get('dragon_puppets_state')}")
1636     if not assertions.get("car_wind_proven"):
1637         print(f"FAIL: Sprint 34 Car Wind Remembers failed: {assertions.get('car_wind_state')}")
2   "console_errors": [],
3   "page_errors": [],
28     "dragon_puppets_state": {
40         "origUntouched": true,
53         "origUntouched": true,
56       "catching": {
57         "phase": "catching",
66         "origUntouched": true,
79         "origUntouched": true,
92         "origUntouched": true,
96     "dragon_puppets_proven": true,
97     "car_wind_state": {
132         "origUntouched": true
167         "origUntouched": true
202         "origUntouched": true
237         "origUntouched": true
239       "car_vr_right_px": 1239.0859375
241     "car_wind_proven": true,
419         "origUntouched": true
434         "origUntouched": true
449         "origUntouched": true
464         "origUntouched": true
479         "origUntouched": true
494         "origUntouched": true

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$lines = Get-Content -Encoding UTF8 
-LiteralPath player/src/main.js
57..88 | ForEach-Object { "{0}: {1}" -f $_,$lines[$_-1] }
205..229 | ForEach-Object { "{0}: {1}" -f $_,$lines[$_-1] }
1585..1940 | ForEach-Object { "{0}: {1}" -f $_,$lines[$_-1] }
4510..4582 | ForEach-Object { "{0}: {1}" -f $_,$lines[$_-1] }' in D:\zippieland
 succeeded in 189ms:
57: function loadPassport() {
58:   let discovered = new Set();
59:   let stamps = new Set();
60:   let maestroSong = [];
61:   let livingScore = [];
62:   let eternalEncore = [];
63:   try {
64:     const rawP = localStorage.getItem('zippieland_passport');
65:     if (rawP) {
66:       const arr = JSON.parse(rawP);
67:       if (Array.isArray(arr)) discovered = new Set(arr.filter((x) => typeof x === 'string'));
68:     }
69:     const rawS = localStorage.getItem('zippieland_stamps');
70:     if (rawS) {
71:       const arr = JSON.parse(rawS);
72:       if (Array.isArray(arr)) stamps = new Set(arr.filter((x) => typeof x === 'string'));
73:     }
74:     const rawM = localStorage.getItem('zippieland_maestro_song');
75:     if (rawM) {
76:       const arr = JSON.parse(rawM);
77:       if (Array.isArray(arr)) {
78:         maestroSong = arr
79:           .filter((n) => n && typeof n.key === 'string' && Number.isFinite(Number(n.t)))
80:           .slice(0, 32);
81:       }
82:     }
83:     const rawL = localStorage.getItem('zippieland_living_score');
84:     if (rawL) {
85:       const arr = JSON.parse(rawL);
86:       if (Array.isArray(arr)) {
87:         livingScore = arr
88:           .filter((n) => n && typeof n.id === 'string' && Number.isFinite(Number(n.t)))
205:   carWind: {
206:     phase: 'idle', // 'idle' | 'sculpting' | 'racing' | 'landing'
207:     elapsed: 0,
208:     ribbonGroup: null,
209:     ribbonMesh: null,
210:     ribbonMat: null,
211:     planeGroup: null,
212:     planeSpark: null,
213:     banner: null,
214:     bannerMat: null,
215:     bannerOpacity: 0,
216:     flightsCompleted: 0,
217:     planeVisible: false,
218:     ribbonVisible: false,
219:     raceChimeFired: false,
220:     landChimeFired: false,
221:     origExtrasBaseline: 0,
222:   },
223:   templeWelcome: {
224:     knowsVisitor: false,
225:     fired: false,
226:     active: false,
227:     entryDelay: 0,
228:     elapsed: 0,
229:     columns: [],
1585: // Sprint 34: "The Wind Remembers" - 1994 Car Ride polygonal wind ribbon & origami paper airplane! (Enhanced 
only, 0 cr!)
1586: function disposeCarWind() {
1587:   const cw = state.carWind;
1588:   if (!cw) return;
1589:   for (const g of [cw.ribbonGroup, cw.planeGroup]) {
1590:     if (!g) continue;
1591:     g.traverse((o) => {
1592:       if (o.geometry) o.geometry.dispose();
1593:       if (o.material) {
1594:         o.material.map?.dispose?.();
1595:         o.material.dispose?.();
1596:       }
1597:     });
1598:     g.parent?.remove(g);
1599:   }
1600:   if (cw.banner) {
1601:     cw.banner.geometry?.dispose();
1602:     cw.bannerMat?.map?.dispose?.();
1603:     cw.bannerMat?.dispose();
1604:     cw.banner.parent?.remove(cw.banner);
1605:   }
1606:   cw.ribbonGroup = null;
1607:   cw.ribbonMesh = null;
1608:   cw.ribbonMat = null;
1609:   cw.planeGroup = null;
1610:   cw.planeSpark = null;
1611:   cw.banner = null;
1612:   cw.bannerMat = null;
1613:   cw.phase = 'idle';
1614:   cw.elapsed = 0;
1615:   cw.bannerOpacity = 0;
1616:   cw.planeVisible = false;
1617:   cw.ribbonVisible = false;
1618:   cw.raceChimeFired = false;
1619:   cw.landChimeFired = false;
1620:   const btn = document.getElementById('btn-car-wind');
1621:   if (btn) btn.classList.remove('active');
1622: }
1623: 
1624: function getCarFrameNode() {
1625:   if (!state.bound || state.exhibitId !== 'car') return null;
1626:   const frameP = state.bound.sceneData.placements.find((p) => p.alias === 'frame');
1627:   return frameP ? state.bound.enhNodes.get(frameP.id) : null;
1628: }
1629: 
1630: function buildOrigamiPlaneGroup() {
1631:   const g = new THREE.Group();
1632:   g.name = 'OrigamiPaperAirplane';
1633:   // Crisp faceted low-poly paper airplane aligned along +Z forward (honoring 1994 REND386!)
1634:   const wingVerts = new Float32Array([
1635:     // Left wing (nose -> left wingtip -> back center)
1636:     0, 0.04, 0.78,  -0.58, 0.14, -0.46,  -0.06, 0.02, -0.44,
1637:     // Right wing
1638:     0, 0.04, 0.78,   0.06, 0.02, -0.44,   0.58, 0.14, -0.46,
1639:     // Left keel fold
1640:     0, 0.04, 0.78,  -0.06, 0.02, -0.44,   0, -0.22, -0.38,
1641:     // Right keel fold
1642:     0, 0.04, 0.78,   0, -0.22, -0.38,     0.06, 0.02, -0.44,
1643:   ]);
1644:   const wGeo = new THREE.BufferGeometry();
1645:   wGeo.setAttribute('position', new THREE.BufferAttribute(wingVerts, 3));
1646:   wGeo.computeVertexNormals();
1647:   const wMat = new THREE.MeshStandardMaterial({
1648:     color: '#f8fafc',
1649:     emissive: '#38e8ff',
1650:     emissiveIntensity: 0.24,
1651:     roughness: 0.42,
1652:     metalness: 0.08,
1653:     flatShading: true,
1654:     side: THREE.DoubleSide,
1655:   });
1656:   const body = new THREE.Mesh(wGeo, wMat);
1657:   g.add(body);
1658: 
1659:   // Cyan crease accent stripe down centerline & wing edges for sky contrast
1660:   const keelEdges = new THREE.LineSegments(
1661:     new THREE.BufferGeometry().setFromPoints([
1662:       new THREE.Vector3(0, 0.06, 0.80), new THREE.Vector3(0, -0.22, -0.38),
1663:       new THREE.Vector3(0, 0.04, 0.78), new THREE.Vector3(-0.58, 0.14, -0.46),
1664:       new THREE.Vector3(0, 0.04, 0.78), new THREE.Vector3(0.58, 0.14, -0.46),
1665:       new THREE.Vector3(-0.58, 0.14, -0.46), new THREE.Vector3(0.58, 0.14, -0.46),
1666:     ]),
1667:     new THREE.LineBasicMaterial({ color: '#00d9ff' })
1668:   );
1669:   g.add(keelEdges);
1670: 
1671:   // Soft gold spark at tail
1672:   const sc = document.createElement('canvas');
1673:   sc.width = sc.height = 48;
1674:   const sctx = sc.getContext('2d');
1675:   const sg = sctx.createRadialGradient(24, 24, 1, 24, 24, 22);
1676:   sg.addColorStop(0.0, 'rgba(255,244,185,1.0)');
1677:   sg.addColorStop(0.45, 'rgba(94,246,255,0.68)');
1678:   sg.addColorStop(1.0, 'rgba(0,0,0,0)');
1679:   sctx.fillStyle = sg;
1680:   sctx.fillRect(0, 0, 48, 48);
1681:   const spark = new THREE.Sprite(
1682:     new THREE.SpriteMaterial({
1683:       map: new THREE.CanvasTexture(sc),
1684:       transparent: true,
1685:       opacity: 0.9,
1686:       depthWrite: false,
1687:       blending: THREE.AdditiveBlending,
1688:     })
1689:   );
1690:   spark.position.set(0, 0.02, -0.52);
1691:   spark.scale.set(0.65, 0.65, 1);
1692:   g.add(spark);
1693:   g.scale.setScalar(1.85);
1694:   return { group: g, spark };
1695: }
1696: 
1697: function initCarWindFx(bound) {
1698:   disposeCarWind();
1699:   const cw = state.carWind;
1700:   cw.origExtrasBaseline = bound.originalExtrasGroup?.children?.length ?? 0;
1701: 
1702:   const rg = new THREE.Group();
1703:   rg.name = 'CarWindRibbonGroup';
1704:   rg.visible = false;
1705:   bound.enhancedExtrasGroup.add(rg);
1706:   cw.ribbonGroup = rg;
1707: 
1708:   // Build looping sculptural polygonal wind ribbon alongside the 1994 roadster's driver side!
1709:   // Verified CAR.WLD frame local axes: -X = forward (front_axle -2.5, rear_axle +11.6), +Z = driver side 
(+2.9), +Y = up.
1710:   const pts = [];
1711:   for (let i = 0; i <= 28; i++) {
1712:     const u = i / 28;
1713:     const x = 13.5 - u * 20.5;
1714:     const loopA = u * Math.PI * 2.0;
1715:     const z = 5.4 + Math.sin(loopA) * 1.1;
1716:     const y = 2.8 + Math.cos(loopA * 1.5) * 0.75 + u * 1.3;
1717:     pts.push(new THREE.Vector3(x, y, z));
1718:   }
1719:   const curve = new THREE.CatmullRomCurve3(pts);
1720:   const rGeo = new THREE.TubeGeometry(curve, 56, 0.24, 6, false);
1721:   const rMat = new THREE.MeshBasicMaterial({
1722:     color: '#2cf0ff',
1723:     transparent: true,
1724:     opacity: 0,
1725:     blending: THREE.NormalBlending,
1726:     depthWrite: false,
1727:     toneMapped: false,
1728:   });
1729:   const rMesh = new THREE.Mesh(rGeo, rMat);
1730:   rg.add(rMesh);
1731:   cw.ribbonMesh = rMesh;
1732:   cw.ribbonMat = rMat;
1733: 
1734:   const { group: pg, spark } = buildOrigamiPlaneGroup();
1735:   pg.visible = false;
1736:   bound.enhancedExtrasGroup.add(pg);
1737:   cw.planeGroup = pg;
1738:   cw.planeSpark = spark;
1739: 
1740:   const bc = document.createElement('canvas');
1741:   bc.width = 1024;
1742:   bc.height = 196;
1743:   const bctx = bc.getContext('2d');
1744:   bctx.fillStyle = 'rgba(8, 22, 42, 0.88)';
1745:   bctx.fillRect(14, 14, 996, 168);
1746:   bctx.strokeStyle = '#5ef6ff';
1747:   bctx.lineWidth = 5;
1748:   bctx.strokeRect(16, 16, 992, 164);
1749:   bctx.textAlign = 'center';
1750:   bctx.textBaseline = 'middle';
1751:   bctx.fillStyle = '#7cf7ff';
1752:   bctx.font = 'bold 50px system-ui, sans-serif';
1753:   bctx.fillText('THE WIND REMEMBERS', 512, 74);
1754:   bctx.fillStyle = '#eef8ff';
1755:   bctx.font = 'bold 26px system-ui, sans-serif';
1756:   bctx.fillText('1994 � PAPER AIRPLANE FOLDED FROM MOTION', 512, 134);
1757:   const bTex = new THREE.CanvasTexture(bc);
1758:   bTex.colorSpace = THREE.SRGBColorSpace;
1759:   bTex.anisotropy = 8;
1760:   const bannerMat = new THREE.MeshBasicMaterial({
1761:     map: bTex,
1762:     transparent: true,
1763:     opacity: 0,
1764:     depthWrite: false,
1765:     side: THREE.DoubleSide,
1766:     toneMapped: false,
1767:   });
1768:   const banner = new THREE.Mesh(new THREE.PlaneGeometry(8.5, 1.62), bannerMat);
1769:   banner.visible = false;
1770:   bound.enhancedExtrasGroup.add(banner);
1771:   cw.banner = banner;
1772:   cw.bannerMat = bannerMat;
1773: }
1774: 
1775: function cancelCarWind() {
1776:   const cw = state.carWind;
1777:   if (!cw || cw.phase === 'idle') return false;
1778:   cw.phase = 'idle';
1779:   cw.elapsed = 0;
1780:   cw.bannerOpacity = 0;
1781:   cw.planeVisible = false;
1782:   cw.ribbonVisible = false;
1783:   cw.raceChimeFired = false;
1784:   cw.landChimeFired = false;
1785:   if (cw.ribbonGroup) cw.ribbonGroup.visible = false;
1786:   if (cw.planeGroup) cw.planeGroup.visible = false;
1787:   if (cw.banner) cw.banner.visible = false;
1788:   if (cw.bannerMat) cw.bannerMat.opacity = 0;
1789:   const btn = document.getElementById('btn-car-wind');
1790:   if (btn) btn.classList.remove('active');
1791:   return true;
1792: }
1793: 
1794: function triggerCarWind() {
1795:   if (state.mode !== 'exhibit' || state.exhibitId !== 'car' || state.edition !== 'enhanced' || 
state.splitActive) return false;
1796:   const cw = state.carWind;
1797:   if (cw.phase !== 'idle') {
1798:     cancelCarWind();
1799:     return false;
1800:   }
1801:   cw.phase = 'sculpting';
1802:   cw.elapsed = 0;
1803:   cw.bannerOpacity = 0;
1804:   cw.planeVisible = false;
1805:   cw.ribbonVisible = true;
1806:   cw.raceChimeFired = false;
1807:   cw.landChimeFired = false;
1808:   if (cw.ribbonGroup) cw.ribbonGroup.visible = true;
1809:   const btn = document.getElementById('btn-car-wind');
1810:   if (btn) btn.classList.add('active');
1811:   spatialAudio.playChime(329.63, [0, 2.2, 0], 0.28);
1812:   setTimeout(() => spatialAudio.playChime(493.88, [0, 2.2, 0], 0.22), 110);
1813:   xrRig.pulseHaptic?.('both', 0.22, 40);
1814:   hud.showToast('Sculpting the wind outside the 1994 roadster! (G to cancel)', 3200);
1815:   return true;
1816: }
1817: 
1818: const _cwPos = new THREE.Vector3();
1819: const _cwQuat = new THREE.Quaternion();
1820: const _cwCamPos = new THREE.Vector3();
1821: const _cwLocalOff = new THREE.Vector3();
1822: const _cwForward = new THREE.Vector3();
1823: const _cwSide = new THREE.Vector3();
1824: const _cwCenter = new THREE.Vector3();
1825: 
1826: function stepCarWind(dt) {
1827:   const cw = state.carWind;
1828:   if (!cw || cw.phase === 'idle') return;
1829:   if (state.mode !== 'exhibit' || state.exhibitId !== 'car' || state.edition !== 'enhanced' || 
state.splitActive) {
1830:     cancelCarWind();
1831:     return;
1832:   }
1833:   const safeDt = Math.min(0.1, Math.max(0, dt));
1834:   cw.elapsed += safeDt;
1835:   const t = cw.elapsed;
1836: 
1837:   const frame = getCarFrameNode();
1838:   _cwPos.set(0, 0, 0);
1839:   _cwQuat.identity();
1840:   if (frame) {
1841:     frame.updateMatrixWorld(true);
1842:     frame.getWorldPosition(_cwPos);
1843:     frame.getWorldQuaternion(_cwQuat);
1844:   }
1845: 
1846:   if (cw.ribbonGroup) {
1847:     cw.ribbonGroup.position.copy(_cwPos);
1848:     cw.ribbonGroup.quaternion.copy(_cwQuat);
1849:   }
1850: 
1851:   if (t < 2.4) {
1852:     cw.phase = 'sculpting';
1853:     const u = t / 2.4;
1854:     cw.ribbonVisible = true;
1855:     cw.planeVisible = false;
1856:     if (cw.ribbonGroup) cw.ribbonGroup.visible = true;
1857:     if (cw.ribbonMat) cw.ribbonMat.opacity = Math.sin(u * Math.PI * 0.5) * 0.78;
1858:     if (cw.planeGroup) cw.planeGroup.visible = false;
1859:   } else if (t < 5.6) {
1860:     if (cw.phase !== 'racing') {
1861:       cw.phase = 'racing';
1862:       if (!cw.raceChimeFired) {
1863:         cw.raceChimeFired = true;
1864:         spatialAudio.playChime(587.33, [_cwPos.x, _cwPos.y + 2.4, _cwPos.z], 0.30);
1865:         setTimeout(() => spatialAudio.playChime(783.99, [_cwPos.x, _cwPos.y + 2.4, _cwPos.z], 0.24), 100);
1866:         xrRig.pulseHaptic?.('both', 0.30, 50);
1867:         hud.showToast('Paper airplane folded - racing alongside the 1994 roadster!', 2800);
1868:       }
1869:     }
1870:     const u = (t - 2.4) / 3.2;
1871:     cw.ribbonVisible = true;
1872:     cw.planeVisible = true;
1873:     if (cw.ribbonGroup) cw.ribbonGroup.visible = true;
1874:     if (cw.ribbonMat) cw.ribbonMat.opacity = 0.65 * (1.0 - u * 0.45);
1875:     if (cw.planeGroup) {
1876:       cw.planeGroup.visible = true;
1877:       // Local roadster axes: -X forward, +Z driver side (outside z=+2.9 body), +Y up.
1878:       _cwLocalOff.set(
1879:         10.5 - u * 16.0,
1880:         5.65 + Math.sin(u * Math.PI * 3.0) * 0.45,
1881:         5.9 + Math.sin(u * Math.PI * 2.0) * 0.65
1882:       );
1883:       _cwLocalOff.applyQuaternion(_cwQuat);
1884:       cw.planeGroup.position.copy(_cwPos).add(_cwLocalOff);
1885:       cw.planeGroup.quaternion.copy(_cwQuat);
1886:       // Orient plane local +Z nose along car forward (-X), then apply local bank & pitch.
1887:       cw.planeGroup.rotateY(-Math.PI * 0.5);
1888:       cw.planeGroup.rotateZ(Math.sin(u * Math.PI * 2.0) * 0.24);
1889:       cw.planeGroup.rotateX(-0.08 + Math.cos(u * Math.PI * 3.0) * 0.08);
1890:       cw.planeGroup.scale.setScalar(2.15);
1891:     }
1892:   } else if (t < 8.2) {
1893:     if (cw.phase !== 'landing') {
1894:       cw.phase = 'landing';
1895:       if (!cw.landChimeFired) {
1896:         cw.landChimeFired = true;
1897:         spatialAudio.playChime(440.0, [_cwPos.x, _cwPos.y + 1.5, _cwPos.z], 0.26);
1898:         setTimeout(() => spatialAudio.playChime(523.25, [_cwPos.x, _cwPos.y + 1.5, _cwPos.z], 0.22), 140);
1899:         xrRig.pulseHaptic?.('both', 0.20, 35);
1900:         hud.showToast('The paper airplane lands gently on the dashboard.', 2400);
1901:       }
1902:     }
1903:     const u = Math.min(1, (t - 5.6) / 2.6);
1904:     const e = u * u * (3 - 2 * u);
1905:     cw.ribbonVisible = u < 0.7;
1906:     cw.planeVisible = true;
1907:     if (cw.ribbonGroup) cw.ribbonGroup.visible = cw.ribbonVisible;
1908:     if (cw.ribbonMat) cw.ribbonMat.opacity = Math.max(0, 0.35 * (1 - u / 0.7));
1909:     if (cw.planeGroup) {
1910:       cw.planeGroup.visible = true;
1911:       // Swoop gently from driver-side racing corridor (-5.5, 4.65, +5.9) onto dashboard (0.6, 3.85, +0.8).
1912:       _cwLocalOff.set(
1913:         THREE.MathUtils.lerp(-5.5, 0.6, e),
1914:         THREE.MathUtils.lerp(5.65, 3.85, e) + Math.sin(u * Math.PI) * 0.9,
1915:         THREE.MathUtils.lerp(5.9, 0.8, e)
1916:       );
1917:       _cwLocalOff.applyQuaternion(_cwQuat);
1918:       cw.planeGroup.position.copy(_cwPos).add(_cwLocalOff);
1919:       cw.planeGroup.quaternion.copy(_cwQuat);
1920:       cw.planeGroup.rotateY(-Math.PI * 0.5);
1921:       // Astra #34 polish: ease pitch & roll smoothly into dashboard landing!
1922:       cw.planeGroup.rotateZ(THREE.MathUtils.lerp(0.18, 0.0, e));
1923:       cw.planeGroup.rotateX(THREE.MathUtils.lerp(-0.08, 0.0, e));
1924:       cw.planeGroup.scale.setScalar(THREE.MathUtils.lerp(2.15, 0.85, e));
1925:     }
1926:   } else {
1927:     cw.flightsCompleted += 1;
1928:     cancelCarWind();
1929:     hud.showToast('The Wind Remembers - press G to fold another airplane!', 2800);
1930:     return;
1931:   }
1932: 
1933:   if (cw.banner && cw.bannerMat) {
1934:     let bAlpha = 0;
1935:     if (t >= 2.2 && t < 2.8) bAlpha = (t - 2.2) / 0.6;
1936:     else if (t >= 2.8 && t < 7.2) bAlpha = 1.0;
1937:     else if (t >= 7.2 && t < 8.2) bAlpha = Math.max(0, 1.0 - (t - 7.2) / 1.0);
1938:     cw.bannerOpacity = Number(bAlpha.toFixed(4));
1939:     cw.bannerMat.opacity = bAlpha;
1940:     cw.banner.visible = bAlpha > 0.01;
4510:   triggerDragonPuppets: () => triggerDragonPuppets(),
4511:   cancelDragonPuppets: () => cancelDragonPuppets(),
4512:   getDragonPuppetState: () => {
4513:     const dp = state.dragonPuppet;
4514:     const dLw1 = getFiguresNode('dgn.lw1');
4515:     return {
4516:       phase: dp.phase,
4517:       elapsed: Number(dp.elapsed.toFixed(3)),
4518:       wingAngleRad: Number(dp.wingAngleRad.toFixed(4)),
4519:       liftM: Number(dp.liftM.toFixed(4)),
4520:       firefliesVisible: Boolean(dp.fireflyGroup?.visible),
4521:       // Astra #33 polish: count effective visibility (0 when parent group is hidden!)
4522:       fireflyCount: dp.fireflyGroup?.visible ? dp.fireflies.filter((f) => f.mesh.visible).length : 0,
4523:       heroHaloVisible: Boolean(dp.heroHalo?.visible),
4524:       bannerOpacity: dp.bannerOpacity,
4525:       puppetsCompleted: dp.puppetsCompleted,
4526:       origUntouched: Boolean((state.bound?.originalExtrasGroup?.children?.length ?? 0) === 
(dp.origExtrasBaseline ?? 0)),
4527:       hasWingBone: Boolean(dLw1),
4528:     };
4529:   },
4530:   startCarIgnition: () => startCarIgnition(),
4531:   triggerCarWind: () => triggerCarWind(),
4532:   cancelCarWind: () => cancelCarWind(),
4533:   getCarWindState: () => {
4534:     const cw = state.carWind;
4535:     const frame = getCarFrameNode();
4536:     const fp = new THREE.Vector3();
4537:     _cwQuat.identity();
4538:     if (frame) {
4539:       frame.updateMatrixWorld(true);
4540:       frame.getWorldPosition(fp);
4541:       frame.getWorldQuaternion(_cwQuat);
4542:     }
4543:     _cwForward.set(-1, 0, 0).applyQuaternion(_cwQuat).normalize();
4544:     _cwSide.set(0, 0, 1).applyQuaternion(_cwQuat).normalize();
4545:     _cwCenter.set(4.5, 2.5, 0).applyQuaternion(_cwQuat).add(fp);
4546:     let planeInFrustum = false;
4547:     if (cw.planeGroup && cw.planeGroup.visible) {
4548:       camera.updateMatrixWorld(true);
4549:       const pm = new THREE.Matrix4().multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse);
4550:       const fr = new THREE.Frustum().setFromProjectionMatrix(pm);
4551:       planeInFrustum = fr.containsPoint(cw.planeGroup.position);
4552:     }
4553:     return {
4554:       phase: cw.phase,
4555:       elapsed: Number(cw.elapsed.toFixed(3)),
4556:       ribbonVisible: cw.ribbonVisible,
4557:       planeVisible: cw.planeVisible,
4558:       planeInFrustum,
4559:       carPos: [Number(fp.x.toFixed(3)), Number(fp.y.toFixed(3)), Number(fp.z.toFixed(3))],
4560:       carCenter: [Number(_cwCenter.x.toFixed(3)), Number(_cwCenter.y.toFixed(3)), 
Number(_cwCenter.z.toFixed(3))],
4561:       carForward: [Number(_cwForward.x.toFixed(4)), Number(_cwForward.y.toFixed(4)), 
Number(_cwForward.z.toFixed(4))],
4562:       carSide: [Number(_cwSide.x.toFixed(4)), Number(_cwSide.y.toFixed(4)), Number(_cwSide.z.toFixed(4))],
4563:       planePos: cw.planeGroup ? cw.planeGroup.position.toArray().map((v) => Number(v.toFixed(3))) : [0, 0, 0],
4564:       bannerOpacity: cw.bannerOpacity,
4565:       flightsCompleted: cw.flightsCompleted,
4566:       origUntouched: Boolean((state.bound?.originalExtrasGroup?.children?.length ?? 0) === 
(cw.origExtrasBaseline ?? 0)),
4567:     };
4568:   },
4569: };
4570: 
4571: // Boot!
4572: async function boot() {
4573:   const catalog = await fetch('/exhibits/catalog.json').then((r) => r.json());
4574:   state.catalog = catalog;
4575:   if (!state.gapEnvMap) state.gapEnvMap = buildProceduralEnvMap(renderer, 'studio');
4576:   state.hub = await buildFestivalHub(catalog, state.gapEnvMap, {
4577:     onMaestroNote: (note) => {
4578:       spatialAudio.playChime(note.hz || 440, note.position || [0, 12, -5], 0.26);
4579:       if (note.harmonicHz) {
4580:         setTimeout(() => spatialAudio.playChime(note.harmonicHz, note.position || [0, 12, -5], 0.16), 75);
4581:       }
4582:     },

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$lines = Get-Content -Encoding UTF8 
-LiteralPath tools/qa/capture_screenshots.py
95..116 | ForEach-Object { "{0}: {1}" -f $_,$lines[$_-1] }
204..326 | ForEach-Object { "{0}: {1}" -f $_,$lines[$_-1] }
1632..1640 | ForEach-Object { "{0}: {1}" -f $_,$lines[$_-1] }' in D:\zippieland
 succeeded in 124ms:
95:                 args=[
96:                     "--enable-webgl",
97:                     "--ignore-gpu-blocklist",
98:                     "--use-gl=angle",
99:                     "--use-angle=swiftshader",
100:                     "--enable-unsafe-swiftshader",
101:                 ],
102:             )
103:             context = browser.new_context(viewport={"width": 1440, "height": 900}, device_scale_factor=1)
104:             page = context.new_page()
105: 
106:             page.on(
107:                 "console",
108:                 lambda msg: console_errors.append(msg.text) if msg.type == "error" else None,
109:             )
110:             page.on("pageerror", lambda err: page_errors.append(str(err)))
111: 
112:             page.goto(URL, wait_until="networkidle", timeout=30000)
113:             page.wait_for_function("() => Boolean(window.__ZIPPIELAND__)", timeout=20000)
114:             page.wait_for_timeout(2200)
115:             wait_frames(page, 10)
116: 
204: 
205:             # 7. Synthesizer Keyboard (spectral shockwave stage + active G4 @ 1.498)
206:             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('keyboard', { edition: 'enhanced', viewpoint: 
0 })")
207:             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'keyboard' && 
document.querySelector('#kbd-hud:not(.hidden)') !== null")
208:             page.wait_for_timeout(350)
209:             page.evaluate("() => { window.__ZIPPIELAND__.triggerKey('C4'); window.__ZIPPIELAND__.stepSim(0.2); 
window.__ZIPPIELAND__.triggerKey('G4'); }")
210:             wait_frames(page, 6)
211:             kbd_state = page.evaluate("() => window.__ZIPPIELAND__.getState().lastPlayedKey")
212:             assertions["keyboard_g4_pitch"] = kbd_state["pitch"] if kbd_state else None
213:             page.screenshot(path=str(OUT_DIR / "07_keyboard.png"))
214:             print("Captured 07_keyboard.png")
215: 
216:             # 8. Figures (Robot w/ bone chain, 3DMan running, flying Dragon w/ plasma breath)
217:             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('figures', { edition: 'enhanced', viewpoint: 
0 })")
218:             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'figures' && 
window.__ZIPPIELAND__.getState().vmTicks > 0")
219:             page.evaluate("() => { window.__ZIPPIELAND__.stepSim(1.2); 
window.__ZIPPIELAND__.highlightFigureChain('rob.rfing13'); }")
220:             wait_frames(page, 10)
221:             page.screenshot(path=str(OUT_DIR / "08_figures.png"))
222:             print("Captured 08_figures.png")
223: 
224:             # 08b. THE DRAGON'S SHADOW PUPPETS - 1995 Figures puppet theatre (Sprint 33!)
225:             page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
226:             dp_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerDragonPuppets()")
227:             page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', false)")
228:             page.keyboard.press("g")
229:             dp_awake = page.evaluate("() => window.__ZIPPIELAND__.getDragonPuppetState()")
230:             page.evaluate("() => { for (let i = 0; i < 24; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
231:             dp_sneeze = page.evaluate("() => window.__ZIPPIELAND__.getDragonPuppetState()")
232:             page.evaluate("() => { for (let i = 0; i < 24; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
233:             dp_catch = page.evaluate("() => window.__ZIPPIELAND__.getDragonPuppetState()")
234:             page.evaluate("() => { for (let i = 0; i < 22; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
235:             dp_offer = page.evaluate("() => window.__ZIPPIELAND__.getDragonPuppetState()")
236:             wait_frames(page, 8)
237:             page.screenshot(path=str(OUT_DIR / "08b_figures_dragon_puppets.png"))
238:             print("Captured 08b_figures_dragon_puppets.png")
239:             page.evaluate("() => { for (let i = 0; i < 28; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
240:             dp_done = page.evaluate("() => window.__ZIPPIELAND__.getDragonPuppetState()")
241:             assertions["dragon_puppets_state"] = {
242:                 "orig_rejected": dp_orig_rejected,
243:                 "awakening": dp_awake,
244:                 "sneezing": dp_sneeze,
245:                 "catching": dp_catch,
246:                 "offering": dp_offer,
247:                 "done": dp_done,
248:             }
249:             assertions["dragon_puppets_proven"] = bool(
250:                 dp_orig_rejected is False
251:                 and dp_awake and dp_awake.get("phase") == "awakening" and dp_awake.get("hasWingBone") is True
252:                 and dp_sneeze and dp_sneeze.get("phase") == "sneezing" and dp_sneeze.get("fireflyCount") == 24
253:                 and dp_catch and dp_catch.get("phase") == "catching" and dp_catch.get("heroHaloVisible") is True
254:                 and dp_offer and dp_offer.get("phase") == "offering"
255:                 and dp_offer.get("heroHaloVisible") is True
256:                 and dp_offer.get("bannerOpacity", 0) > 0.7
257:                 and dp_offer.get("origUntouched") is True
258:                 and dp_done and dp_done.get("phase") == "idle"
259:                 and dp_done.get("puppetsCompleted", 0) >= 1
260:                 and dp_done.get("firefliesVisible") is False
261:                 and dp_done.get("fireflyCount") == 0
262:             )
263: 
264:             # 9. Car Ride (z-fighting fix, Rayleigh sky dome, sunny meadow)
265:             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('car', { edition: 'enhanced', viewpoint: 0 
})")
266:             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'car' && 
window.__ZIPPIELAND__.getState().vmTicks > 0")
267:             page.evaluate("() => { window.__ZIPPIELAND__.startCarIgnition(); window.__ZIPPIELAND__.stepSim(0.25); 
}")
268:             wait_frames(page, 10)
269:             page.screenshot(path=str(OUT_DIR / "09_car_ride.png"))
270:             print("Captured 09_car_ride.png")
271: 
272:             # 09b. 1994 CAR RIDE: "THE WIND REMEMBERS" - wind ribbon & origami paper airplane! (Sprint 34!)
273:             page.evaluate("() => window.__ZIPPIELAND__.setEdition('original', false)")
274:             cw_orig_rejected = page.evaluate("() => window.__ZIPPIELAND__.triggerCarWind()")
275:             page.evaluate("() => window.__ZIPPIELAND__.setEdition('enhanced', false)")
276:             page.keyboard.press("g")
277:             cw_sculpt = page.evaluate("() => window.__ZIPPIELAND__.getCarWindState()")
278:             page.evaluate("() => { for (let i = 0; i < 38; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
279:             # True 3/4 side-profile shot using CAR.WLD frame's real local axes (-X forward, +Z driver side)!
280:             page.evaluate("""() => {
281:               const s = window.__ZIPPIELAND__.getCarWindState();
282:               if (s && s.carCenter && s.carForward && s.carSide) {
283:                 const [cx, cy, cz] = s.carCenter;
284:                 const [fx, fy, fz] = s.carForward;
285:                 const [sx, sy, sz] = s.carSide;
286:                 const camX = cx + sx * 24.5 + fx * 8.0;
287:                 const camY = cy + 1.0;
288:                 const camZ = cz + sz * 24.5 + fz * 8.0;
289:                 window.__ZIPPIELAND__.setCamera([camX, camY, camZ], [cx + sx * 1.6, cy + 2.0, cz + sz * 1.6]);
290:               }
291:             }""")
292:             wait_frames(page, 1)
293:             cw_race = page.evaluate("() => window.__ZIPPIELAND__.getCarWindState()")
294:             car_vr_right = page.evaluate("() => document.getElementById('btn-vr')?.getBoundingClientRect()?.right 
?? 9999")
295:             page.screenshot(path=str(OUT_DIR / "09b_car_wind_airplane.png"))
296:             print("Captured 09b_car_wind_airplane.png")
297:             page.evaluate("() => { for (let i = 0; i < 24; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
298:             cw_land = page.evaluate("() => window.__ZIPPIELAND__.getCarWindState()")
299:             page.evaluate("() => { for (let i = 0; i < 26; i++) window.__ZIPPIELAND__.stepSim(0.1); }")
300:             cw_done = page.evaluate("() => window.__ZIPPIELAND__.getCarWindState()")
301:             assertions["car_wind_state"] = {
302:                 "orig_rejected": cw_orig_rejected,
303:                 "sculpting": cw_sculpt,
304:                 "racing": cw_race,
305:                 "landing": cw_land,
306:                 "done": cw_done,
307:                 "car_vr_right_px": car_vr_right,
308:             }
309:             assertions["car_wind_proven"] = bool(
310:                 cw_orig_rejected is False
311:                 and cw_sculpt and cw_sculpt.get("phase") == "sculpting" and cw_sculpt.get("ribbonVisible") is True
312:                 and cw_race and cw_race.get("phase") == "racing" and cw_race.get("planeVisible") is True
313:                 and cw_race.get("planeInFrustum") is True
314:                 and cw_race.get("bannerOpacity", 0) > 0.7 and cw_race.get("origUntouched") is True
315:                 and cw_land and cw_land.get("phase") == "landing" and cw_land.get("planeVisible") is True
316:                 and cw_done and cw_done.get("phase") == "idle"
317:                 and cw_done.get("flightsCompleted", 0) >= 1
318:                 and cw_done.get("planeVisible") is False
319:                 and car_vr_right <= 1438
320:             )
321: 
322:             # 10. 1992 REND386 Demo Room (ROOM5.WLD w/ CONNECTED Metalman!)
323:             page.evaluate("() => window.__ZIPPIELAND__.enterExhibit('room', { edition: 'enhanced', viewpoint: 0 
})")
324:             page.wait_for_function("() => window.__ZIPPIELAND__.getState().exhibitId === 'room' && 
window.__ZIPPIELAND__.getState().vmTicks > 0")
325:             page.evaluate("() => window.__ZIPPIELAND__.stepSim(1.2)")
326:             wait_frames(page, 10)
1632:         failed = True
1633:     if not assertions.get("dragon_puppets_proven"):
1634:         print(f"FAIL: Sprint 33 Dragon Shadow Puppets failed: {assertions.get('dragon_puppets_state')}")
1635:         failed = True
1636:     if not assertions.get("car_wind_proven"):
1637:         print(f"FAIL: Sprint 34 Car Wind Remembers failed: {assertions.get('car_wind_state')}")
1638:         failed = True
1639:     if not assertions.get("gap_high_five_proven"):
1640:         print(f"FAIL: High Five Across Time failed: pair={assertions.get('gap_high_five_pair')} 
state={assertions.get('gap_high_five_state')}")

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$lines = Get-Content -Encoding UTF8 
-LiteralPath qa_screenshots/qa_report.json
1..241 | ForEach-Object { "{0}: {1}" -f $_,$lines[$_-1] }' in D:\zippieland
 succeeded in 123ms:
1: {
2:   "console_errors": [],
3:   "page_errors": [],
4:   "assertions": {
5:     "webgl2_active": true,
6:     "scuba_bound_nodes": 168,
7:     "scuba_bound_rep_groups": 15,
8:     "scuba_toggle_preserves_clock": true,
9:     "scuba_vm_ticks_after": 492,
10:     "scuba_sail_rep": 1,
11:     "scuba_swap_ms": 0.2,
12:     "scuba_whale_moved_m": 60.756,
13:     "scuba_wheel_quat_delta": 0.1753,
14:     "scuba_sail_reps_seen": [
15:       1,
16:       2,
17:       3
18:     ],
19:     "scuba_motion_proven": true,
20:     "xray_enabled_clean": true,
21:     "monolith_mid_fade": true,
22:     "monolith_opacities": [
23:       0.225,
24:       0.4889,
25:       0.7636
26:     ],
27:     "keyboard_g4_pitch": 1.498,
28:     "dragon_puppets_state": {
29:       "orig_rejected": false,
30:       "awakening": {
31:         "phase": "awakening",
32:         "elapsed": 0,
33:         "wingAngleRad": 0,
34:         "liftM": 0,
35:         "firefliesVisible": true,
36:         "fireflyCount": 0,
37:         "heroHaloVisible": false,
38:         "bannerOpacity": 0,
39:         "puppetsCompleted": 0,
40:         "origUntouched": true,
41:         "hasWingBone": true
42:       },
43:       "sneezing": {
44:         "phase": "sneezing",
45:         "elapsed": 2.4,
46:         "wingAngleRad": -0.1465,
47:         "liftM": 1.1145,
48:         "firefliesVisible": true,
49:         "fireflyCount": 24,
50:         "heroHaloVisible": true,
51:         "bannerOpacity": 0,
52:         "puppetsCompleted": 0,
53:         "origUntouched": true,
54:         "hasWingBone": true
55:       },
56:       "catching": {
57:         "phase": "catching",
58:         "elapsed": 4.8,
59:         "wingAngleRad": 0.2425,
60:         "liftM": 0.6833,
61:         "firefliesVisible": true,
62:         "fireflyCount": 24,
63:         "heroHaloVisible": true,
64:         "bannerOpacity": 1,
65:         "puppetsCompleted": 0,
66:         "origUntouched": true,
67:         "hasWingBone": true
68:       },
69:       "offering": {
70:         "phase": "offering",
71:         "elapsed": 7,
72:         "wingAngleRad": 0.156,
73:         "liftM": 0.275,
74:         "firefliesVisible": true,
75:         "fireflyCount": 24,
76:         "heroHaloVisible": true,
77:         "bannerOpacity": 1,
78:         "puppetsCompleted": 0,
79:         "origUntouched": true,
80:         "hasWingBone": true
81:       },
82:       "done": {
83:         "phase": "idle",
84:         "elapsed": 0,
85:         "wingAngleRad": 0,
86:         "liftM": 0,
87:         "firefliesVisible": false,
88:         "fireflyCount": 0,
89:         "heroHaloVisible": false,
90:         "bannerOpacity": 0,
91:         "puppetsCompleted": 1,
92:         "origUntouched": true,
93:         "hasWingBone": true
94:       }
95:     },
96:     "dragon_puppets_proven": true,
97:     "car_wind_state": {
98:       "orig_rejected": false,
99:       "sculpting": {
100:         "phase": "sculpting",
101:         "elapsed": 0,
102:         "ribbonVisible": true,
103:         "planeVisible": false,
104:         "planeInFrustum": false,
105:         "carPos": [
106:           -23.034,
107:           1.5,
108:           148.221
109:         ],
110:         "carCenter": [
111:           -18.587,
112:           4,
113:           148.912
114:         ],
115:         "carForward": [
116:           -0.9881,
117:           0,
118:           -0.1536
119:         ],
120:         "carSide": [
121:           -0.1536,
122:           0,
123:           0.9881
124:         ],
125:         "planePos": [
126:           0,
127:           0,
128:           0
129:         ],
130:         "bannerOpacity": 0,
131:         "flightsCompleted": 0,
132:         "origUntouched": true
133:       },
134:       "racing": {
135:         "phase": "racing",
136:         "elapsed": 3.9,
137:         "ribbonVisible": true,
138:         "planeVisible": true,
139:         "planeInFrustum": true,
140:         "carPos": [
141:           -111.179,
142:           1.5,
143:           100.693
144:         ],
145:         "carCenter": [
146:           -108.158,
147:           4,
148:           104.029
149:         ],
150:         "carForward": [
151:           -0.6713,
152:           0,
153:           -0.7412
154:         ],
155:         "carSide": [
156:           -0.7412,
157:           0,
158:           0.6713
159:         ],
160:         "planePos": [
161:           -113.632,
162:           6.719,
163:           106.963
164:         ],
165:         "bannerOpacity": 1,
166:         "flightsCompleted": 0,
167:         "origUntouched": true
168:       },
169:       "landing": {
170:         "phase": "landing",
171:         "elapsed": 6.56,
172:         "ribbonVisible": true,
173:         "planeVisible": true,
174:         "planeInFrustum": false,
175:         "carPos": [
176:           -144.467,
177:           1.5,
178:           40.366
179:         ],
180:         "carCenter": [
181:           -143.256,
182:           4,
183:           44.7
184:         ],
185:         "carForward": [
186:           -0.2691,
187:           0,
188:           -0.9631
189:         ],
190:         "carSide": [
191:           -0.9631,
192:           0,
193:           0.2691
194:         ],
195:         "planePos": [
196:           -148.92,
197:           7.42,
198:           40.651
199:         ],
200:         "bannerOpacity": 1,
201:         "flightsCompleted": 0,
202:         "origUntouched": true
203:       },
204:       "done": {
205:         "phase": "idle",
206:         "elapsed": 0,
207:         "ribbonVisible": false,
208:         "planeVisible": false,
209:         "planeInFrustum": false,
210:         "carPos": [
211:           -147.541,
212:           1.5,
213:           -27.049
214:         ],
215:         "carCenter": [
216:           -148.352,
217:           4,
218:           -22.623
219:         ],
220:         "carForward": [
221:           0.1803,
222:           0,
223:           -0.9836
224:         ],
225:         "carSide": [
226:           -0.9836,
227:           0,
228:           -0.1803
229:         ],
230:         "planePos": [
231:           -150.789,
232:           5.394,
233:           2.204
234:         ],
235:         "bannerOpacity": 0,
236:         "flightsCompleted": 1,
237:         "origUntouched": true
238:       },
239:       "car_vr_right_px": 1239.0859375
240:     },
241:     "car_wind_proven": true,

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$lines = Get-Content -Encoding UTF8 
-LiteralPath player/src/main.js
89..108 | ForEach-Object { "{0}: {1}" -f $_,$lines[$_-1] }
638..656 | ForEach-Object { "{0}: {1}" -f $_,$lines[$_-1] }
705..720 | ForEach-Object { "{0}: {1}" -f $_,$lines[$_-1] }
1940..1952 | ForEach-Object { "{0}: {1}" -f $_,$lines[$_-1] }
2197..2223 | ForEach-Object { "{0}: {1}" -f $_,$lines[$_-1] }
2270..2300 | ForEach-Object { "{0}: {1}" -f $_,$lines[$_-1] }' in D:\zippieland
 succeeded in 145ms:
89:           .slice(0, 32);
90:       }
91:     }
92:     const rawE = localStorage.getItem('zippieland_eternal_encore');
93:     if (rawE) {
94:       const arr = JSON.parse(rawE);
95:       // Astra #33 polish: validate strict === 30 on reload instead of silently slicing!
96:       if (Array.isArray(arr) && arr.length === 30 && arr.every((x) => typeof x === 'string')) {
97:         eternalEncore = [...arr];
98:       }
99:     }
100:   } catch {}
101:   return { discovered, stamps, maestroSong, livingScore, eternalEncore };
102: }
103: 
104: function savePassport() {
105:   try {
106:     localStorage.setItem('zippieland_passport', JSON.stringify([...state.discoveredWorlds]));
107:     localStorage.setItem('zippieland_stamps', JSON.stringify([...state.earnedStamps]));
108:     localStorage.setItem('zippieland_maestro_song', JSON.stringify(state.maestroSong || []));
638: 
639:   if (state.mode !== 'exhibit' || !state.bound) return;
640:   const t0 = performance.now();
641:   // Synchronous single-frame swap - NEVER resets simulation clocks, sail frames, or audio!
642:   state.timeLensActive = false;
643:   if (state.lookingGlass.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
644:     cancelWhaleLookingGlass();
645:   }
646:   if (state.dragonPuppet.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
647:     cancelDragonPuppets();
648:   }
649:   if (state.carWind.phase !== 'idle' && (mode !== 'enhanced' || splitActive)) {
650:     cancelCarWind();
651:   }
652:   const tlBtn = document.getElementById('btn-time-lens');
653:   if (tlBtn) tlBtn.classList.remove('active');
654:   state.edition = mode;
655:   state.splitActive = Boolean(splitActive);
656:   state.bound.setEditionMode(state.edition, state.splitActive);
705:   hud.setActiveViewpointButton(index);
706: }
707: 
708: function clearExhibit() {
709:   clearGroup(exhibitStage);
710:   clearGroup(state.highlightGroup);
711:   disposeLookingGlass();
712:   disposeDragonPuppets();
713:   disposeCarWind();
714:   state.monolithFacadeMatsOrig.clear();
715:   state.monolithFacadeMatsEnh.clear();
716:   state.keyboardMeshesOrig.clear();
717:   state.keyboardMeshesEnh.clear();
718:   state.keyboardBaseY.clear();
719:   state.selectedBoneChain = [];
720:   if (state.bound) {
1940:     cw.banner.visible = bAlpha > 0.01;
1941:     if (cw.banner.visible) {
1942:       camera.getWorldPosition(_cwCamPos);
1943:       _cwLocalOff.set(4.2, 8.6, 0.8).applyQuaternion(_cwQuat);
1944:       cw.banner.position.copy(_cwPos).add(_cwLocalOff);
1945:       cw.banner.lookAt(_cwCamPos);
1946:     }
1947:   }
1948: }
1949: 
1950: // Sprint 33: "The Dragon's Shadow Puppets" - 1995 Figures puppet theatre (Enhanced only, 0 cr!)
1951: function disposeDragonPuppets() {
1952:   const dp = state.dragonPuppet;
2197:         dp.sneezeFired = true;
2198:         spatialAudio.playChime(523.25, [0, 3.2, -1.5], 0.34);
2199:         setTimeout(() => spatialAudio.playChime(392.0, [0, 3.2, -1.5], 0.28), 90);
2200:         setTimeout(() => spatialAudio.playChime(261.63, [0, 3.2, -1.5], 0.24), 190);
2201:         xrRig.pulseHaptic?.('both', 0.42, 70);
2202:         hud.showToast('ACHOO! Polygonal fireflies!', 2400);
2203:       }
2204:     }
2205:     const u = (t - 1.8) / 2.2;
2206:     dp.wingAngleRad = Math.sin(u * Math.PI * 4.0) * 0.52;
2207:     dp.liftM = 0.85 + Math.sin(u * Math.PI) * 0.35;
2208:   } else if (t < 6.4) {
2209:     if (dp.phase !== 'catching') {
2210:       dp.phase = 'catching';
2211:       dp.heroCatchStart.copy(dp.heroLastPos); // Astra #33 polish: seamless catch trajectory!
2212:       if (!dp.catchFired) {
2213:         dp.catchFired = true;
2214:         spatialAudio.playChime(659.25, [-1.4, 2.0, -0.5], 0.30);
2215:         setTimeout(() => spatialAudio.playChime(783.99, [-1.4, 2.0, -0.5], 0.24), 110);
2216:         hud.showToast('The Robot caught a firefly!', 2400);
2217:       }
2218:     }
2219:     const u = (t - 4.0) / 2.4;
2220:     dp.wingAngleRad = Math.sin(u * Math.PI * 2.0) * 0.28;
2221:     dp.liftM = THREE.MathUtils.lerp(0.85, 0.35, u);
2222:   } else if (t < 9.2) {
2223:     if (dp.phase !== 'offering') {
2270:     for (let i = 0; i < dp.fireflies.length; i++) {
2271:       const ff = dp.fireflies[i];
2272:       ff.mesh.visible = true;
2273:       ff.mesh.rotation.x = state.simTime * 2.8 + i;
2274:       ff.mesh.rotation.y = state.simTime * 3.4 + i;
2275:       if (ff.isHero) {
2276:         if (dp.phase === 'sneezing') {
2277:           const su = Math.min(1, fT / 2.2);
2278:           ff.mesh.position.set(
2279:             THREE.MathUtils.lerp(_dpHeadPos.x, _dpHandPos.x + 0.35, su),
2280:             _dpHeadPos.y + Math.sin(su * Math.PI) * 1.15 - su * 0.8,
2281:             THREE.MathUtils.lerp(_dpHeadPos.z, _dpHandPos.z + 0.8, su)
2282:           );
2283:           ff.mesh.scale.setScalar(1.35);
2284:           dp.heroLastPos.copy(ff.mesh.position);
2285:         } else if (dp.phase === 'catching') {
2286:           const cu = Math.min(1, (t - 4.0) / 1.2);
2287:           ff.mesh.position.lerpVectors(dp.heroCatchStart, _dpHandPos, cu);
2288:           ff.mesh.scale.setScalar(1.55 + Math.sin(t * 9.0) * 0.2);
2289:         } else {
2290:           const hb = 1.6 + Math.pow(Math.max(0, Math.sin(dp.heartbeatTimer * Math.PI * 1.8)), 4) * 0.65;
2291:           ff.mesh.position.copy(_dpHandPos).add(new THREE.Vector3(0, 0.22, 0.45));
2292:           ff.mesh.scale.setScalar(hb);
2293:         }
2294:         if (dp.heroHalo) {
2295:           dp.heroHalo.visible = true;
2296:           dp.heroHalo.position.copy(ff.mesh.position);
2297:           const hs = dp.phase === 'offering' ? 1.65 + Math.sin(t * 7.0) * 0.3 : 1.15;
2298:           dp.heroHalo.scale.set(hs, hs, 1);
2299:         }
2300:       } else {

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "git ls-files | Select-String -Pattern 
'CAR\\.WLD"'$|/car/(.*json|.*wld)$|car'"\\.scene\\.json|car\\.json"'$'"'
git --no-optional-locks diff --stat
Get-ChildItem -Name
Select-String -Path player/src/main.js -Pattern 'PAPER AIRPLANE FOLDED FROM MOTION|racing alongside the 1994' | 
ForEach-Object { "'$_.Line; [int[]][char[]]$_.Line -gt 127 }
Get-Content qa_screenshots/qa_report.json -Tail 15' in D:\zippieland
 succeeded in 573ms:

exhibits/car/credits/credits.json
exhibits/car/manifest.json
exhibits/car/scene/scene.json
sources/rend386/car/unpacked/CAR.WLD
sources/rend386/car/unpacked/CAR/CAR.WLD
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
warning: in the working copy of 'tools/qa/capture_screenshots.py', LF will be replaced by CRLF the next time Git 
touches it
 player/src/main.js                                 | 457 ++++++++++++++++++++-
 qa_screenshots/01_hub.png                          | Bin 488352 -> 489116 bytes
 qa_screenshots/01b_hub_passport_alive.png          | Bin 479491 -> 480075 bytes
 qa_screenshots/01c_hub_museum_awakens.png          | Bin 468984 -> 468802 bytes
 qa_screenshots/01d_hub_museum_dreams.png           | Bin 461913 -> 462624 bytes
 qa_screenshots/01e_hub_constellation_of_memory.png | Bin 499409 -> 499612 bytes
 qa_screenshots/01f_curator_closeup.png             | Bin 604028 -> 604469 bytes
 qa_screenshots/01g_hub_maestro_constellation.png   | Bin 480162 -> 480307 bytes
 qa_screenshots/01h_hub_curators_duet.png           | Bin 485237 -> 484052 bytes
 qa_screenshots/01i_hub_portal_orchestra.png        | Bin 480828 -> 480674 bytes
 qa_screenshots/01j_hub_portal_conductor.png        | Bin 491071 -> 491115 bytes
 qa_screenshots/01k_hub_living_score.png            | Bin 497415 -> 498548 bytes
 qa_screenshots/01l_hub_symphony_of_thirty.png      | Bin 508849 -> 508665 bytes
 qa_screenshots/01m_hub_eternal_encore.png          | Bin 493975 -> 494469 bytes
 qa_screenshots/02_scuba_original.png               | Bin 91521 -> 91579 bytes
 qa_screenshots/03_scuba_enhanced.png               | Bin 903788 -> 903764 bytes
 qa_screenshots/03b_scuba_whale_remembers.png       | Bin 927462 -> 927529 bytes
 qa_screenshots/03c_scuba_looking_glass.png         | Bin 526683 -> 527464 bytes
 qa_screenshots/04_scuba_split_lens.png             | Bin 541671 -> 540174 bytes
 qa_screenshots/05_scuba_xray.png                   | Bin 974129 -> 972225 bytes
 qa_screenshots/06_monolith_mid_fade.png            | Bin 968790 -> 968213 bytes
 qa_screenshots/07_keyboard.png                     | Bin 211552 -> 212811 bytes
 qa_screenshots/08_figures.png                      | Bin 229649 -> 229745 bytes
 qa_screenshots/08b_figures_dragon_puppets.png      | Bin 266027 -> 265686 bytes
 qa_screenshots/09_car_ride.png                     | Bin 215351 -> 215257 bytes
 qa_screenshots/10_room_1992.png                    | Bin 599405 -> 604310 bytes
 qa_screenshots/11_ogre_gallery.png                 | Bin 265380 -> 265257 bytes
 qa_screenshots/12_virtual_hand_1992.png            | Bin 174856 -> 174854 bytes
 qa_screenshots/15_temple_orb_1997.png              | Bin 1181465 -> 1180969 bytes
 qa_screenshots/15b_temple_remembers.png            | Bin 1132574 -> 1132754 bytes
 qa_screenshots/16_stairway_hub_1997.png            | Bin 1131938 -> 1131384 bytes
 qa_screenshots/17_squisher_1997.png                | Bin 284772 -> 284255 bytes
 qa_screenshots/18_time_lens_scuba.png              | Bin 812347 -> 812254 bytes
 qa_screenshots/19_castle_aurora_night.png          | Bin 562392 -> 561994 bytes
 qa_screenshots/20_museum_in_the_gap.png            | Bin 1101829 -> 1102213 bytes
 qa_screenshots/20b_first_crown_closeup.png         | Bin 1149489 -> 1149405 bytes
 qa_screenshots/20c_hand_oracle_closeup.png         | Bin 1349124 -> 1349322 bytes
 qa_screenshots/20d_orbital_eye_closeup.png         | Bin 1248920 -> 1246700 bytes
 qa_screenshots/20e_gap_archival_revelation.png     | Bin 535695 -> 536494 bytes
 qa_screenshots/20f_high_five_across_time.png       | Bin 1129736 -> 1130577 bytes
 qa_screenshots/20g_hand_waves_back.png             | Bin 1117522 -> 1117640 bytes
 qa_screenshots/20h_gap_celestial_oculus.png        | Bin 889262 -> 889214 bytes
 .../20i_gap_wing2_cathedral_of_motion.png          | Bin 1232944 -> 1232869 bytes
 qa_screenshots/20j_gap_wing2_closeup.png           | Bin 1446665 -> 1449518 bytes
 qa_screenshots/20k_gap_wing2_motion_demo.png       | Bin 1334143 -> 1332881 bytes
 qa_screenshots/20l_gap_wing2_heartbeat_demo.png    | Bin 1165195 -> 1163359 bytes
 .../20m_midnight_performance_crescendo.png         | Bin 1255826 -> 1253842 bytes
 qa_screenshots/20n_midnight_performance_finale.png | Bin 447643 -> 447061 bytes
 qa_screenshots/20o_midnight_encore_recording.png   | Bin 1220927 -> 1220497 bytes
 qa_screenshots/20p_midnight_encore_maestro.png     | Bin 1220401 -> 1220557 bytes
 qa_screenshots/qa_report.json                      | 256 +++++++++---
 tools/qa/capture_screenshots.py                    |  60 ++-
 52 files changed, 714 insertions(+), 59 deletions(-)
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
  bctx.fillText('1994 � PAPER AIRPLANE FOLDED FROM MOTION', 512, 134);
183
        hud.showToast('Paper airplane folded - racing alongside the 1994 roadster!', 2800);
8212
    },
    "hub_constellation_settled": true,
    "hub_curator_wave_state": {
      "astrolabeLoaded": true,
      "curatorLoaded": true,
      "curatorAction": "wave",
      "curatorClips": [
        "Idle",
        "Big_Wave_Hello",
        "Formal_Bow"
      ]
    },
    "hub_curator_wave_proven": true
  }
}



exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path 
sources/rend386/car/unpacked/CAR.WLD,sources/rend386/car/unpacked/CAR/CAR.WLD -Pattern 
'frame|axle|driver|seat|steer|wheel|viewpoint' | Select-Object -First 44 | ForEach-Object {\""'$($_.LineNumber) 
$($_.Line)"}
Select-String -Path Zippieland_Development_Brief.md,Zippieland_Scoping_Spec.md,SPRINT_IMPROVEMENT_PLAN.md -Pattern 
'"'Archival Purity|"'^## 6'"\\.' | Select-Object -First 8 | ForEach-Object 
{"'$_.Line.Substring(0,[math]::Min($_.Line.Length,250))}
Get-Content -Path exhibits/car/scene/scene.json -TotalCount 12 | ForEach-Object 
{$_.Substring(0,[math]::Min($_.Length,150))}' in D:\zippieland
 succeeded in 268ms:
37 # Build the car frame up 
39 object frame =  flrbrd .01,.01,.01 0,0,0 0,1500,-150000 0 . pivot
43 object rear_axle = rod .002,.002,.05 0,0,0 11600,0,0 0 . frame
44 object left_rear = tire_whl .015,.015,.008 0,0,0 0,0,-2900 256 . rear_axle
45 object             tire_whl .015,.015,.008 0,180,0 0,0,2900 256 . rear_axle
46 object front_axle = rod .002,.002,.05 0,0,0 -2500,0,0 0 . frame
47 object left_front = tire_whl .015,.015,.008 0,0,0 0,0,-2900 256 . front_axle
48 object              tire_whl .015,.015,.008 0,180,0 0,0,2900 256 . front_axle
50 object base1 = seatbase .01,.01,.01 0,0,0 1100,941,-1500 0 . frame
51 object back1 = seatback .01,.01,.01 0,0,77 2400,0,0 0 . base1
52 object base2 = seatbase .01,.01,.01 0,0,0 1100,941,1500 0 . frame
53 object back2 = seatback .01,.01,.01 0,0,77 2400,0,0 0 . base2
54 object base3 = bnchbase .01,.01,.01 0,0,0 6600,941,0 0 . frame
55 object back3 = seatback .01,.01,.0275 0,0,77 2400,0,0 0 . base3
57 object instrument_panel = ip .01,.01,.01 0,-90,0 -800,4000,-1800 0 . frame
65 object instruement_panel_a = ip_a .01,.01,.01 0,-90,0 -800,3300,900 0 . frame
70 object steering_wheel = strwhl .01,.01,.01 45,-90,0 1250,3500,-1500 0 . frame
71 object steering_column = rod .003,.003,.02 0,0,0 0,0,1800 0 . steering_wheel
73 object front_end = frntend .01,.01,.01 0,0,0 0,0,0 4 . frame
75 object rear_end = rearend .01,.01,.01 0,0,0 11600,0,0 4 . frame
77 object driverdoor = door .01,.01,.01 0,0,0 0,0,-3200 0 . front_end
105 # Move into the driver's seat and the doors shut
112                 do driverdoor = step(x,x,x x,10,x) [] []
114                 do driverdoor = rotlimit(x,x,x x,90,x) [state=opened_door] []
118                 do driverdoor = step(x,x,x x,-10,x) [] []
120                 do driverdoor = rotlimit(x,0,x x,x,x) [state=closed_door onboard=1][]
142                 do frame = attach(1) [state=curve_A]
156 # Rotate the wheels    
159         state wheels_still
160                 if (ignit=1) set[state=wheels_turn]
161         state wheels_turn
162                 do rear_axle = step(x,x,x x,x,250) [] []
163                 do front_axle = step(x,x,x x,x,250) [] []
37 # Build the car frame up 
39 object frame =  flrbrd .01,.01,.01 0,0,0 0,1500,-150000 0 . pivot
43 object rear_axle = rod .002,.002,.05 0,0,0 11600,0,0 0 . frame
44 object left_rear = tire_whl .015,.015,.008 0,0,0 0,0,-2900 256 . rear_axle
45 object             tire_whl .015,.015,.008 0,180,0 0,0,2900 256 . rear_axle
46 object front_axle = rod .002,.002,.05 0,0,0 -2500,0,0 0 . frame
47 object left_front = tire_whl .015,.015,.008 0,0,0 0,0,-2900 256 . front_axle
48 object              tire_whl .015,.015,.008 0,180,0 0,0,2900 256 . front_axle
50 object base1 = seatbase .01,.01,.01 0,0,0 1100,941,-1500 0 . frame
51 object back1 = seatback .01,.01,.01 0,0,77 2400,0,0 0 . base1
52 object base2 = seatbase .01,.01,.01 0,0,0 1100,941,1500 0 . frame
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:3 char:185
+ ... ForEach-Object {$_.Line.Substring(0,[math]::Min($_.Line.Length,250))}
+                     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:3 char:185
+ ... ForEach-Object {$_.Line.Substring(0,[math]::Min($_.Line.Length,250))}
+                     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:3 char:185
+ ... ForEach-Object {$_.Line.Substring(0,[math]::Min($_.Line.Length,250))}
+                     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:3 char:185
+ ... ForEach-Object {$_.Line.Substring(0,[math]::Min($_.Line.Length,250))}
+                     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:3 char:185
+ ... ForEach-Object {$_.Line.Substring(0,[math]::Min($_.Line.Length,250))}
+                     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:3 char:185
+ ... ForEach-Object {$_.Line.Substring(0,[math]::Min($_.Line.Length,250))}
+                     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:3 char:185
+ ... ForEach-Object {$_.Line.Substring(0,[math]::Min($_.Line.Length,250))}
+                     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:3 char:185
+ ... ForEach-Object {$_.Line.Substring(0,[math]::Min($_.Line.Length,250))}
+                     ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:4 char:82
+ ... ount 12 | ForEach-Object {$_.Substring(0,[math]::Min($_.Length,150))}
+                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:4 char:82
+ ... ount 12 | ForEach-Object {$_.Substring(0,[math]::Min($_.Length,150))}
+                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:4 char:82
+ ... ount 12 | ForEach-Object {$_.Substring(0,[math]::Min($_.Length,150))}
+                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:4 char:82
+ ... ount 12 | ForEach-Object {$_.Substring(0,[math]::Min($_.Length,150))}
+                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:4 char:82
+ ... ount 12 | ForEach-Object {$_.Substring(0,[math]::Min($_.Length,150))}
+                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:4 char:82
+ ... ount 12 | ForEach-Object {$_.Substring(0,[math]::Min($_.Length,150))}
+                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:4 char:82
+ ... ount 12 | ForEach-Object {$_.Substring(0,[math]::Min($_.Length,150))}
+                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:4 char:82
+ ... ount 12 | ForEach-Object {$_.Substring(0,[math]::Min($_.Length,150))}
+                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:4 char:82
+ ... ount 12 | ForEach-Object {$_.Substring(0,[math]::Min($_.Length,150))}
+                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:4 char:82
+ ... ount 12 | ForEach-Object {$_.Substring(0,[math]::Min($_.Length,150))}
+                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:4 char:82
+ ... ount 12 | ForEach-Object {$_.Substring(0,[math]::Min($_.Length,150))}
+                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 
Cannot invoke method. Method invocation is supported only on core types in this language mode.
At line:4 char:82
+ ... ount 12 | ForEach-Object {$_.Substring(0,[math]::Min($_.Length,150))}
+                               ~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~~
    + CategoryInfo          : InvalidOperation: (:) [], RuntimeException
    + FullyQualifiedErrorId : MethodInvocationNotSupportedInConstrainedLanguage
 

exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command '$scene = Get-Content -Raw 
exhibits/car/scene/scene.json | ConvertFrom-Json
$scene.placements | Where-Object { $_.alias -in '"'steering_wheel','driverdoor','frame','front_axle','rear_axle' } | 
ConvertTo-Json -Depth 4
Get-ChildItem player/src -Name
Select-String -Path Zippieland_Development_Brief.md,Zippieland_Scoping_Spec.md,SPRINT_IMPROVEMENT_PLAN.md -Pattern 
'Archival Purity|"'^## 6'"\\.' | Select-Object -First 5 | ForEach-Object {"'$_.Line -replace 
'"'"'^(.{220}).*'"','"'$1'"'}" in D:\zippieland
 succeeded in 226ms:
[
    {
        "id":  "CAR.WLD#2",
        "recordIndex":  2,
        "kind":  "object",
        "alias":  "frame",
        "parentId":  "CAR.WLD#1",
        "parentAlias":  "pivot",
        "plgFile":  "CAR/FLRBRD.PLG",
        "figFile":  null,
        "segnum":  null,
        "isFixed":  false,
        "sourceFile":  "CAR.WLD",
        "lineNumber":  39,
        "geometryScale":  [
                              0.01,
                              0.01,
                              0.01
                          ],
        "geometryShift":  [
                              0,
                              0,
                              0
                          ],
        "rawTransform":  {
                             "pos":  [
                                         0,
                                         1500,
                                         -150000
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
                                              1.5,
                                              150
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
        "instanceScale":  [
                              1,
                              1,
                              1
                          ],
        "representations":  [
                                {
                                    "nodeName":  "CAR.WLD#2::mesh",
                                    "runtimeOrdinal":  1,
                                    "fileOrdinal":  1,
                                    "threshold":  0
                                }
                            ],
        "isMulti":  false
    },
    {
        "id":  "CAR.WLD#4",
        "recordIndex":  4,
        "kind":  "object",
        "alias":  "rear_axle",
        "parentId":  "CAR.WLD#2",
        "parentAlias":  "frame",
        "plgFile":  "CAR/ROD.PLG",
        "figFile":  null,
        "segnum":  null,
        "isFixed":  false,
        "sourceFile":  "CAR.WLD",
        "lineNumber":  43,
        "geometryScale":  [
                              0.002,
                              0.002,
                              0.05
                          ],
        "geometryShift":  [
                              0,
                              0,
                              0
                          ],
        "rawTransform":  {
                             "pos":  [
                                         11600,
                                         0,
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
                                              11.6,
                                              0,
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
        "instanceScale":  [
                              1,
                              1,
                              1
                          ],
        "representations":  [
                                {
                                    "nodeName":  "CAR.WLD#4::mesh",
                                    "runtimeOrdinal":  1,
                                    "fileOrdinal":  1,
                                    "threshold":  0
                                }
                            ],
        "isMulti":  false
    },
    {
        "id":  "CAR.WLD#7",
        "recordIndex":  7,
        "kind":  "object",
        "alias":  "front_axle",
        "parentId":  "CAR.WLD#2",
        "parentAlias":  "frame",
        "plgFile":  "CAR/ROD.PLG",
        "figFile":  null,
        "segnum":  null,
        "isFixed":  false,
        "sourceFile":  "CAR.WLD",
        "lineNumber":  46,
        "geometryScale":  [
                              0.002,
                              0.002,
                              0.05
                          ],
        "geometryShift":  [
                              0,
                              0,
                              0
                          ],
        "rawTransform":  {
                             "pos":  [
                                         -2500,
                                         0,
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
                                              -2.5,
                                              0,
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
        "instanceScale":  [
                              1,
                              1,
                              1
                          ],
        "representations":  [
                                {
                                    "nodeName":  "CAR.WLD#7::mesh",
                                    "runtimeOrdinal":  1,
                                    "fileOrdinal":  1,
                                    "threshold":  0
                                }
                            ],
        "isMulti":  false
    },
    {
        "id":  "CAR.WLD#26",
        "recordIndex":  26,
        "kind":  "object",
        "alias":  "steering_wheel",
        "parentId":  "CAR.WLD#2",
        "parentAlias":  "frame",
        "plgFile":  "CAR/STRWHL.PLG",
        "figFile":  null,
        "segnum":  null,
        "isFixed":  false,
        "sourceFile":  "CAR.WLD",
        "lineNumber":  70,
        "geometryScale":  [
                              0.01,
                              0.01,
                              0.01
                          ],
        "geometryShift":  [
                              0,
                              0,
                              0
                          ],
        "rawTransform":  {
                             "pos":  [
                                         1250,
                                         3500,
                                         -1500
                                     ],
                             "rotDeg":  [
                                            45,
                                            -90,
                                            0
                                        ]
                         },
        "transform":  {
                          "translation":  [
                                              1.25,
                                              3.5,
                                              1.5
                                          ],
                          "rotationQuat":  [
                                               -0.27059805007309856,
                                               0.6532814824381883,
                                               0.2705980500730985,
                                               0.6532814824381884
                                           ],
                          "scale":  [
                                        1,
                                        1,
                                        1
                                    ]
                      },
        "instanceScale":  [
                              1,
                              1,
                              1
                          ],
        "representations":  [
                                {
                                    "nodeName":  "CAR.WLD#26::mesh",
                                    "runtimeOrdinal":  1,
                                    "fileOrdinal":  1,
                                    "threshold":  0
                                }
                            ],
        "isMulti":  false
    },
    {
        "id":  "CAR.WLD#31",
        "recordIndex":  31,
        "kind":  "object",
        "alias":  "driverdoor",
        "parentId":  "CAR.WLD#28",
        "parentAlias":  "front_end",
        "plgFile":  "CAR/DOOR.PLG",
        "figFile":  null,
        "segnum":  null,
        "isFixed":  false,
        "sourceFile":  "CAR.WLD",
        "lineNumber":  77,
        "geometryScale":  [
                              0.01,
                              0.01,
                              0.01
                          ],
        "geometryShift":  [
                              0,
                              0,
                              0
                          ],
        "rawTransform":  {
                             "pos":  [
                                         0,
                                         0,
                                         -3200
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
                                              0,
                                              3.2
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
        "instanceScale":  [
                              1,
                              1,
                              1
                          ],
        "representations":  [
                                {
                                    "nodeName":  "CAR.WLD#31::mesh",
                                    "runtimeOrdinal":  1,
                                    "fileOrdinal":  1,
                                    "threshold":  0
                                }
                            ],
        "isMulti":  false
    }
]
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
## 6. Quality bar: "No Crappy AI 3D" (Hard Policy)
**Status:** **Sprints A-E3, F1, G0-G3 & Sprints 11-33 COMPLETE** (13 cleared Tier-A exhibits + **Gap Sanctuary Wing 
1+2 Cathedral w/ Interactive Demos, 24 s Midnight Performance & Encore Orchestra** + **Hub Meshy Commiss
### ? Sprint 25 - *The Maestro's Constellation* (`0` Meshy credits, Astra #25: **`?? GO` � `01g` `9.5/10` � `01_hub` 
`9.2/10` � Emotional Arc & Polish `9.7/10` � **Archival Purity `10/10`**!**)
### ? Sprint 26 - *The Curator's Duet* (`0` Meshy credits, Astra #26: **Playfulness `9.8/10` � **Archival Purity 
`10/10`** � `01h` `9.2/10`**)
### ? Sprint 27 - *The Portal Orchestra* (`0` Meshy credits, Astra #27 Sign-Off: **`?? GO` � Spectacle & Joy `9.5/10` 
� **Archival Purity `10/10` (3rd straight!)** � `01i` `9.4/10`**)

codex
The converted scene confirms the driver door sits at +Z and the front axle at −X. The saved checks pass. I found a 
small change in pitch and roll at the start of landing, and I’m checking how much of that transition the capture 
actually shows.
exec
"C:\\WINDOWS\\System32\\WindowsPowerShell\\v1.0\\powershell.exe" -Command "Select-String -Path player/src/main.js 
-Pattern 'setCamera:|stepSim:|function setCamera|followCar|function clearGroup' -Context 0,14
Select-String -Path Zippieland_Development_Brief.md,Zippieland_Scoping_Spec.md -Pattern '"'^## 6'"\\.' -Context 0,11
Select-String -Path exhibits/car/scene/scene.json -Pattern '\"alias\": 
\"(frame|driverdoor|front_axle|rear_axle|steering_wheel)\"' | ForEach-Object {\""'$($_.LineNumber) $($_.Line)"}
$report = Get-Content -Raw qa_screenshots/qa_report.json | ConvertFrom-Json
$report.assertions.PSObject.Properties | Where-Object { $_.Name -like '"'*_proven' -and "'$_.Value -ne $true } | 
Select-Object Name,Value' in D:\zippieland
 succeeded in 259ms:

> player\src\main.js:306:function clearGroup(g) {
  player\src\main.js:307:  while (g.children.length > 0) g.remove(g.children[0]);
  player\src\main.js:308:}
  player\src\main.js:309:
  player\src\main.js:310:// Single source of truth for Original-mode background & exposure across ALL 13 exhibits!
  player\src\main.js:311:function getOriginalExhibitEnv(exhibitId, bound) {
  player\src\main.js:312:  switch (exhibitId) {
  player\src\main.js:313:    case 'scuba':
  player\src\main.js:314:      return { bgHex: bound?.sceneData?.globals?.skyColorDecoded?.hex || '#00009c', exposure: 
1.0 };
  player\src\main.js:315:    case 'monolith': return { bgHex: '#030510', exposure: 1.05 };
  player\src\main.js:316:    case 'keyboard': return { bgHex: '#141822', exposure: 1.0 };
  player\src\main.js:317:    case 'figures': return { bgHex: '#1e3d1e', exposure: 1.0 };
  player\src\main.js:318:    case 'car': return { bgHex: '#285e8e', exposure: 1.08 };
  player\src\main.js:319:    case 'room': return { bgHex: '#000000', exposure: 1.0 };
  player\src\main.js:320:    case 'ogre_gallery': return { bgHex: '#141c2c', exposure: 1.0 };
> player\src\main.js:4225:  setCamera: (pos, target) => {
  player\src\main.js:4226:    camera.position.set(...pos);
  player\src\main.js:4227:    controls.target.set(...target);
  player\src\main.js:4228:    controls.update();
  player\src\main.js:4229:  },
  player\src\main.js:4230:  triggerMonolith: (id) => state.monolithSim?.trigger(id),
> player\src\main.js:4231:  stepSim: (sec) => {
  player\src\main.js:4232:    let rem = Math.max(0, sec);
  player\src\main.js:4233:    while (rem > 1e-6) {
  player\src\main.js:4234:      const d = Math.min(0.1, rem);
  player\src\main.js:4235:      rem -= d;
  player\src\main.js:4236:      state.simTime += d;
  player\src\main.js:4237:      if (state.vm) state.vm.step(d);
  player\src\main.js:4238:      if (state.monolithSim) state.monolithSim.step(d);
  player\src\main.js:4239:      if (state.keyboardSim) state.keyboardSim.step(d);
  player\src\main.js:4240:      if (state.handSim) state.handSim.step(d);
  player\src\main.js:4241:      if (state.templeOrbSim) state.templeOrbSim.step(d);
  player\src\main.js:4242:      if (state.squisherSim) state.squisherSim.step(d);
  player\src\main.js:4243:      if (state.whaleWhisper.cooldown > 0) state.whaleWhisper.cooldown = Math.max(0, 
state.whaleWhisper.cooldown - d);
  player\src\main.js:4244:      if (state.exhibitId === 'scuba') {
  player\src\main.js:4245:        stepWhaleWelcome(d);
> Zippieland_Scoping_Spec.md:152:## 6. Quality bar: "No Crappy AI 3D" (Hard Policy)
  Zippieland_Scoping_Spec.md:153:
  Zippieland_Scoping_Spec.md:154:1. **No AI-generated meshes ship.** Never use text-to-3D or image-to-3D geometry as 
shipping meshes or as "cleaned-up" base meshes.
  Zippieland_Scoping_Spec.md:155:2. **No unreviewed AI textures ship.** Materials come from hand authoring, real 
photography/photogrammetry we hold rights to, or curated **CC0 PBR libraries** (Poly Haven, ambientCG) logged in 
`ASSET_LEDGER.csv`.
  Zippieland_Scoping_Spec.md:156:3. **Allowed AI uses:** archival research, reference moodboards (never shipped), 
converter/engine code, tooling, documentation, and QA automation.
  Zippieland_Scoping_Spec.md:157:4. **Asset acceptance gates (all mandatory):**
  Zippieland_Scoping_Spec.md:158:   - **Fidelity & Greybox Gate:** Mandatory **in-headset greybox scale check before 
sculpting** (e.g., `BARREL.PLG` is `550` units x `6` = `3.30 m` at `0.001 m/unit`). Registered hero cameras/sockets 
agree within `1 mm`; overlay against Original at source pivot matches silhouette, attachment points, and resolved 
`##MULTI` motion states.
  Zippieland_Scoping_Spec.md:159:   - **Topology:** clean quads in `.blend`, triangulated export, zero non-manifold 
edges/stray verts (permitting intentional open canvas and archival double-sided sheets); silhouette-driven polygon 
spend.
  Zippieland_Scoping_Spec.md:160:   - **UVs & Bake:** consistent texel density (checking extreme WLD plank scales), 
grain direction follows wood/spokes, clean MikkTSpace normal bakes inspected at arm's length.
  Zippieland_Scoping_Spec.md:161:   - **Materials:** physically plausible dielectric/metal values verified under 
neutral HDRI and underwater lighting (`<= 5%` linear-luminance parity target between Quest and portable preview away 
from edges/highlights; no plastic uniform roughness, no baked albedo shadows).
  Zippieland_Scoping_Spec.md:162:   - **Budget & Validation:** within 4.1 Quest starting ceilings, LOD0-LOD2, Khronos 
Validator = 0 errors, verified in Unity **and** Godot, approved by Jeffrey via 3-distance side-by-side renders (0.5 m, 
deck distance, far) plus in-headset review.
  Zippieland_Scoping_Spec.md:163:5. **Gold-standard benchmark:** Finish **`SCUBA/BARREL.PLG`** first (`24` verts, `20` 
faces, **`44` tris** = 18 quads + 2 hexagonal caps  beveled wet timber staves, irregular rim, 2 corroded iron hoops, 
distinct wet end-grain roughness), then `PLANKS.PLG`, `WHEEL.PLG` (`56` tris), and 3-frame `SAIL.PLG` (matching 
resolved `userep` order) as one approved family before commissioning additional props.
336       "alias": "frame",
472       "alias": "rear_axle",
676       "alias": "front_axle",
1968       "alias": "steering_wheel",
2308       "alias": "driverdoor",



codex
# Astra QA Review #34 — Sprint 34 Sign-Off

**1994 Car Ride — “The Wind Remembers”**  
`feat/overnight-webxr-vertical-slice` · **0 Meshy credits**

## 09b — Visual review

**[09b_car_wind_airplane.png](qa_screenshots/09b_car_wind_airplane.png)**

The reframing succeeds. The cobalt roadster is visible nose-to-tail, the cyan ribbon sweeps gracefully across the 
door, and the forward-facing paper airplane floats distinctly above the cockpit. The glowing tail adds genuine charm 
without overwhelming the 1994 polygonal aesthetic.

The banner is readable, and the entire bottom dock fits comfortably within the 1440 × 900 viewport.

## Technical verification

| Check | Result |
|---|---|
| −X forward, +Z driver side, +Y up | ✅ Confirmed against converted CAR.WLD placements |
| `rotateY(-Math.PI * 0.5)` nose alignment | ✅ Correct |
| Landing pitch, roll and scale easing | ✅ Pass, minor transition polish below |
| GPU resource disposal | ✅ Geometry, materials, textures and references covered |
| Original and Split Lens rejection | ✅ Pass |
| `origUntouched` | ✅ True throughout all four car snapshots |
| Racing `planeInFrustum` | ✅ True |
| Enter VR right edge | ✅ 1239.09 ≤ 1438 px |
| `car_wind_proven` | ✅ True |
| `dragon_puppets_proven` | ✅ True |
| Console / page errors | ✅ 0 / 0 |

All four Astra #33 polish items are confirmed, including strict 30-entry passport validation, the firefly position 
handoff, effective visibility counting, and the explicit catching-phase assertion with halo visibility.

**§6 Archival Purity remains intact.** Enhanced-only procedural additions preserve the Original scene.

## Sprint 35 — Tiny non-blocking polish

1. **Smooth the landing handoff.** Racing ends at approximately zero roll and −0.16 rad pitch, while landing begins at 
+0.18 and −0.08 respectively. Match those endpoints to eliminate the small angular discontinuity.
2. **Add a landing capture.** The saved landing sample reports `planeInFrustum: false` as the roadster leaves the 
fixed QA camera. Reframe at landing to visually verify the dashboard touchdown.
3. **Improve airplane contrast.** A slightly brighter paper face would separate it more clearly from the mint-green 
trees.

*Review scope was read-only, using direct screenshot inspection, source inspection and the existing QA report. No 
fresh browser or headset run was performed.*

## Verdict: 🟢 GO

| Category | Score |
|---|---:|
| 09b Visual & Framing | **9.5/10** |
| Craft & Motion | **9.6/10** |
| Archival Purity | **10/10** |
| **Overall Sprint 34** | **9.7/10** |

**Sprint 34 signed off.** Proceed to Milestone Sprint 35 — *1997 Monolith: “The Monolith Blinks”* · **0 cr**.
tokens used
36,076
# Astra QA Review #34 — Sprint 34 Sign-Off

**1994 Car Ride — “The Wind Remembers”**  
`feat/overnight-webxr-vertical-slice` · **0 Meshy credits**

## 09b — Visual review

**[09b_car_wind_airplane.png](qa_screenshots/09b_car_wind_airplane.png)**

The reframing succeeds. The cobalt roadster is visible nose-to-tail, the cyan ribbon sweeps gracefully across the door, and the forward-facing paper airplane floats distinctly above the cockpit. The glowing tail adds genuine charm without overwhelming the 1994 polygonal aesthetic.

The banner is readable, and the entire bottom dock fits comfortably within the 1440 × 900 viewport.

## Technical verification

| Check | Result |
|---|---|
| −X forward, +Z driver side, +Y up | ✅ Confirmed against converted CAR.WLD placements |
| `rotateY(-Math.PI * 0.5)` nose alignment | ✅ Correct |
| Landing pitch, roll and scale easing | ✅ Pass, minor transition polish below |
| GPU resource disposal | ✅ Geometry, materials, textures and references covered |
| Original and Split Lens rejection | ✅ Pass |
| `origUntouched` | ✅ True throughout all four car snapshots |
| Racing `planeInFrustum` | ✅ True |
| Enter VR right edge | ✅ 1239.09 ≤ 1438 px |
| `car_wind_proven` | ✅ True |
| `dragon_puppets_proven` | ✅ True |
| Console / page errors | ✅ 0 / 0 |

All four Astra #33 polish items are confirmed, including strict 30-entry passport validation, the firefly position handoff, effective visibility counting, and the explicit catching-phase assertion with halo visibility.

**§6 Archival Purity remains intact.** Enhanced-only procedural additions preserve the Original scene.

## Sprint 35 — Tiny non-blocking polish

1. **Smooth the landing handoff.** Racing ends at approximately zero roll and −0.16 rad pitch, while landing begins at +0.18 and −0.08 respectively. Match those endpoints to eliminate the small angular discontinuity.
2. **Add a landing capture.** The saved landing sample reports `planeInFrustum: false` as the roadster leaves the fixed QA camera. Reframe at landing to visually verify the dashboard touchdown.
3. **Improve airplane contrast.** A slightly brighter paper face would separate it more clearly from the mint-green trees.

*Review scope was read-only, using direct screenshot inspection, source inspection and the existing QA report. No fresh browser or headset run was performed.*

## Verdict: 🟢 GO

| Category | Score |
|---|---:|
| 09b Visual & Framing | **9.5/10** |
| Craft & Motion | **9.6/10** |
| Archival Purity | **10/10** |
| **Overall Sprint 34** | **9.7/10** |

**Sprint 34 signed off.** Proceed to Milestone Sprint 35 — *1997 Monolith: “The Monolith Blinks”* · **0 cr**.
