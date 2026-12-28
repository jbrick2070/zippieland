# Sprint 52 — THE IMPOSSIBLE QUARTET

*Four performers. Four different worlds. One concert that could never have happened in the 1990s.*

### The moment

You give the drums to the **1992 Virtual Hand**, frozen in a peace sign.
You give the bass to the **1995 SCUBA whale**.
The Figures dragon takes synths. The Temple Orb takes FX.

Return to the Festival Hub and press **B — Call the Band**.

Four razor-thin, luminous silhouettes appear in front of you.
They turn sideways, unfold into solid, flat-shaded miniatures, and begin performing together.

**The hand is still making your peace sign.**

The whale swims through the bassline. The dragon rises with the synths.
The Orb breathes green. You can walk around them and hear each instrument separately.

Every miniature carries a small museum label identifying its original year, world and instrument.

### Why this is the flagship

Sprint 50 lets visitors rearrange a room. Sprint 51 lets them author a performance.
**Sprint 52 lets them curate an ensemble across thirty years of virtual history.**

The particularly beautiful discovery is how inexpensive this is. I measured the converted GLBs.

| Performer | Actual triangles | Role |
|---|---:|---|
| 1992 Hand, including fingers | 122 | Drums |
| 1995 Whale | 70 | Bass |
| 1995 Dragon | 527 | Synths |
| 1997 Temple Orb | 912 | FX |
| **Entire quartet** | **1,631** | **6 HRTF panners** |

### Implementation — approximately 40–45 minutes

- **`player/src/visuals/house-band.js`** — On successful `inhabit()`, capture the selected Enhanced host's current pose. Bake its visible descendant triangles through their world matrices into an independent, centered position buffer.
- Keep the latest successful capture per role in session memory. Cap each at 1,024 triangles, with a role-stone fallback. Release removes the matching capture.
- Preserve `zippieland_house_band_v1` unchanged. Session-only sculptures avoid serialization and additional model loading.
- **NEW `player/src/hub/impossible-quartet.js`** — Four owned `BufferGeometry` meshes, flat-shaded `ROLE_COLORS`, four caption sprites and one shared circular stage.
- Arrange performers on a 3.4 m radius crescent, anchored once from the visitor's world pose. Each miniature fits inside 0.75 m.
- **`player/src/hub/festival-hub.js`** — Register with `cancelOtherHubPerformances()` and suppress competing ceremonies and ambient portal pulses during playback.
- **`player/src/main.js`** — Extend the existing B binding into Hub mode. Route the existing Quest wrist **Band** callback to the same function. Preserve Gap's B binding.

### State machine

| Phase | Duration | Behaviour |
|---|---:|---|
| `IDLE` | — | No stage or overrides |
| `UNFOLD` | 2.4 s | Staggered silhouette-to-sculpture reveal |
| `PERFORM` | 12 s | Role-specific motion, reactivity and spatial audio |
| `BOW` | 1.6 s | Synchronized bow, flatten and fade |
| `IDLE` | — | Dispose stage, restore orbit |

One captured performer is enough. Missing roles remain in their ordinary orbits.
Press B again to dismiss. No automatic playback or camera movement.

### Audio and archival guarantees

- Reuse the **current Hub Studio mix**, preserving its existing synchronization.
- Call `setStemWorldOverride()` before `updateListener()` using each sculpture's world position. Retain the existing 0.6-second glide and stereo spread.
- Require Hub, Auto, audible Studio playback, 3D spatial mode and enabled reactivity.
- Immediately clear overrides on interruption, navigation or eligibility loss.
- Zero AI meshes, GLB fetches, new audio assets or retained exhibit references.
- Original, Split Lens and Time Lens cannot capture performers. Original retains its synchronous audio and reactivity hard-off. `sources/` and `credits/` remain untouched.

### Deterministic Playwright acceptance

Extend `tools/qa/capture_screenshots.py` and expose `getQuartetState()`.

1. Set `setQaManualClock(true)`, pose Hand to `peace`, then inhabit all four fixtures across rooms.
2. Return to Hub. Assert four retained poses, correct host IDs, bounded geometry and unchanged archival node digests within each visit.
3. Pass `getReactiveState()` through the Hub branch of `stepSim()`. Inject fixed reactive values.
4. Capture `52a_unfold.png`, `52b_impossible_quartet.png`, `52c_bow.png` at 1.2, 6 and 15 seconds.
5. Poll actual Web Audio panner bearings and stereo midpoints after blend settles. Test wrist activation and translated XR rig placement.
6. Interrupt with Recollect, stereo and Original navigation. Assert zero residual overrides, zero Original Studio playback and zero reactive energy.
7. Require **8/8 `ARCHIVAL_SHA256` matches** before and after QA. Finish with a Quest 3 headset smoke test.

### Two runner-ups

**② THE WHALE WRITES BACK** — Save 48 normalized samples of the completed Gap migration. Back in SCUBA, dropping a stem onto the whale makes that stone swim your handwritten signature backwards through the water, carrying its own HRTF channel home. `whale-migration.js` + `house-band.js`.

**③ THE LISTENING DOORS** — In the Hub, dwelling on a discovered portal draws one live Hub stem toward its threshold. Sweep between portals to hear the architecture rearrange the mix. Reuse `portalCards`, controller rays and existing panner overrides. No additional decoders.

**My vote is the Quartet.** The photograph of a 1992 peace-sign hand playing drums beside a 1995 whale is the kind of image that could become Zippieland's identity.