# Formal Read-Only QA Review #45
## Zippieland — The Museum Remembers Your Journey

**Reviewer:** Codex Astra  
**Baseline:** `e5c7284`  
**Verdict:** **HOLD**

The milestone delivers a compelling personal museum, excellent resource ownership and all four Sprint 44 carryovers. Three reproducible interaction and persistence defects prevent formal sign-off.

## 1. Milestone scores

| Category | Score |
|---|---:|
| **Overall Sprint 45** | **9.0/10** |
| Craft & Disposal Safety | **9.4/10** |
| Archival Purity | **10/10** |

## 2. Individual shot scores

All five screenshots were visually inspected at their supplied 1440 × 900 resolution.

| Shot | Score | Critique |
|---|---:|---|
| **01n — Partial Journey** | **9.2/10** | The five-memory golden arc communicates progression beautifully. Upper miniatures compete slightly with the portal signage. |
| **01o — Complete Journey** | **9.6/10** | A convincing ceremonial composition. The Astrolabe remains central, the Curator provides scale, and the thirteen motifs form a distinctive personal collection. |
| **01p — Journey Selection** | **9.7/10** | The lowered caption at `(0, -1.15, 9.2)` successfully clears the bottom miniatures. Excellent cyan framing and visual hierarchy. The smallest instruction text could be larger. |
| **10c — Room Work** | **9.7/10** | Warm, convincing footprints lead toward the illuminated desk. Minor stippling persists on the nearest footprint. |
| **10e — 100 mm Seam** | **9.8/10** | The cyan measuring brackets make the archival anomaly immediately understandable without overwhelming the original geometry. |

## 3. Verification results

| Check | Result |
|---|---|
| `git diff e5c7284 -- player tools` | Reviewed |
| `git diff --name-only main -- sources credits` | **Empty** |
| New Journey controller | Reviewed independently |
| JavaScript and Python syntax | Pass |
| QA boolean assertions | **85/85 passed** |
| Console / page errors | **0 / 0** |
| Screenshot inventory | **87 PNGs** |
| Protected SHA-256 hashes | **8/8 independently matched** |
| Natural showcase completions | 13/13 |
| Canonical miniature selection | 13/13 independently resolved |
| Minimum reported centre separation | 48.2 px |
| Minimum reported Astrolabe clearance | 0.784 m |
| Full crown | 102 draw calls, 14,448 triangles |
| Renderer memory before/after stress | 799/54 → 799/54 |
| Independent 51-cycle disposal test | 3,468 disposals, zero duplicates, zero retained owned resources |

All three new report gates are green.

- `sprint44_carryovers_proven`
- `journey_recollect_proven`
- `journey_selection_proven`

The findings below identify gaps in their coverage.

## 4. Sprint 44 carryovers audit — 4/4 PASS

| Carryover | Result | Evidence |
|---|---|---|
| Footstep elevation and winding | **PASS** | Both offsets raised to `0.010`. Independently verified 16 footprints, 64 upward triangles and 64/64 FrontSide ray hits. `room-remembers.js:598–610` |
| OGRE X-Ray polish restoration | **PASS** | Restoration sampled immediately after disabling X-Ray, before edition reset. `capture_screenshots.py:993` |
| Room final disposal | **PASS** | Samples cleared, polish reset and misleading fallback removed. Independently reproduced clean disposal. `room-remembers.js:1234–1239,1291` |
| Rendered seam brackets | **PASS** | Four segments, opacity 0.92, 384 qualifying cyan pixels and 0.100 m gap. Visually confirmed. `capture_screenshots.py:706–714,834–836` |

The remaining footprint stippling is cosmetic and non-blocking.

## 5. Ranked findings

### P0 — Critical

**None identified.** No archival modification, catastrophic disposal failure or critical regression was observed.

### P1 — Release blockers

#### P1.1 — XR controllers overwrite each other's hover state

`player/src/main.js:6825–6837`  
`player/src/hub/journey-recollection.js:555–604`

Independently reproduced both failures.

- A left-controller hit followed by a right-controller miss clears the valid highlight and caption.
- A proximity acquisition at 0.25 m loses its expected 0.35 m hysteresis after intervening ray misses.

Resolve all controller candidates together, retain ownership by input source and apply one final hover decision per frame.

#### P1.2 — Passport gaze can silently dismiss Recollect

`player/src/hub/festival-hub.js:1010–1013,3175–3185,4111–4128`

Pointing the camera at an earned Passport badge dismissed an active crown after approximately 0.55 seconds in my isolated Hub test. Reopening Recollect under the same gaze dismissed it again on the next update.

Suppress automatic Passport gaze while recollecting and reset accumulated dwell during handoff.

#### P1.3 — Malformed unrelated storage can erase journey progress

`player/src/main.js:86–128,132–140,1836`

The showcase loader shares a single exception handler with older Passport records. I reproduced a valid thirteen-memory collection loading as empty when the Maestro record contained malformed JSON. The subsequent save overwrote the valid collection with `[]`.

Parse and validate each storage key independently. Add a regression covering corrupted legacy data alongside valid journey progress.

### P2 — Craft and regression coverage

| Finding | Evidence and recommendation |
|---|---|
| Stale portal illumination | `festival-hub.js:3175–3185,4223–4231` — Passport, Homecoming and Constellation interruptions can preserve boosted portal lighting throughout Recollect. Restore portal defaults during handoff. |
| Stale dock highlight | `festival-hub.js:3152`, `main.js:7982` — The Journey state callback is exposed but unwired. Competing performances can cancel the crown without clearing its active button styling. |
| Hover hit-volume mismatch | `journey-recollection.js:405,659–664` — The raised Temple motif extended to 1.41 times its hit-sphere radius in independent testing. Keep visible hover geometry selectable. |
| Rendering budget | `journey-recollection.js:364–390,424–425` — The full crown reports 102 draw calls against the design target of approximately 40. Batch repeated primitives where practical. |
| Provenance precision | `journey-recollection.js:16–30,186–193` — Hardcoded metadata overrides catalog dates, including OGRE's 1992–1994 range and Monolith's 1997–1998 range. Prefer authoritative catalog metadata. |
| QA false-positive exposure | `capture_screenshots.py:3283–3294,3322–3335,3367–3389,3412–3447` — The sanitization fixture is overwritten before reload, the natural completion gate accepts five, stress cycles never render between iterations, and selection uses a debug helper without verifying every requested entry flag. Strengthen these assertions. |

## 6. Archival and disposal assessment

**Archival Purity remains 10/10.** All eight protected captures match their pinned hashes on disk. The requested `sources` and `credits` comparison is empty.

The Journey controller's ownership sets, lifetime `WeakSet` guard, shared primitive geometries and deterministic teardown are particularly strong.

The new controller and three Journey screenshots remain untracked in the reviewed working tree. Include them in the eventual milestone commit.

## 7. Sprint 46 hook

### *The Curator Walks Your Journey*

Let the Curator conduct a guided retrospective in personal completion order. Each miniature briefly performs its signature movement while displaying the recovered work's creator, year and source format.

Reuse the existing collection and procedural geometry. **Additional Meshy credits required — 0.**

---

## Formal acceptance

**HOLD pending resolution of P1.1–P1.3.**

Sprint 44 carryovers are formally accepted, **4/4**. Sprint 45 is visually successful and disposal-safe, with a focused corrective pass required before milestone acceptance.

This was a strictly read-only review. I inspected the supplied captures, reviewed the diff and telemetry, independently verified hashes, and executed isolated in-memory Three.js tests with mocked browser dependencies. I did not rerun the screenshot-generating Playwright suite or test physical XR hardware. No files were edited.
