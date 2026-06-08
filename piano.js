// ═══════════════════════════════════════════════════
// PIANO.JS — Interactive Piano Keyboard Builder
// ═══════════════════════════════════════════════════

// White keys and black key positions in an octave
const WHITE_NOTES = ['C', 'D', 'E', 'F', 'G', 'A', 'B'];
const BLACK_NOTES = { 'C#': 0, 'D#': 1, 'F#': 3, 'G#': 4, 'A#': 5 };
const BLACK_AFTER_WHITE = { 0: 'C#', 1: 'D#', 3: 'F#', 4: 'G#', 5: 'A#' }; // white index → black note

const FINGER_COLORS = {
  1: '#f97316', // orange - thumb
  2: '#eab308', // yellow - index
  3: '#22c55e', // green - middle
  4: '#3b82f6', // blue - ring
  5: '#a855f7', // purple - pinky
};

/**
 * Build a piano keyboard in the given container element.
 * @param {HTMLElement} container - The wrapper element
 * @param {number[]} octaves - Array of octave numbers to render
 * @param {function} onKeyPress - Callback(noteString) when key is pressed
 * @param {boolean} showLabels - Show note name labels on white keys
 */
function buildPiano(container, octaves, onKeyPress, showLabels = true) {
  container.innerHTML = '';
  container.style.position = 'relative';

  const keyElements = {}; // noteString → element

  octaves.forEach(octave => {
    WHITE_NOTES.forEach((note, wIdx) => {
      const noteStr = `${note}${octave}`;
      const key = document.createElement('div');
      key.className = 'piano-key-white';
      key.dataset.note = noteStr;
      key.id = `key-${container.id}-${noteStr}`;

      if (showLabels) {
        const label = document.createElement('div');
        label.className = 'key-label';
        label.textContent = note;
        key.appendChild(label);
      }

      const fingerLabel = document.createElement('div');
      fingerLabel.className = 'key-finger-label';
      key.appendChild(fingerLabel);

      // Touch & Mouse events
      const pressKey = (e) => {
        e.preventDefault();
        playNote(noteStr, 0.7, 0.7);
        key.classList.add('pressed');
        if (onKeyPress) onKeyPress(noteStr);
        setTimeout(() => key.classList.remove('pressed'), 200);
      };

      key.addEventListener('mousedown', pressKey);
      key.addEventListener('touchstart', pressKey, { passive: false });

      container.appendChild(key);
      keyElements[noteStr] = key;
    });
  });

  // Now add black keys (positioned absolutely)
  let whiteKeyCount = 0;
  octaves.forEach(octave => {
    WHITE_NOTES.forEach((note, wIdx) => {
      const blackNote = BLACK_AFTER_WHITE[wIdx];
      if (blackNote) {
        const noteStr = `${blackNote}${octave}`;
        const keyWidth = 44;
        const blackWidth = 28;
        const leftPos = (whiteKeyCount + 0.65) * (keyWidth + 2) - blackWidth / 2;

        const bkey = document.createElement('div');
        bkey.className = 'piano-key-black';
        bkey.dataset.note = noteStr;
        bkey.id = `key-${container.id}-${noteStr}`;
        bkey.style.left = `${leftPos}px`;
        bkey.style.display = 'flex';
        bkey.style.flexDirection = 'column';
        bkey.style.alignItems = 'center';
        bkey.style.justifyContent = 'flex-end';
        bkey.style.paddingBottom = '4px';
        bkey.style.position = 'absolute';

        // Label for black key
        if (showLabels) {
          const blabel = document.createElement('div');
          blabel.className = 'key-label';
          blabel.textContent = blackNote;
          bkey.appendChild(blabel);
        }

        // Finger label dot
        const bFingerLabel = document.createElement('div');
        bFingerLabel.className = 'key-finger-label';
        bkey.appendChild(bFingerLabel);

        const pressKey = (e) => {
          e.preventDefault();
          playNote(noteStr, 0.7, 0.7);
          bkey.classList.add('pressed');
          if (onKeyPress) onKeyPress(noteStr);
          setTimeout(() => bkey.classList.remove('pressed'), 200);
        };

        bkey.addEventListener('mousedown', pressKey);
        bkey.addEventListener('touchstart', pressKey, { passive: false });

        container.appendChild(bkey);
        keyElements[noteStr] = bkey;
      }
      whiteKeyCount++;
    });
  });

  return keyElements;
}

/**
 * Highlight a key with a specific color and finger number
 */
function highlightKey(keyElements, noteStr, finger, color) {
  const el = keyElements[noteStr];
  if (!el) return;

  const c = color || FINGER_COLORS[finger] || '#fde68a';
  const isBlack = el.classList.contains('piano-key-black');

  el.style.setProperty('--highlight-color', isBlack ? c : lightenColor(c, 0.6));
  el.style.setProperty('--highlight-glow', c + 'aa');
  el.classList.add('highlighted');

  // Set finger label
  const fingerLabel = el.querySelector('.key-finger-label');
  if (fingerLabel && finger) {
    fingerLabel.textContent = finger;
    fingerLabel.style.background = c;
  }
}

/**
 * Remove highlight from a key
 */
function unhighlightKey(keyElements, noteStr) {
  const el = keyElements[noteStr];
  if (!el) return;
  el.classList.remove('highlighted', 'correct', 'wrong');
  el.style.removeProperty('--highlight-color');
  el.style.removeProperty('--highlight-glow');
}

/**
 * Flash a key as correct (green)
 */
function showKeyCorrect(keyElements, noteStr) {
  const el = keyElements[noteStr];
  if (!el) return;
  el.classList.remove('highlighted');
  el.classList.add('correct');
  setTimeout(() => el.classList.remove('correct'), 500);
}

/**
 * Flash a key as wrong (red)
 */
function showKeyWrong(keyElements, noteStr) {
  const el = keyElements[noteStr];
  if (!el) return;
  el.classList.add('wrong');
  setTimeout(() => el.classList.remove('wrong'), 400);
}

/**
 * Scroll piano to center on a note
 */
function scrollToNote(container, keyElements, noteStr) {
  const el = keyElements[noteStr];
  if (!el || !container) return;
  const containerWidth = container.offsetWidth;
  const keyLeft = el.offsetLeft;
  const keyWidth = el.offsetWidth;
  container.scrollLeft = keyLeft - containerWidth / 2 + keyWidth / 2;
}

// Utility: lighten a hex/named color
function lightenColor(color, amount) {
  if (color.startsWith('#')) {
    const num = parseInt(color.slice(1), 16);
    const r = Math.min(255, (num >> 16) + Math.round(255 * amount));
    const g = Math.min(255, ((num >> 8) & 0xff) + Math.round(255 * amount));
    const b = Math.min(255, (num & 0xff) + Math.round(255 * amount));
    return `rgb(${r},${g},${b})`;
  }
  return color;
}

// ── FREE PLAY PIANO ──
let freePianoKeys = {};
let currentOctave = 4;

function buildFreePiano() {
  const container = document.getElementById('piano-freeplay');
  if (!container) return;
  freePianoKeys = buildPiano(
    container,
    [currentOctave - 1, currentOctave, currentOctave + 1],
    (note) => {
      showNotePlayed(note);
    },
    true
  );
}

function showNotePlayed(noteStr) {
  const display = document.getElementById('note-played-display');
  if (!display) return;
  const noteName = noteStr.replace(/\d/, '');
  display.textContent = noteName;
  display.style.transform = 'scale(1.2)';
  setTimeout(() => { display.style.transform = 'scale(1)'; }, 150);
}

function shiftOctave(dir) {
  currentOctave = Math.max(2, Math.min(5, currentOctave + dir));
  document.getElementById('octave-label').textContent = `Octave ${currentOctave}`;
  buildFreePiano();
}
