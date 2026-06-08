// ═══════════════════════════════════════════════════
// LEARN.JS — Step-by-Step Learning Mode
// ═══════════════════════════════════════════════════

let learnState = {
  song: null,
  currentIndex: 0,
  phase: 'listen',   // listen | watch | guided | free
  keyElements: {},
  isSlowMode: false,
  isHomePianoMode: false,
  isPlaying: false,
  waitingForInput: false,
  sessionStartTime: null,
};

const LEARN_PHASES = [
  { id: 'listen', icon: '👂', name: 'Listen',   desc: 'Listen to the whole melody first' },
  { id: 'watch',  icon: '👀', name: 'Watch',    desc: 'Watch the keys light up as it plays' },
  { id: 'guided', icon: '🎯', name: 'Practice', desc: 'Follow the lights and play each note!' },
  { id: 'free',   icon: '🎹', name: 'Play!',    desc: 'Play the full song on your own!' },
];

function startLearnMode() {
  const song = APP.currentSong;
  if (!song) return;

  learnState.song = song;
  learnState.currentIndex = 0;
  learnState.phase = 'listen';
  learnState.isSlowMode = false;
  learnState.isPlaying = false;
  learnState.waitingForInput = false;
  learnState.sessionStartTime = Date.now();

  showScreen('screen-learn');

  // Set title
  document.getElementById('learn-song-title').textContent = song.title;

  // Build piano
  const pianoEl = document.getElementById('piano-learn');
  const octave = getOctaveFromNotes(song.notes);
  learnState.keyElements = buildPiano(pianoEl, octave, onLearnKeyPress, true);

  updateLearnPhaseUI();
  updateLearnNoteUI();

  // Auto-start: play listen phase
  setTimeout(() => {
    speak(VOICE_MESSAGES.listen);
    setTimeout(doListenPhase, 1500);
  }, 800);
}

function getOctaveFromNotes(notes) {
  const octaves = new Set();
  notes.forEach(n => {
    const oct = parseInt(n.note.replace(/[^0-9]/g, ''));
    if (!isNaN(oct)) {
      octaves.add(oct);
      if (oct > 3) octaves.add(oct - 1);
    }
  });
  return Array.from(octaves).sort();
}

// ── PHASE MANAGEMENT ──
function updateLearnPhaseUI() {
  const phase = LEARN_PHASES.find(p => p.id === learnState.phase);
  if (!phase) return;

  document.getElementById('phase-icon').textContent = phase.icon;
  document.getElementById('phase-name').textContent = phase.name;
  document.getElementById('phase-desc').textContent = phase.desc;
  document.getElementById('learn-phase-badge').textContent = phase.name;

  const guideEl = document.getElementById('btn-play-note');
  if (learnState.phase === 'guided') {
    guideEl.textContent = '▶ Play Note';
  } else if (learnState.phase === 'free') {
    guideEl.textContent = '▶ Replay';
  } else {
    guideEl.textContent = '▶ Playing...';
  }
}

// ── LISTEN PHASE ──
function doListenPhase() {
  if (!learnState.song) return;
  learnState.isPlaying = true;
  learnState.phase = 'listen';
  updateLearnPhaseUI();

  const bpm = learnState.isSlowMode
    ? Math.round(learnState.song.bpm * 0.65)
    : learnState.song.bpm;

  playSongPreview(learnState.song.notes, bpm, (i, n) => {
    highlightNoteTemporary(n.note, n.finger, 300 * (60 / bpm));
  }, () => {
    learnState.isPlaying = false;
    // Transition to watch phase
    setTimeout(() => {
      learnState.phase = 'watch';
      updateLearnPhaseUI();
      speak(VOICE_MESSAGES.watch);
      setTimeout(doWatchPhase, 1200);
    }, 600);
  });
}

// ── WATCH PHASE ──
function doWatchPhase() {
  if (!learnState.song) return;
  learnState.isPlaying = true;
  learnState.currentIndex = 0;

  const bpmBase = learnState.isSlowMode
    ? Math.round(learnState.song.bpm * 0.55)
    : Math.round(learnState.song.bpm * 0.8);
  const secondsPerBeat = 60 / bpmBase;

  let time = 0;
  learnState.song.notes.forEach((n, i) => {
    const delay = time * 1000;
    setTimeout(() => {
      // Unhighlight previous
      if (i > 0) unhighlightKey(learnState.keyElements, learnState.song.notes[i - 1].note);
      learnState.currentIndex = i;
      highlightKey(learnState.keyElements, n.note, n.finger);
      updateLearnNoteUI();
      scrollToNote(document.getElementById('piano-learn'), learnState.keyElements, n.note);
      playNote(n.note, n.duration * secondsPerBeat * 0.9, 0.6);
    }, delay);
    time += n.duration * secondsPerBeat;
  });

  setTimeout(() => {
    // Unhighlight last
    const lastNote = learnState.song.notes[learnState.song.notes.length - 1];
    if (lastNote) unhighlightKey(learnState.keyElements, lastNote.note);

    learnState.isPlaying = false;
    learnState.currentIndex = 0;

    // Transition to guided
    setTimeout(() => {
      learnState.phase = 'guided';
      updateLearnPhaseUI();
      speak(VOICE_MESSAGES.try);
      updateLearnNoteUI();
      highlightCurrentNote();
    }, 800);
  }, time * 1000 + 400);
}

// ── GUIDED PHASE ──
function highlightCurrentNote() {
  if (!learnState.song || learnState.phase !== 'guided') return;
  const n = learnState.song.notes[learnState.currentIndex];
  if (!n) return;

  // Clear all highlights first
  Object.keys(learnState.keyElements).forEach(k => unhighlightKey(learnState.keyElements, k));
  highlightKey(learnState.keyElements, n.note, n.finger);
  scrollToNote(document.getElementById('piano-learn'), learnState.keyElements, n.note);
  learnState.waitingForInput = true;

  // Home Piano Mode: play the note audio and show the big "Got it" button
  if (learnState.isHomePianoMode) {
    playNote(n.note, 1.0, 0.65);
    speak(VOICE_MESSAGES.homePiano);
    document.getElementById('home-piano-got-it')?.classList.remove('hidden');
    // Don't wait for keypress — wait for button tap
    learnState.waitingForInput = false;
  } else {
    document.getElementById('home-piano-got-it')?.classList.add('hidden');
  }
}

/** Called when user taps "Got it! Next →" in Home Piano Mode */
function homePianoGoNext() {
  if (!learnState.song) return;
  const expected = learnState.song.notes[learnState.currentIndex];
  if (expected) {
    showKeyCorrect(learnState.keyElements, expected.note);
    unhighlightKey(learnState.keyElements, expected.note);
  }
  document.getElementById('home-piano-got-it')?.classList.add('hidden');

  const vmEl = document.getElementById('voice-message');
  if (vmEl) vmEl.textContent = VOICE_MESSAGES.homeNext;
  speak(VOICE_MESSAGES.homeNext);

  learnState.currentIndex++;
  updateLearnNoteUI();

  if (learnState.currentIndex >= learnState.song.notes.length) {
    setTimeout(onLearnComplete, 400);
  } else {
    setTimeout(highlightCurrentNote, 500);
  }
}

function onLearnKeyPress(noteStr) {
  if (learnState.phase !== 'guided') return;
  if (!learnState.waitingForInput) return;

  const expected = learnState.song.notes[learnState.currentIndex];
  if (!expected) return;

  if (noteStr === expected.note) {
    // Correct!
    learnState.waitingForInput = false;
    showKeyCorrect(learnState.keyElements, noteStr);
    unhighlightKey(learnState.keyElements, noteStr);

    // Update voice message
    const vmEl = document.getElementById('voice-message');
    const msg = pickRandom(VOICE_MESSAGES.correct);
    if (vmEl) vmEl.textContent = msg;

    // Show celebration for every 4th note
    if ((learnState.currentIndex + 1) % 4 === 0) {
      showCelebration(msg, '🎉');
      speak(msg);
    }

    learnState.currentIndex++;
    updateLearnNoteUI();

    if (learnState.currentIndex >= learnState.song.notes.length) {
      // Song complete!
      setTimeout(onLearnComplete, 500);
    } else {
      // Next note
      setTimeout(highlightCurrentNote, 300);
    }
  } else {
    // Wrong note
    showKeyWrong(learnState.keyElements, noteStr);
    playError();
    const vmEl = document.getElementById('voice-message');
    const msg = pickRandom(VOICE_MESSAGES.incorrect);
    if (vmEl) vmEl.textContent = msg;

    // Speak every other error to avoid spam
    if (Math.random() < 0.4) speak(msg);
  }
}

function onLearnComplete() {
  learnState.phase = 'free';
  speak(pickRandom(VOICE_MESSAGES.complete));
  playVictory();
  showCelebration('Amazing! You did it! 🎉', '⭐');

  // Award XP + save progress
  const xpEarned = 100 + learnState.song.notes.length * 5;
  awardXP(xpEarned);
  markSongProgress(learnState.song.id, {
    learned: true,
    stars: 3,
    xpEarned,
  });

  setTimeout(() => {
    showResults({
      stars: 3,
      xp: xpEarned,
      correct: learnState.song.notes.length,
      total: learnState.song.notes.length,
      combo: learnState.song.notes.length,
      type: 'learn',
      songId: learnState.song.id,
    });
  }, 2500);
}

// ── CONTROLS ──
function learnPlayCurrent() {
  if (learnState.isPlaying) return;
  const song = learnState.song;
  if (!song) return;

  if (learnState.phase === 'listen' || learnState.phase === 'watch') {
    doListenPhase();
    return;
  }

  // In guided/free: play current note highlight
  const n = song.notes[learnState.currentIndex];
  if (n) {
    playNote(n.note, 0.8, 0.7);
    highlightNoteTemporary(n.note, n.finger, 600);
    speak(`This note is ${n.label || n.note.replace(/\d/, '')}!`);
  }
}

function learnNext() {
  if (learnState.phase !== 'guided' && learnState.phase !== 'free') return;
  if (learnState.currentIndex < learnState.song.notes.length - 1) {
    unhighlightKey(learnState.keyElements, learnState.song.notes[learnState.currentIndex].note);
    learnState.currentIndex++;
    updateLearnNoteUI();
    highlightCurrentNote();
  }
}

function learnPrev() {
  if (learnState.phase !== 'guided' && learnState.phase !== 'free') return;
  if (learnState.currentIndex > 0) {
    unhighlightKey(learnState.keyElements, learnState.song.notes[learnState.currentIndex].note);
    learnState.currentIndex--;
    updateLearnNoteUI();
    highlightCurrentNote();
  }
}

function toggleSpeed() {
  learnState.isSlowMode = !learnState.isSlowMode;
  const btn = document.getElementById('btn-speed');
  if (btn) btn.textContent = learnState.isSlowMode ? '🚀 Normal' : '🐢 Slow';
  speak(learnState.isSlowMode ? "Slow mode on! Take your time." : "Back to normal speed!");
}

/** Toggle Home Piano Mode */
function toggleHomePiano() {
  learnState.isHomePianoMode = !learnState.isHomePianoMode;
  const btn = document.getElementById('btn-home-piano');
  const banner = document.getElementById('home-piano-banner');

  if (learnState.isHomePianoMode) {
    btn?.classList.add('active');
    banner?.classList.remove('hidden');
    speak("Home Piano Mode on! I'll show each note and wait for you to play it on your piano.");
    // Award badge first time
    if (APP.currentUserId) unlockAchievement(APP.currentUserId, 'home-piano');
  } else {
    btn?.classList.remove('active');
    banner?.classList.add('hidden');
    document.getElementById('home-piano-got-it')?.classList.add('hidden');
    speak("Home Piano Mode off.");
  }

  // If we're in guided phase already, refresh the current note
  if (learnState.phase === 'guided') {
    setTimeout(highlightCurrentNote, 300);
  }
}

// ── NOTE UI ──
function updateLearnNoteUI() {
  const song = learnState.song;
  if (!song) return;
  const idx = learnState.currentIndex;
  const notes = song.notes;

  // Progress bar
  const pct = Math.round((idx / notes.length) * 100);
  document.getElementById('lp-bar-fill').style.width = pct + '%';
  document.getElementById('lp-current').textContent = idx + 1;
  document.getElementById('lp-total').textContent = notes.length;

  // Current note display
  if (idx < notes.length) {
    const n = notes[idx];
    const fingerEl = document.getElementById('cnd-finger');
    const noteEl   = document.getElementById('cnd-note');
    const octaveEl = document.getElementById('cnd-octave');
    const handEl   = document.getElementById('cnd-hand');
    const hintEl   = document.getElementById('cnd-hint');

    if (fingerEl) {
      fingerEl.textContent = n.finger;
      fingerEl.style.background = FINGER_COLORS[n.finger] || '#f97316';
      fingerEl.style.boxShadow = `0 0 0 4px ${FINGER_COLORS[n.finger] || '#f97316'}44, 0 6px 20px rgba(0,0,0,0.4)`;
    }
    if (noteEl)   noteEl.textContent   = n.label || n.note.replace(/\d/, '');
    if (octaveEl) octaveEl.textContent = `Octave ${n.note.replace(/[^0-9]/g, '')}`;
    if (handEl)   handEl.textContent   = n.hand === 'right' ? 'Right Hand 🤚' : 'Left Hand 🤚';
    if (hintEl)   hintEl.textContent   = learnState.isHomePianoMode
      ? '🏠 Play on your piano!'
      : 'Follow the lit key ↓';
  }

  // Next notes preview
  const preview = document.getElementById('next-notes-preview');
  if (preview) {
    preview.innerHTML = '';
    const upcoming = notes.slice(idx + 1, idx + 5);
    upcoming.forEach((n, i) => {
      const item = document.createElement('div');
      item.className = `nnp-item ${i === 0 ? 'upcoming' : ''}`;
      item.innerHTML = `
        <div class="nnp-finger" style="background:${FINGER_COLORS[n.finger] || '#888'}">${n.finger}</div>
        <div class="nnp-note">${n.label || n.note.replace(/\d/, '')}</div>
      `;
      preview.appendChild(item);
    });
  }
}

function highlightNoteTemporary(noteStr, finger, durationMs) {
  highlightKey(learnState.keyElements, noteStr, finger);
  setTimeout(() => unhighlightKey(learnState.keyElements, noteStr), durationMs);
}

// ── LISTEN MODE (from song detail) ──
function listenToSong() {
  const song = APP.currentSong;
  if (!song) return;

  const btn = document.getElementById('btn-listen');
  if (btn) btn.textContent = '⏸ Playing...';
  btn.disabled = true;
  speak(VOICE_MESSAGES.listen);

  // We play on the learn piano (briefly open learn mode just to build keys)
  // Actually just play audio only
  playSongPreview(song.notes, song.bpm, null, () => {
    if (btn) { btn.textContent = '🎧 Listen Again'; btn.disabled = false; }
  });
}
