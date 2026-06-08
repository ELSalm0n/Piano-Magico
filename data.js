// ═══════════════════════════════════════════════════
// DATA.JS — Songs, Users, Achievements
// ═══════════════════════════════════════════════════

// ── NOTE → MIDI Frequency Map ──
const NOTE_FREQUENCIES = {
  'C3': 130.81, 'D3': 146.83, 'E3': 164.81, 'F3': 174.61, 'G3': 196.00,
  'A3': 220.00, 'B3': 246.94,
  'C4': 261.63, 'D4': 293.66, 'E4': 329.63, 'F4': 349.23, 'G4': 392.00,
  'A4': 440.00, 'B4': 493.88,
  'C5': 523.25, 'D5': 587.33, 'E5': 659.25, 'F5': 698.46, 'G5': 783.99,
  'A5': 880.00, 'B5': 987.77,
  'C6': 1046.50,
  'C#4': 277.18, 'D#4': 311.13, 'F#4': 369.99, 'G#4': 415.30, 'A#4': 466.16,
  'C#5': 554.37, 'D#5': 622.25, 'F#5': 739.99, 'G#5': 830.61, 'A#5': 932.33,
  'C#3': 138.59, 'D#3': 155.56, 'F#3': 185.00, 'G#3': 207.65, 'A#3': 233.08,
};

// ── SONGS DATABASE ──
const SONGS = [

  // ═══ LEVEL 1 — BEGINNER ═══
  {
    id: 'twinkle',
    title: 'Twinkle Twinkle Little Star',
    subtitle: 'Canción de Cuna Clásica ⭐',
    emoji: '⭐',
    level: 1,
    genre: 'classic',
    hand: 'right',
    bpm: 90,
    color: 'linear-gradient(135deg, #f59e0b, #f97316)',
    description: 'Tu primera canción completa — ¡3 estrofas enteras!',
    notes: [
      // "Twinkle twinkle little star"
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'A4', finger: 5, duration: 0.5, hand: 'right', label: 'A' },
      { note: 'A4', finger: 5, duration: 0.5, hand: 'right', label: 'A' },
      { note: 'G4', finger: 5, duration: 1.0, hand: 'right', label: 'G' },
      // "How I wonder what you are"
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'C4', finger: 1, duration: 1.0, hand: 'right', label: 'C' },
      // "Up above the world so high"
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 1.0, hand: 'right', label: 'D' },
      // "Like a diamond in the sky"
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 1.0, hand: 'right', label: 'D' },
      // "Twinkle twinkle little star"
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'A4', finger: 5, duration: 0.5, hand: 'right', label: 'A' },
      { note: 'A4', finger: 5, duration: 0.5, hand: 'right', label: 'A' },
      { note: 'G4', finger: 5, duration: 1.0, hand: 'right', label: 'G' },
      // "How I wonder what you are"
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'C4', finger: 1, duration: 1.5, hand: 'right', label: 'C' },
    ],
  },
  {
    id: 'mary',
    title: 'Mary Had a Little Lamb',
    subtitle: "Canción Infantil Clásica 🐑",
    emoji: '🐑',
    level: 1,
    genre: 'classic',
    hand: 'right',
    bpm: 100,
    color: 'linear-gradient(135deg, #10b981, #38bdf8)',
    description: '¡Solo 3 notas! Aprende la canción completa con estribillo.',
    notes: [
      // "Mary had a little lamb"
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 1.0, hand: 'right', label: 'E' },
      // "little lamb, little lamb"
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'D4', finger: 2, duration: 1.0, hand: 'right', label: 'D' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'G4', finger: 5, duration: 1.0, hand: 'right', label: 'G' },
      // "Mary had a little lamb"
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      // "whose fleece was white as snow"
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'C4', finger: 1, duration: 2.0, hand: 'right', label: 'C' },
    ],
  },
  {
    id: 'happy-birthday',
    title: 'Happy Birthday to You',
    subtitle: '¡La canción más famosa del mundo! 🎂',
    emoji: '🎂',
    level: 1,
    genre: 'classic',
    hand: 'right',
    bpm: 80,
    color: 'linear-gradient(135deg, #ec4899, #f59e0b)',
    description: '¡Toca el Cumpleaños Feliz completo! La canción más reconocida del planeta.',
    notes: [
      // "Happy birthday to you"
      { note: 'C4', finger: 1, duration: 0.375, hand: 'right', label: 'C' },
      { note: 'C4', finger: 1, duration: 0.125, hand: 'right', label: 'C' },
      { note: 'D4', finger: 2, duration: 0.5,   hand: 'right', label: 'D' },
      { note: 'C4', finger: 1, duration: 0.5,   hand: 'right', label: 'C' },
      { note: 'F4', finger: 4, duration: 0.5,   hand: 'right', label: 'F' },
      { note: 'E4', finger: 3, duration: 1.0,   hand: 'right', label: 'E' },
      // "Happy birthday to you"
      { note: 'C4', finger: 1, duration: 0.375, hand: 'right', label: 'C' },
      { note: 'C4', finger: 1, duration: 0.125, hand: 'right', label: 'C' },
      { note: 'D4', finger: 2, duration: 0.5,   hand: 'right', label: 'D' },
      { note: 'C4', finger: 1, duration: 0.5,   hand: 'right', label: 'C' },
      { note: 'G4', finger: 5, duration: 0.5,   hand: 'right', label: 'G' },
      { note: 'F4', finger: 4, duration: 1.0,   hand: 'right', label: 'F' },
      // "Happy birthday dear friend"
      { note: 'C4', finger: 1, duration: 0.375, hand: 'right', label: 'C' },
      { note: 'C4', finger: 1, duration: 0.125, hand: 'right', label: 'C' },
      { note: 'C5', finger: 5, duration: 0.5,   hand: 'right', label: 'C' },
      { note: 'A4', finger: 5, duration: 0.5,   hand: 'right', label: 'A' },
      { note: 'F4', finger: 4, duration: 0.5,   hand: 'right', label: 'F' },
      { note: 'E4', finger: 3, duration: 0.5,   hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 1.0,   hand: 'right', label: 'D' },
      // "Happy birthday to you"
      { note: 'A#4', finger: 5, duration: 0.375, hand: 'right', label: 'Bb' },
      { note: 'A#4', finger: 5, duration: 0.125, hand: 'right', label: 'Bb' },
      { note: 'A4',  finger: 5, duration: 0.5,   hand: 'right', label: 'A' },
      { note: 'F4',  finger: 4, duration: 0.5,   hand: 'right', label: 'F' },
      { note: 'G4',  finger: 5, duration: 0.5,   hand: 'right', label: 'G' },
      { note: 'F4',  finger: 4, duration: 1.5,   hand: 'right', label: 'F' },
    ],
  },
  {
    id: 'ode-to-joy',
    title: 'Oda a la Alegría',
    subtitle: 'Beethoven — Sinfonía Nº 9 🎻',
    emoji: '🎻',
    level: 1,
    genre: 'classic',
    hand: 'right',
    bpm: 100,
    color: 'linear-gradient(135deg, #8b5cf6, #ec4899)',
    description: 'El tema completo de la Sinfonía Nº 9 de Beethoven. ¡Una obra maestra!',
    notes: [
      // Frase 1
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.75, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 0.25, hand: 'right', label: 'D' },
      { note: 'D4', finger: 2, duration: 1.0,  hand: 'right', label: 'D' },
      // Frase 2
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 0.75, hand: 'right', label: 'D' },
      { note: 'C4', finger: 1, duration: 0.25, hand: 'right', label: 'C' },
      { note: 'C4', finger: 1, duration: 1.0,  hand: 'right', label: 'C' },
      // Frase 3 (puente)
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'E4', finger: 3, duration: 0.25, hand: 'right', label: 'E' },
      { note: 'F4', finger: 4, duration: 0.25, hand: 'right', label: 'F' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'E4', finger: 3, duration: 0.25, hand: 'right', label: 'E' },
      { note: 'F4', finger: 4, duration: 0.25, hand: 'right', label: 'F' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'G3', finger: 1, duration: 1.0,  hand: 'right', label: 'G' },
      // Frase final
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 0.75, hand: 'right', label: 'D' },
      { note: 'C4', finger: 1, duration: 0.25, hand: 'right', label: 'C' },
      { note: 'C4', finger: 1, duration: 1.5,  hand: 'right', label: 'C' },
    ],
  },

  // ═══ LEVEL 2 — INTERMEDIATE ═══
  {
    id: 'jingle-bells',
    title: 'Jingle Bells',
    subtitle: 'Villancico Clásico 🎄',
    emoji: '🎄',
    level: 2,
    genre: 'classic',
    hand: 'right',
    bpm: 120,
    color: 'linear-gradient(135deg, #dc2626, #16a34a)',
    description: '¡Cascabel, cascabel! Aprende la canción navideña completa con el estribillo.',
    notes: [
      // "Dashing through the snow"
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 1.0, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 1.0, hand: 'right', label: 'E' },
      // "in a one-horse open sleigh"
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'E4', finger: 3, duration: 2.0, hand: 'right', label: 'E' },
      // "O'er the fields we go"
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      // "laughing all the way"
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      // "Bells on bobtails ring, making spirits bright"
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D4', finger: 2, duration: 1.0, hand: 'right', label: 'D' },
      { note: 'G4', finger: 5, duration: 1.0, hand: 'right', label: 'G' },
      // Chorus: "Jingle bells, jingle bells"
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 1.0, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 1.0, hand: 'right', label: 'E' },
      // "jingle all the way"
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'C4', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'E4', finger: 3, duration: 2.0, hand: 'right', label: 'E' },
      // "Oh what fun it is to ride"
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'E4', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      // "in a one-horse open sleigh!"
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'G4', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'F4', finger: 4, duration: 0.5, hand: 'right', label: 'F' },
      { note: 'D4', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'C4', finger: 1, duration: 2.0, hand: 'right', label: 'C' },
    ],
  },
  {
    id: 'fur-elise',
    title: 'Für Elise',
    subtitle: 'Beethoven — Tema Completo 🎹',
    emoji: '🌹',
    level: 2,
    genre: 'classic',
    hand: 'right',
    bpm: 72,
    color: 'linear-gradient(135deg, #8b5cf6, #1e40af)',
    description: '¡La pieza de piano más famosa del mundo! Aprende el tema de apertura completo.',
    notes: [
      // Apertura (x1)
      { note: 'E5',  finger: 4, duration: 0.25, hand: 'right', label: 'E'  },
      { note: 'D#5', finger: 3, duration: 0.25, hand: 'right', label: 'D#' },
      { note: 'E5',  finger: 4, duration: 0.25, hand: 'right', label: 'E'  },
      { note: 'D#5', finger: 3, duration: 0.25, hand: 'right', label: 'D#' },
      { note: 'E5',  finger: 4, duration: 0.25, hand: 'right', label: 'E'  },
      { note: 'B4',  finger: 2, duration: 0.25, hand: 'right', label: 'B'  },
      { note: 'D5',  finger: 3, duration: 0.25, hand: 'right', label: 'D'  },
      { note: 'C5',  finger: 2, duration: 0.25, hand: 'right', label: 'C'  },
      { note: 'A4',  finger: 1, duration: 0.5,  hand: 'right', label: 'A'  },
      // Descendente y media vuelta
      { note: 'C4',  finger: 1, duration: 0.25, hand: 'right', label: 'C'  },
      { note: 'E4',  finger: 2, duration: 0.25, hand: 'right', label: 'E'  },
      { note: 'A4',  finger: 4, duration: 0.25, hand: 'right', label: 'A'  },
      { note: 'B4',  finger: 5, duration: 0.5,  hand: 'right', label: 'B'  },
      { note: 'E4',  finger: 2, duration: 0.25, hand: 'right', label: 'E'  },
      { note: 'G#4', finger: 3, duration: 0.25, hand: 'right', label: 'G#' },
      { note: 'B4',  finger: 5, duration: 0.25, hand: 'right', label: 'B'  },
      { note: 'C5',  finger: 5, duration: 0.5,  hand: 'right', label: 'C'  },
      // Vuelta al tema
      { note: 'E4',  finger: 2, duration: 0.25, hand: 'right', label: 'E'  },
      { note: 'E5',  finger: 4, duration: 0.25, hand: 'right', label: 'E'  },
      { note: 'D#5', finger: 3, duration: 0.25, hand: 'right', label: 'D#' },
      { note: 'E5',  finger: 4, duration: 0.25, hand: 'right', label: 'E'  },
      { note: 'D#5', finger: 3, duration: 0.25, hand: 'right', label: 'D#' },
      { note: 'E5',  finger: 4, duration: 0.25, hand: 'right', label: 'E'  },
      { note: 'B4',  finger: 2, duration: 0.25, hand: 'right', label: 'B'  },
      { note: 'D5',  finger: 3, duration: 0.25, hand: 'right', label: 'D'  },
      { note: 'C5',  finger: 2, duration: 0.25, hand: 'right', label: 'C'  },
      { note: 'A4',  finger: 1, duration: 0.5,  hand: 'right', label: 'A'  },
      // Cierre
      { note: 'C4',  finger: 1, duration: 0.25, hand: 'right', label: 'C'  },
      { note: 'E4',  finger: 2, duration: 0.25, hand: 'right', label: 'E'  },
      { note: 'A4',  finger: 4, duration: 0.25, hand: 'right', label: 'A'  },
      { note: 'B4',  finger: 5, duration: 0.5,  hand: 'right', label: 'B'  },
      { note: 'E4',  finger: 2, duration: 0.25, hand: 'right', label: 'E'  },
      { note: 'C5',  finger: 5, duration: 0.25, hand: 'right', label: 'C'  },
      { note: 'B4',  finger: 4, duration: 0.25, hand: 'right', label: 'B'  },
      { note: 'A4',  finger: 3, duration: 1.5,  hand: 'right', label: 'A'  },
    ],
  },
  {
    id: 'minuet-bach',
    title: 'Minueto en Sol',
    subtitle: 'Bach — Clásico Esencial 👑',
    emoji: '👑',
    level: 2,
    genre: 'classic',
    hand: 'right',
    bpm: 112,
    color: 'linear-gradient(135deg, #f59e0b, #7c3aed)',
    description: 'Un hermoso minueto de Bach. ¡Obligatorio para todo estudiante de piano!',
    notes: [
      // Parte A
      { note: 'D4',  finger: 2, duration: 0.5,  hand: 'right', label: 'D'  },
      { note: 'G4',  finger: 5, duration: 0.5,  hand: 'right', label: 'G'  },
      { note: 'A4',  finger: 5, duration: 0.5,  hand: 'right', label: 'A'  },
      { note: 'B4',  finger: 5, duration: 0.5,  hand: 'right', label: 'B'  },
      { note: 'C5',  finger: 5, duration: 0.5,  hand: 'right', label: 'C'  },
      { note: 'D5',  finger: 5, duration: 1.0,  hand: 'right', label: 'D'  },
      { note: 'G4',  finger: 4, duration: 0.5,  hand: 'right', label: 'G'  },
      { note: 'G4',  finger: 4, duration: 1.0,  hand: 'right', label: 'G'  },
      { note: 'E5',  finger: 5, duration: 0.5,  hand: 'right', label: 'E'  },
      { note: 'C5',  finger: 5, duration: 0.5,  hand: 'right', label: 'C'  },
      { note: 'D5',  finger: 5, duration: 0.5,  hand: 'right', label: 'D'  },
      { note: 'E5',  finger: 5, duration: 0.5,  hand: 'right', label: 'E'  },
      { note: 'F#5', finger: 5, duration: 0.5,  hand: 'right', label: 'F#' },
      { note: 'G5',  finger: 5, duration: 1.0,  hand: 'right', label: 'G'  },
      { note: 'D5',  finger: 5, duration: 0.5,  hand: 'right', label: 'D'  },
      { note: 'D5',  finger: 5, duration: 1.0,  hand: 'right', label: 'D'  },
      // Parte A cierre
      { note: 'C5',  finger: 5, duration: 0.5,  hand: 'right', label: 'C'  },
      { note: 'G4',  finger: 4, duration: 0.5,  hand: 'right', label: 'G'  },
      { note: 'A4',  finger: 5, duration: 0.5,  hand: 'right', label: 'A'  },
      { note: 'B4',  finger: 5, duration: 0.5,  hand: 'right', label: 'B'  },
      { note: 'C5',  finger: 5, duration: 0.5,  hand: 'right', label: 'C'  },
      { note: 'A4',  finger: 5, duration: 1.0,  hand: 'right', label: 'A'  },
      { note: 'D4',  finger: 2, duration: 0.5,  hand: 'right', label: 'D'  },
      { note: 'D4',  finger: 2, duration: 1.0,  hand: 'right', label: 'D'  },
      // Parte B
      { note: 'B4',  finger: 5, duration: 0.5,  hand: 'right', label: 'B'  },
      { note: 'G4',  finger: 4, duration: 0.5,  hand: 'right', label: 'G'  },
      { note: 'A4',  finger: 5, duration: 0.5,  hand: 'right', label: 'A'  },
      { note: 'B4',  finger: 5, duration: 0.5,  hand: 'right', label: 'B'  },
      { note: 'C5',  finger: 5, duration: 0.5,  hand: 'right', label: 'C'  },
      { note: 'A4',  finger: 5, duration: 1.0,  hand: 'right', label: 'A'  },
      { note: 'G4',  finger: 4, duration: 0.5,  hand: 'right', label: 'G'  },
      { note: 'F#4', finger: 3, duration: 0.5,  hand: 'right', label: 'F#' },
      { note: 'G4',  finger: 4, duration: 0.5,  hand: 'right', label: 'G'  },
      { note: 'A4',  finger: 5, duration: 0.5,  hand: 'right', label: 'A'  },
      { note: 'G4',  finger: 4, duration: 2.0,  hand: 'right', label: 'G'  },
    ],
  },
  {
    id: 'canon-in-d',
    title: 'Canon en Re',
    subtitle: 'Pachelbel — Melodía 🎼',
    emoji: '🎼',
    level: 2,
    genre: 'classic',
    hand: 'right',
    bpm: 72,
    color: 'linear-gradient(135deg, #0ea5e9, #7c3aed)',
    description: 'La bellísima y eterna melodía del Canon en Re de Pachelbel. Intemporal.',
    notes: [
      // Tema principal en Re mayor
      { note: 'F#4', finger: 4, duration: 1.0, hand: 'right', label: 'F#' },
      { note: 'E4',  finger: 3, duration: 1.0, hand: 'right', label: 'E'  },
      { note: 'D4',  finger: 2, duration: 1.0, hand: 'right', label: 'D'  },
      { note: 'C#4', finger: 1, duration: 1.0, hand: 'right', label: 'C#' },
      { note: 'B3',  finger: 1, duration: 1.0, hand: 'right', label: 'B'  },
      { note: 'A3',  finger: 1, duration: 1.0, hand: 'right', label: 'A'  },
      { note: 'B3',  finger: 1, duration: 1.0, hand: 'right', label: 'B'  },
      { note: 'C#4', finger: 1, duration: 1.0, hand: 'right', label: 'C#' },
      // 2da variación (más movida)
      { note: 'D4',  finger: 2, duration: 0.5, hand: 'right', label: 'D'  },
      { note: 'F#4', finger: 4, duration: 0.5, hand: 'right', label: 'F#' },
      { note: 'A4',  finger: 5, duration: 0.5, hand: 'right', label: 'A'  },
      { note: 'G4',  finger: 5, duration: 0.5, hand: 'right', label: 'G'  },
      { note: 'F#4', finger: 4, duration: 0.5, hand: 'right', label: 'F#' },
      { note: 'D4',  finger: 2, duration: 0.5, hand: 'right', label: 'D'  },
      { note: 'F#4', finger: 4, duration: 0.5, hand: 'right', label: 'F#' },
      { note: 'E4',  finger: 3, duration: 0.5, hand: 'right', label: 'E'  },
      { note: 'D4',  finger: 2, duration: 0.5, hand: 'right', label: 'D'  },
      { note: 'B3',  finger: 1, duration: 0.5, hand: 'right', label: 'B'  },
      { note: 'D4',  finger: 2, duration: 0.5, hand: 'right', label: 'D'  },
      { note: 'C#4', finger: 1, duration: 0.5, hand: 'right', label: 'C#' },
      { note: 'B3',  finger: 1, duration: 0.5, hand: 'right', label: 'B'  },
      { note: 'G3',  finger: 1, duration: 0.5, hand: 'right', label: 'G'  },
      { note: 'B3',  finger: 1, duration: 0.5, hand: 'right', label: 'B'  },
      { note: 'A3',  finger: 1, duration: 0.5, hand: 'right', label: 'A'  },
      // 3ra variación — escala ascendente
      { note: 'B3',  finger: 1, duration: 0.5, hand: 'right', label: 'B'  },
      { note: 'C#4', finger: 1, duration: 0.5, hand: 'right', label: 'C#' },
      { note: 'D4',  finger: 2, duration: 0.5, hand: 'right', label: 'D'  },
      { note: 'E4',  finger: 3, duration: 0.5, hand: 'right', label: 'E'  },
      { note: 'F#4', finger: 4, duration: 0.5, hand: 'right', label: 'F#' },
      { note: 'G4',  finger: 5, duration: 0.5, hand: 'right', label: 'G'  },
      { note: 'A4',  finger: 5, duration: 0.5, hand: 'right', label: 'A'  },
      { note: 'B4',  finger: 5, duration: 0.5, hand: 'right', label: 'B'  },
      { note: 'A4',  finger: 5, duration: 0.5, hand: 'right', label: 'A'  },
      { note: 'G4',  finger: 5, duration: 0.5, hand: 'right', label: 'G'  },
      { note: 'F#4', finger: 4, duration: 0.5, hand: 'right', label: 'F#' },
      { note: 'E4',  finger: 3, duration: 0.5, hand: 'right', label: 'E'  },
      { note: 'D4',  finger: 2, duration: 0.5, hand: 'right', label: 'D'  },
      { note: 'C#4', finger: 1, duration: 0.5, hand: 'right', label: 'C#' },
      { note: 'B3',  finger: 1, duration: 0.5, hand: 'right', label: 'B'  },
      { note: 'A3',  finger: 1, duration: 1.0, hand: 'right', label: 'A'  },
      // Frase final
      { note: 'D4',  finger: 2, duration: 0.5, hand: 'right', label: 'D'  },
      { note: 'F#4', finger: 4, duration: 0.5, hand: 'right', label: 'F#' },
      { note: 'A4',  finger: 5, duration: 0.5, hand: 'right', label: 'A'  },
      { note: 'B4',  finger: 5, duration: 0.5, hand: 'right', label: 'B'  },
      { note: 'A4',  finger: 5, duration: 0.5, hand: 'right', label: 'A'  },
      { note: 'F#4', finger: 4, duration: 0.5, hand: 'right', label: 'F#' },
      { note: 'D4',  finger: 2, duration: 2.0, hand: 'right', label: 'D'  },
    ],
  },
  {
    id: 'dont-look-back',
    title: "Don't Look Back",
    subtitle: 'Volkor X — Electronic Rock 🎸',
    emoji: '⚡',
    level: 2,
    genre: 'rock',
    hand: 'right',
    bpm: 118,
    color: 'linear-gradient(135deg, #0ea5e9, #7c3aed)',
    description: 'Un poderoso tema electrónico con arpegio que no puedes dejar de tocar. ¡Energía pura!',
    notes: [
      // Patrón E: E B C# G# A E A B
      { note: 'E4',  finger: 1, duration: 0.5, hand: 'right', label: 'E'  },
      { note: 'B4',  finger: 5, duration: 0.5, hand: 'right', label: 'B'  },
      { note: 'C#5', finger: 5, duration: 0.5, hand: 'right', label: 'C#' },
      { note: 'G#4', finger: 4, duration: 0.5, hand: 'right', label: 'G#' },
      { note: 'A4',  finger: 5, duration: 0.5, hand: 'right', label: 'A'  },
      { note: 'E4',  finger: 1, duration: 0.5, hand: 'right', label: 'E'  },
      { note: 'A4',  finger: 5, duration: 0.5, hand: 'right', label: 'A'  },
      { note: 'B4',  finger: 5, duration: 0.5, hand: 'right', label: 'B'  },
      // Patrón B: B F# G# D# E B E F#
      { note: 'B3',  finger: 1, duration: 0.5, hand: 'right', label: 'B'  },
      { note: 'F#4', finger: 4, duration: 0.5, hand: 'right', label: 'F#' },
      { note: 'G#4', finger: 5, duration: 0.5, hand: 'right', label: 'G#' },
      { note: 'D#4', finger: 2, duration: 0.5, hand: 'right', label: 'D#' },
      { note: 'E4',  finger: 3, duration: 0.5, hand: 'right', label: 'E'  },
      { note: 'B3',  finger: 1, duration: 0.5, hand: 'right', label: 'B'  },
      { note: 'E4',  finger: 3, duration: 0.5, hand: 'right', label: 'E'  },
      { note: 'F#4', finger: 4, duration: 0.5, hand: 'right', label: 'F#' },
      // Patrón C#m: C# G# A E F# C# F# G#
      { note: 'C#4', finger: 1, duration: 0.5, hand: 'right', label: 'C#' },
      { note: 'G#4', finger: 5, duration: 0.5, hand: 'right', label: 'G#' },
      { note: 'A4',  finger: 5, duration: 0.5, hand: 'right', label: 'A'  },
      { note: 'E4',  finger: 3, duration: 0.5, hand: 'right', label: 'E'  },
      { note: 'F#4', finger: 4, duration: 0.5, hand: 'right', label: 'F#' },
      { note: 'C#4', finger: 1, duration: 0.5, hand: 'right', label: 'C#' },
      { note: 'F#4', finger: 4, duration: 0.5, hand: 'right', label: 'F#' },
      { note: 'G#4', finger: 5, duration: 0.5, hand: 'right', label: 'G#' },
      // Patrón A: A E F# C# D A D E
      { note: 'A3',  finger: 1, duration: 0.5, hand: 'right', label: 'A'  },
      { note: 'E4',  finger: 3, duration: 0.5, hand: 'right', label: 'E'  },
      { note: 'F#4', finger: 4, duration: 0.5, hand: 'right', label: 'F#' },
      { note: 'C#4', finger: 1, duration: 0.5, hand: 'right', label: 'C#' },
      { note: 'D4',  finger: 2, duration: 0.5, hand: 'right', label: 'D'  },
      { note: 'A3',  finger: 1, duration: 0.5, hand: 'right', label: 'A'  },
      { note: 'D4',  finger: 2, duration: 0.5, hand: 'right', label: 'D'  },
      { note: 'E4',  finger: 3, duration: 0.5, hand: 'right', label: 'E'  },
      // Repetir patrón E
      { note: 'E4',  finger: 1, duration: 0.5, hand: 'right', label: 'E'  },
      { note: 'B4',  finger: 5, duration: 0.5, hand: 'right', label: 'B'  },
      { note: 'C#5', finger: 5, duration: 0.5, hand: 'right', label: 'C#' },
      { note: 'G#4', finger: 4, duration: 0.5, hand: 'right', label: 'G#' },
      { note: 'A4',  finger: 5, duration: 0.5, hand: 'right', label: 'A'  },
      { note: 'E4',  finger: 1, duration: 0.5, hand: 'right', label: 'E'  },
      { note: 'A4',  finger: 5, duration: 0.5, hand: 'right', label: 'A'  },
      { note: 'B4',  finger: 5, duration: 1.0, hand: 'right', label: 'B'  },
    ],
  },

  // ═══ LEVEL 3 — TWO HANDS ═══
  {
    id: 'what-makes-you',
    title: 'Magic Butterfly Waltz',
    subtitle: 'Two Hands — Coordination!',
    emoji: '🦋',
    level: 3,
    genre: 'classic',
    hand: 'both',
    bpm: 80,
    color: 'linear-gradient(135deg, #a855f7, #ec4899)',
    description: "Your first two-hand song! Left hand does the beat, right hand the melody. You've got this! 💪",
    notes: [
      { note: 'C5', finger: 1, duration: 0.5, hand: 'right', label: 'C' },
      { note: 'E5', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'G5', finger: 5, duration: 0.5, hand: 'right', label: 'G' },
      { note: 'E5', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'F5', finger: 4, duration: 1.0, hand: 'right', label: 'F' },
      { note: 'E5', finger: 3, duration: 0.5, hand: 'right', label: 'E' },
      { note: 'D5', finger: 2, duration: 0.5, hand: 'right', label: 'D' },
      { note: 'C5', finger: 1, duration: 1.0, hand: 'right', label: 'C' },
    ],
  },
];

// ── XP THRESHOLDS PER LEVEL ──
const XP_PER_LEVEL = [0, 0, 200, 500, 1000, 2000];

function getLevelFromXP(xp) {
  let level = 1;
  for (let i = XP_PER_LEVEL.length - 1; i >= 1; i--) {
    if (xp >= XP_PER_LEVEL[i]) { level = i; break; }
  }
  return level;
}

function getXPProgressInLevel(xp) {
  const level = getLevelFromXP(xp);
  const start = XP_PER_LEVEL[level] || 0;
  const end = XP_PER_LEVEL[level + 1] || start + 500;
  return Math.min(((xp - start) / (end - start)) * 100, 100);
}

// ── ACHIEVEMENTS ──
const ACHIEVEMENTS = [
  { id: 'first-note',       emoji: '🌟', label: 'First Note',     desc: 'Play your very first note!',           xp: 0   },
  { id: 'first-song',       emoji: '🎹', label: 'Pianist!',       desc: 'Complete your first song',             xp: 0   },
  { id: 'perfect',          emoji: '✨', label: 'Perfect!',        desc: 'Get 3 stars on any song',              xp: 0   },
  { id: 'streak-3',         emoji: '🔥', label: '3-Day Streak',   desc: 'Practice 3 days in a row',             xp: 150 },
  { id: 'level-1-complete', emoji: '🏅', label: 'Level 1 Hero',   desc: 'Complete all Level 1 songs',           xp: 0   },
  { id: 'frozen-fan',       emoji: '❄️', label: 'Frozen Fan',     desc: 'Play the Ice Kingdom Theme',           xp: 0   },
  { id: 'coco-fan',         emoji: '🌺', label: 'Coco Fan',       desc: 'Play Remember Me',                     xp: 0   },
  { id: 'moana-fan',        emoji: '🌊', label: 'Moana Fan',      desc: 'Play the Ocean Melody',                xp: 0   },
  { id: 'two-hands',        emoji: '👐', label: 'Two Hands!',     desc: 'Complete a two-hand song',             xp: 0   },
  { id: 'swiftie',          emoji: '💌', label: 'Swiftie!',       desc: 'Play any Taylor Swift song',           xp: 75  },
  { id: 'rock-star',        emoji: '🎸', label: 'Rock Star!',     desc: 'Play any Classic Rock song',           xp: 75  },
  { id: 'home-piano',       emoji: '🏠', label: 'Home Performer', desc: 'Use Home Piano Mode for a full song',  xp: 50  },
];

// ── USER PROFILES ──
const DEFAULT_USERS = {
  eliza: {
    id: 'eliza', name: 'Eliza', emoji: '🌸',
    avatarGradient: 'linear-gradient(135deg, #f472b6, #a855f7)',
    xp: 0, songProgress: {}, achievements: [], streak: 0,
    lastPlayed: null, totalNotes: 0, totalMinutes: 0,
  },
  aislinn: {
    id: 'aislinn', name: 'Aislinn', emoji: '🦋',
    avatarGradient: 'linear-gradient(135deg, #38bdf8, #6366f1)',
    xp: 0, songProgress: {}, achievements: [], streak: 0,
    lastPlayed: null, totalNotes: 0, totalMinutes: 0,
  },
  calin: {
    id: 'calin', name: 'Calin', emoji: '🎸',
    avatarGradient: 'linear-gradient(135deg, #10b981, #f59e0b)',
    xp: 0, songProgress: {}, achievements: [], streak: 0,
    lastPlayed: null, totalNotes: 0, totalMinutes: 0,
  },
};

// ── STORAGE ──
function loadUsers() {
  const stored = localStorage.getItem('pm_users');
  if (stored) {
    const saved = JSON.parse(stored);
    const merged = { ...DEFAULT_USERS };
    for (const id in saved) {
      merged[id] = { ...DEFAULT_USERS[id], ...saved[id] };
    }
    return merged;
  }
  return { ...DEFAULT_USERS };
}

function saveUsers(users) {
  localStorage.setItem('pm_users', JSON.stringify(users));
}

function loadCurrentUser() {
  return localStorage.getItem('pm_current_user') || null;
}

function saveCurrentUser(id) {
  localStorage.setItem('pm_current_user', id);
}

// ── VOICE MESSAGES ──
const VOICE_MESSAGES = {
  goodStart:  ["Great start! Keep going!", "You're doing it! Keep going!", "That's perfect!"],
  correct:    ["Yes! That's it!", "Beautiful!", "Amazing! Keep it up!", "Perfect note!"],
  incorrect:  ["Almost! Try again!", "Don't give up! You've got this!", "So close! One more time!"],
  complete:   ["You did it!", "Incredible! You're a star!", "WOW! Just amazing!"],
  encourage:  ["You're making music!", "Keep practicing — you're getting better!", "Every note matters!"],
  rightHand:  "Now use your right hand",
  leftHand:   "Now use your left hand",
  listen:     "Listen carefully to the melody",
  watch:      "Watch the keys light up",
  try:        "Now it's your turn! Give it a try!",
  homePiano:  "Go ahead and play that note on your piano at home!",
  homeNext:   "Great! Ready for the next note?",
};

function pickRandom(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}
