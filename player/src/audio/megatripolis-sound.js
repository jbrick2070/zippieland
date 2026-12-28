/**
 * Megatripolis Sound System & BYO Music Deck (Sprint 46 — strictly tagged NEW).
 *
 * Authentic late-1990s London Heaven / Megatripolis multi-room Web Audio engine:
 * - Synthesizes period-accurate hardware (TR-909, TR-808, TB-303 w/ overdrive,
 *   Juno-106 / Korg M1 / Prophet-5 chords, DX7 FM bells, RE-201 Space Echo delay)
 *   AND live acoustic percussion/ceremonial instruments (djembe, tabla, frame drum,
 *   didgeridoo, Tibetan bronze gong, bamboo flute, kalimba).
 * - Automatically mutes built-in synthesis in Original 1990s archival mode so
 *   10/10 Archival Purity is strictly preserved.
 * - Ducks cleanly during Temple's authentic 1997 willow1.wav playback and stays
 *   quiet by default inside Synthesizer Keyboard (with an optional Jam Beat toggle).
 * - Includes a zero-upload local BYO "Your Music" Deck (drag-and-drop / file picker
 *   for MP3/WAV/OGG/M4A/FLAC + CORS-safe HTTP/HTTPS stream URLs) routed through a
 *   shared AnalyserNode for live spectrum & Hub light reactivity.
 */

export const LOCK_CHANNELS = [
  { id: 'hub', label: 'Main Room · Acid House (126)' },
  { id: 'car', label: 'Rowland 303/909 Acid (138)' },
  { id: 'gap', label: 'Ambient Cauldron · Live Drums (88)' },
  { id: 'scuba', label: 'Telepathic Fish · Dub (112)' },
  { id: 'figures', label: 'Main Floor · Tribal Break (132)' },
  { id: 'room', label: 'VirtualiTea · 1992 Electro (108)' },
  { id: 'hand', label: 'VirtualiTea · Glassy IDM (114)' },
  { id: 'ogre_gallery', label: 'Cauldron Garden · Desert (96)' },
  { id: 'slabs', label: 'Foyer · Minimal Dub (118)' },
  { id: 'monolith', label: 'Cauldron Fire · Ritual (122)' },
  { id: 'temple', label: 'Sacred · Psybient (82)' },
  { id: 'castle', label: 'Chillout · Proto-Trance (116)' },
  { id: 'stairway', label: 'Corridor · Prog House (124)' },
  { id: 'squisher', label: 'Arcade · Acid Electro (120)' },
  { id: 'keyboard', label: 'Soundcheck · Jam Loop (120)' },
];

export const MEGATRIPOLIS_PROFILES = {
  hub: {
    id: 'hub',
    roomLabel: 'Main Room Entrance',
    genre: 'Progressive / Acid House',
    bpm: 126,
    keyLabel: 'F Dorian',
    scaleMidi: [41, 43, 44, 46, 48, 50, 51, 53],
    chords: [
      [53, 56, 60, 63, 67], // Fm9
      [55, 58, 62, 65],     // Gm7
      [51, 55, 58, 62],     // Ebmaj7
      [58, 62, 65, 68],     // Bb7 (Dorian IV7)
    ],
    acidPattern: [
      { n: 0, a: 1, s: 0 }, null, { n: 0, a: 0, s: 0 }, { n: 3, a: 0, s: 1 },
      null, { n: 7, a: 1, s: 0 }, { n: 5, a: 0, s: 0 }, null,
      { n: 0, a: 0, s: 0 }, null, { n: 2, a: 1, s: 1 }, { n: 4, a: 0, s: 0 },
      null, { n: 6, a: 0, s: 0 }, { n: 3, a: 1, s: 0 }, null,
    ],
    drumStyle: 'house909',
    instruments: 'TR-909 · TB-303 · Korg M1 · RE-201',
    defaultQuiet: false,
    overdrive: 0.25,
    baseCutoff: 980,
    droneMidi: 41,
  },
  gap: {
    id: 'gap',
    roomLabel: 'The Ambient Cauldron',
    genre: 'Shamanic Dub + Live Drums',
    bpm: 88,
    keyLabel: 'D Dorian',
    scaleMidi: [38, 40, 41, 43, 45, 47, 48, 50],
    chords: [
      [50, 53, 57, 60, 64], // Dm9
      [55, 59, 62, 65],     // G7 (Dorian IV)
      [53, 57, 60, 64],     // Fmaj7
      [50, 53, 57, 60, 67], // Dm11
    ],
    acidPattern: [
      null, null, null, null, null, null, null, null,
      null, null, null, null, null, null, null, null,
    ],
    drumStyle: 'cauldron',
    instruments: 'Didgeridoo · Tabla · Djembe · Gong · RE-201',
    defaultQuiet: false,
    overdrive: 0.05,
    baseCutoff: 620,
    droneMidi: 38,
  },
  scuba: {
    id: 'scuba',
    roomLabel: 'Telepathic Fish / Foyer',
    genre: 'Aquatic Dub Techno',
    bpm: 112,
    keyLabel: 'C Dorian',
    scaleMidi: [36, 38, 39, 41, 43, 45, 46, 48],
    chords: [
      [48, 51, 55, 58, 62], // Cm9
      [53, 57, 60, 63],     // F7
      [46, 50, 53, 57],     // Bbmaj7
      [51, 55, 58, 62],     // Ebmaj7
    ],
    acidPattern: [
      { n: 0, a: 0, s: 0 }, null, null, null,
      null, null, { n: 4, a: 0, s: 1 }, null,
      { n: 2, a: 0, s: 0 }, null, null, null,
      null, { n: 6, a: 1, s: 0 }, null, null,
    ],
    drumStyle: 'dub808',
    instruments: 'TR-808 · Juno-106 · Kalimba · Space Echo',
    defaultQuiet: false,
    overdrive: 0.08,
    baseCutoff: 760,
    droneMidi: 36,
  },
  car: {
    id: 'car',
    roomLabel: 'London Acid Warehouse',
    genre: 'Rowland the Bastard Acid Techno',
    bpm: 138,
    keyLabel: 'E Phrygian',
    scaleMidi: [40, 41, 43, 45, 47, 48, 50, 52],
    chords: [
      [52, 59, 62, 64], // E7(no3) open
      [53, 57, 60, 64], // Fmaj7 (bII Phrygian)
      [52, 59, 62, 64], // E7(no3) open
      [50, 53, 57, 60], // Dm7
    ],
    acidPattern: [
      { n: 0, a: 1, s: 0 }, { n: 0, a: 0, s: 0 }, { n: 1, a: 1, s: 1 }, { n: 0, a: 0, s: 0 },
      { n: 7, a: 1, s: 0 }, { n: 1, a: 0, s: 1 }, { n: 4, a: 1, s: 0 }, { n: 0, a: 0, s: 0 },
      { n: 0, a: 1, s: 0 }, { n: 3, a: 0, s: 1 }, { n: 1, a: 1, s: 0 }, { n: 5, a: 0, s: 1 },
      { n: 7, a: 1, s: 0 }, { n: 6, a: 0, s: 0 }, { n: 1, a: 1, s: 1 }, { n: 0, a: 1, s: 0 },
    ],
    drumStyle: 'acid909',
    instruments: 'TR-909 · Overdriven TB-303 · SH-101',
    defaultQuiet: false,
    overdrive: 0.78,
    baseCutoff: 1450,
    droneMidi: 40,
  },
  figures: {
    id: 'figures',
    roomLabel: 'Main Floor Live PA',
    genre: 'Tribal Breakbeat / Electro-Acid',
    bpm: 132,
    keyLabel: 'A Minor',
    scaleMidi: [45, 47, 48, 50, 52, 53, 55, 57],
    chords: [
      [57, 60, 64, 67], // Am7
      [53, 57, 60, 64], // Fmaj7
      [55, 59, 62, 64], // G6
      [52, 55, 59, 62], // Em7
    ],
    acidPattern: [
      { n: 0, a: 1, s: 0 }, null, { n: 2, a: 0, s: 1 }, { n: 4, a: 1, s: 0 },
      null, { n: 0, a: 0, s: 0 }, { n: 7, a: 1, s: 1 }, null,
      { n: 0, a: 1, s: 0 }, { n: 3, a: 0, s: 0 }, null, { n: 5, a: 1, s: 0 },
      { n: 4, a: 0, s: 1 }, null, { n: 2, a: 1, s: 0 }, null,
    ],
    drumStyle: 'tribalBreak',
    instruments: 'S1000 Breaks · Djembe/Conga · TB-303 · TR-808',
    defaultQuiet: false,
    overdrive: 0.45,
    baseCutoff: 1200,
    droneMidi: 45,
  },
  room: {
    id: 'room',
    roomLabel: 'The VirtualiTea Room',
    genre: '1992 UK IDM / Cyber-Ambient',
    bpm: 108,
    keyLabel: 'G Dorian',
    scaleMidi: [43, 45, 46, 48, 50, 52, 53, 55],
    chords: [
      [55, 58, 62, 65, 69], // Gm9
      [60, 64, 67, 70],     // C7
      [58, 62, 65, 69],     // Bbmaj7
      [53, 57, 60, 64],     // Fmaj7
    ],
    acidPattern: [
      { n: 0, a: 0, s: 0 }, null, null, { n: 4, a: 0, s: 0 },
      null, null, { n: 2, a: 1, s: 0 }, null,
      null, { n: 6, a: 0, s: 1 }, null, null,
      { n: 5, a: 0, s: 0 }, null, null, null,
    ],
    drumStyle: 'electro808',
    instruments: 'Yamaha DX7 · TR-808 Ticks · Analog Sub',
    defaultQuiet: false,
    overdrive: 0.12,
    baseCutoff: 880,
    droneMidi: 43,
  },
  hand: {
    id: 'hand',
    roomLabel: 'The VirtualiTea Room',
    genre: 'Glassy Electro-Ambient',
    bpm: 114,
    keyLabel: 'A Lydian',
    scaleMidi: [45, 47, 49, 51, 52, 54, 56, 57],
    chords: [
      [57, 61, 64, 68, 71], // Amaj9
      [59, 63, 66, 68],     // B6 (Lydian II)
      [54, 57, 61, 64],     // F#m7
      [56, 59, 63, 66],     // G#m7
    ],
    acidPattern: [
      null, null, { n: 0, a: 0, s: 0 }, null,
      null, { n: 3, a: 1, s: 0 }, null, { n: 4, a: 0, s: 0 },
      null, null, { n: 6, a: 0, s: 0 }, null,
      { n: 7, a: 1, s: 0 }, null, { n: 4, a: 0, s: 0 }, null,
    ],
    drumStyle: 'electro808',
    instruments: 'DX7 / TX81Z Bells · TR-808 · Wavestation',
    defaultQuiet: false,
    overdrive: 0.08,
    baseCutoff: 960,
    droneMidi: 45,
  },
  ogre_gallery: {
    id: 'ogre_gallery',
    roomLabel: 'Ambient Cauldron Garden',
    genre: 'Desert Tribal Ambient + Live Drums',
    bpm: 96,
    keyLabel: 'D Phrygian Dominant',
    scaleMidi: [38, 39, 42, 43, 45, 46, 48, 50],
    chords: [
      [50, 54, 57, 60], // D7 (Hijaz I)
      [51, 55, 58, 62], // Ebmaj7 (bII)
      [55, 58, 62],     // Gm (iv in D Phrygian Dominant)
      [50, 54, 57, 62], // D
    ],
    acidPattern: [
      null, null, null, null, null, null, null, null,
      null, null, null, null, null, null, null, null,
    ],
    drumStyle: 'cauldron',
    instruments: 'Frame Drum · Tabla · Bansuri · Didgeridoo · Prophet-5',
    defaultQuiet: false,
    overdrive: 0.08,
    baseCutoff: 700,
    droneMidi: 38,
  },
  slabs: {
    id: 'slabs',
    roomLabel: 'Foyer / Open Mind',
    genre: 'Minimal Dub Techno',
    bpm: 118,
    keyLabel: 'C Minor',
    scaleMidi: [36, 38, 39, 41, 43, 44, 46, 48],
    chords: [
      [48, 51, 55, 58], // Cm7
      [44, 48, 51, 55], // Abmaj7
      [41, 44, 48, 51], // Fm7
      [43, 46, 50, 53], // Gm7
    ],
    acidPattern: [
      { n: 0, a: 1, s: 0 }, null, null, { n: 0, a: 0, s: 0 },
      null, null, { n: 4, a: 0, s: 0 }, null,
      null, null, { n: 2, a: 1, s: 0 }, null,
      null, { n: 3, a: 0, s: 0 }, null, null,
    ],
    drumStyle: 'minimalDub',
    instruments: 'RE-201 Dub Chords · TR-909 Hats · Analog Sub',
    defaultQuiet: false,
    overdrive: 0.14,
    baseCutoff: 740,
    droneMidi: 36,
  },
  monolith: {
    id: 'monolith',
    roomLabel: 'Cauldron Fire Ritual',
    genre: 'Dark Tribal Goa / Ritual Dub',
    bpm: 122,
    keyLabel: 'E Phrygian',
    scaleMidi: [40, 41, 43, 45, 47, 48, 50, 52],
    chords: [
      [52, 55, 59, 62], // Em7
      [53, 57, 60, 64], // Fmaj7
      [55, 59, 62, 64], // G6
      [52, 59, 64, 67], // Em open
    ],
    acidPattern: [
      { n: 0, a: 1, s: 0 }, null, { n: 1, a: 1, s: 1 }, { n: 0, a: 0, s: 0 },
      null, { n: 0, a: 0, s: 0 }, { n: 4, a: 1, s: 0 }, null,
      { n: 0, a: 1, s: 0 }, null, { n: 1, a: 0, s: 1 }, null,
      { n: 7, a: 1, s: 0 }, { n: 6, a: 0, s: 0 }, { n: 1, a: 1, s: 0 }, null,
    ],
    drumStyle: 'ritualGoa',
    instruments: 'Djembe / Frame Drum · Gong · Low TB-303 · Flute',
    defaultQuiet: false,
    overdrive: 0.36,
    baseCutoff: 900,
    droneMidi: 40,
  },
  temple: {
    id: 'temple',
    roomLabel: 'Sacred Ambient Cauldron',
    genre: 'Kundalini Psybient',
    bpm: 82,
    keyLabel: 'F Lydian',
    scaleMidi: [41, 43, 45, 47, 48, 50, 52, 53],
    chords: [
      [53, 57, 60, 64, 67], // Fmaj9
      [55, 59, 62, 64],     // G6
      [52, 55, 59, 62],     // Em7
      [53, 57, 60, 67],     // Fadd9
    ],
    acidPattern: [
      null, null, null, null, null, null, null, null,
      null, null, null, null, null, null, null, null,
    ],
    drumStyle: 'sacred',
    instruments: 'Singing Bowls · Bronze Gongs · Slow Tabla · Pad',
    defaultQuiet: false,
    overdrive: 0.02,
    baseCutoff: 540,
    droneMidi: 41,
  },
  castle: {
    id: 'castle',
    roomLabel: 'Late-Night Chillout Tower',
    genre: 'Ethereal Proto-Trance',
    bpm: 116,
    keyLabel: 'G Mixolydian',
    scaleMidi: [43, 45, 47, 48, 50, 52, 53, 55],
    chords: [
      [55, 59, 62, 67, 69], // Gadd9
      [53, 57, 60, 64],     // Fmaj7 (Mixolydian bVII)
      [48, 52, 55, 59],     // Cmaj7
      [50, 53, 57, 60],     // Dm7
    ],
    acidPattern: [
      { n: 0, a: 0, s: 0 }, null, { n: 4, a: 0, s: 0 }, null,
      { n: 2, a: 1, s: 0 }, null, { n: 6, a: 0, s: 0 }, null,
      { n: 4, a: 0, s: 0 }, null, { n: 7, a: 1, s: 0 }, null,
      { n: 5, a: 0, s: 0 }, null, { n: 4, a: 0, s: 0 }, null,
    ],
    drumStyle: 'protoTrance',
    instruments: 'Juno-106 Arps · M1 Bell Pads · Shaker / Conga',
    defaultQuiet: false,
    overdrive: 0.10,
    baseCutoff: 1100,
    droneMidi: 43,
  },
  stairway: {
    id: 'stairway',
    roomLabel: 'Corridor Between Rooms',
    genre: 'Deep Progressive House',
    bpm: 124,
    keyLabel: 'D Dorian',
    scaleMidi: [38, 40, 41, 43, 45, 47, 48, 50],
    chords: [
      [50, 53, 57, 60, 64], // Dm9
      [55, 59, 62, 65],     // G7
      [57, 60, 64, 67],     // Am7
      [53, 57, 60, 64],     // Fmaj7
    ],
    acidPattern: [
      { n: 0, a: 1, s: 0 }, null, { n: 0, a: 0, s: 0 }, { n: 2, a: 0, s: 1 },
      null, { n: 4, a: 1, s: 0 }, null, { n: 5, a: 0, s: 0 },
      { n: 0, a: 0, s: 0 }, null, { n: 6, a: 1, s: 1 }, null,
      { n: 4, a: 0, s: 0 }, null, { n: 3, a: 0, s: 0 }, null,
    ],
    drumStyle: 'house909',
    instruments: 'Rolling TR-909 · Dub Filter Sweep · Juno-106',
    defaultQuiet: false,
    overdrive: 0.22,
    baseCutoff: 860,
    droneMidi: 38,
  },
  squisher: {
    id: 'squisher',
    roomLabel: 'Funhouse Arcade Room',
    genre: 'Acid Electro (2.0 s Squish Sync)',
    bpm: 120,
    keyLabel: 'F Minor',
    scaleMidi: [41, 43, 44, 46, 48, 49, 51, 53],
    chords: [
      [53, 56, 60, 63], // Fm7
      [49, 53, 56, 60], // Dbmaj7
      [51, 55, 58, 60], // Eb6
      [48, 51, 55, 58], // Cm7
    ],
    acidPattern: [
      { n: 0, a: 1, s: 0 }, null, { n: 7, a: 1, s: 1 }, null,
      { n: 4, a: 0, s: 0 }, { n: 3, a: 1, s: 1 }, null, { n: 0, a: 0, s: 0 },
      { n: 0, a: 1, s: 0 }, null, { n: 5, a: 0, s: 0 }, { n: 7, a: 1, s: 0 },
      null, { n: 4, a: 0, s: 1 }, { n: 2, a: 1, s: 0 }, null,
    ],
    drumStyle: 'squish120',
    instruments: 'Rubber TB-303 · TR-808 Cowbell & Snare',
    defaultQuiet: false,
    overdrive: 0.42,
    baseCutoff: 1320,
    droneMidi: 41,
  },
  keyboard: {
    id: 'keyboard',
    roomLabel: 'Soundcheck Booth',
    genre: 'Optional Jam Loop (Quiet Default)',
    bpm: 120,
    keyLabel: 'C Dorian',
    scaleMidi: [36, 38, 39, 41, 43, 45, 46, 48],
    chords: [
      [48, 51, 55, 58], // Cm7
      [53, 57, 60, 63], // F7
    ],
    acidPattern: [
      null, null, null, null, null, null, null, null,
      null, null, null, null, null, null, null, null,
    ],
    drumStyle: 'jam120',
    instruments: 'TR-909 + Djembe (leaves tone1.wav clear)',
    defaultQuiet: true,
    overdrive: 0.08,
    baseCutoff: 780,
    droneMidi: 36,
  },
};

function midiToHz(midi) {
  return 440 * Math.pow(2, (midi - 69) / 12);
}

const DISTORTION_CURVE_CACHE = new Map();

function makeDistortionCurve(amount = 0.4) {
  const bucket = Math.max(0, Math.min(20, Math.round(Math.max(0, amount) * 20)));
  if (DISTORTION_CURVE_CACHE.has(bucket)) return DISTORTION_CURVE_CACHE.get(bucket);
  const k = (bucket / 20) * 90;
  const n = 256;
  const curve = new Float32Array(n);
  // Normalize peak output to ±1.0 so shaped and unshaped 303 levels match cleanly!
  const norm = k === 0 ? 1 : ((3 + k) * 20 * (Math.PI / 180)) / (Math.PI + k);
  for (let i = 0; i < n; i++) {
    const x = (i * 2) / n - 1;
    curve[i] = k === 0 ? x : (((3 + k) * x * 20 * (Math.PI / 180)) / (Math.PI + k * Math.abs(x))) / norm;
  }
  DISTORTION_CURVE_CACHE.set(bucket, curve);
  return curve;
}

function disconnectAfterEnd(sourceNode, nodesToDisconnect) {
  sourceNode.onended = () => {
    for (const nd of nodesToDisconnect) {
      try { nd.disconnect(); } catch {}
    }
  };
}

export const STEM_ROLES = ['drums', 'bass', 'synths', 'fx'];

// Per-universe 3D acoustic presets (amalgamated Astra 6.3 + Opus blueprints!)
export const ROOM_SPATIAL_PRESETS = {
  hub:          { radius: 6.0, height: 0.9, halfAngleDeg: 30, orbitBars: 16, roomTrim: 0.86, irSec: 0.55, irWet: 0.08, irLowpassHz: 5600, irStyle: 'club',      anchorStrength: 0.0,  anchorMaxDist: 8 },
  gap:          { radius: 7.4, height: 2.6, halfAngleDeg: 45, orbitBars: 32, roomTrim: 0.82, irSec: 0.75, irWet: 0.14, irLowpassHz: 4600, irStyle: 'cathedral', anchorStrength: 0.55, anchorMaxDist: 8 },
  scuba:        { radius: 6.5, height: 1.8, halfAngleDeg: 35, orbitBars: 32, roomTrim: 0.84, irSec: 0.70, irWet: 0.13, irLowpassHz: 3200, irStyle: 'aquatic',   anchorStrength: 0.65, anchorMaxDist: 9 },
  car:          { radius: 3.8, height: 0.5, halfAngleDeg: 14, orbitBars: 0,  roomTrim: 0.80, irSec: 0.36, irWet: 0.09, irLowpassHz: 5200, irStyle: 'arch',      anchorStrength: 0.75, anchorMaxDist: 7 },
  figures:      { radius: 5.0, height: 1.2, halfAngleDeg: 25, orbitBars: 8,  roomTrim: 0.82, irSec: 0.45, irWet: 0.09, irLowpassHz: 5400, irStyle: 'club',      anchorStrength: 0.0,  anchorMaxDist: 8 },
  room:         { radius: 2.8, height: 0.3, halfAngleDeg: 22, orbitBars: 16, roomTrim: 0.88, irSec: 0.22, irWet: 0.05, irLowpassHz: 6200, irStyle: 'lab',       anchorStrength: 0.0,  anchorMaxDist: 6 },
  hand:         { radius: 2.4, height: 0.4, halfAngleDeg: 24, orbitBars: 16, roomTrim: 0.86, irSec: 0.20, irWet: 0.05, irLowpassHz: 6400, irStyle: 'lab',       anchorStrength: 0.0,  anchorMaxDist: 6 },
  ogre_gallery: { radius: 7.0, height: 2.2, halfAngleDeg: 40, orbitBars: 32, roomTrim: 0.82, irSec: 0.72, irWet: 0.12, irLowpassHz: 4800, irStyle: 'cathedral', anchorStrength: 0.0,  anchorMaxDist: 8 },
  slabs:        { radius: 5.6, height: 1.1, halfAngleDeg: 48, orbitBars: 32, roomTrim: 0.85, irSec: 0.55, irWet: 0.10, irLowpassHz: 4400, irStyle: 'cathedral', anchorStrength: 0.0,  anchorMaxDist: 8 },
  monolith:     { radius: 6.0, height: 1.7, halfAngleDeg: 30, orbitBars: 16, roomTrim: 0.82, irSec: 0.65, irWet: 0.11, irLowpassHz: 4200, irStyle: 'arch',      anchorStrength: 0.65, anchorMaxDist: 8 },
  temple:       { radius: 7.5, height: 3.0, halfAngleDeg: 52, orbitBars: 32, roomTrim: 0.80, irSec: 0.75, irWet: 0.14, irLowpassHz: 4000, irStyle: 'cathedral', anchorStrength: 0.55, anchorMaxDist: 8 },
  castle:       { radius: 7.0, height: 2.5, halfAngleDeg: 35, orbitBars: 16, roomTrim: 0.82, irSec: 0.70, irWet: 0.12, irLowpassHz: 5000, irStyle: 'cathedral', anchorStrength: 0.0,  anchorMaxDist: 8 },
  stairway:     { radius: 4.5, height: 1.5, halfAngleDeg: 20, orbitBars: 16, roomTrim: 0.84, irSec: 0.38, irWet: 0.08, irLowpassHz: 5200, irStyle: 'arch',      anchorStrength: 0.0,  anchorMaxDist: 8 },
  squisher:     { radius: 3.4, height: 0.8, halfAngleDeg: 18, orbitBars: 1,  roomTrim: 0.84, irSec: 0.22, irWet: 0.06, irLowpassHz: 6000, irStyle: 'lab',       anchorStrength: 0.0,  anchorMaxDist: 6 },
  keyboard:     { radius: 2.4, height: 0.3, halfAngleDeg: 12, orbitBars: 0,  roomTrim: 0.76, irSec: 0.12, irWet: 0.0,  irLowpassHz: 6500, irStyle: 'lab',       anchorStrength: 0.0,  anchorMaxDist: 5 },
};

function buildProceduralRoomIR(ctx, preset) {
  const sr = ctx.sampleRate || 48000;
  const dur = Math.max(0.08, Math.min(0.75, preset.irSec || 0.3));
  const len = Math.max(256, Math.floor(sr * dur));
  const buf = ctx.createBuffer(2, len, sr);
  const style = preset.irStyle || 'club';
  const decay = style === 'cathedral' ? 3.2 : (style === 'aquatic' ? 3.8 : (style === 'arch' ? 4.8 : 6.0));
  for (let ch = 0; ch < 2; ch++) {
    const out = buf.getChannelData(ch);
    let seed = (ch === 0 ? 0x13579bdf : 0x2468ace1) ^ Math.floor(dur * 10000);
    const rand = () => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return (seed / 0xffffffff) * 2 - 1;
    };
    let lp = 0;
    const lpAlpha = style === 'aquatic' ? 0.16 : (style === 'cathedral' ? 0.28 : 0.42);
    for (let i = 0; i < len; i++) {
      const u = i / len;
      const env = Math.pow(1 - u, decay);
      lp += lpAlpha * (rand() - lp);
      out[i] = lp * env;
    }
    // Signature early reflection taps (especially Car's railway-arch 68 ms & 103 ms slapbacks!)
    const taps = style === 'arch'
      ? [[0.068, 0.55], [0.103, 0.38]]
      : (style === 'cathedral' ? [[0.029, 0.35], [0.061, 0.28], [0.117, 0.22]] : [[0.019, 0.32], [0.041, 0.22]]);
    for (const [sec, amp] of taps) {
      const idx = Math.min(len - 1, Math.floor((sec + ch * 0.006) * sr));
      out[idx] += amp * (ch === 0 ? 1 : -0.92);
    }
    let sumSq = 0;
    for (let i = 0; i < len; i++) sumSq += out[i] * out[i];
    const norm = sumSq > 1e-6 ? 0.28 / Math.sqrt(sumSq) : 1;
    for (let i = 0; i < len; i++) out[i] *= norm;
  }
  return buf;
}

const PULSE_CAP = 64;
const KIND_BEAT = 0, KIND_DOWNBEAT = 1, KIND_GONG = 2, KIND_DIDGE = 3, KIND_FLUTE = 4, KIND_TABLA = 5;
const STEM_TOKEN_RE = /(?:^|[_\-\s.])(drums?|kick|perc(?:ussion)?|beat|snare|hi?hat|clap|tom|bass|sub|303|808|synths?|keys?|piano|organ|pad|chords?|other|guitar|melody|arp|strings?|vox|vocals?|flute|lead|fx|sfx|echo|tabla|gong|didge(?:ridoo)?)(?=[_\-\s.]|$)/i;

export function detectStemRole(filename = '', fallbackIdx = 0) {
  const stem = String(filename || '').replace(/\.[^.]+$/, '');
  const m = stem.match(STEM_TOKEN_RE);
  const tok = m ? m[1].toLowerCase() : '';
  if (/^(drums?|kick|perc|beat|snare|hi?hat|clap|tom)/.test(tok)) return 'drums';
  if (/^(bass|sub|303|808)$/.test(tok)) return 'bass';
  if (/^(synths?|keys?|piano|organ|pad|chords?|other|guitar|melody|arp|strings?)/.test(tok)) return 'synths';
  if (/^(vox|vocals?|flute|lead|fx|sfx|echo|tabla|gong|didge)/.test(tok)) return 'fx';
  return STEM_ROLES[fallbackIdx % STEM_ROLES.length];
}

function extractStemMatch(filename = '') {
  const noExt = String(filename || '').replace(/\.[^.]+$/, '').trim();
  const m = noExt.match(STEM_TOKEN_RE);
  if (!m) return null;
  const role = detectStemRole(filename, 0);
  const base = noExt.replace(STEM_TOKEN_RE, '').replace(/[_\-\s.]+/g, ' ').trim().toLowerCase();
  return { role, base };
}

function setPannerPos(panner, x, y, z, t) {
  if (!panner) return;
  if (panner.positionX) {
    panner.positionX.setTargetAtTime(x, t, 0.08);
    panner.positionY.setTargetAtTime(y, t, 0.08);
    panner.positionZ.setTargetAtTime(z, t, 0.08);
  } else if (panner.setPosition) {
    panner.setPosition(x, y, z);
  }
}

export class MegatripolisSoundSystem {
  constructor(opts = {}) {
    this.ctx = null;
    this.masterGain = null;
    this.synthGain = null;
    this.synthLimiter = null;
    this.byoGain = null;
    this.analyser = null;
    this.delayNode = null;
    this.delayFb = null;
    this.noiseBuffer = null;
    this.onStateChange = typeof opts.onStateChange === 'function' ? opts.onStateChange : null;
    this.studioBaseUrl = typeof opts.studioBaseUrl === 'string' ? opts.studioBaseUrl : '';
    this.engineSource = this.studioBaseUrl ? 'studio' : 'synth'; // 'studio' | 'synth'
    this._studioManifest = null;
    this._studioManifestPromise = null;
    this._studioFailed = new Map();
    this._studioAbort = null;
    this._studioGen = 0;
    this._studioLoading = false;
    this._studioPlaying = false;
    this._studioProfileId = null;
    this._studioStartAt = 0;
    this._studioBarPhase = 0;
    this._studioCache = new Map();
    this._studioActiveSources = [];
    this._studioRoleMuted = { drums: false, bass: false, synths: false, fx: false };
    this._studioSum = null;
    this._studioFilterLP = null;
    this._studioFilterHP = null;
    this._kbdMidDip = null;
    this._studioEntryGain = null;
    this._duckGain = null;
    this._archivalGate = null;
    this._studioSpatialWet = null;
    this._studioStereoDry = null;
    this._studioPanners = null;
    this._studioSubLP1 = null;
    this._studioSubLP2 = null;
    this._studioSubDelay = null;
    this._studioSubWet = null;
    this._studioSubDry = null;
    this._studioUpperHP1 = null;
    this._studioUpperHP2 = null;
    this._studioSynthUpmix = null;
    this._studioFxUpmix = null;
    this._studioSynthSplit = null;
    this._studioFxSplit = null;
    this._studioSynthGainL = null;
    this._studioSynthGainR = null;
    this._studioFxGainL = null;
    this._studioFxGainR = null;
    this._roomConvolver = null;
    this._roomIRHp = null;
    this._roomIRLp = null;
    this._roomIRWet = null;
    this._roomIRProfile = null;
    this._spatialAnchor = { roomId: null, x: 0, y: 0, z: 0, strength: 0, maxDistance: 8, active: false };
    this._stemWorldOverride = { drums: null, bass: null, synths: null, fx: null };
    this._lastStudioPannerPos = {
      drums: [0, 1.4, -6.0],
      bass: [0, 0.9, -5.0],
      synthsL: [-2.5, 2.0, -4.5],
      synthsR: [2.5, 2.0, -4.5],
      fxL: [-2.0, 2.8, -3.5],
      fxR: [2.0, 2.8, -3.5],
    };
    this._lastPannerMoveTime = 0;

    // Sprint 48: Unified zero-allocation per-stem audio reactivity bus!
    let defaultReact = 'subtle';
    try {
      const saved = typeof localStorage !== 'undefined' ? localStorage.getItem('zl.reactMode') : null;
      if (saved === 'subtle' || saved === 'club' || saved === 'off') defaultReact = saved;
      else if (typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) defaultReact = 'off';
    } catch {}
    this.reactMode = defaultReact;
    this.beatHapticsEnabled = false;
    try {
      this.beatHapticsEnabled = typeof localStorage !== 'undefined' && localStorage.getItem('zl.beatHaptics') === '1';
    } catch {}
    this._qaReactiveOverride = null;
    this._roleAnalysers = null;
    this._roleSink = null;
    this._roleTimeBufs = [new Float32Array(256), new Float32Array(256), new Float32Array(256), new Float32Array(256)];
    this._masterDbBuf = new Float32Array(512);
    this._prevMagBuf = new Float32Array(512);
    this._prevMagValid = false;
    this._agcPeak = new Float32Array([-65, -65, -65, -65]);
    this._agcFloor = new Float32Array([-76, -76, -76, -76]);
    this._agcInit = new Uint8Array(4);
    this._fluxMean = 0;
    this._fluxMad = 0.05;
    this._lastAccentAt = -10;
    this._lastReactClock = 0;
    this._reactiveSource = 'none';
    this._reactiveState = {
      active: false,
      mode: defaultReact,
      drumsPulse: 0,
      bass: 0,
      synths: 0,
      fx: 0,
      energy: 0,
      centroid: 0,
      bpmPhase: 0,
      reactLevel: 0,
      downbeat: false,
      gong: 0,
      didge: 0,
      flute: 0,
      tabla: 0,
      gain: 0,
    };
    this._compatEnergy = { active: false, bass: 0, mid: 0, high: 0, beatPulse: 0 };

    // Zero-allocation 64-slot ring buffer replacing _pulseQueue.push/shift
    this._pulseAt = new Float64Array(PULSE_CAP);
    this._pulseStr = new Float32Array(PULSE_CAP);
    this._pulseKind = new Uint8Array(PULSE_CAP);
    this._pulseHead = 0;
    this._pulseTail = 0;

    // Sprint 47: 3D Spatial HRTF dual-gain buses
    this.spatialMode = '3d'; // '3d' | 'stereo'
    this._synthSpatialWet = null;
    this._synthStereoDry = null;
    this._byoSpatialWet = null;
    this._byoStereoDry = null;
    this._buses = null;
    this._panners = null;
    this._stemPanners = null;
    this._byoPaLeft = null;
    this._byoPaRight = null;
    this._byoUpmix = null;
    this._byoSplitter = null;
    this._stageOrigin = { x: 0, y: 0, z: 0, set: false };
    this._lastListenerTime = 0;
    this._tmpPos = { x: 0, y: 0, z: 0 };
    this._tmpQuat = { x: 0, y: 0, z: 0, w: 1 };
    this._stemDecodingGen = 0;

    this.enabled = false;
    this.mode = 'auto'; // 'auto' | 'lock' | 'byo'
    this.lockChannelId = 'hub';
    this.volume = 0.52;
    this.cutoffNorm = 0.5;
    this.bpmOffset = 0;
    this.liveDrumsEnabled = true;
    this.keyboardJamEnabled = false;

    this.context = {
      mode: 'hub',
      exhibitId: null,
      edition: 'enhanced',
      carRev: false,
      templeAudioActive: false,
    };

    this._schedTimer = null;
    this._nextStepTime = 0;
    this._stepIdx = 0;
    this._barIdx = 0;
    this._prev303Freq = null;
    this._beatPulse = 0;
    this._lastReactiveAt = 0;
    this._spectrumBuf = new Uint8Array(512);
    this._padsTriggered = 0;
    this._wasSynthActive = false;

    // BYO "Your Music" Deck & Multi-Stem state
    this.byoTracks = [];
    this.byoIndex = -1;
    this.byoShuffle = false;
    this.byoPlaying = false;
    this.byoIntentPlay = false;
    this.byoDirectStream = false;
    this.byoError = '';
    this._byoGen = 0;
    this._audioEl = null;
    this._fallbackAudioEl = null;
    this._activeAudioEl = null;
    this._byoSourceNode = null;
    this._byoCorsRouted = false;
    this._byoSeq = 1;
    this._stemActiveSources = []; // [{ src, gain, role }]
    this._stemRoleMuted = { drums: false, bass: false, synths: false, fx: false };
    this._stemStartCtxTime = 0;
    this._stemOffset = 0;
    this._stemDuration = 0;
    this._disposed = false;
  }

  _makeHrtfPanner(x, y, z, refDist = 5, maxDist = 140) {
    const p = this.ctx.createPanner();
    p.panningModel = 'HRTF';
    p.distanceModel = 'inverse';
    p.refDistance = refDist;
    p.maxDistance = maxDist;
    p.rolloffFactor = 0.72;
    setPannerPos(p, x, y, z, this.ctx.currentTime);
    return p;
  }

  _notify() {
    if (this.onStateChange) {
      try { this.onStateChange(this.getDebugState()); } catch {}
    }
  }

  _ensureCtx() {
    if (this._disposed) return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      this.ctx = new AC();

      this.masterGain = this.ctx.createGain();
      this.masterGain.gain.value = 0.0;

      this.synthGain = this.ctx.createGain();
      this.synthGain.gain.value = 0.0;

      // Dedicated synth-bus brickwall/glue limiter so BYO audio stays uncolored
      this.synthLimiter = this.ctx.createDynamicsCompressor();
      this.synthLimiter.threshold.value = -10;
      this.synthLimiter.knee.value = 6;
      this.synthLimiter.ratio.value = 10;
      this.synthLimiter.attack.value = 0.003;
      this.synthLimiter.release.value = 0.14;

      this.byoGain = this.ctx.createGain();
      this.byoGain.gain.value = 0.9;

      // Sprint 48: Final post-compressor archival gate + fast post-compressor Temple ducking gain!
      this._archivalGate = this.ctx.createGain();
      this._archivalGate.gain.value = this._isArchivalMuted() ? 0.0 : 1.0;
      this._archivalGate.connect(this.masterGain);

      this._duckGain = this.ctx.createGain();
      this._duckGain.gain.value = 1.0;
      this._duckGain.connect(this._archivalGate);

      this.analyser = this.ctx.createAnalyser();
      this.analyser.fftSize = 1024;
      this.analyser.smoothingTimeConstant = 0.0;
      this._spectrumBuf = new Uint8Array(this.analyser.frequencyBinCount);

      // 4 permanent lightweight post-mute role analysers (fftSize=256 RMS, connected via 0-gain sink!)
      this._roleSink = this.ctx.createGain();
      this._roleSink.gain.value = 0.0;
      this._roleSink.connect(this.ctx.destination);
      this._roleAnalysers = [];
      for (let i = 0; i < 4; i++) {
        const an = this.ctx.createAnalyser();
        an.fftSize = 256;
        an.smoothingTimeConstant = 0;
        an.connect(this._roleSink);
        this._roleAnalysers.push(an);
      }

      // Sprint 47: Dual-gain Spatial 3D HRTF <-> Stereo crossfade buses (zero click!)
      const wet = this.spatialMode === '3d' ? 1.0 : 0.0;
      const dry = this.spatialMode === '3d' ? 0.0 : 1.0;
      this._synthSpatialWet = this.ctx.createGain();
      this._synthSpatialWet.gain.value = wet;
      this._synthStereoDry = this.ctx.createGain();
      this._synthStereoDry.gain.value = dry;
      this._byoSpatialWet = this.ctx.createGain();
      this._byoSpatialWet.gain.value = wet;
      this._byoStereoDry = this.ctx.createGain();
      this._byoStereoDry.gain.value = dry;

      this._synthSpatialWet.connect(this.synthGain);
      this._synthStereoDry.connect(this.synthGain);
      this._byoSpatialWet.connect(this.byoGain);
      this._byoStereoDry.connect(this.byoGain);

      // 6 dedicated 3D HRTF buses for the Live 90s Synth & Ambient Cauldron live drums
      this._panners = {
        drums: this._makeHrtfPanner(0, 1.4, -6.5, 6.0, 140),
        acid: this._makeHrtfPanner(4.8, 2.0, -3.5, 5.5, 140),
        chords: this._makeHrtfPanner(-5.5, 3.4, -5.0, 6.5, 140),
        liveLeft: this._makeHrtfPanner(-5.2, 1.6, -3.5, 5.0, 140),
        liveRight: this._makeHrtfPanner(5.2, 1.6, -3.5, 5.0, 140),
        liveTop: this._makeHrtfPanner(0, 5.8, -3.0, 6.5, 140),
      };
      this._buses = {};
      for (const [k, pan] of Object.entries(this._panners)) {
        const b = this.ctx.createGain();
        b.gain.value = 1.0;
        b.connect(pan);
        pan.connect(this._synthSpatialWet);
        b.connect(this._synthStereoDry);
        this._buses[k] = b;
      }

      // Dedicated Clean Studio 3D Stem Path (BYPASSES synthLimiter so pre-mastered Suno stems don't pump!)
      this._studioSum = this.ctx.createGain();
      this._studioSum.gain.value = 0.56;
      // Dual series LP + HP biquads (A-09: eliminates mid-ramp type-flip pop across deadband!)
      this._studioFilterLP = this.ctx.createBiquadFilter();
      this._studioFilterLP.type = 'lowpass';
      this._studioFilterLP.Q.value = 0.7;
      this._studioFilterLP.frequency.value = 20000;
      this._studioFilterHP = this.ctx.createBiquadFilter();
      this._studioFilterHP.type = 'highpass';
      this._studioFilterHP.Q.value = 0.7;
      this._studioFilterHP.frequency.value = 20;
      this._kbdMidDip = this.ctx.createBiquadFilter();
      this._kbdMidDip.type = 'peaking';
      this._kbdMidDip.frequency.value = 1500;
      this._kbdMidDip.Q.value = 0.8;
      this._kbdMidDip.gain.value = 0;
      this._studioEntryGain = this.ctx.createGain();
      this._studioEntryGain.gain.value = 1.0;

      this._studioSum.connect(this._studioFilterLP);
      this._studioFilterLP.connect(this._studioFilterHP);
      this._studioFilterHP.connect(this._kbdMidDip);
      this._kbdMidDip.connect(this._studioEntryGain);
      this._studioEntryGain.connect(this._duckGain);

      this._studioSpatialWet = this.ctx.createGain();
      this._studioSpatialWet.gain.value = wet;
      this._studioStereoDry = this.ctx.createGain();
      this._studioStereoDry.gain.value = dry;
      this._studioSpatialWet.connect(this._studioSum);
      this._studioStereoDry.connect(this._studioSum);

      // Single shared procedural room IR ConvolverNode (<= 0.75 s Quest-capped, HP @ 180 Hz)
      this._roomIRHp = this.ctx.createBiquadFilter();
      this._roomIRHp.type = 'highpass';
      this._roomIRHp.frequency.value = 180;
      this._roomConvolver = this.ctx.createConvolver();
      this._roomIRLp = this.ctx.createBiquadFilter();
      this._roomIRLp.type = 'lowpass';
      this._roomIRLp.frequency.value = 5200;
      this._roomIRWet = this.ctx.createGain();
      this._roomIRWet.gain.value = 0.08;
      this._roomIRHp.connect(this._roomConvolver);
      this._roomConvolver.connect(this._roomIRLp);
      this._roomIRLp.connect(this._roomIRWet);
      this._roomIRWet.connect(this._studioSum);

      // 6 Studio HRTF panners: drums center, upper-bass center/front, stereo L/R synths, stereo L/R fx!
      this._studioPanners = {
        drums: this._makeHrtfPanner(0, 1.4, -6.0, 6.0, 140),
        bass: this._makeHrtfPanner(0, 0.9, -5.0, 6.5, 140),
        synthsL: this._makeHrtfPanner(-4.0, 2.3, -4.5, 5.8, 140),
        synthsR: this._makeHrtfPanner(4.0, 2.3, -4.5, 5.8, 140),
        fxL: this._makeHrtfPanner(-3.0, 4.2, -3.5, 6.0, 140),
        fxR: this._makeHrtfPanner(3.0, 4.2, -3.5, 6.0, 140),
      };
      for (const [k, pan] of Object.entries(this._studioPanners)) {
        pan.connect(this._studioSpatialWet);
        if (k !== 'bass') pan.connect(this._roomIRHp);
      }

      // 4th-order Linkwitz-Riley 110 Hz centered sub-bass crossover
      // (A-05: 2.7 ms HRTF align delay ONLY in 3D mode; 0 ms dry sub path in Stereo mode!)
      this._studioSubLP1 = this.ctx.createBiquadFilter();
      this._studioSubLP2 = this.ctx.createBiquadFilter();
      this._studioSubLP1.type = this._studioSubLP2.type = 'lowpass';
      this._studioSubLP1.frequency.value = this._studioSubLP2.frequency.value = 110;
      this._studioSubLP1.Q.value = this._studioSubLP2.Q.value = -3.0103;
      this._studioSubDelay = this.ctx.createDelay(0.05);
      this._studioSubDelay.delayTime.value = 0.0027;
      this._studioSubWet = this.ctx.createGain();
      this._studioSubWet.gain.value = wet;
      this._studioSubDry = this.ctx.createGain();
      this._studioSubDry.gain.value = dry;
      this._studioSubLP1.connect(this._studioSubLP2);
      this._studioSubLP2.connect(this._studioSubDelay);
      this._studioSubDelay.connect(this._studioSubWet);
      this._studioSubWet.connect(this._studioSum);
      this._studioSubLP2.connect(this._studioSubDry);
      this._studioSubDry.connect(this._studioSum);

      this._studioUpperHP1 = this.ctx.createBiquadFilter();
      this._studioUpperHP2 = this.ctx.createBiquadFilter();
      this._studioUpperHP1.type = this._studioUpperHP2.type = 'highpass';
      this._studioUpperHP1.frequency.value = this._studioUpperHP2.frequency.value = 110;
      this._studioUpperHP1.Q.value = this._studioUpperHP2.Q.value = -3.0103;
      this._studioUpperHP1.connect(this._studioUpperHP2);
      this._studioUpperHP2.connect(this._studioPanners.bass);
      this._studioUpperHP2.connect(this._studioStereoDry);

      // A-06: Explicit 2-ch speaker-interpretation upmix before splitters so mono stems stay centered!
      this._studioSynthUpmix = this.ctx.createGain();
      this._studioSynthUpmix.channelCount = 2;
      this._studioSynthUpmix.channelCountMode = 'explicit';
      this._studioSynthUpmix.channelInterpretation = 'speakers';
      this._studioSynthSplit = this.ctx.createChannelSplitter(2);
      this._studioSynthGainL = this.ctx.createGain(); this._studioSynthGainL.gain.value = 0.68;
      this._studioSynthGainR = this.ctx.createGain(); this._studioSynthGainR.gain.value = 0.68;
      this._studioSynthUpmix.connect(this._studioSynthSplit);
      this._studioSynthSplit.connect(this._studioSynthGainL, 0); this._studioSynthGainL.connect(this._studioPanners.synthsL);
      this._studioSynthSplit.connect(this._studioSynthGainR, 1); this._studioSynthGainR.connect(this._studioPanners.synthsR);

      this._studioFxUpmix = this.ctx.createGain();
      this._studioFxUpmix.channelCount = 2;
      this._studioFxUpmix.channelCountMode = 'explicit';
      this._studioFxUpmix.channelInterpretation = 'speakers';
      this._studioFxSplit = this.ctx.createChannelSplitter(2);
      this._studioFxGainL = this.ctx.createGain(); this._studioFxGainL.gain.value = 0.68;
      this._studioFxGainR = this.ctx.createGain(); this._studioFxGainR.gain.value = 0.68;
      this._studioFxUpmix.connect(this._studioFxSplit);
      this._studioFxSplit.connect(this._studioFxGainL, 0); this._studioFxGainL.connect(this._studioPanners.fxL);
      this._studioFxSplit.connect(this._studioFxGainR, 1); this._studioFxGainR.connect(this._studioPanners.fxR);

      // Dedicated HRTF panners for synchronized multi-stem BYO packs
      this._stemPanners = {
        drums: this._makeHrtfPanner(0, 1.4, -6.0, 6.0, 140),
        bass: this._makeHrtfPanner(0, 0.9, -5.0, 6.5, 140),
        synths: this._makeHrtfPanner(5.2, 2.4, -3.5, 5.8, 140),
        fx: this._makeHrtfPanner(-3.8, 4.6, -2.5, 6.0, 140),
      };
      for (const pan of Object.values(this._stemPanners)) {
        pan.connect(this._byoSpatialWet);
      }

      // Virtual Megatripolis Club PA stacks (Left / Right) for single-file stereo BYO MP3s
      this._byoPaLeft = this._makeHrtfPanner(-5.0, 2.5, -6.0, 6.5, 140);
      this._byoPaRight = this._makeHrtfPanner(5.0, 2.5, -6.0, 6.5, 140);
      this._byoPaLeft.connect(this._byoSpatialWet);
      this._byoPaRight.connect(this._byoSpatialWet);

      // Shared RE-201 Space Echo style feedback delay routed into the wide orbiting chords bus
      this.delayNode = this.ctx.createDelay(2.0);
      this.delayNode.delayTime.value = 0.36;
      this.delayFb = this.ctx.createGain();
      this.delayFb.gain.value = 0.42;
      const delayFilter = this.ctx.createBiquadFilter();
      delayFilter.type = 'lowpass';
      delayFilter.frequency.value = 2100;
      const delayWet = this.ctx.createGain();
      delayWet.gain.value = 0.30;
      this.delayNode.connect(delayFilter);
      delayFilter.connect(this.delayFb);
      this.delayFb.connect(this.delayNode);
      delayFilter.connect(delayWet);
      delayWet.connect(this._buses.chords);

      this.synthGain.connect(this.synthLimiter);
      this.synthLimiter.connect(this._duckGain);
      this.byoGain.connect(this.masterGain);
      this.masterGain.connect(this.analyser);
      this.analyser.connect(this.ctx.destination);

      // Shared short noise buffer for TR-909 hats, snares, claps, shakers
      const len = Math.floor(this.ctx.sampleRate * 0.6);
      this.noiseBuffer = this.ctx.createBuffer(1, len, this.ctx.sampleRate);
      const data = this.noiseBuffer.getChannelData(0);
      for (let i = 0; i < len; i++) data[i] = Math.random() * 2 - 1;
    }
    if (this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }
    return this.ctx;
  }

  _wireAudioEvents(el, isFallback) {
    el.addEventListener('playing', () => {
      if (this._activeAudioEl !== el || this._disposed) return;
      this.byoPlaying = true;
      this.byoError = '';
      this.byoDirectStream = isFallback;
      this._notify();
    });
    el.addEventListener('pause', () => {
      if (this._activeAudioEl !== el || this._disposed) return;
      this.byoPlaying = false;
      this._beatPulse = 0;
      this._notify();
    });
    el.addEventListener('ended', () => {
      if (this._activeAudioEl !== el || this._disposed) return;
      this.byoPlaying = false;
      if (this.byoTracks.length > 0 && this.byoIntentPlay) {
        this.nextTrack();
      } else {
        this._notify();
      }
    });
    el.addEventListener('error', () => {
      if (this._activeAudioEl !== el || this._disposed) return;
      const tr = this.byoTracks[this.byoIndex];
      // Retry external http(s) streams once without crossOrigin if CORS blocked them
      if (!isFallback && tr && /^https?:\/\//i.test(tr.url) && this.byoIntentPlay) {
        this._playDirectFallback(tr);
        return;
      }
      this.byoPlaying = false;
      this.byoIntentPlay = false;
      this.byoError = tr ? `Could not load "${tr.name}"` : 'Audio playback error';
      this._notify();
    });
  }

  _ensureAudioEl() {
    if (!this._audioEl) {
      this._audioEl = new Audio();
      this._audioEl.preload = 'metadata';
      this._audioEl.crossOrigin = 'anonymous';
      this._wireAudioEvents(this._audioEl, false);
    }
    return this._audioEl;
  }

  _ensureFallbackAudioEl() {
    if (!this._fallbackAudioEl) {
      this._fallbackAudioEl = new Audio();
      this._fallbackAudioEl.preload = 'metadata';
      this._wireAudioEvents(this._fallbackAudioEl, true);
    }
    this._fallbackAudioEl.volume = this.enabled ? this.volume : 0;
    return this._fallbackAudioEl;
  }

  _pauseAllByoEls() {
    if (this._audioEl && !this._audioEl.paused) this._audioEl.pause();
    if (this._fallbackAudioEl && !this._fallbackAudioEl.paused) this._fallbackAudioEl.pause();
  }

  _detachAndClearByoEls() {
    for (const el of [this._audioEl, this._fallbackAudioEl]) {
      if (!el) continue;
      el.pause();
      el.removeAttribute('src');
      try { el.load(); } catch {}
    }
  }

  _playDirectFallback(track) {
    const gen = ++this._byoGen;
    this._pauseAllByoEls();
    const fb = this._ensureFallbackAudioEl();
    fb.volume = this.enabled ? (this.context.templeAudioActive ? this.volume * 0.35 : this.volume) : 0;
    this._activeAudioEl = fb;
    this.byoDirectStream = true;
    this.byoError = '';
    this._syncGainTargets();
    fb.src = track.url;
    if (this.enabled && this.byoIntentPlay) {
      fb.play().catch(() => {
        if (gen !== this._byoGen || this._disposed) return;
        this.byoPlaying = false;
        this.byoIntentPlay = false;
        this.byoError = `Stream blocked or unreadable: "${track.name}"`;
        this._notify();
      });
    }
    this._notify();
  }

  _connectByoNode() {
    if (this._byoCorsRouted || !this._audioEl) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    try {
      this._byoSourceNode = ctx.createMediaElementSource(this._audioEl);
      // Explicit stereo upmix so mono files play equally from Left AND Right Club PA stacks!
      this._byoUpmix = ctx.createGain();
      this._byoUpmix.channelCount = 2;
      this._byoUpmix.channelCountMode = 'explicit';
      this._byoUpmix.channelInterpretation = 'speakers';
      this._byoSourceNode.connect(this._byoUpmix);
      // Stereo dry path
      this._byoUpmix.connect(this._byoStereoDry);
      // Virtual Club PA 3D path (Left / Right HRTF speaker stacks)
      this._byoSplitter = ctx.createChannelSplitter(2);
      this._byoUpmix.connect(this._byoSplitter);
      this._byoSplitter.connect(this._byoPaLeft, 0);
      this._byoSplitter.connect(this._byoPaRight, 1);
      this._byoCorsRouted = true;
    } catch {
      this._byoCorsRouted = false;
    }
  }

  _stopActiveStems() {
    for (const s of this._stemActiveSources) {
      try { s.src.onended = null; s.src.stop(); } catch {}
      try { s.src.disconnect(); s.gain.disconnect(); } catch {}
    }
    this._stemActiveSources = [];
  }

  _isCurrentTrackStemPack() {
    const tr = this.byoIndex >= 0 ? this.byoTracks[this.byoIndex] : null;
    return Boolean(tr && tr.isStemPack);
  }

  setSpatialMode(mode) {
    if (mode !== '3d' && mode !== 'stereo') return;
    this.spatialMode = mode;
    this._syncGainTargets();
    this._notify();
  }

  toggleStemMute(role) {
    if (!STEM_ROLES.includes(role)) return;
    this._stemRoleMuted[role] = !this._stemRoleMuted[role];
    const muted = this._stemRoleMuted[role];
    const t = this.ctx?.currentTime || 0;
    for (const s of this._stemActiveSources) {
      if (s.role === role) {
        s.gain.gain.setTargetAtTime(muted ? 0.0 : 1.0, t, 0.04);
      }
    }
    this._notify();
  }

  setSpatialAnchor(anchor) {
    if (!anchor || !Number.isFinite(anchor.x) || !Number.isFinite(anchor.y) || !Number.isFinite(anchor.z)) {
      this._spatialAnchor.active = false;
      return;
    }
    this._spatialAnchor.roomId = anchor.roomId || null;
    this._spatialAnchor.x = anchor.x;
    this._spatialAnchor.y = anchor.y;
    this._spatialAnchor.z = anchor.z;
    this._spatialAnchor.strength = Math.max(0, Math.min(1, anchor.strength ?? 0.65));
    this._spatialAnchor.maxDistance = Math.max(2, anchor.maxDistance ?? 8);
    this._spatialAnchor.active = true;
  }

  resetStageOrigin() {
    this._stageOrigin.set = false;
    this._spatialAnchor.active = false;
    this.clearAllStemWorldOverrides(true);
  }

  setStemWorldOverride(role, pos, opts = {}) {
    if (!STEM_ROLES.includes(role)) return false;
    if (pos === null || pos === undefined) {
      const cur = this._stemWorldOverride[role];
      if (!cur) return true;
      if (opts.immediate) {
        this._stemWorldOverride[role] = null;
        this._restoreRolePannerDefaults(role);
      } else {
        cur.targetBlend = 0;
      }
      return true;
    }
    if (!Number.isFinite(pos.x) || !Number.isFinite(pos.y) || !Number.isFinite(pos.z)) return false;
    const spread = Math.max(0.1, Math.min(2.5, Number.isFinite(opts.spread) ? opts.spread : 0.6));
    const cur = this._stemWorldOverride[role];
    if (cur) {
      cur.x = pos.x; cur.y = pos.y; cur.z = pos.z;
      cur.spread = spread;
      cur.targetBlend = 1;
      if (opts.immediate) cur.blend = 1;
    } else {
      this._stemWorldOverride[role] = {
        x: pos.x,
        y: pos.y,
        z: pos.z,
        spread,
        blend: opts.immediate ? 1 : 0,
        targetBlend: 1,
      };
    }
    return true;
  }

  clearAllStemWorldOverrides(immediate = true) {
    for (const role of STEM_ROLES) {
      this.setStemWorldOverride(role, null, { immediate });
    }
  }

  _restoreRolePannerDefaults(role) {
    const sp = this._studioPanners;
    if (!sp) return;
    if (role === 'drums' && sp.drums) sp.drums.refDistance = 6.0;
    else if (role === 'bass' && sp.bass) sp.bass.refDistance = 6.5;
    else if (role === 'synths') {
      if (sp.synthsL) sp.synthsL.refDistance = 5.8;
      if (sp.synthsR) sp.synthsR.refDistance = 5.8;
    } else if (role === 'fx') {
      if (sp.fxL) sp.fxL.refDistance = 6.0;
      if (sp.fxR) sp.fxR.refDistance = 6.0;
    }
  }

  getStemPannerPositions(out) {
    const src = this._lastStudioPannerPos;
    if (!out) {
      return {
        drums: [...src.drums], bass: [...src.bass],
        synthsL: [...src.synthsL], synthsR: [...src.synthsR],
        fxL: [...src.fxL], fxR: [...src.fxR],
      };
    }
    for (const k of ['drums', 'bass', 'synthsL', 'synthsR', 'fxL', 'fxR']) {
      if (!out[k]) out[k] = [0, 0, 0];
      out[k][0] = src[k][0]; out[k][1] = src[k][1]; out[k][2] = src[k][2];
    }
    return out;
  }

  getStemRolesAvailable() {
    const pid = this._studioProfileId || this.getActiveProfileId();
    const cached = this._studioCache.get(pid);
    if (cached && cached.length > 0) return cached.map((s) => s.role);
    const man = this._studioManifest?.rooms?.[pid];
    if (man && Array.isArray(man.stems)) return man.stems.map((s) => s.role);
    return pid === 'squisher' ? ['drums', 'bass', 'synths'] : ['drums', 'bass', 'synths', 'fx'];
  }

  hasAnyStemWorldOverride() {
    return Boolean(
      this._stemWorldOverride.drums || this._stemWorldOverride.bass ||
      this._stemWorldOverride.synths || this._stemWorldOverride.fx
    );
  }

  getSpatialPreset(id = null) {
    const pid = id || this.getActiveProfileId();
    return ROOM_SPATIAL_PRESETS[pid] || ROOM_SPATIAL_PRESETS.hub;
  }

  _applyRoomIR(pid) {
    if (!this.ctx || !this._roomConvolver || this._roomIRProfile === pid) return;
    this._roomIRProfile = pid;
    const preset = this.getSpatialPreset(pid);
    try {
      this._roomConvolver.buffer = buildProceduralRoomIR(this.ctx, preset);
      if (this._roomIRLp) this._roomIRLp.frequency.setTargetAtTime(preset.irLowpassHz, this.ctx.currentTime, 0.08);
      if (this._roomIRWet) {
        const w = this.spatialMode === '3d' ? preset.irWet : 0.0;
        this._roomIRWet.gain.setTargetAtTime(w, this.ctx.currentTime, 0.12);
      }
    } catch {}
  }

  _pushPulse(at, strength, kind = KIND_BEAT) {
    const nextHead = (this._pulseHead + 1) & (PULSE_CAP - 1);
    if (nextHead === this._pulseTail) {
      this._pulseTail = (this._pulseTail + 1) & (PULSE_CAP - 1);
    }
    this._pulseAt[this._pulseHead] = at;
    this._pulseStr[this._pulseHead] = strength;
    this._pulseKind[this._pulseHead] = kind;
    this._pulseHead = nextHead;
  }

  updateListener(camera, simTime = 0) {
    if (!this.enabled || !this.ctx || this.ctx.state !== 'running' || !camera) return;
    const t = this.ctx.currentTime;
    // Opus P2-3 fix: UNTHROTTLED listener update for full 72–90 Hz Quest head tracking!
    const L = this.ctx.listener;
    let pos = camera.position;
    let q = camera.quaternion;
    if (typeof camera.getWorldPosition === 'function' && typeof camera.getWorldQuaternion === 'function') {
      if (typeof camera.updateWorldMatrix === 'function') camera.updateWorldMatrix(true, false);
      const mw = camera.matrixWorld?.elements;
      if (mw) {
        this._tmpPos.x = mw[12];
        this._tmpPos.y = mw[13];
        this._tmpPos.z = mw[14];
        pos = this._tmpPos;
      }
      if (camera.parent && camera.parent.quaternion) {
        const pq = camera.parent.quaternion;
        const lq = camera.quaternion;
        this._tmpQuat.x = pq.w * lq.x + pq.x * lq.w + pq.y * lq.z - pq.z * lq.y;
        this._tmpQuat.y = pq.w * lq.y - pq.x * lq.z + pq.y * lq.w + pq.z * lq.x;
        this._tmpQuat.z = pq.w * lq.z + pq.x * lq.y - pq.y * lq.x + pq.z * lq.w;
        this._tmpQuat.w = pq.w * lq.w - pq.x * lq.x - pq.y * lq.y - pq.z * lq.z;
        q = this._tmpQuat;
      }
    }
    const x = q.x, y = q.y, z = q.z, w = q.w;
    const fx = -2 * (x * z + w * y);
    const fy = -2 * (y * z - w * x);
    const fz = -(1 - 2 * (x * x + y * y));
    const ux = 2 * (x * y - w * z);
    const uy = 1 - 2 * (x * x + z * z);
    const uz = 2 * (y * z + w * x);
    if (L.positionX) {
      L.positionX.setValueAtTime(pos.x, t);
      L.positionY.setValueAtTime(pos.y, t);
      L.positionZ.setValueAtTime(pos.z, t);
      L.forwardX.setValueAtTime(fx, t);
      L.forwardY.setValueAtTime(fy, t);
      L.forwardZ.setValueAtTime(fz, t);
      L.upX.setValueAtTime(ux, t);
      L.upY.setValueAtTime(uy, t);
      L.upZ.setValueAtTime(uz, t);
    } else if (L.setPosition && L.setOrientation) {
      L.setPosition(pos.x, pos.y, pos.z);
      L.setOrientation(fx, fy, fz, ux, uy, uz);
    }

    // Throttle ONLY panner positions (~30 Hz) and update ONLY the active panner group!
    if (this.spatialMode !== '3d' || t - this._lastPannerMoveTime < 0.032) return;
    const dtMove = Math.min(0.25, Math.max(0.016, t - (this._lastPannerMoveTime || t)));
    this._lastPannerMoveTime = t;

    const snap = !this._stageOrigin.set;
    if (snap) {
      this._stageOrigin = { x: pos.x, y: pos.y - 1.5, z: pos.z, set: true };
    } else {
      const dx = pos.x - this._stageOrigin.x;
      const dy = (pos.y - 1.5) - this._stageOrigin.y;
      const dz = pos.z - this._stageOrigin.z;
      const d2 = dx * dx + dy * dy + dz * dz;
      if (d2 > 25) {
        const k = 1 - Math.exp(-dtMove / 0.4);
        this._stageOrigin.x += dx * k;
        this._stageOrigin.y += dy * k;
        this._stageOrigin.z += dz * k;
      }
    }
    const ox = this._stageOrigin.x;
    const oy = this._stageOrigin.y + 1.5;
    const oz = this._stageOrigin.z;

    const pid = this.getActiveProfileId();
    const preset = this.getSpatialPreset(pid);
    const bpm = this.getEffectiveBpm();
    const omega = preset.orbitBars > 0 ? (2 * Math.PI * bpm) / (60 * 4 * preset.orbitBars) : 0;
    const theta = simTime * omega;
    const phi = -simTime * omega * 0.85;
    const half = (preset.halfAngleDeg * Math.PI) / 180;

    let fxCx = ox, fxCy = oy, fxCz = oz;
    if (this._spatialAnchor.active && (!this._spatialAnchor.roomId || this._spatialAnchor.roomId === pid) && preset.anchorStrength > 0) {
      const adx = this._spatialAnchor.x - ox;
      const ady = this._spatialAnchor.y - oy;
      const adz = this._spatialAnchor.z - oz;
      const d = Math.hypot(adx, ady, adz);
      const md = this._spatialAnchor.maxDistance;
      const scale = d > 1e-4 ? (md * Math.tanh(d / md)) / d : 0;
      const s = this._spatialAnchor.strength * preset.anchorStrength;
      fxCx = ox + adx * scale * s;
      fxCy = oy + ady * scale * s;
      fxCz = oz + adz * scale * s;
    }

    if (this._studioPlaying && this._studioPanners) {
      const rS = Math.max(2.6, preset.radius);
      const rF = Math.max(2.6, preset.radius * 0.78);
      // Listener right vector = forward x up (for stereo L/R spread when placed on a host!)
      let rx = fy * uz - fz * uy;
      let ry = fz * ux - fx * uz;
      let rz = fx * uy - fy * ux;
      const rLen = Math.hypot(rx, ry, rz);
      if (rLen > 1e-4) { rx /= rLen; ry /= rLen; rz /= rLen; } else { rx = 1; ry = 0; rz = 0; }

      const clampHost = (ov, outArr) => {
        const md = Math.max(4, preset.anchorMaxDist || 8);
        const hdx = ov.x - ox;
        const hdy = ov.y - oy;
        const hdz = ov.z - oz;
        const hd = Math.hypot(hdx, hdy, hdz);
        const hs = hd > 1e-4 ? (md * Math.tanh(hd / md)) / hd : 0;
        outArr[0] = ox + hdx * hs;
        outArr[1] = oy + hdy * hs;
        outArr[2] = oz + hdz * hs;
      };
      const stepOverride = (role) => {
        const ov = this._stemWorldOverride[role];
        if (!ov) return null;
        const rate = dtMove / 0.6;
        if (ov.targetBlend > ov.blend) ov.blend = Math.min(ov.targetBlend, ov.blend + rate);
        else if (ov.targetBlend < ov.blend) ov.blend = Math.max(ov.targetBlend, ov.blend - rate);
        if (ov.targetBlend === 0 && ov.blend <= 0.001) {
          this._stemWorldOverride[role] = null;
          this._restoreRolePannerDefaults(role);
          return null;
        }
        return ov;
      };

      const lp = this._lastStudioPannerPos;
      const hc = this._hbScratch || (this._hbScratch = [0, 0, 0]);
      const applyMono = (role, pan, defX, defY, defZ, dst) => {
        const ov = stepOverride(role);
        let tx = defX, ty = defY, tz = defZ;
        if (ov) {
          clampHost(ov, hc);
          const b = ov.blend;
          tx = defX + (hc[0] - defX) * b;
          ty = defY + (hc[1] - defY) * b;
          tz = defZ + (hc[2] - defZ) * b;
          if (pan) pan.refDistance = 2.5 + (6.0 - 2.5) * (1 - b);
        }
        dst[0] = tx; dst[1] = ty; dst[2] = tz;
        setPannerPos(pan, tx, ty, tz, t);
      };
      const applyPair = (role, panL, panR, defLX, defLY, defLZ, defRX, defRY, defRZ, dstL, dstR) => {
        const ov = stepOverride(role);
        let lx = defLX, ly = defLY, lz = defLZ;
        let rxT = defRX, ryT = defRY, rzT = defRZ;
        if (ov) {
          clampHost(ov, hc);
          const b = ov.blend;
          const sp = ov.spread;
          lx = defLX + (hc[0] - rx * sp - defLX) * b;
          ly = defLY + (hc[1] - ry * sp - defLY) * b;
          lz = defLZ + (hc[2] - rz * sp - defLZ) * b;
          rxT = defRX + (hc[0] + rx * sp - defRX) * b;
          ryT = defRY + (hc[1] + ry * sp - defRY) * b;
          rzT = defRZ + (hc[2] + rz * sp - defRZ) * b;
          if (panL) panL.refDistance = 2.5 + (5.8 - 2.5) * (1 - b);
          if (panR) panR.refDistance = 2.5 + (5.8 - 2.5) * (1 - b);
        }
        dstL[0] = lx; dstL[1] = ly; dstL[2] = lz;
        dstR[0] = rxT; dstR[1] = ryT; dstR[2] = rzT;
        setPannerPos(panL, lx, ly, lz, t);
        setPannerPos(panR, rxT, ryT, rzT, t);
      };

      applyMono('drums', this._studioPanners.drums, ox, oy - 0.1, oz - Math.max(4.5, rS * 0.9), lp.drums);
      applyMono('bass', this._studioPanners.bass, ox, oy - 0.5, oz - Math.max(4.0, rS * 0.8), lp.bass);
      applyPair(
        'synths', this._studioPanners.synthsL, this._studioPanners.synthsR,
        ox + Math.sin(theta - half) * rS, oy + preset.height * 0.6, oz - Math.cos(theta - half) * rS,
        ox + Math.sin(theta + half) * rS, oy + preset.height * 0.6, oz - Math.cos(theta + half) * rS,
        lp.synthsL, lp.synthsR
      );
      applyPair(
        'fx', this._studioPanners.fxL, this._studioPanners.fxR,
        fxCx + Math.sin(phi - half * 0.65) * rF, fxCy + preset.height, fxCz - Math.cos(phi - half * 0.65) * rF,
        fxCx + Math.sin(phi + half * 0.65) * rF, fxCy + preset.height, fxCz - Math.cos(phi + half * 0.65) * rF,
        lp.fxL, lp.fxR
      );
    } else if (this._shouldSynthPlay() && this._panners) {
      const r = Math.max(3.5, preset.radius);
      setPannerPos(this._panners.drums, ox, oy - 0.1, oz - 6.5, t);
      setPannerPos(this._panners.acid, ox + Math.cos(theta) * r, oy + 0.5, oz + Math.sin(theta) * r, t);
      setPannerPos(this._panners.chords, ox + Math.cos(phi) * (r * 1.2), oy + preset.height, oz + Math.sin(phi) * (r * 1.2), t);
      setPannerPos(this._panners.liveLeft, ox - 5.2, oy + 0.1, oz - 3.5, t);
      setPannerPos(this._panners.liveRight, ox + 5.2, oy + 0.1, oz - 3.5, t);
      setPannerPos(this._panners.liveTop, fxCx, fxCy + Math.max(2.6, preset.height + 1.4), fxCz - 3.0, t);
    } else if (this.mode === 'byo' && this.byoPlaying) {
      if (this._isCurrentTrackStemPack() && this._stemPanners) {
        setPannerPos(this._stemPanners.drums, ox, oy - 0.1, oz - 6.0, t);
        setPannerPos(this._stemPanners.bass, ox, oy - 0.5, oz - 5.0, t);
        setPannerPos(this._stemPanners.synths, ox + Math.cos(theta * 0.7) * 6.2, oy + 0.9, oz + Math.sin(theta * 0.7) * 6.2, t);
        setPannerPos(this._stemPanners.fx, fxCx + Math.cos(phi) * 4.6, fxCy + 3.0, fxCz + Math.sin(phi) * 4.6, t);
      } else if (this._byoPaLeft && this._byoPaRight) {
        setPannerPos(this._byoPaLeft, ox - 5.0, oy + 1.0, oz - 6.0, t);
        setPannerPos(this._byoPaRight, ox + 5.0, oy + 1.0, oz - 6.0, t);
      }
    }
  }

  getActiveProfileId() {
    if (this.mode === 'lock') return MEGATRIPOLIS_PROFILES[this.lockChannelId] ? this.lockChannelId : 'hub';
    const c = this.context;
    if (c.mode === 'gap') return 'gap';
    if (c.mode === 'exhibit' && c.exhibitId && MEGATRIPOLIS_PROFILES[c.exhibitId]) {
      return c.exhibitId;
    }
    return 'hub';
  }

  getActiveProfile() {
    return MEGATRIPOLIS_PROFILES[this.getActiveProfileId()] || MEGATRIPOLIS_PROFILES.hub;
  }

  getEffectiveBpm() {
    const p = this.getActiveProfile();
    return Math.max(60, Math.min(180, p.bpm + this.bpmOffset));
  }

  _isArchivalMuted() {
    // Strictly preserve 10/10 Archival Purity in Original 1990s mode across BOTH Auto AND Lock Deck!
    return this.context.mode === 'exhibit' && this.context.edition === 'original';
  }

  _applyStudioFilter(t) {
    if (!this._studioFilterLP || !this._studioFilterHP) return;
    const n = this.cutoffNorm;
    if (n >= 0.48 && n <= 0.52) {
      this._studioFilterLP.frequency.setTargetAtTime(20000, t, 0.05);
      this._studioFilterLP.Q.setTargetAtTime(0.7, t, 0.05);
      this._studioFilterHP.frequency.setTargetAtTime(20, t, 0.05);
      this._studioFilterHP.Q.setTargetAtTime(0.7, t, 0.05);
    } else if (n < 0.48) {
      const u = Math.max(0, n / 0.48);
      this._studioFilterLP.frequency.setTargetAtTime(320 * Math.pow(20000 / 320, u), t, 0.05);
      this._studioFilterLP.Q.setTargetAtTime(1.1, t, 0.05);
      this._studioFilterHP.frequency.setTargetAtTime(20, t, 0.05);
      this._studioFilterHP.Q.setTargetAtTime(0.7, t, 0.05);
    } else {
      const u = Math.min(1, (n - 0.52) / 0.48);
      this._studioFilterLP.frequency.setTargetAtTime(20000, t, 0.05);
      this._studioFilterLP.Q.setTargetAtTime(0.7, t, 0.05);
      this._studioFilterHP.frequency.setTargetAtTime(20 * Math.pow(2200 / 20, u), t, 0.05);
      this._studioFilterHP.Q.setTargetAtTime(0.95, t, 0.05);
    }
  }

  _resetAgcAndFlux() {
    this._agcInit.fill(0);
    this._prevMagValid = false;
    this._fluxMean = 0;
    this._fluxMad = 0.05;
  }

  _shouldMusicPlay() {
    if (!this.enabled || this._disposed) return false;
    if (this.mode === 'byo') return false;
    if (this._isArchivalMuted()) return false;
    const p = this.getActiveProfile();
    if (this.mode === 'auto' && p.defaultQuiet && !this.keyboardJamEnabled) {
      return false;
    }
    return true;
  }

  _isRoomStudioFailed(pid) {
    const at = this._studioFailed.get(pid);
    if (!at) return false;
    if (Date.now() - at > 20000) {
      this._studioFailed.delete(pid);
      return false;
    }
    return true;
  }

  _shouldPlayStudio() {
    const pid = this.getActiveProfileId();
    return this._shouldMusicPlay() && this.engineSource === 'studio' && Boolean(this.studioBaseUrl) && !this._isRoomStudioFailed(pid);
  }

  _shouldSynthPlay() {
    return this._shouldMusicPlay() && !this._shouldPlayStudio();
  }

  _stopStudioStems(immediate = false) {
    if (this._studioAbort) {
      try { this._studioAbort.abort(); } catch {}
      this._studioAbort = null;
    }
    const sources = this._studioActiveSources;
    this._studioActiveSources = [];
    this._studioPlaying = false;
    const t = this.ctx?.currentTime || 0;
    for (const s of sources) {
      if (immediate || !this.ctx) {
        try { s.src.onended = null; s.src.stop(); } catch {}
        try { s.src.disconnect(); s.gain.disconnect(); } catch {}
      } else {
        try {
          s.gain.gain.cancelScheduledValues(t);
          s.gain.gain.setTargetAtTime(0, t, 0.03);
          s.src.onended = () => { try { s.src.disconnect(); s.gain.disconnect(); } catch {} };
          s.src.stop(t + 0.14);
        } catch {
          try { s.src.disconnect(); s.gain.disconnect(); } catch {}
        }
      }
    }
  }

  async _ensureStudioManifest() {
    if (this._studioManifest) return this._studioManifest;
    if (!this.studioBaseUrl) return null;
    if (!this._studioManifestPromise) {
      this._studioManifestPromise = fetch(`${this.studioBaseUrl}manifest.json`)
        .then((res) => (res.ok ? res.json() : null))
        .then((json) => {
          const ok = json && json.rooms ? json : null;
          this._studioManifest = ok;
          if (ok) this._studioFailed.clear();
          else this._studioManifestPromise = null;
          return ok;
        })
        .catch(() => {
          this._studioManifestPromise = null;
          return null;
        });
    }
    return this._studioManifestPromise;
  }

  async _loadAndPlayStudioProfile(profileId) {
    const gen = ++this._studioGen;
    this._stopStudioStems(this._isArchivalMuted());
    this._studioLoading = true;
    this._studioProfileId = profileId;
    this._notify();

    const ctx = this._ensureCtx();
    const manifest = await this._ensureStudioManifest();
    if (gen !== this._studioGen || this._disposed || !this._shouldPlayStudio()) {
      if (gen === this._studioGen) { this._studioLoading = false; this._notify(); }
      return;
    }
    const entry = manifest?.rooms?.[profileId];
    if (!ctx || !entry || !Array.isArray(entry.stems) || entry.stems.length === 0) {
      this._studioLoading = false;
      this._studioFailed.set(profileId, Date.now());
      this._syncGainTargets();
      this._notify();
      return;
    }

    let decoded = this._studioCache.get(profileId);
    if (!decoded) {
      this._studioCache.clear();
      const ac = new AbortController();
      this._studioAbort = ac;
      decoded = [];
      try {
        for (const st of entry.stems) {
          const res = await fetch(`${this.studioBaseUrl}${st.file}`, { signal: ac.signal });
          if (!res.ok) throw new Error(`HTTP ${res.status} ${st.file}`);
          const arr = await res.arrayBuffer();
          if (gen !== this._studioGen || this._disposed || !this._shouldPlayStudio()) {
            if (gen === this._studioGen) { this._studioLoading = false; this._notify(); }
            return;
          }
          const buffer = await ctx.decodeAudioData(arr);
          if (gen !== this._studioGen || this._disposed || !this._shouldPlayStudio()) {
            if (gen === this._studioGen) { this._studioLoading = false; this._notify(); }
            return;
          }
          decoded.push({ role: st.role, buffer });
        }
        this._studioCache.set(profileId, decoded);
      } catch (err) {
        if (err?.name === 'AbortError' || gen !== this._studioGen || this._disposed) {
          if (gen === this._studioGen) { this._studioLoading = false; this._notify(); }
          return;
        }
        this._studioLoading = false;
        this._studioFailed.set(profileId, Date.now());
        this._syncGainTargets();
        this._notify();
        return;
      } finally {
        if (this._studioAbort === ac) this._studioAbort = null;
      }
    }

    if (gen !== this._studioGen || this._disposed || !this._shouldPlayStudio()) {
      if (gen === this._studioGen) { this._studioLoading = false; this._notify(); }
      return;
    }

    this._applyRoomIR(profileId);
    const p = MEGATRIPOLIS_PROFILES[profileId] || MEGATRIPOLIS_PROFILES.hub;
    const preset = this.getSpatialPreset(profileId);
    const rate = Math.max(0.75, Math.min(1.35, this.getEffectiveBpm() / p.bpm));
    const t0 = ctx.currentTime + 0.04;
    this._studioStartAt = t0;
    this._studioBarPhase = 0;

    if (this._studioSum) {
      this._studioSum.gain.setTargetAtTime(0.56 * preset.roomTrim, ctx.currentTime, 0.08);
    }

    for (const st of decoded) {
      const src = ctx.createBufferSource();
      src.buffer = st.buffer;
      src.loop = true;
      src.playbackRate.value = rate;
      const g = ctx.createGain();
      // A-07: per-source fade-in so cached room switches never hard-chop outgoing fade-outs!
      if (this._studioRoleMuted[st.role]) {
        g.gain.setValueAtTime(0.0, t0);
      } else {
        g.gain.setValueAtTime(0.001, t0);
        g.gain.linearRampToValueAtTime(1.0, t0 + 0.22);
      }
      src.connect(g);
      const roleIdx = STEM_ROLES.indexOf(st.role);
      if (roleIdx >= 0 && this._roleAnalysers?.[roleIdx]) {
        g.connect(this._roleAnalysers[roleIdx]);
      }
      if (st.role === 'bass') {
        g.connect(this._studioSubLP1);
        g.connect(this._studioUpperHP1);
      } else if (st.role === 'synths') {
        g.connect(this._studioSynthUpmix);
        g.connect(this._studioStereoDry);
      } else if (st.role === 'fx') {
        g.connect(this._studioFxUpmix);
        g.connect(this._studioStereoDry);
      } else {
        g.connect(this._studioPanners.drums);
        g.connect(this._studioStereoDry);
      }
      src.start(t0);
      this._studioActiveSources.push({ src, gain: g, role: st.role });
    }
    this._studioLoading = false;
    this._studioPlaying = true;
    this._studioProfileId = profileId;
    this._syncGainTargets();
    this._notify();
  }

  setEngineSource(src) {
    if (src !== 'studio' && src !== 'synth') return;
    this.engineSource = src;
    this._studioFailed.clear();
    this._resetAgcAndFlux();
    if (src !== 'studio') {
      this._studioGen += 1;
      this._stopStudioStems(false);
      this._studioCache.clear();
    }
    this._syncGainTargets();
    this._notify();
  }

  setReactMode(mode) {
    if (mode !== 'subtle' && mode !== 'club' && mode !== 'off') return;
    this.reactMode = mode;
    try { localStorage.setItem('zl.reactMode', mode); } catch {}
    if (mode === 'off') this._zeroReactiveState();
    this._notify();
  }

  setBeatHapticsEnabled(on) {
    this.beatHapticsEnabled = Boolean(on);
    try { localStorage.setItem('zl.beatHaptics', this.beatHapticsEnabled ? '1' : '0'); } catch {}
    this._notify();
  }

  setQaReactiveOverride(ov) {
    this._qaReactiveOverride = ov && typeof ov === 'object' ? ov : null;
  }

  toggleStudioStemMute(role) {
    if (!STEM_ROLES.includes(role)) return;
    this._studioRoleMuted[role] = !this._studioRoleMuted[role];
    const muted = this._studioRoleMuted[role];
    const t = this.ctx?.currentTime || 0;
    for (const s of this._studioActiveSources) {
      if (s.role === role) {
        s.gain.gain.setTargetAtTime(muted ? 0.0 : 1.0, t, 0.04);
      }
    }
    this._notify();
  }

  _syncGainTargets() {
    if (this._fallbackAudioEl) {
      this._fallbackAudioEl.volume = this.enabled && this.mode === 'byo' ? (this.context.templeAudioActive ? this.volume * 0.35 : this.volume) : 0;
    }
    const wantMusic = this._shouldMusicPlay();
    const wantStudio = this._shouldPlayStudio();
    const shouldSynth = this._shouldSynthPlay();
    if (!this.ctx && this.enabled && (wantMusic || (this.mode === 'byo' && !this.byoDirectStream))) {
      this._ensureCtx();
    }
    if (!this.ctx || !this.masterGain) return;
    const t = this.ctx.currentTime;
    const masterTarget = this.enabled ? this.volume : 0.0;
    this.masterGain.gain.setTargetAtTime(masterTarget, t, 0.08);

    const archival = this._isArchivalMuted();
    if (this._archivalGate) {
      this._archivalGate.gain.cancelScheduledValues(t);
      if (archival) this._archivalGate.gain.setValueAtTime(0.0, t);
      else this._archivalGate.gain.setTargetAtTime(1.0, t, 0.03);
    }
    if (archival) {
      this.clearAllStemWorldOverrides(true);
      this.synthGain.gain.cancelScheduledValues(t);
      this.synthGain.gain.setValueAtTime(0.0, t);
      this._pulseHead = this._pulseTail = 0;
      this._zeroReactiveState();
    } else {
      const sTarget = shouldSynth ? 0.85 : 0.0;
      this.synthGain.gain.setTargetAtTime(sTarget, t, 0.12);
    }

    if (this._duckGain) {
      const duckTarget = this.context.templeAudioActive ? 0.22 : 1.0;
      this._duckGain.gain.setTargetAtTime(duckTarget, t, this.context.templeAudioActive ? 0.025 : 0.45);
    }
    if (this._kbdMidDip) {
      const isKbd = this.context.mode === 'exhibit' && this.context.exhibitId === 'keyboard' && this.mode !== 'byo';
      this._kbdMidDip.gain.setTargetAtTime(isKbd ? -3.5 : 0.0, t, 0.10);
    }

    const byoDuck = this.context.templeAudioActive ? 0.35 : 1.0;
    const bTarget = this.enabled && this.mode === 'byo' && !this.byoDirectStream ? 0.92 * byoDuck : 0.0;
    this.byoGain.gain.setTargetAtTime(bTarget, t, 0.08);

    const wetTarget = this.spatialMode === '3d' ? 1.0 : 0.0;
    const dryTarget = this.spatialMode === '3d' ? 0.0 : 1.0;
    if (this._synthSpatialWet && this._synthStereoDry) {
      this._synthSpatialWet.gain.setTargetAtTime(wetTarget, t, 0.10);
      this._synthStereoDry.gain.setTargetAtTime(dryTarget, t, 0.10);
    }
    if (this._studioSpatialWet && this._studioStereoDry) {
      this._studioSpatialWet.gain.setTargetAtTime(wetTarget, t, 0.10);
      this._studioStereoDry.gain.setTargetAtTime(dryTarget, t, 0.10);
    }
    if (this._studioSubWet && this._studioSubDry) {
      this._studioSubWet.gain.setTargetAtTime(wetTarget, t, 0.10);
      this._studioSubDry.gain.setTargetAtTime(dryTarget, t, 0.10);
    }
    if (this._byoSpatialWet && this._byoStereoDry) {
      this._byoSpatialWet.gain.setTargetAtTime(wetTarget, t, 0.10);
      this._byoStereoDry.gain.setTargetAtTime(dryTarget, t, 0.10);
    }
    if (this._roomIRWet) {
      const preset = this.getSpatialPreset();
      this._roomIRWet.gain.setTargetAtTime(this.spatialMode === '3d' ? preset.irWet : 0.0, t, 0.12);
    }
    this._applyStudioFilter(t);

    const beatSec = 60 / this.getEffectiveBpm();
    this.delayNode.delayTime.setTargetAtTime(Math.min(1.2, beatSec * 0.75), t, 0.15);

    if (wantStudio) {
      const pid = this.getActiveProfileId();
      const p = MEGATRIPOLIS_PROFILES[pid] || MEGATRIPOLIS_PROFILES.hub;
      if (this._studioProfileId !== pid || (!this._studioPlaying && !this._studioLoading)) {
        this._loadAndPlayStudioProfile(pid);
      } else if (this._studioPlaying) {
        const rate = Math.max(0.75, Math.min(1.35, this.getEffectiveBpm() / p.bpm));
        for (const s of this._studioActiveSources) {
          s.src.playbackRate.setTargetAtTime(rate, t, 0.08);
        }
      }
    } else if (this._studioPlaying || this._studioLoading) {
      this._studioGen += 1;
      this._studioLoading = false;
      this._stopStudioStems(archival || !this.enabled);
      if (archival || !this.enabled || this.mode === 'byo') {
        this._studioCache.clear();
      }
    }

    if (shouldSynth) {
      if (!this._wasSynthActive) {
        this._stepIdx = 0;
        this._barIdx = 0;
        this._prev303Freq = null;
      }
      this._ensureScheduler();
    } else {
      this._stopScheduler();
      if (!this._studioPlaying) {
        this._beatPulse = 0;
        this._pulseHead = this._pulseTail = 0;
      }
    }
    this._wasSynthActive = shouldSynth;
    if (!this.enabled || this.volume <= 0.001 || this.reactMode === 'off') {
      this._zeroReactiveState();
    }
  }

  _ensureScheduler() {
    if (this._schedTimer || this._disposed || !this._shouldSynthPlay()) return;
    const ctx = this._ensureCtx();
    if (!ctx) return;
    this._nextStepTime = ctx.currentTime + 0.05;
    this._schedTimer = window.setInterval(() => this._schedulerTick(), 25);
  }

  _stopScheduler() {
    if (this._schedTimer) {
      window.clearInterval(this._schedTimer);
      this._schedTimer = null;
    }
  }

  setEnabled(on) {
    const next = Boolean(on);
    if (next === this.enabled) return;
    this.enabled = next;
    if (this.enabled) {
      if (this._shouldSynthPlay()) this._ensureCtx();
      if (this.mode === 'byo' && this.byoIntentPlay && this.byoTracks.length > 0 && this.byoIndex >= 0) {
        if (this._isCurrentTrackStemPack()) {
          this._startStemPackAt(this.byoTracks[this.byoIndex], this._stemOffset);
        } else {
          const el = this._activeAudioEl || this._ensureAudioEl();
          if (!this.byoDirectStream) this._connectByoNode();
          el.play().catch(() => {
            this.byoPlaying = false;
            this.byoError = 'Click Play to start audio';
            this._notify();
          });
        }
      }
    } else {
      if (this._isCurrentTrackStemPack() && this.byoPlaying && this.ctx) {
        this._stemOffset = Math.max(0, Math.min(this._stemDuration, this._stemOffset + (this.ctx.currentTime - this._stemStartCtxTime)));
      }
      this._byoGen += 1;
      this._stemDecodingGen = 0;
      this._stopActiveStems();
      this._pauseAllByoEls();
      this.byoPlaying = false;
      this._beatPulse = 0;
      this._pulseHead = this._pulseTail = 0;
      this._stopScheduler();
    }
    this._syncGainTargets();
  }

  setContext(partial = {}) {
    const prevMode = this.context.mode;
    const prevEx = this.context.exhibitId;
    this.context = { ...this.context, ...partial };
    if (prevMode !== this.context.mode || prevEx !== this.context.exhibitId) {
      this.resetStageOrigin();
      this._resetAgcAndFlux();
    }
    this._syncGainTargets();
  }

  setMode(mode) {
    if (!['auto', 'lock', 'byo'].includes(mode)) return;
    this.mode = mode;
    this._beatPulse = 0;
    this._pulseHead = this._pulseTail = 0;
    this._resetAgcAndFlux();
    if (mode !== 'byo') {
      this._byoGen += 1;
      this._stemDecodingGen = 0;
      this.byoIntentPlay = false;
      this.byoPlaying = false;
      this.byoDirectStream = false;
      this._stopActiveStems();
      this._pauseAllByoEls();
    } else if (this.byoTracks.length > 0 && this.byoIndex < 0) {
      this.playTrack(0);
    }
    this._syncGainTargets();
  }

  setLockChannel(channelId) {
    if (!MEGATRIPOLIS_PROFILES[channelId]) return;
    this.lockChannelId = channelId;
    this._resetAgcAndFlux();
    if (this.mode === 'byo') {
      this._byoGen += 1;
      this._stemDecodingGen = 0;
      this.byoIntentPlay = false;
      this.byoPlaying = false;
      this.byoDirectStream = false;
      this._stopActiveStems();
      this._pauseAllByoEls();
    }
    this.mode = 'lock';
    this._prev303Freq = null;
    this._syncGainTargets();
  }

  setVolume(val) {
    this.volume = Math.max(0, Math.min(1, Number(val)));
    if (this.volume <= 0.001) {
      this._beatPulse = 0;
      this._pulseHead = 0;
      this._pulseTail = 0;
    }
    this._syncGainTargets();
  }

  setCutoff(norm) {
    this.cutoffNorm = Math.max(0, Math.min(1, Number(norm)));
    if (this._studioFilter && this.ctx) {
      this._applyStudioFilter(this.ctx.currentTime);
    }
  }

  nudgeBpm(delta) {
    this.bpmOffset = delta === 0 ? 0 : Math.max(-24, Math.min(24, this.bpmOffset + delta));
    this._syncGainTargets();
  }

  setLiveDrumsEnabled(on) {
    this.liveDrumsEnabled = Boolean(on);
  }

  setKeyboardJamEnabled(on) {
    this.keyboardJamEnabled = Boolean(on);
    this._syncGainTargets();
  }

  // --- BYO "Your Music" Deck & Multi-Stem 3D Packs ---
  addFiles(fileList) {
    const audioFiles = [];
    for (const file of fileList || []) {
      if (!file) continue;
      const isAudio = (file.type && file.type.startsWith('audio/')) || /\.(mp3|wav|ogg|m4a|flac|aac|webm)$/i.test(file.name || '');
      if (isAudio) audioFiles.push(file);
    }
    if (audioFiles.length === 0) return [];
    // Opus P1-3 fix: only auto-bundle stems when whole-token role suffixes match >=2 DISTINCT roles AND share one song base name!
    if (audioFiles.length >= 2 && audioFiles.length <= 6) {
      const parsed = audioFiles.map((f) => extractStemMatch(f.name));
      if (parsed.every(Boolean)) {
        const distinctRoles = new Set(parsed.map((p) => p.role));
        const bases = new Set(parsed.map((p) => p.base));
        if (distinctRoles.size >= 2 && bases.size === 1) {
          return [this.addStemPack(audioFiles)];
        }
      }
    }
    const added = [];
    for (const file of audioFiles) {
      const url = URL.createObjectURL(file);
      const track = { id: this._byoSeq++, name: file.name, url, isObjectUrl: true, isStemPack: false };
      this.byoTracks.push(track);
      added.push(track);
    }
    if (added.length > 0 && this.byoIndex < 0) {
      this.byoIndex = 0;
    }
    return added;
  }

  addStemPack(fileList, packName = null) {
    const stems = [];
    let i = 0;
    for (const file of fileList || []) {
      if (!file) continue;
      const isAudio = (file.type && file.type.startsWith('audio/')) || /\.(mp3|wav|ogg|m4a|flac|aac|webm)$/i.test(file.name || '');
      if (!isAudio) continue;
      const role = detectStemRole(file.name, i++);
      stems.push({ role, name: file.name, file, url: null, buffer: null });
    }
    if (stems.length === 0) return null;
    const baseName = packName || (stems[0].name.replace(/\.[^.]+$/, '').replace(/[_\-\s]*(drums|bass|other|vocals|vox|synths|fx)$/i, '') || '3D Stem Pack');
    const track = {
      id: this._byoSeq++,
      name: `${baseName} (${stems.length} 3D Stems)`,
      url: '',
      isObjectUrl: false,
      isStemPack: true,
      stems,
    };
    this.byoTracks.push(track);
    if (this.byoIndex < 0) this.byoIndex = 0;
    return track;
  }

  addStemPackFromUrls(packName, stemSpecs = []) {
    const stems = stemSpecs.map((sp, i) => ({
      role: sp.role || detectStemRole(sp.name, i),
      name: sp.name || `stem_${i + 1}`,
      file: null,
      url: sp.url,
      buffer: null,
    }));
    if (stems.length === 0) return null;
    const track = {
      id: this._byoSeq++,
      name: `${packName} (${stems.length} 3D Stems)`,
      url: '',
      isObjectUrl: false,
      isStemPack: true,
      stems,
    };
    this.byoTracks.push(track);
    if (this.byoIndex < 0) this.byoIndex = 0;
    return track;
  }

  async _startStemPackAt(track, offsetSec = 0) {
    const gen = ++this._byoGen;
    this._stemDecodingGen = gen;
    this._stopActiveStems();
    this._pauseAllByoEls();
    const ctx = this._ensureCtx();
    if (!ctx) {
      this._stemDecodingGen = 0;
      this.byoPlaying = false;
      this.byoError = 'Web Audio unavailable';
      this._notify();
      return;
    }
    // Opus P2-6 fix: free decoded Float32 buffers on inactive packs to stay lean on Quest RAM
    for (const other of this.byoTracks) {
      if (other !== track && other.isStemPack && Array.isArray(other.stems)) {
        for (const st of other.stems) st.buffer = null;
      }
    }
    try {
      for (const st of track.stems) {
        if (!st.buffer) {
          let arr;
          if (st.file) {
            arr = await st.file.arrayBuffer();
          } else if (st.url) {
            const res = await fetch(st.url);
            if (!res.ok) throw new Error(`HTTP ${res.status} loading ${st.name}`);
            arr = await res.arrayBuffer();
          }
          if (gen !== this._byoGen || this._disposed || !this.enabled || this.mode !== 'byo' || !this.byoIntentPlay) return;
          st.buffer = await ctx.decodeAudioData(arr);
        }
        if (gen !== this._byoGen || this._disposed || !this.enabled || this.mode !== 'byo' || !this.byoIntentPlay) return;
      }
    } catch (err) {
      if (gen !== this._byoGen || this._disposed) return;
      this._stemDecodingGen = 0;
      this.byoPlaying = false;
      this.byoIntentPlay = false;
      this.byoError = `Stem decode error: ${err?.message || err}`;
      this._notify();
      return;
    }
    if (gen !== this._byoGen || this._disposed || !this.enabled || this.mode !== 'byo' || !this.byoIntentPlay) return;
    this._stemDecodingGen = 0;

    const dur = Math.max(...track.stems.map((s) => s.buffer?.duration || 0), 0);
    this._stemDuration = dur;
    const startOff = Math.max(0, Math.min(Math.max(0, dur - 0.05), offsetSec));
    this._stemOffset = startOff;
    const t0 = ctx.currentTime + 0.04;
    this._stemStartCtxTime = t0;

    let longestSrc = null;
    let longestDur = -1;
    for (const st of track.stems) {
      if (!st.buffer) continue;
      const src = ctx.createBufferSource();
      src.buffer = st.buffer;
      const g = ctx.createGain();
      g.gain.value = this._stemRoleMuted[st.role] ? 0.0 : 1.0;
      src.connect(g);
      const pan = this._stemPanners?.[st.role] || this._byoSpatialWet;
      g.connect(pan);
      g.connect(this._byoStereoDry);
      const rIdx = STEM_ROLES.indexOf(st.role);
      if (rIdx >= 0 && this._roleAnalysers?.[rIdx]) {
        g.connect(this._roleAnalysers[rIdx]);
      }
      src.start(t0, Math.min(startOff, Math.max(0, st.buffer.duration - 0.01)));
      this._stemActiveSources.push({ src, gain: g, role: st.role });
      if (st.buffer.duration > longestDur) {
        longestDur = st.buffer.duration;
        longestSrc = src;
      }
    }
    if (longestSrc) {
      longestSrc.onended = () => {
        if (gen !== this._byoGen || this._disposed) return;
        this._stopActiveStems();
        this.byoPlaying = false;
        this._stemOffset = 0;
        if (this.byoIntentPlay && this.byoTracks.length > 0) {
          this.nextTrack();
        } else {
          this._notify();
        }
      };
    }
    this.byoPlaying = true;
    this.byoDirectStream = false;
    this.byoError = '';
    this._syncGainTargets();
    this._notify();
  }

  addStreamUrl(rawUrl) {
    const trimmed = String(rawUrl || '').trim();
    if (!trimmed) return null;
    if (!/^https?:\/\//i.test(trimmed) && !/^data:audio\//i.test(trimmed) && !/^blob:/i.test(trimmed)) {
      throw new Error('Use an http://, https://, or local audio file.');
    }
    const label = trimmed.startsWith('data:') ? 'Custom Audio Track' : (trimmed.split('/').pop()?.split('?')[0] || trimmed).slice(0, 42);
    const track = { id: this._byoSeq++, name: label, url: trimmed, isObjectUrl: false };
    this.byoTracks.push(track);
    if (this.byoIndex < 0) this.byoIndex = 0;
    return track;
  }

  removeTrack(trackId) {
    const idx = this.byoTracks.findIndex((t) => t.id === trackId);
    if (idx < 0) return;
    const wasCurrent = idx === this.byoIndex;
    const keepPlaying = wasCurrent && this.byoIntentPlay;
    const [removed] = this.byoTracks.splice(idx, 1);

    if (wasCurrent) {
      this._byoGen += 1;
      this._stemDecodingGen = 0;
      // ALWAYS stop stems, pause, detach src, and load() BEFORE revoking Blob URL!
      this._stopActiveStems();
      this._stemOffset = 0;
      this._stemDuration = 0;
      this._detachAndClearByoEls();
      this.byoPlaying = false;
      this.byoDirectStream = false;
      this.byoError = '';
    }
    if (removed?.isStemPack && Array.isArray(removed.stems)) {
      for (const st of removed.stems) { st.buffer = null; st.file = null; }
    }
    if (removed?.isObjectUrl) {
      try { URL.revokeObjectURL(removed.url); } catch {}
    }

    if (this.byoTracks.length === 0) {
      this.byoIndex = -1;
      this.byoIntentPlay = false;
      this.byoPlaying = false;
      this._syncGainTargets();
      this._notify();
      return;
    }

    if (wasCurrent) {
      this.byoIndex = idx % this.byoTracks.length;
      if (keepPlaying) {
        this.playTrack(this.byoIndex);
      } else {
        const nextTr = this.byoTracks[this.byoIndex];
        if (!nextTr.isStemPack) {
          // Bind replacement track even while paused so pressing Play never hits a revoked URL
          const el = this._ensureAudioEl();
          this._activeAudioEl = el;
          el.src = nextTr.url;
        }
        this._notify();
      }
    } else if (idx < this.byoIndex) {
      this.byoIndex -= 1;
      this._notify();
    } else {
      this._notify();
    }
  }

  playTrack(idx) {
    if (idx < 0 || idx >= this.byoTracks.length) return false;
    const gen = ++this._byoGen;
    this.byoIndex = idx;
    this.mode = 'byo';
    this.byoIntentPlay = true;
    this.byoDirectStream = false;
    this.byoError = '';
    this._resetAgcAndFlux();
    this._stopActiveStems();
    this._stemOffset = 0;
    this._pauseAllByoEls();

    const tr = this.byoTracks[idx];
    if (tr.isStemPack) {
      this._syncGainTargets();
      if (this.enabled) this._startStemPackAt(tr, 0);
      this._notify();
      return true;
    }

    const el = this._ensureAudioEl();
    this._activeAudioEl = el;
    this._connectByoNode();
    el.src = tr.url;
    this._syncGainTargets();
    if (this.enabled) {
      el.play().catch((err) => {
        if (gen !== this._byoGen || this._disposed) return;
        if (err?.name === 'AbortError') return;
        // Opus P1-2 fix: only take non-CORS direct fallback on actual CORS/format error (NOT AbortError or NotAllowedError!)
        if (/^https?:\/\//i.test(tr.url) && (err?.name === 'NotSupportedError' || err?.name === 'SecurityError')) {
          this._playDirectFallback(tr);
          return;
        }
        this.byoPlaying = false;
        this.byoIntentPlay = false;
        this.byoError = err?.name === 'NotAllowedError'
          ? 'Autoplay blocked — click Play again'
          : `Could not play "${tr.name}"`;
        this._notify();
      });
    }
    this._notify();
    return true;
  }

  toggleByoPlay() {
    if (this.byoTracks.length === 0) return false;
    if (this.byoIndex < 0) return this.playTrack(0);
    const tr = this.byoTracks[this.byoIndex];
    if (tr?.isStemPack) {
      this.mode = 'byo';
      if (this.byoPlaying || this._stemDecodingGen) {
        if (this.byoPlaying && this.ctx) {
          this._stemOffset = Math.max(0, Math.min(this._stemDuration, this._stemOffset + (this.ctx.currentTime - this._stemStartCtxTime)));
        }
        this._byoGen += 1;
        this._stemDecodingGen = 0;
        this._stopActiveStems();
        this.byoPlaying = false;
        this.byoIntentPlay = false;
      } else {
        this.byoIntentPlay = true;
        if (this.enabled) this._startStemPackAt(tr, this._stemOffset);
      }
      this._syncGainTargets();
      this._notify();
      return this.byoIntentPlay;
    }
    const el = this._activeAudioEl || this._ensureAudioEl();
    if (!el.getAttribute('src')) return this.playTrack(this.byoIndex);
    this.mode = 'byo';
    if (el.paused) {
      const gen = ++this._byoGen;
      this.byoIntentPlay = true;
      this.byoError = '';
      if (!this.byoDirectStream) this._connectByoNode();
      this._syncGainTargets();
      if (this.enabled) {
        el.play().catch(() => {
          if (gen !== this._byoGen || this._disposed) return;
          this.byoPlaying = false;
          this.byoIntentPlay = false;
          this.byoError = 'Playback failed — check file or stream URL';
          this._notify();
        });
      }
    } else {
      this.byoIntentPlay = false;
      this.byoPlaying = false;
      el.pause();
      this._syncGainTargets();
    }
    this._notify();
    return this.byoIntentPlay;
  }

  nextTrack() {
    if (this.byoTracks.length === 0) return;
    if (this.byoShuffle && this.byoTracks.length > 1) {
      let next = this.byoIndex;
      while (next === this.byoIndex) next = Math.floor(Math.random() * this.byoTracks.length);
      this.playTrack(next);
    } else {
      this.playTrack((this.byoIndex + 1) % this.byoTracks.length);
    }
  }

  prevTrack() {
    if (this.byoTracks.length === 0) return;
    this.playTrack((this.byoIndex - 1 + this.byoTracks.length) % this.byoTracks.length);
  }

  setShuffle(on) {
    this.byoShuffle = Boolean(on);
  }

  seekTo(frac) {
    const f = Math.max(0, Math.min(1, Number(frac)));
    if (this._isCurrentTrackStemPack()) {
      if (this._stemDuration <= 0) return;
      const target = f * this._stemDuration;
      this._stemOffset = target;
      if (this.byoPlaying && this.enabled) {
        this._startStemPackAt(this.byoTracks[this.byoIndex], target);
      }
      return;
    }
    const el = this._activeAudioEl || this._audioEl;
    if (!el || !Number.isFinite(el.duration) || el.duration <= 0) return;
    el.currentTime = f * el.duration;
  }

  getByoProgress() {
    if (this._isCurrentTrackStemPack()) {
      if (this._stemDuration <= 0) return { current: 0, duration: 0, frac: 0, seekable: false, live: false };
      const cur = this.byoPlaying && this.ctx
        ? Math.min(this._stemDuration, Math.max(0, this._stemOffset + (this.ctx.currentTime - this._stemStartCtxTime)))
        : this._stemOffset;
      return {
        current: cur,
        duration: this._stemDuration,
        frac: cur / this._stemDuration,
        seekable: true,
        live: false,
      };
    }
    const el = this._activeAudioEl || this._audioEl;
    if (!el) return { current: 0, duration: 0, frac: 0, seekable: false, live: false };
    if (el.duration === Infinity) {
      return { current: el.currentTime || 0, duration: Infinity, frac: 0, seekable: false, live: true };
    }
    if (!Number.isFinite(el.duration) || el.duration <= 0) {
      return { current: 0, duration: 0, frac: 0, seekable: false, live: false };
    }
    return {
      current: el.currentTime,
      duration: el.duration,
      frac: el.currentTime / el.duration,
      seekable: true,
      live: false,
    };
  }

  // --- Interactive Live Jam Pads ---
  triggerPad(padName) {
    // Strictly preserve 10/10 Archival Purity in Original 1990s mode!
    if (this._isArchivalMuted()) {
      return { ok: false, reason: 'original' };
    }
    if (!this.enabled) {
      return { ok: false, reason: 'muted' };
    }
    if (!this._shouldMusicPlay()) {
      return { ok: false, reason: 'quiet' };
    }
    const ctx = this._ensureCtx();
    if (!ctx) return { ok: false, reason: 'unavailable' };
    // Opus P1-1 fix: sync gains immediately so first pad hit isn't attenuated by gain=0!
    this._syncGainTargets();
    const t = ctx.currentTime + 0.005;
    const p = this.getActiveProfile();
    this._padsTriggered += 1;
    this._pushPulse(t, 1.0, padName === 'gong' ? KIND_GONG : (padName === 'tabla' ? KIND_TABLA : KIND_BEAT));
    if (padName === 'gong') {
      this._playGong(t, midiToHz(p.droneMidi), 0.30, 4.2);
    } else if (padName === 'acid') {
      const m = p.scaleMidi[Math.floor(Math.random() * p.scaleMidi.length)] + 12;
      this._play303(t, midiToHz(m), 0.24, true, p.baseCutoff * 1.35, Math.max(0.45, p.overdrive), 0.22, null);
    } else if (padName === 'tabla') {
      this._playTabla(t, 0.38, true, midiToHz(p.droneMidi + 24));
      this._playTabla(t + 0.14, 0.30, false, midiToHz(p.droneMidi + 12));
    } else if (padName === 'dub') {
      const ch = p.chords[this._barIdx % p.chords.length] || p.chords[0];
      this._playChordStab(t, ch, 0.28, 0.42, true);
    }
    return { ok: true };
  }

  // --- Lookahead 16th-Note Sequencer ---
  _schedulerTick() {
    if (!this.ctx || !this._shouldSynthPlay()) {
      this._stopScheduler();
      return;
    }
    const lookahead = 0.085;
    const stepDur = 60 / this.getEffectiveBpm() / 4;
    // Skip overdue steps cleanly while preserving phase (no burst catch-up notes)
    while (this._nextStepTime < this.ctx.currentTime - 0.03) {
      this._nextStepTime += stepDur;
      this._stepIdx = (this._stepIdx + 1) % 16;
      if (this._stepIdx === 0) this._barIdx += 1;
    }
    while (this._nextStepTime < this.ctx.currentTime + lookahead) {
      this._scheduleStep(this._stepIdx, this._barIdx, this._nextStepTime, stepDur);
      this._nextStepTime += stepDur;
      this._stepIdx = (this._stepIdx + 1) % 16;
      if (this._stepIdx === 0) this._barIdx += 1;
    }
  }

  _scheduleStep(s, bar, t, stepDur) {
    const p = this.getActiveProfile();
    const ds = p.drumStyle;
    const revBoost = this.context.carRev && p.id === 'car' ? 1.55 : 1.0;
    while (this._pulseTail !== this._pulseHead && this._pulseAt[this._pulseTail] < t - 0.5) {
      this._pulseTail = (this._pulseTail + 1) & (PULSE_CAP - 1);
    }

    // 1. Drums & Electronic Kits
    if (ds === 'house909' || ds === 'acid909' || ds === 'minimalDub') {
      if (s % 4 === 0) {
        this._play909Kick(t, ds === 'acid909' ? 0.62 : 0.48, ds === 'acid909' ? 0.24 : 0.19);
        this._pushPulse(t, 1.0, s === 0 ? KIND_DOWNBEAT : KIND_BEAT);
      }
      if (s % 4 === 2) {
        this._playHat(t, true, ds === 'minimalDub' ? 0.09 : 0.14);
      } else if (s % 2 === 1 && ds !== 'minimalDub') {
        this._playHat(t, false, 0.06);
      }
      if (ds !== 'minimalDub' && (s === 4 || s === 12)) {
        this._playClapSnare(t, ds === 'acid909' ? 0.20 : 0.14);
      }
      if (ds === 'acid909' && (s === 14 || s === 15)) {
        this._playHat(t, false, 0.09);
      }
    } else if (ds === 'dub808') {
      if (s === 0 || s === 6 || s === 10) {
        this._play808Kick(t, 0.44, 0.34);
        this._pushPulse(t, s === 0 ? 1.0 : 0.65, s === 0 ? KIND_DOWNBEAT : KIND_BEAT);
      }
      if (s % 4 === 2) this._playHat(t, false, 0.07);
      if (s === 12) this._playClapSnare(t, 0.09);
    } else if (ds === 'tribalBreak') {
      if (s === 0 || s === 10 || s === 14) {
        this._play909Kick(t, 0.50, 0.20);
        this._pushPulse(t, 1.0, s === 0 ? KIND_DOWNBEAT : KIND_BEAT);
      }
      if (s === 4 || s === 12) this._playClapSnare(t, 0.18);
      if (s % 2 === 0) this._playHat(t, s === 6, 0.08);
    } else if (ds === 'electro808' || ds === 'squish120') {
      if (s === 0 || s === 6 || s === 10) {
        this._play808Kick(t, 0.46, 0.26);
        this._pushPulse(t, 0.9, s === 0 ? KIND_DOWNBEAT : KIND_BEAT);
      }
      if (s === 4 || s === 12) this._playClapSnare(t, 0.15);
      if (s % 2 === 1) this._playHat(t, false, 0.06);
      if (ds === 'squish120' && (s === 2 || s === 8 || s === 11)) this._playCowbell(t, 0.08);
    } else if (ds === 'ritualGoa') {
      if (s % 4 === 0) {
        this._play909Kick(t, 0.48, 0.21);
        this._pushPulse(t, 0.95, s === 0 ? KIND_DOWNBEAT : KIND_BEAT);
      }
      if (s % 4 === 2) this._playHat(t, false, 0.09);
    } else if (ds === 'protoTrance') {
      if (s % 4 === 0) {
        this._play808Kick(t, 0.36, 0.22);
        this._pushPulse(t, 0.72, s === 0 ? KIND_DOWNBEAT : KIND_BEAT);
      }
      if (s % 4 === 2) this._playHat(t, true, 0.07);
    } else if (ds === 'jam120') {
      if (s % 4 === 0) {
        this._play909Kick(t, 0.38, 0.18);
        if (s === 0) this._pushPulse(t, 0.65, KIND_DOWNBEAT);
      }
      if (s % 4 === 2) this._playHat(t, false, 0.06);
    }

    const dayanHz = midiToHz(p.droneMidi + 24);
    const bayanHz = midiToHz(p.droneMidi + 12);
    if (this.liveDrumsEnabled) {
      if (ds === 'cauldron') {
        if (s === 0 && bar % 2 === 0) { this._playDidgeridoo(t, midiToHz(p.droneMidi), stepDur * 16); this._pushPulse(t, 0.8, KIND_DIDGE); }
        if (s === 0 && bar % 4 === 0) { this._playGong(t, midiToHz(p.droneMidi), 0.17, 5.2); this._pushPulse(t, 1.0, KIND_GONG); }
        if (s === 0 || s === 7 || s === 12) { this._playFrameDrum(t, s === 0 ? 0.28 : 0.16); this._pushPulse(t, s === 0 ? 0.55 : 0.3, s === 0 ? KIND_DOWNBEAT : KIND_BEAT); }
        if (s === 3 || s === 10 || s === 14) { this._playTabla(t, 0.18, s === 10, s === 10 ? dayanHz : bayanHz); this._pushPulse(t, 0.35, KIND_TABLA); }
        if (s === 6 || s === 15) this._playDjembe(t, s === 6 ? 0.18 : 0.14, s === 15);
        if (bar % 2 === 1 && s === 4) {
          const fn = p.scaleMidi[(bar * 3) % p.scaleMidi.length] + 24;
          this._playFlute(t, midiToHz(fn), stepDur * 5.5, 0.09);
          this._pushPulse(t, 0.6, KIND_FLUTE);
        }
      } else if (ds === 'sacred') {
        if (s === 0 && bar % 2 === 0) { this._playGong(t, midiToHz(p.droneMidi + 12), 0.13, 6.0); this._pushPulse(t, 0.9, KIND_GONG); }
        if (s === 0 || s === 10) { this._playTabla(t, 0.13, s === 0, s === 0 ? dayanHz : bayanHz); this._pushPulse(t, 0.32, KIND_TABLA); }
        if (s === 6 && bar % 2 === 1) { this._playFlute(t, midiToHz(p.scaleMidi[4] + 24), stepDur * 7, 0.07); this._pushPulse(t, 0.55, KIND_FLUTE); }
      } else if (ds === 'tribalBreak' || ds === 'ritualGoa') {
        if (s === 0 || s === 3 || s === 6 || s === 11) this._playDjembe(t, s === 0 ? 0.22 : 0.14, s === 6 || s === 11);
        if (s === 8 && ds === 'ritualGoa') this._playTabla(t, 0.18, true, dayanHz);
        if (s === 0 && bar % 4 === 0 && ds === 'ritualGoa') this._playGong(t, midiToHz(p.droneMidi), 0.16, 4.5);
      } else if (ds === 'house909' || ds === 'protoTrance' || ds === 'jam120') {
        if (s === 3 || s === 11 || s === 14) this._playDjembe(t, 0.11, s === 14);
      } else if (ds === 'dub808') {
        if (s === 2 || s === 9 || s === 13) {
          const kn = p.scaleMidi[(bar + s) % p.scaleMidi.length] + 24;
          this._playKalimba(t, midiToHz(kn), 0.09);
        }
      }
    }

    // 3. TB-303 Acid Line / Bassline (with real slide portamento & gate length!)
    const step = p.acidPattern[s];
    if (step) {
      const midi = p.scaleMidi[step.n % p.scaleMidi.length];
      const freq = midiToHz(midi);
      const cut = p.baseCutoff * (0.45 + this.cutoffNorm * 1.45) * revBoost;
      const dur = step.s ? Math.min(0.26, stepDur * 1.32) : Math.min(0.20, stepDur * 0.82);
      const slideFrom = step.s && this._prev303Freq ? this._prev303Freq : null;
      this._play303(t, freq, step.a ? 0.22 : 0.15, step.a > 0, cut, p.overdrive, dur, slideFrom);
      this._prev303Freq = freq;
    }

    // 4. Period Chords / Dub Stabs / DX7 FM Bells
    const ch = p.chords[bar % p.chords.length];
    if (ch) {
      if ((ds === 'house909' || ds === 'protoTrance') && (s === 0 || (s === 6 && bar % 2 === 1))) {
        this._playChordStab(t, ch, 0.075, ds === 'protoTrance' ? 0.9 : 0.36, true);
      } else if ((ds === 'dub808' || ds === 'minimalDub') && s === 0) {
        this._playChordStab(t, ch, 0.09, 0.32, true);
      } else if ((ds === 'cauldron' || ds === 'sacred') && s === 0) {
        this._playChordStab(t, ch, 0.055, stepDur * 14, false);
      } else if (ds === 'electro808' && (s === 0 || s === 8)) {
        const bellMidi = ch[(bar + (s === 8 ? 2 : 0)) % ch.length] + 12;
        this._playFmBell(t, midiToHz(bellMidi), 0.085, 0.55);
      } else if (ds === 'squish120' && s === 0) {
        this._playChordStab(t, ch, 0.06, 0.25, true);
      }
    }
  }

  // --- Synthesis Voices (Routed to 6 dedicated 3D HRTF buses!) ---
  _bus(name) {
    return this._buses?.[name] || this.synthGain;
  }

  _play909Kick(t, gain, dur) {
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(165, t);
    o.frequency.exponentialRampToValueAtTime(46, t + 0.085);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this._bus('drums'));
    disconnectAfterEnd(o, [o, g]);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  _play808Kick(t, gain, dur) {
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(118, t);
    o.frequency.exponentialRampToValueAtTime(38, t + 0.14);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this._bus('drums'));
    disconnectAfterEnd(o, [o, g]);
    o.start(t);
    o.stop(t + dur + 0.02);
  }

  _playHat(t, open, gain) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const hp = this.ctx.createBiquadFilter();
    hp.type = 'highpass';
    hp.frequency.value = open ? 6800 : 8600;
    const g = this.ctx.createGain();
    const dur = open ? 0.16 : 0.045;
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    src.connect(hp).connect(g).connect(this._bus('drums'));
    disconnectAfterEnd(src, [src, hp, g]);
    src.start(t);
    src.stop(t + dur + 0.01);
  }

  _playClapSnare(t, gain) {
    if (!this.noiseBuffer) return;
    const src = this.ctx.createBufferSource();
    src.buffer = this.noiseBuffer;
    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.frequency.value = 1850;
    bp.Q.value = 1.4;
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.14);
    src.connect(bp).connect(g).connect(this._bus('drums'));
    disconnectAfterEnd(src, [src, bp, g]);
    src.start(t);
    src.stop(t + 0.15);
  }

  _playCowbell(t, gain) {
    for (const freq of [540, 800]) {
      const o = this.ctx.createOscillator();
      const bp = this.ctx.createBiquadFilter();
      const g = this.ctx.createGain();
      o.type = 'square';
      o.frequency.value = freq;
      bp.type = 'bandpass';
      bp.frequency.value = 720;
      g.gain.setValueAtTime(gain * 0.5, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.18);
      o.connect(bp).connect(g).connect(this._bus('drums'));
      disconnectAfterEnd(o, [o, bp, g]);
      o.start(t);
      o.stop(t + 0.2);
    }
  }

  _play303(t, freq, gain, accent, cutoff, overdrive, dur = 0.18, slideFromFreq = null) {
    const o = this.ctx.createOscillator();
    o.type = overdrive > 0.3 ? 'sawtooth' : 'square';
    if (slideFromFreq && slideFromFreq > 0) {
      o.frequency.setValueAtTime(slideFromFreq, t);
      o.frequency.exponentialRampToValueAtTime(freq, t + Math.min(0.065, dur * 0.45));
    } else {
      o.frequency.setValueAtTime(freq, t);
    }

    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.Q.value = accent ? 11.5 : 7.5;
    const peak = Math.min(7200, cutoff * (accent ? 2.1 : 1.35));
    const envDur = Math.max(0.08, dur);
    f.frequency.setValueAtTime(Math.max(120, cutoff * 0.45), t);
    f.frequency.exponentialRampToValueAtTime(Math.max(180, peak), t + 0.016);
    f.frequency.exponentialRampToValueAtTime(Math.max(120, cutoff * 0.42), t + envDur);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.004);
    g.gain.exponentialRampToValueAtTime(0.001, t + envDur + 0.025);

    if (overdrive > 0.18) {
      const ws = this.ctx.createWaveShaper();
      ws.curve = makeDistortionCurve(overdrive);
      ws.oversample = '2x';
      o.connect(f).connect(ws).connect(g).connect(this._bus('acid'));
      disconnectAfterEnd(o, [o, f, ws, g]);
    } else {
      o.connect(f).connect(g).connect(this._bus('acid'));
      disconnectAfterEnd(o, [o, f, g]);
    }
    o.start(t);
    o.stop(t + envDur + 0.04);
  }

  _playChordStab(t, chordMidi, gain, dur, sendDelay) {
    const f = this.ctx.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.setValueAtTime(600 + this.cutoffNorm * 2200, t);
    f.frequency.exponentialRampToValueAtTime(360 + this.cutoffNorm * 900, t + Math.max(0.15, dur));
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(gain, t + (dur > 1 ? 0.45 : 0.015));
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    f.connect(g).connect(this._bus('chords'));
    if (sendDelay && this.delayNode) g.connect(this.delayNode);
    const oscs = [];
    chordMidi.forEach((m, idx) => {
      const o = this.ctx.createOscillator();
      o.type = dur > 1 ? 'triangle' : 'sawtooth';
      o.frequency.value = midiToHz(m);
      o.detune.value = (Math.random() - 0.5) * 10;
      o.connect(f);
      oscs.push(o);
      if (idx === chordMidi.length - 1) {
        disconnectAfterEnd(o, [...oscs, f, g]);
      }
      o.start(t);
      o.stop(t + dur + 0.05);
    });
  }

  _playDjembe(t, gain, slap) {
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(slap ? 280 : 175, t);
    o.frequency.exponentialRampToValueAtTime(slap ? 120 : 88, t + 0.11);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
    o.connect(g).connect(this._bus('liveLeft'));
    if (this.delayNode) g.connect(this.delayNode);
    disconnectAfterEnd(o, [o, g]);
    o.start(t);
    o.stop(t + 0.18);
  }

  _playTabla(t, gain, dayan, tunedHz = null) {
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'triangle';
    if (dayan) {
      const base = tunedHz ? Math.max(220, Math.min(440, tunedHz)) : 293.7;
      o.frequency.setValueAtTime(base * 1.15, t);
      o.frequency.exponentialRampToValueAtTime(base, t + 0.14);
    } else {
      // Bayāñ expressive upward pitch bend tuned to room key!
      const base = tunedHz ? Math.max(70, Math.min(130, tunedHz * 0.65)) : 92;
      o.frequency.setValueAtTime(base, t);
      o.frequency.exponentialRampToValueAtTime(base * 1.54, t + 0.09);
      o.frequency.exponentialRampToValueAtTime(base * 1.12, t + 0.24);
    }
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + (dayan ? 0.18 : 0.26));
    o.connect(g).connect(this._bus('liveRight'));
    if (this.delayNode) g.connect(this.delayNode);
    disconnectAfterEnd(o, [o, g]);
    o.start(t);
    o.stop(t + 0.28);
  }

  _playFrameDrum(t, gain) {
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'sine';
    o.frequency.setValueAtTime(112, t);
    o.frequency.exponentialRampToValueAtTime(58, t + 0.22);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.34);
    o.connect(g).connect(this._bus('liveLeft'));
    disconnectAfterEnd(o, [o, g]);
    o.start(t);
    o.stop(t + 0.36);
  }

  _playDidgeridoo(t, baseFreq, dur) {
    const fund = Math.max(60, baseFreq);
    const o = this.ctx.createOscillator();
    o.type = 'sawtooth';
    o.frequency.value = fund;

    // Parallel low-passed fundamental so the 190 Hz formant filter never strips the D2 drone!
    const lp = this.ctx.createBiquadFilter();
    lp.type = 'lowpass';
    lp.frequency.value = fund * 2.2;
    const fundG = this.ctx.createGain();
    fundG.gain.value = 0.55;

    const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass';
    bp.Q.value = 4.2;
    bp.frequency.setValueAtTime(220, t);
    const lfo = this.ctx.createOscillator();
    const lfoG = this.ctx.createGain();
    lfo.frequency.value = 0.65;
    lfoG.gain.value = 120;
    lfo.connect(lfoG).connect(bp.frequency);

    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(0.14, t + 0.45);
    g.gain.setValueAtTime(0.12, t + Math.max(0.5, dur - 0.6));
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);

    o.connect(bp).connect(g);
    o.connect(lp).connect(fundG).connect(g);
    g.connect(this._bus('liveTop'));
    disconnectAfterEnd(o, [o, lp, fundG, bp, lfo, lfoG, g]);
    o.start(t);
    lfo.start(t);
    o.stop(t + dur + 0.05);
    lfo.stop(t + dur + 0.05);
  }

  _playGong(t, baseFreq, gain, dur) {
    // Authentic inharmonic bronze gong partial ratios
    const ratios = [1.0, 2.76, 4.07, 5.43];
    ratios.forEach((r, idx) => {
      const o = this.ctx.createOscillator();
      const g = this.ctx.createGain();
      o.type = 'sine';
      o.frequency.value = baseFreq * r;
      const amp = gain / (idx * 1.45 + 1);
      g.gain.setValueAtTime(0.001, t);
      g.gain.linearRampToValueAtTime(amp, t + 0.06);
      g.gain.exponentialRampToValueAtTime(0.0008, t + dur / (idx * 0.35 + 1));
      o.connect(g).connect(this._bus('liveTop'));
      disconnectAfterEnd(o, [o, g]);
      o.start(t);
      o.stop(t + dur + 0.1);
    });
  }

  _playFlute(t, freq, dur, gain) {
    const o = this.ctx.createOscillator();
    o.type = 'sine';
    o.frequency.setValueAtTime(freq, t);
    const vib = this.ctx.createOscillator();
    const vibG = this.ctx.createGain();
    vib.frequency.value = 5.2;
    vibG.gain.value = freq * 0.012;
    vib.connect(vibG).connect(o.frequency);
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.001, t);
    g.gain.linearRampToValueAtTime(gain, t + 0.22);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    o.connect(g).connect(this._bus('liveTop'));
    if (this.delayNode) g.connect(this.delayNode);
    disconnectAfterEnd(o, [o, vib, vibG, g]);
    o.start(t);
    vib.start(t);
    o.stop(t + dur + 0.05);
    vib.stop(t + dur + 0.05);
  }

  _playKalimba(t, freq, gain) {
    const o = this.ctx.createOscillator();
    const g = this.ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(freq, t);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + 0.42);
    o.connect(g).connect(this._bus('liveRight'));
    if (this.delayNode) g.connect(this.delayNode);
    disconnectAfterEnd(o, [o, g]);
    o.start(t);
    o.stop(t + 0.45);
  }

  _playFmBell(t, freq, gain, dur) {
    // Classic 2-operator DX7 glassy FM bell (modulator ratio 3.5:1)
    const carrier = this.ctx.createOscillator();
    const mod = this.ctx.createOscillator();
    const modG = this.ctx.createGain();
    const g = this.ctx.createGain();
    carrier.type = 'sine';
    carrier.frequency.value = freq;
    mod.type = 'sine';
    mod.frequency.value = freq * 3.5;
    modG.gain.setValueAtTime(freq * 1.8, t);
    modG.gain.exponentialRampToValueAtTime(1.0, t + dur * 0.7);
    g.gain.setValueAtTime(gain, t);
    g.gain.exponentialRampToValueAtTime(0.001, t + dur);
    mod.connect(modG).connect(carrier.frequency);
    carrier.connect(g).connect(this._bus('chords'));
    if (this.delayNode) g.connect(this.delayNode);
    disconnectAfterEnd(carrier, [carrier, mod, modG, g]);
    carrier.start(t);
    mod.start(t);
    carrier.stop(t + dur + 0.04);
    mod.stop(t + dur + 0.04);
  }

  _zeroReactiveState() {
    const rs = this._reactiveState;
    rs.active = false;
    rs.mode = this.reactMode;
    rs.drumsPulse = 0; rs.bass = 0; rs.synths = 0; rs.fx = 0;
    rs.energy = 0; rs.centroid = 0; rs.bpmPhase = 0; rs.reactLevel = 0;
    rs.downbeat = false; rs.gong = 0; rs.didge = 0; rs.flute = 0; rs.tabla = 0; rs.gain = 0;
    this._compatEnergy.active = false;
    this._compatEnergy.bass = 0; this._compatEnergy.mid = 0;
    this._compatEnergy.high = 0; this._compatEnergy.beatPulse = 0;
    this._reactiveSource = 'none';
    this._beatPulse = 0;
    this._prevMagValid = false;
    this._agcInit.fill(0);
  }

  _agcNorm(roleIdx, db, dt) {
    if (db < -76 || !Number.isFinite(db)) return 0;
    if (!this._agcInit[roleIdx]) {
      this._agcPeak[roleIdx] = Math.max(-65, db);
      this._agcFloor[roleIdx] = db - 18;
      this._agcInit[roleIdx] = 1;
    } else {
      const pNext = Math.max(-65, db, this._agcPeak[roleIdx] - 3.0 * dt);
      const tauF = db < this._agcFloor[roleIdx] ? 0.25 : 12.0;
      const aF = 1 - Math.exp(-dt / tauF);
      this._agcPeak[roleIdx] = pNext;
      this._agcFloor[roleIdx] = Math.min(pNext - 12, this._agcFloor[roleIdx] + aF * (db - this._agcFloor[roleIdx]));
    }
    const raw = (db - this._agcFloor[roleIdx] - 3) / (this._agcPeak[roleIdx] - this._agcFloor[roleIdx] + 3);
    return raw < 0 ? 0 : (raw > 1 ? 1 : raw);
  }

  updateReactiveState(inVR = false) {
    const rs = this._reactiveState;
    rs.mode = this.reactMode;
    rs.downbeat = false;

    const isDirect = this.mode === 'byo' && this.byoDirectStream;
    const hardOff = this._disposed || !this.enabled || !(this.volume > 0.001) || this.reactMode === 'off' || this._isArchivalMuted() || isDirect;
    if (hardOff) {
      this._zeroReactiveState();
      return rs;
    }

    if (this._qaReactiveOverride) {
      const ov = this._qaReactiveOverride;
      const gain = this.reactMode === 'club' ? (inVR ? 1.3 : 1.8) : 1.0;
      const baseDepth = this.reactMode === 'club' ? (inVR ? 0.70 : 1.0) : 0.35;
      rs.active = ov.active !== false;
      rs.drumsPulse = Math.max(0, Math.min(1, ov.drumsPulse ?? 0));
      rs.bass = Math.max(0, Math.min(1, ov.bass ?? 0));
      rs.synths = Math.max(0, Math.min(1, ov.synths ?? 0));
      rs.fx = Math.max(0, Math.min(1, ov.fx ?? 0));
      rs.energy = Math.max(0, Math.min(1, ov.energy ?? (0.25 * rs.drumsPulse + 0.3 * rs.bass + 0.3 * rs.synths + 0.15 * rs.fx)));
      rs.centroid = Math.max(0, Math.min(1, ov.centroid ?? 0.5));
      rs.bpmPhase = Math.max(0, Math.min(1, ov.bpmPhase ?? 0));
      rs.downbeat = Boolean(ov.downbeat);
      rs.gong = Math.max(0, Math.min(1, ov.gong ?? rs.fx));
      rs.didge = Math.max(0, Math.min(1, ov.didge ?? rs.bass));
      rs.flute = Math.max(0, Math.min(1, ov.flute ?? rs.fx));
      rs.tabla = Math.max(0, Math.min(1, ov.tabla ?? rs.drumsPulse));
      rs.reactLevel = baseDepth;
      rs.gain = gain;
      this._syncCompatEnergy();
      return rs;
    }

    const useStudioStems = this._studioPlaying && this._studioActiveSources.length > 0;
    const useByoStems = this.mode === 'byo' && this.byoPlaying && this._isCurrentTrackStemPack();
    const useSynth = this._shouldSynthPlay();
    const useByoMix = this.mode === 'byo' && this.byoPlaying && !useByoStems;
    const hasSrc = useStudioStems || useByoStems || useSynth || useByoMix;
    if (!hasSrc || !this.ctx || this.ctx.state !== 'running') {
      this._zeroReactiveState();
      return rs;
    }

    const audioNow = this.ctx.currentTime - (this.ctx.outputLatency || 0);
    const dt = this._lastReactClock > 0 ? Math.min(0.1, Math.max(0.001, audioNow - this._lastReactClock)) : 0.016;
    this._lastReactClock = audioNow;

    let dRaw = 0, bRaw = 0, sRaw = 0, xRaw = 0;
    if ((useStudioStems || useByoStems) && this._roleAnalysers) {
      this._reactiveSource = useStudioStems ? 'studio-stems' : 'byo-stems';
      const muteMap = useStudioStems ? this._studioRoleMuted : this._stemRoleMuted;
      for (let r = 0; r < 4; r++) {
        const role = STEM_ROLES[r];
        if (muteMap[role]) continue;
        const buf = this._roleTimeBufs[r];
        this._roleAnalysers[r].getFloatTimeDomainData(buf);
        let sumSq = 0;
        for (let i = 0; i < buf.length; i++) sumSq += buf[i] * buf[i];
        const rms = Math.sqrt(sumSq / buf.length);
        const db = 20 * Math.log10(Math.max(rms, 1e-6));
        const norm = this._agcNorm(r, db, dt);
        if (r === 0) dRaw = norm;
        else if (r === 1) bRaw = norm;
        else if (r === 2) sRaw = norm;
        else xRaw = norm;
      }
      // A-03: Continuous phase integration — never jumps backward or freezes on BPM nudge!
      if (useStudioStems && audioNow >= this._studioStartAt) {
        const rate = this._studioActiveSources[0]?.src?.playbackRate?.value || 1.0;
        const pRoom = MEGATRIPOLIS_PROFILES[this._studioProfileId] || this.getActiveProfile();
        const prevBar = Math.floor(this._studioBarPhase);
        this._studioBarPhase += dt * ((pRoom.bpm * rate) / 240);
        const curBar = Math.floor(this._studioBarPhase);
        rs.bpmPhase = this._studioBarPhase - curBar;
        if (curBar > prevBar && !muteMap.drums && audioNow - this._lastAccentAt >= 0.35) {
          rs.downbeat = true;
          this._lastAccentAt = audioNow;
          rs.drumsPulse = Math.max(rs.drumsPulse, Math.max(0.65, dRaw));
        }
      } else {
        rs.bpmPhase = 0;
      }
    } else if (this.analyser) {
      rs.bpmPhase = 0;
      this._reactiveSource = useSynth ? 'synth-fft' : 'byo-fft';
      this.analyser.getFloatFrequencyData(this._masterDbBuf);
      const sr = this.ctx.sampleRate || 48000;
      const binHz = sr / 1024;
      const k1 = Math.max(1, Math.min(200, Math.ceil(190 / binHz)));
      const k2 = Math.max(k1 + 1, Math.min(260, Math.ceil(700 / binHz)));
      const k3 = Math.max(k2 + 1, Math.min(340, Math.ceil(3200 / binHz)));
      const k4 = Math.max(k3 + 1, Math.min(511, Math.ceil(12000 / binHz)));
      let s0 = 0, s1 = 0, s2 = 0, s3 = 0, numC = 0, denC = 1e-5, flux = 0, denF = 1e-5;
      for (let k = 1; k < k4; k++) {
        const db = this._masterDbBuf[k];
        const mag = Number.isFinite(db) ? Math.pow(10, Math.max(-100, Math.min(0, db)) / 20) : 0;
        const m2 = mag * mag;
        if (k < k1) s0 += m2;
        else if (k < k2) s1 += m2;
        else if (k < k3) s2 += m2;
        else s3 += m2;
        numC += k * binHz * mag;
        denC += mag;
        if (this._prevMagValid) {
          const diff = mag - this._prevMagBuf[k];
          if (diff > 0) flux += diff * (k < k1 ? 1.4 : (k < k2 ? 1.0 : (k < k3 ? 0.65 : 0.8)));
          denF += this._prevMagBuf[k];
        }
        this._prevMagBuf[k] = mag;
      }
      this._prevMagValid = true;
      const n0 = this._agcNorm(0, 20 * Math.log10(Math.max(Math.sqrt(s0 / k1), 1e-6)), dt);
      const n1 = this._agcNorm(1, 20 * Math.log10(Math.max(Math.sqrt(s1 / (k2 - k1)), 1e-6)), dt);
      const n2 = this._agcNorm(2, 20 * Math.log10(Math.max(Math.sqrt(s2 / (k3 - k2)), 1e-6)), dt);
      const n3 = this._agcNorm(3, 20 * Math.log10(Math.max(Math.sqrt(s3 / (k4 - k3)), 1e-6)), dt);
      dRaw = n0; bRaw = n0; sRaw = 0.30 * n1 + 0.70 * n2; xRaw = 0.15 * n2 + 0.85 * n3;
      const cRaw = Math.max(0, Math.min(1, (numC / denC - 300) / 4900));
      rs.centroid += (cRaw - rs.centroid) * (1 - Math.exp(-dt / (cRaw > rs.centroid ? 0.22 : 0.55)));
      const fluxNorm = Math.min(4, flux / denF);
      const thresh = this._fluxMean + 2.5 * this._fluxMad + 0.045;
      if (fluxNorm > thresh && audioNow - this._lastAccentAt >= 0.35) {
        const onset = Math.min(1, (fluxNorm - thresh) / Math.max(0.12, 3 * this._fluxMad));
        rs.drumsPulse = Math.max(rs.drumsPulse, Math.max(0.45, onset));
        this._lastAccentAt = audioNow;
        if (onset > 0.75) rs.downbeat = true;
      }
      const aM = 1 - Math.exp(-dt / 1.5);
      this._fluxMean += aM * (fluxNorm - this._fluxMean);
      this._fluxMad += aM * (Math.abs(fluxNorm - this._fluxMean) - this._fluxMad);
    }

    while (this._pulseTail !== this._pulseHead && this._pulseAt[this._pulseTail] <= audioNow) {
      const str = this._pulseStr[this._pulseTail];
      const kind = this._pulseKind[this._pulseTail];
      this._pulseTail = (this._pulseTail + 1) & (PULSE_CAP - 1);
      if (kind === KIND_GONG) rs.gong = Math.max(rs.gong, str);
      else if (kind === KIND_DIDGE) rs.didge = Math.max(rs.didge, str);
      else if (kind === KIND_FLUTE) rs.flute = Math.max(rs.flute, str);
      else if (kind === KIND_TABLA) rs.tabla = Math.max(rs.tabla, str);
      else if (audioNow - this._lastAccentAt >= 0.35) {
        rs.drumsPulse = Math.max(rs.drumsPulse, str);
        this._lastAccentAt = audioNow;
        if (kind === KIND_DOWNBEAT) rs.downbeat = true;
      }
    }

    rs.drumsPulse = rs.drumsPulse * Math.exp(-dt / 0.26);
    if (dRaw > 0.65 && dRaw > rs.drumsPulse + 0.18 && audioNow - this._lastAccentAt >= 0.35) {
      rs.drumsPulse = dRaw;
      this._lastAccentAt = audioNow;
    }
    rs.bass += (bRaw - rs.bass) * (1 - Math.exp(-dt / (bRaw > rs.bass ? 0.065 : 0.32)));
    rs.synths += (sRaw - rs.synths) * (1 - Math.exp(-dt / (sRaw > rs.synths ? 0.14 : 0.65)));
    rs.fx += (xRaw - rs.fx) * (1 - Math.exp(-dt / (xRaw > rs.fx ? 0.09 : 0.42)));
    const eRaw = 0.24 * dRaw + 0.30 * bRaw + 0.30 * sRaw + 0.16 * xRaw;
    rs.energy += (eRaw - rs.energy) * (1 - Math.exp(-dt / (eRaw > rs.energy ? 0.16 : 0.70)));

    if (useStudioStems || useByoStems) {
      rs.gong = Math.max(rs.gong * Math.exp(-dt / 2.2), rs.fx * 0.9);
      rs.didge = Math.max(rs.didge * Math.exp(-dt / 1.5), rs.bass * 0.85);
      rs.flute = Math.max(rs.flute * Math.exp(-dt / 1.0), rs.fx * 0.85);
      rs.tabla = Math.max(rs.tabla * Math.exp(-dt / 0.30), Math.max(rs.drumsPulse * 0.7, rs.fx * 0.6));
    } else {
      rs.gong *= Math.exp(-dt / 2.4);
      rs.didge *= Math.exp(-dt / 1.5);
      rs.flute *= Math.exp(-dt / 1.0);
      rs.tabla *= Math.exp(-dt / 0.32);
    }

    const vWeight = Math.min(1, this.volume / 0.35);
    const duckWeight = this.context.templeAudioActive ? 0.49 : 1.0;
    const baseDepth = this.reactMode === 'club' ? (inVR ? 0.70 : 1.0) : 0.35;
    rs.reactLevel = baseDepth * vWeight * duckWeight;
    rs.gain = this.reactMode === 'club' ? (inVR ? 1.3 : 1.8) : 1.0;
    rs.active = true;
    this._beatPulse = rs.drumsPulse;
    this._syncCompatEnergy();
    return rs;
  }

  _syncCompatEnergy() {
    const rs = this._reactiveState;
    const ce = this._compatEnergy;
    ce.active = rs.active;
    ce.bass = rs.bass;
    ce.mid = rs.synths;
    ce.high = rs.fx;
    ce.beatPulse = rs.drumsPulse;
  }

  getReactiveState() {
    return this._reactiveState;
  }

  getReactiveFrame(out) {
    if (!out) return this._reactiveState;
    Object.assign(out, this._reactiveState);
    return out;
  }

  getSpectrumBins() {
    const isDirect = this.mode === 'byo' && this.byoDirectStream;
    if (!this.analyser || !this.enabled || this.volume <= 0.001 || isDirect) {
      this._spectrumBuf.fill(0);
      return this._spectrumBuf;
    }
    this.analyser.getByteFrequencyData(this._spectrumBuf);
    return this._spectrumBuf;
  }

  getReactiveEnergy() {
    return this._compatEnergy;
  }

  getDebugState() {
    const p = this.getActiveProfile();
    const currentTrack = this.byoIndex >= 0 ? this.byoTracks[this.byoIndex] : null;
    const prog = this.getByoProgress();
    return {
      enabled: this.enabled,
      mode: this.mode,
      profileId: p.id,
      roomLabel: p.roomLabel,
      genre: p.genre,
      bpm: this.getEffectiveBpm(),
      keyLabel: p.keyLabel,
      instruments: p.instruments,
      synthPlaying: this._shouldSynthPlay(),
      ducked: Boolean(this.context.templeAudioActive),
      origMuted: this._isArchivalMuted(),
      liveDrumsEnabled: this.liveDrumsEnabled,
      keyboardJamEnabled: this.keyboardJamEnabled,
      volume: this.volume,
      cutoffNorm: this.cutoffNorm,
      bpmOffset: this.bpmOffset,
      padsTriggered: this._padsTriggered,
      byoTrackCount: this.byoTracks.length,
      byoCurrentTrack: currentTrack ? currentTrack.name : null,
      byoPlaying: this.byoPlaying,
      byoIntentPlay: this.byoIntentPlay,
      byoDirectStream: this.byoDirectStream,
      byoError: this.byoError,
      byoShuffle: this.byoShuffle,
      byoLive: prog.live,
      byoSeekable: prog.seekable,
      spatialMode: this.spatialMode,
      reactMode: this.reactMode,
      beatHapticsEnabled: this.beatHapticsEnabled,
      reactiveSource: this._reactiveSource,
      engineSource: this.engineSource,
      effectiveEngineSource: this._shouldPlayStudio() ? 'studio' : (this._shouldSynthPlay() ? 'synth' : 'none'),
      studioFallback: this._isRoomStudioFailed(p.id),
      studioPlaying: this._studioPlaying,
      studioLoading: this._studioLoading,
      studioProfileId: this._studioProfileId,
      studioStemRoles: this._studioCache.get(this._studioProfileId || '')?.map((st) => ({
        role: st.role,
        muted: Boolean(this._studioRoleMuted[st.role]),
      })) || [],
      byoIsStemPack: Boolean(currentTrack?.isStemPack),
      byoStemRoles: currentTrack?.isStemPack
        ? currentTrack.stems.map((st) => ({ role: st.role, name: st.name, muted: Boolean(this._stemRoleMuted[st.role]) }))
        : [],
    };
  }

  dispose() {
    this._disposed = true;
    this._stopScheduler();
    this._studioGen += 1;
    this.clearAllStemWorldOverrides(true);
    this._stopStudioStems(true);
    this._studioCache.clear();
    this._studioFailed.clear();
    // A-16: Explicitly disconnect all permanent AudioNodes before closing AudioContext
    for (const node of [
      this._studioSum, this._studioFilterLP, this._studioFilterHP, this._kbdMidDip,
      this._studioEntryGain, this._duckGain, this._archivalGate,
      this._studioSpatialWet, this._studioStereoDry,
      this._studioSubLP1, this._studioSubLP2, this._studioSubDelay, this._studioSubWet, this._studioSubDry,
      this._studioUpperHP1, this._studioUpperHP2,
      this._studioSynthUpmix, this._studioFxUpmix,
      this._studioSynthSplit, this._studioFxSplit,
      this._studioSynthGainL, this._studioSynthGainR, this._studioFxGainL, this._studioFxGainR,
      this._roomConvolver, this._roomIRHp, this._roomIRLp, this._roomIRWet,
      this._byoSourceNode, this._byoUpmix, this._byoSplitter, this._byoPaLeft, this._byoPaRight,
    ]) {
      if (node) { try { node.disconnect(); } catch {} }
    }
    this._studioSum = null;
    this._studioFilterLP = null;
    this._studioFilterHP = null;
    this._kbdMidDip = null;
    this._studioEntryGain = null;
    this._duckGain = null;
    this._archivalGate = null;
    this._studioSpatialWet = null;
    this._studioStereoDry = null;
    this._studioPanners = null;
    this._studioSubLP1 = null; this._studioSubLP2 = null; this._studioSubDelay = null;
    this._studioSubWet = null; this._studioSubDry = null;
    this._studioUpperHP1 = null; this._studioUpperHP2 = null;
    this._studioSynthUpmix = null; this._studioFxUpmix = null;
    this._studioSynthSplit = null; this._studioFxSplit = null;
    this._studioSynthGainL = null; this._studioSynthGainR = null;
    this._studioFxGainL = null; this._studioFxGainR = null;
    this._roomConvolver = null; this._roomIRHp = null; this._roomIRLp = null; this._roomIRWet = null;
    this._roomIRProfile = null;
    if (this._roleAnalysers) {
      for (const a of this._roleAnalysers) { try { a.disconnect(); } catch {} }
      this._roleAnalysers = null;
    }
    if (this._roleSink) { try { this._roleSink.disconnect(); } catch {} this._roleSink = null; }
    this._zeroReactiveState();
    this._byoGen += 1;
    this._stopActiveStems();
    this._detachAndClearByoEls();
    this._audioEl = null;
    this._fallbackAudioEl = null;
    this._activeAudioEl = null;
    this._byoSourceNode = null;
    this._byoUpmix = null;
    this._byoSplitter = null;
    this._byoPaLeft = null;
    this._byoPaRight = null;
    this._byoCorsRouted = false;
    for (const t of this.byoTracks) {
      if (t.isStemPack && Array.isArray(t.stems)) {
        for (const st of t.stems) { st.buffer = null; st.file = null; }
      }
      if (t.isObjectUrl) {
        try { URL.revokeObjectURL(t.url); } catch {}
      }
    }
    this.byoTracks = [];
    this.byoIndex = -1;
    this.byoPlaying = false;
    this.byoIntentPlay = false;
    this.byoDirectStream = false;
    this._stemOffset = 0;
    this._stemDuration = 0;
    this._pulseHead = 0;
    this._pulseTail = 0;
    this._beatPulse = 0;
    this._synthSpatialWet = null;
    this._synthStereoDry = null;
    this._byoSpatialWet = null;
    this._byoStereoDry = null;
    this._buses = null;
    this._panners = null;
    this._stemPanners = null;
    this._stageOrigin = { x: 0, y: 0, z: 0, set: false };
    this.masterGain = null;
    this.synthGain = null;
    this.synthLimiter = null;
    this.byoGain = null;
    this.analyser = null;
    this.delayNode = null;
    this.delayFb = null;
    this.noiseBuffer = null;
    if (this.ctx) {
      this.ctx.close().catch(() => {});
      this.ctx = null;
    }
  }
}
