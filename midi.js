// ═══════════════════════════════════════════════════
// MIDI.JS — Web MIDI API — Real Piano Connection
// ═══════════════════════════════════════════════════
// Supports: USB-MIDI cables, MIDI-to-USB adapters,
//           digital pianos with USB-B or USB-MIDI port
//
// HOW TO USE:
//   1. Connect your piano via USB or MIDI cable
//   2. Tap/click "🎹 Connect Piano" button
//   3. Allow browser MIDI permissions
//   4. Play! The app will detect every note in real time
// ═══════════════════════════════════════════════════

const MIDI = {
  supported: typeof navigator !== 'undefined' && !!navigator.requestMIDIAccess,
  access: null,
  inputs: [],
  connectedDevice: null,
  isConnected: false,
};

// MIDI note number → note name (equal temperament, A4 = MIDI 69)
const MIDI_NOTE_NAMES = ['C','C#','D','D#','E','F','F#','G','G#','A','A#','B'];

function midiNoteToString(midiNote) {
  // MIDI 60 = C4, 61 = C#4, etc.
  const octave = Math.floor(midiNote / 12) - 1;
  const noteName = MIDI_NOTE_NAMES[midiNote % 12];
  return `${noteName}${octave}`;
}

// ── INIT ──────────────────────────────────────────
async function initMIDI() {
  updateAllMIDIBars('connecting', '🔄 Connecting to piano...');

  if (!navigator.requestMIDIAccess) {
    updateAllMIDIBars('error', '⚠️ MIDI not supported. Use Chrome or Edge browser.');
    speak('MIDI is not supported in this browser. Please use Chrome or Edge.');
    return;
  }

  try {
    MIDI.access = await navigator.requestMIDIAccess({ sysex: false });
    setupMIDIInputs();

    // Auto-reconnect when device plugged/unplugged
    MIDI.access.onstatechange = (event) => {
      const port = event.port;
      if (port.type !== 'input') return;

      if (port.state === 'connected') {
        setupMIDIInputs();
        const name = port.name || 'Piano';
        speak(`${name} connected! Let's play!`);
        showCelebration(`🎹 ${name} connected!`, '🎵');
      } else if (port.state === 'disconnected') {
        setupMIDIInputs();
        speak('Piano disconnected.');
      }
    };
  } catch (err) {
    console.error('MIDI init error:', err);
    if (err.name === 'SecurityError') {
      updateAllMIDIBars('error', '🔒 Permission denied. Click Connect again and allow MIDI access.');
    } else {
      updateAllMIDIBars('error', '❌ Could not connect. Check your MIDI cable.');
    }
  }
}

function setupMIDIInputs() {
  // Clear old listeners
  MIDI.inputs.forEach(input => { input.onmidimessage = null; });
  MIDI.inputs = [];
  MIDI.isConnected = false;
  MIDI.connectedDevice = null;

  if (!MIDI.access) return;

  const inputs = Array.from(MIDI.access.inputs.values());

  if (inputs.length === 0) {
    updateAllMIDIBars('disconnected', '🔌 No piano found. Plug in your MIDI cable and try again.');
    return;
  }

  inputs.forEach(input => {
    input.onmidimessage = onMIDIMessage;
    MIDI.inputs.push(input);
    if (!MIDI.connectedDevice) MIDI.connectedDevice = input;
  });

  MIDI.isConnected = true;
  const deviceName = MIDI.connectedDevice?.name || 'Your Piano';
  updateAllMIDIBars('connected', `🎹 ${deviceName} — Ready!`);
  updateConnectButtons(true);
}

// ── MESSAGE PARSER ─────────────────────────────────
function onMIDIMessage(event) {
  const data = event.data;
  if (!data || data.length < 2) return;

  const command  = data[0] & 0xF0;  // Strip channel
  const note     = data[1];
  const velocity = data.length > 2 ? data[2] : 0;

  // Note On
  if (command === 0x90 && velocity > 0) {
    const noteStr = midiNoteToString(note);
    handleMIDINoteOn(noteStr, velocity, note);
  }
  // Note Off (or Note On with velocity 0)
  else if (command === 0x80 || (command === 0x90 && velocity === 0)) {
    const noteStr = midiNoteToString(note);
    handleMIDINoteOff(noteStr);
  }
}

// ── NOTE ON ────────────────────────────────────────
function handleMIDINoteOn(noteStr, velocity, midiNum) {
  // 1. Visual feedback on virtual keyboard
  flashMIDIKey(noteStr, 'midi-pressed');

  // 2. Play audio (unless we're in learn guided mode — the note already sounds via learn flow)
  playNote(noteStr, 0.8, velocity / 127);

  // 3. Route to active screen
  const learnScreen    = document.getElementById('screen-learn');
  const practiceScreen = document.getElementById('screen-practice');
  const freeScreen     = document.getElementById('screen-freeplay');

  if (learnScreen?.classList.contains('active')) {
    // In Home Piano Mode, MIDI replaces the "Got it" button
    if (learnState.isHomePianoMode) {
      handleMIDIHomePiano(noteStr);
    } else {
      onLearnKeyPress(noteStr);
    }
  } else if (practiceScreen?.classList.contains('active')) {
    onGameKeyPress(noteStr);
  } else if (freeScreen?.classList.contains('active')) {
    showNotePlayed(noteStr);
  }

  // Show note name in MIDI monitor
  updateMIDIMonitor(noteStr, velocity);
}

function handleMIDINoteOff(noteStr) {
  // Optional: dim key on note-off
}

// ── HOME PIANO MODE + MIDI ─────────────────────────
// When Home Piano Mode is ON and piano is connected,
// the app waits for you to play the CORRECT note on your
// physical piano. No button needed!
function handleMIDIHomePiano(noteStr) {
  if (!learnState.song) return;
  const expected = learnState.song.notes[learnState.currentIndex];
  if (!expected) return;

  if (noteStr === expected.note) {
    // Correct! Auto-advance like pressing "Got it"
    showKeyCorrect(learnState.keyElements, expected.note);
    speak(pickRandom(VOICE_MESSAGES.correct));
    setTimeout(homePianoGoNext, 400);
  } else {
    // Wrong note — gentle correction
    const expectedName = expected.note.replace(/\d/, '');
    const playedName   = noteStr.replace(/\d/, '');
    flashMIDIKey(noteStr, 'midi-wrong');
    playError();
    speak(`You played ${playedName}. Try ${expectedName}!`);
    updateMIDIMonitor(noteStr, 0, expected.note);
  }
}

// ── VISUAL KEY FLASH ───────────────────────────────
function flashMIDIKey(noteStr, cssClass) {
  const pianoIds = ['piano-learn', 'piano-practice', 'piano-freeplay'];
  pianoIds.forEach(pid => {
    const el = document.getElementById(`key-${pid}-${noteStr}`);
    if (!el) return;
    el.classList.add(cssClass);
    setTimeout(() => el.classList.remove(cssClass), 350);
  });
}

// ── MIDI STATUS BARS ───────────────────────────────
function updateAllMIDIBars(status, message) {
  document.querySelectorAll('.midi-status-bar').forEach(bar => {
    bar.dataset.status = status;
    bar.className = `midi-status-bar midi-${status}`;

    const dot  = bar.querySelector('.midi-dot');
    const text = bar.querySelector('.midi-text');

    if (dot) {
      dot.className = `midi-dot dot-${status}`;
    }
    if (text) text.textContent = message;
  });
}

function updateConnectButtons(connected) {
  document.querySelectorAll('.btn-midi-connect').forEach(btn => {
    if (connected) {
      btn.textContent = '🎹 Piano Connected ✓';
      btn.classList.add('connected');
    } else {
      btn.textContent = '🔌 Connect Piano';
      btn.classList.remove('connected');
    }
  });
}

// ── MIDI MONITOR ───────────────────────────────────
// Shows what note is being played and if it's correct
let midiMonitorTimer = null;

function updateMIDIMonitor(noteStr, velocity, expectedNote) {
  const monitors = document.querySelectorAll('.midi-monitor');
  if (!monitors.length) return;

  const noteName  = noteStr.replace(/\d/, '');
  const octave    = noteStr.replace(/[^0-9]/g, '');
  const isCorrect = expectedNote ? (noteStr === expectedNote) : null;
  const isWrong   = expectedNote ? (noteStr !== expectedNote) : null;

  monitors.forEach(monitor => {
    monitor.classList.remove('hidden', 'monitor-correct', 'monitor-wrong', 'monitor-neutral');

    const noteEl    = monitor.querySelector('.mm-note');
    const feedbackEl = monitor.querySelector('.mm-feedback');

    if (noteEl) noteEl.textContent = noteName;

    if (feedbackEl) {
      if (isCorrect) {
        feedbackEl.textContent = '✅ Correct!';
        monitor.classList.add('monitor-correct');
      } else if (isWrong) {
        const expName = expectedNote.replace(/\d/, '');
        feedbackEl.textContent = `❌ Try ${expName}`;
        monitor.classList.add('monitor-wrong');
      } else {
        feedbackEl.textContent = `Octave ${octave}`;
        monitor.classList.add('monitor-neutral');
      }
    }

    // Auto-hide after 2s
    clearTimeout(midiMonitorTimer);
    midiMonitorTimer = setTimeout(() => {
      monitor.classList.add('hidden');
    }, 2000);
  });
}

// ── PUBLIC UTILS ───────────────────────────────────
function isMIDIConnected() {
  return MIDI.isConnected;
}

function getMIDIDeviceName() {
  return MIDI.connectedDevice?.name || null;
}
