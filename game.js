// ═══════════════════════════════════════════════════
// GAME.JS — Falling Notes Game / Practice Mode
// ═══════════════════════════════════════════════════

let gameState = {
  song: null,
  keyElements: {},
  score: 0,
  combo: 0,
  maxCombo: 0,
  notesHit: 0,
  notesMissed: 0,
  currentNoteIndex: 0,
  fallingNotes: [],
  animFrame: null,
  isRunning: false,
  scheduledTimeouts: [],
  sessionStart: null,
};

// Note column positions (% of falling area width) by note name
const NOTE_COLUMN_MAP = {
  'C': 5, 'C#': 10, 'D': 16, 'D#': 21, 'E': 27,
  'F': 33, 'F#': 38, 'G': 44, 'G#': 49, 'A': 55,
  'A#': 60, 'B': 66,
};

const NOTE_COLORS_GAME = [
  '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#38bdf8',
  '#f97316', '#6366f1', '#14b8a6',
];

function startPracticeMode() {
  const song = APP.currentSong;
  if (!song) return;

  // Reset state
  gameState.song = song;
  gameState.score = 0;
  gameState.combo = 0;
  gameState.maxCombo = 0;
  gameState.notesHit = 0;
  gameState.notesMissed = 0;
  gameState.currentNoteIndex = 0;
  gameState.fallingNotes = [];
  gameState.isRunning = false;
  gameState.sessionStart = Date.now();
  gameState.scheduledTimeouts = [];

  showScreen('screen-practice');

  document.getElementById('practice-song-title').textContent = song.title;
  document.getElementById('btn-practice-play').textContent = '▶ Play';

  // Build piano
  const pianoEl = document.getElementById('piano-practice');
  const octaves = learnState.keyElements && Object.keys(learnState.keyElements).length > 0
    ? getOctaveFromNotes(song.notes)
    : getOctaveFromNotes(song.notes);
  gameState.keyElements = buildPiano(pianoEl, octaves, onGameKeyPress, true);

  updateGameUI();
  speak("Get ready! Press Play and hit the keys as the notes reach the line! 🎹");
}

function togglePracticePlay() {
  if (gameState.isRunning) {
    stopGame();
  } else {
    startGame();
  }
}

function startGame() {
  if (!gameState.song) return;
  gameState.isRunning = true;
  document.getElementById('btn-practice-play').textContent = '⏹ Stop';

  const bpm = gameState.song.bpm;
  const secondsPerBeat = 60 / bpm;
  const fallingDuration = 2000; // ms for note to fall from top to hit line

  // Clear canvas
  document.getElementById('falling-canvas').innerHTML = '';

  let scheduledTime = 0;

  gameState.song.notes.forEach((note, i) => {
    const timeout = setTimeout(() => {
      spawnFallingNote(note, i, fallingDuration);
    }, scheduledTime);

    gameState.scheduledTimeouts.push(timeout);
    scheduledTime += note.duration * secondsPerBeat * 1000;
  });

  // Game over check
  const totalTime = scheduledTime + fallingDuration + 1000;
  const endTimeout = setTimeout(() => {
    if (gameState.isRunning) {
      gameState.isRunning = false;
      onGameComplete();
    }
  }, totalTime);
  gameState.scheduledTimeouts.push(endTimeout);
}

function stopGame() {
  gameState.isRunning = false;
  gameState.scheduledTimeouts.forEach(t => clearTimeout(t));
  gameState.scheduledTimeouts = [];
  document.getElementById('btn-practice-play').textContent = '▶ Play';
  document.getElementById('falling-canvas').innerHTML = '';
  gameState.fallingNotes = [];
}

function spawnFallingNote(noteData, index, fallDuration) {
  const canvas = document.getElementById('falling-canvas');
  if (!canvas) return;

  const canvasWidth = canvas.offsetWidth || 300;
  const noteName = noteData.note.replace(/\d/, '');
  const colPct = NOTE_COLUMN_MAP[noteName] || 5;
  const noteWidth = 36;
  const leftPx = (colPct / 100) * canvasWidth - noteWidth / 2;
  const color = NOTE_COLORS_GAME[index % NOTE_COLORS_GAME.length];
  const noteHeight = Math.max(20, noteData.duration * 60);

  const el = document.createElement('div');
  el.className = 'falling-note';
  el.style.cssText = `
    width: ${noteWidth}px;
    height: ${noteHeight}px;
    left: ${leftPx}px;
    top: -${noteHeight}px;
    background: linear-gradient(180deg, ${color}, ${color}aa);
    color: white;
    border-radius: 8px;
    border: 1px solid ${color};
    box-shadow: 0 0 10px ${color}66;
    font-size: 11px;
    font-weight: 900;
    font-family: 'Nunito', sans-serif;
  `;
  el.textContent = noteData.label || noteName;

  canvas.appendChild(el);

  // Animate falling
  const startTime = Date.now();
  const fallingAreaHeight = canvas.offsetHeight || 180;
  const hitLineBottom = 36; // px from bottom of canvas where hit line is
  const targetTop = fallingAreaHeight - hitLineBottom - noteHeight;

  const noteObj = {
    el,
    noteStr: noteData.note,
    finger: noteData.finger,
    startTime,
    fallDuration,
    targetTop,
    hit: false,
    missed: false,
    index,
  };

  gameState.fallingNotes.push(noteObj);

  // Highlight corresponding piano key during the window
  const hitWindowMs = 400;
  setTimeout(() => {
    if (!noteObj.hit) {
      highlightKey(gameState.keyElements, noteData.note, noteData.finger);
      setTimeout(() => {
        if (!noteObj.hit) {
          unhighlightKey(gameState.keyElements, noteData.note);
          if (!noteObj.hit) {
            noteMissed(noteObj);
          }
        }
      }, hitWindowMs * 2);
    }
  }, fallDuration - hitWindowMs);

  // Animate using setTimeout (simple approach for performance)
  animateFallingNote(noteObj);
}

function animateFallingNote(noteObj) {
  function frame() {
    if (!noteObj.el.parentNode || noteObj.hit) return;
    const elapsed = Date.now() - noteObj.startTime;
    const pct = Math.min(elapsed / noteObj.fallDuration, 1);
    const currentTop = -50 + pct * (noteObj.targetTop + 50);
    noteObj.el.style.top = currentTop + 'px';

    if (pct < 1) {
      requestAnimationFrame(frame);
    } else {
      // Remove after pause
      setTimeout(() => {
        if (noteObj.el.parentNode) noteObj.el.parentNode.removeChild(noteObj.el);
      }, 300);
    }
  }
  requestAnimationFrame(frame);
}

function onGameKeyPress(noteStr) {
  if (!gameState.isRunning) return;

  // Find matching falling note in hit window
  const now = Date.now();
  const hitWindowMs = 500;

  const match = gameState.fallingNotes.find(n => {
    if (n.hit || n.missed) return false;
    if (n.noteStr !== noteStr) return false;
    const elapsed = now - n.startTime;
    const diff = Math.abs(elapsed - n.fallDuration);
    return diff < hitWindowMs;
  });

  if (match) {
    match.hit = true;
    unhighlightKey(gameState.keyElements, noteStr);
    showKeyCorrect(gameState.keyElements, noteStr);

    // Remove falling note with hit animation
    match.el.style.background = 'linear-gradient(180deg, #22c55e, #16a34a)';
    match.el.style.transform = 'scale(1.3)';
    match.el.style.opacity = '0';
    setTimeout(() => {
      if (match.el.parentNode) match.el.parentNode.removeChild(match.el);
    }, 200);

    // Score
    gameState.notesHit++;
    gameState.combo++;
    gameState.maxCombo = Math.max(gameState.maxCombo, gameState.combo);

    const baseScore = 100;
    const comboBonus = Math.min(gameState.combo * 10, 200);
    gameState.score += baseScore + comboBonus;

    updateGameUI();

    // Celebrate combo milestones
    if (gameState.combo % 5 === 0 && gameState.combo > 0) {
      const msgs = ["🔥 ON FIRE!", `✨ ${gameState.combo}x COMBO!`, "Amazing streak! 🌟"];
      const msg = msgs[Math.floor(Math.random() * msgs.length)];
      showVoiceMsgPractice(msg);
      if (gameState.combo >= 10) speak(`${gameState.combo} combo! You're incredible!`);
    }
  } else {
    // Wrong key or bad timing (don't punish heavily)
    playError();
  }
}

function noteMissed(noteObj) {
  if (noteObj.hit || noteObj.missed) return;
  noteObj.missed = true;
  gameState.notesMissed++;

  // Reset combo
  if (gameState.combo > 0) {
    gameState.combo = 0;
    showVoiceMsgPractice("Keep trying! 💪");
  }

  // Make note red before removing
  if (noteObj.el && noteObj.el.parentNode) {
    noteObj.el.style.background = 'rgba(239,68,68,0.5)';
    setTimeout(() => {
      if (noteObj.el.parentNode) noteObj.el.parentNode.removeChild(noteObj.el);
    }, 300);
  }

  updateGameUI();
}

function updateGameUI() {
  const scoreEl = document.getElementById('pr-score');
  const comboEl = document.getElementById('pr-combo');
  const notesEl = document.getElementById('pr-notes');

  if (scoreEl) scoreEl.textContent = gameState.score.toLocaleString();
  if (comboEl) comboEl.textContent = gameState.combo;
  if (notesEl) notesEl.textContent = gameState.notesHit;
}

function showVoiceMsgPractice(msg) {
  const el = document.getElementById('voice-message-practice');
  if (el) {
    el.textContent = msg;
    el.style.transform = 'scale(1.1)';
    setTimeout(() => { el.style.transform = 'scale(1)'; }, 200);
  }
}

function onGameComplete() {
  gameState.isRunning = false;
  document.getElementById('btn-practice-play').textContent = '▶ Play';

  const total = gameState.song.notes.length;
  const hitRate = total > 0 ? gameState.notesHit / total : 0;

  let stars;
  if (hitRate >= 0.95) stars = 3;
  else if (hitRate >= 0.7) stars = 2;
  else stars = 1;

  const xpEarned = Math.round(gameState.score / 10) + stars * 50;

  speak(pickRandom(VOICE_MESSAGES.complete));
  playVictory();

  awardXP(xpEarned);
  markSongProgress(gameState.song.id, { played: true, stars, score: gameState.score, xpEarned });

  setTimeout(() => {
    showResults({
      stars,
      xp: xpEarned,
      correct: gameState.notesHit,
      total,
      combo: gameState.maxCombo,
      type: 'game',
      songId: gameState.song.id,
    });
  }, 800);
}
