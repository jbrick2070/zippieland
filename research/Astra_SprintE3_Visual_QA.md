# Zippieland · Sprint E3 Creative Director Review

**Overall score: 8.8/10 — up from 8.2/10 in E2.**  
**🟢 GO for Sprint F · 🟡 HOLD for public Quest release.**

Zippieland is developing a distinctive identity. The Time Lens explains why this museum exists, the Stairway gives visitors a reason to explore it, and the Squish Machine gives them a reason to stay.

The biggest improvement is Castle Aurora. The strongest attraction remains the Time Lens.

## 1. Per-shot scorecard

| Exhibit | E2 | E3 | Change | Verdict |
|---|---:|---:|---:|---|
| 15 · Temple of the Orb | 9.1 | **9.3** | +0.2 | 🟢 Showcase |
| 16 · Stairway of Secrets | — | **8.3** | New | 🟡 Polish |
| 17 · The Squish Machine | 8.4 | **8.9** | +0.5 | 🟢 GO |
| 18 · SCUBA Time Lens | 8.6 | **9.4** | +0.8 | 🟢 Signature attraction |
| 19 · Castle Electric Aurora | 6.7 | **8.1** | +1.4 | 🟡 Polish |
| **Overall** | **8.2** | **8.8** | **+0.6** | **GO for F** |

### 15 · Temple of the Orb — 9.3/10

The strongest architectural composition in Zippieland.

The cyan orbital lines, restrained halo, receding vaults and warm marble create an excellent visual procession toward the artifact. The reduced illumination works.

**Remaining polish**

- Foreground marble still exhibits conspicuous vertical stretching and crushed black patches.
- The pyramid could use slightly stronger contact shading where it meets the pedestal.
- Preserve the present halo intensity. More bloom would compromise the orbital detail.

**Art direction signed off.** Invest the next iteration in interaction.

### 16 · Stairway of Secrets — 8.3/10

This has enormous potential as Zippieland's progression hub. The six suspended doors and impossible staircases are wonderfully surreal.

Three visible problems remain.

- **Foreground seal looks inactive.** Its grey-brown inner disc resembles an empty socket despite the 6/6 celebration. The rotating gold/cyan color blend produces a muddy intermediate color against the purple sky.
- **Banner intersects the highest seal.** The top-center crown disappears behind the celebration banner.
- **Sky highlights are overexposed.** The upper-left cyan-white regions wash out both crowns and door materials.

The implementation confirms that celebrated inner discs oscillate between **28% and 56% opacity** in [main.js](player/src/main.js#L932).

I would replace the flat fill with a procedural radial falloff, retain a transparent center, introduce a brighter inner rim, and reduce peak sky luminance approximately 25%. Raise the banner until it clears the entire crown animation envelope.

Keep all six original doorways and staircase transforms untouched.

### 17 · The Squish Machine — 8.9/10

The camera correction is excellent. The complete stage, chrome reflections and timing board finally make this feel like a finished arcade attraction.

**Two remaining visual issues**

- The side shadows sit too far inward beneath the balls.
- The judgement text is small, and the simultaneous `PERFECT SQUISH!` board and `Already scored this squish` toast send conflicting signals.

I checked the original WRL and converted GLB. The shared pivot at `(0, 4, 0)` and rod arrangement are correct. **Do not reposition the rods.**

The shadow issue has a concrete cause. [main.js, lines 1157–1166](player/src/main.js#L1157) computes bounding boxes around entire `Swingee` groups, including their rods. Project the individual `Ball` mesh centers onto the stage instead.

Also clear the previous judgement when a new cycle begins, and suppress the duplicate-hit toast immediately following a successful hit.

### 18 · SCUBA Time Lens — 9.4/10

**This is the marketing screenshot.**

The masts crossing the historical boundary communicate the entire museum concept instantly. The original blue sky, flat-shaded sails and modern underwater caustics make an extraordinary juxtaposition.

The cyan-to-gold bezel is legible, distinctive and appropriately luminous. I would keep its current visual weight.

One technical refinement remains. The bezel widths in [main.js](player/src/main.js#L1096) are normalized screen coordinates. They will grow with rendering resolution. Use pixel-aware widths on desktop and a consistent angular or physical width in VR.

The promotional copy should also derive the date from exhibit metadata. Virtual SCUBA is labeled **c. 1995**, while the toast says **1992**.

### 19 · Castle Electric Aurora — 8.1/10

The largest improvement of E3. The indigo sky, emerald curtains, stars and magenta roof edges finally establish a convincing night mood.

**The sky is more beautiful than the castle.** That is the remaining art-direction problem.

- The perfectly straight horizon is still conspicuous, especially on the left.
- The front towers merge into a dark blue-grey mass.
- The moon resembles a defocused glowing sphere.
- The entrance lacks a visual destination.

For F, feather the aurora into the atmospheric horizon, match the distant ground and sky luminance, add a restrained cool grazing light across the limestone, and sharpen the moon's inner disc while retaining its halo.

A subtle warm illumination around the **existing entrance** would provide a focal point without adding architectural geometry.

## 2. Remaining engineering gates

I reviewed the current branch, source files, converted Squisher hierarchy and saved QA report. The E2 emission corrections, single-hit gate and sampled SCUBA sky parity are supported by the implementation and recorded results.

I found four additional release-relevant issues.

| Priority | Finding | Required correction |
|---|---|---|
| **P0** | Whale Whisperer permits three immediate calls | Enforce cooldown centrally across gaze, click, dock and wrist inputs. |
| **P0** | Time Lens parity is incomplete across exhibits | Share Original background and exposure configuration between rendering paths. |
| **P0** | XR visitor position and handedness assumptions | Use world-space headset position and actual controller handedness. |
| **P1** | Stairway and Squish feedback inconsistencies | Correct seal appearance, banner clearance, shadow tracking and stale judgements. |

### Whale Whisperer has a scoring loophole

[triggerWhaleAnswer()](player/src/main.js#L969) sets a three-second cooldown but does not check it before incrementing progress. Only the gaze path enforces the cooldown.

The [QA script](tools/qa/capture_screenshots.py#L352) actually awards the stamp through three consecutive immediate calls.

Require three distinct accepted encounters. Verify that three rapid button presses produce `1/3`, followed by valid subsequent encounters and a restored stamp after reloading. The existing reload test checks discovered-world count only.

### Time Lens parity needs a museum-wide test

The recorded SCUBA sample is excellent, with both sky values exactly `[0, 0, 156]`.

However, the [lens background lookup](player/src/main.js#L1814) falls back to `#141c2c` for multiple rooms whose [standalone Original backgrounds](player/src/main.js#L232) differ.

| Exhibit | Standalone Original | Lens fallback |
|---|---|---|
| Castle | `#162d5e` | `#141c2c` |
| Temple | `#040b18` | `#141c2c` |
| Stairway | `#020410` | `#141c2c` |
| Squisher | `#000000` | `#141c2c` |

Several Original exposure values differ from the lens's fixed `1.0` as well. Test sky, diffuse surfaces, emissive rings and transparent materials across every exhibit at identical simulation times.

### WebXR needs a physical-headset gate

The fifth wrist action is wired correctly. However, [xr-rig.js](player/src/xr/xr-rig.js#L32) assumes controller index 1 is the left hand, while [whale targeting](player/src/main.js#L1633) combines world-space whale coordinates with local camera position.

Bind the HUD through actual input-source handedness. Use headset world coordinates after locomotion, and verify that exhibit entry positions move the XR rig appropriately.

## 3. Top three Sprint F moves

### 🥇 1. Controller-mounted WebXR Time Lens

**Make this the defining Zippieland interaction.**

Visitors raise a handheld lens and physically sweep it across the shipwreck, revealing the original historical rendering through the aperture.

- Controller-mounted, world-space circular aperture.
- Correct stereo perspective and occlusion for each eye.
- Shared simulation clock and identical source geometry.
- Render only the necessary lens region where practical.
- Gentle haptic feedback on activation.

The current render path explicitly excludes immersive XR. This is the highest-value technical investment in F.

### 🥈 2. Temple Orb — Resonance Ritual

Give the museum's best-looking artifact its best interaction.

- Aim both controller rays toward the orb.
- Bring the hands into a comfortable aligned position.
- Build resonance through synchronized light, spatial sound and gentle haptics.
- Trigger the existing authored 12-second orbital sequence.
- Award an **Orb Keeper** passport stamp.

Preserve the existing VRML animation curves, pivots and geometry. The ritual controls activation and supplementary feedback. Retain one-handed and desktop alternatives.

### 🥉 3. The Living Passport — Hub MSDF plaques

Connect the individual attractions into a coherent museum visit.

Give each existing portal a crisp, distance-readable plaque containing its title, historical year, author and discovery status. Add a wrist-accessible passport showing completed discoveries, missing seals and earned achievements.

Use this same visual language for Stairway crowns, the Squish scoreboard and Whale Whisperer progress.

**Dungeon Torch is next in the queue.** I would finish this shared navigation and reward system before opening another exhibition wing.

## 4. Sprint F release acceptance

| Gate | Target |
|---|---|
| Visual quality | Overall **9.0+**, no featured shot below 8.5 |
| Historical fidelity | Original/lens parity across every exhibit |
| Interaction | No duplicate rewards or stale progress |
| Quest performance | 72 Hz, app p95 ≤13.89 ms, GPU p95 ≤11.5 ms |
| Endurance | Warmed 20-minute Quest 3/3S sessions, stable memory across 10 visits |
| §6 compliance | Zero AI-generated meshes, preserved source geometry, pivots and motion |

The performance targets follow the existing project specification. Physical headset performance, stereo comfort and controller behavior remain unverified in this review.

---

**Creative Director verdict — GO for Sprint F.**

E3 has established three genuinely compelling attractions. Protect the historical fidelity, close the remaining interaction loopholes, and make the Time Lens something visitors can physically hold.

That is the experience I would build the Quest trailer around.

*Read-only review completed. No files modified.*