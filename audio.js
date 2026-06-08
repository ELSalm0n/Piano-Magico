// ═══════════════════════════════════════════════════
// AUDIO.JS — Web Audio API Piano Synthesizer
// ═══════════════════════════════════════════════════

let audioCtx = null;
let masterGain = null;
let reverbNode = null;

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    masterGain = audioCtx.createGain();
    masterGain.gain.value = 0.7;

    // Simple reverb via convolver
    try {
      const bufferSize = audioCtx.sampleRate * 2;
      const buffer = audioCtx.createBuffer(2, bufferSize, audioCtx.sampleRate);
      for (let c = 0; c < 2; c++) {
        const data = buffer.getChannelData(c);
        for (let i = 0; i < bufferSize; i++) {
          data[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / bufferSize, 3);
        }
      }
      reverbNode = audioCtx.createConvolver();
      reverbNode.buffer = buffer;
      const reverbGain = audioCtx.createGain();
      reverbGain.gain.value = 0.15;
      masterGain.connect(reverbNode);
      reverbNode.connect(reverbGain);
      reverbGain.connect(audioCtx.destination);
    } catch (e) {}

    masterGain.connect(audioCtx.destination);
  }
  return audioCtx;
}

/**
 * Play a piano note using additive synthesis
 * Creates a realistic piano-like tone with harmonics
 */
function playNote(noteName, duration = 0.8, velocity = 0.7) {
  const ctx = getAudioCtx();
  if (ctx.state === 'suspended') ctx.resume();

  const freq = NOTE_FREQUENCIES[noteName];
  if (!freq) return;

  const now = ctx.currentTime;
  const gainNode = ctx.createGain();

  // Piano envelope: fast attack, gentle decay, sustain, quick release
  gainNode.gain.setValueAtTime(0, now);
  gainNode.gain.linearRampToValueAtTime(velocity * 0.8, now + 0.01);   // Attack
  gainNode.gain.exponentialRampToValueAtTime(velocity * 0.5, now + 0.1); // Decay
  gainNode.gain.setValueAtTime(velocity * 0.4, now + duration * 0.7);   // Sustain
  gainNode.gain.exponentialRampToValueAtTime(0.001, now + duration + 0.3); // Release

  gainNode.connect(masterGain);

  // Fundamental + harmonics for a richer piano tone
  const harmonics = [
    { ratio: 1,    gain: 1.0   },
    { ratio: 2,    gain: 0.5   },
    { ratio: 3,    gain: 0.25  },
    { ratio: 4,    gain: 0.15  },
    { ratio: 5,    gain: 0.10  },
    { ratio: 6,    gain: 0.07  },
    { ratio: 7,    gain: 0.04  },
    { ratio: 8,    gain: 0.02  },
  ];

  const oscillators = [];
  harmonics.forEach(({ ratio, gain }) => {
    const osc = ctx.createOscillator();
    const oscGain = ctx.createGain();

    // Vary waveform for richer sound
    osc.type = ratio === 1 ? 'sawtooth' : 'sine';
    osc.frequency.value = freq * ratio;

    // Slight detuning for chorus effect
    if (ratio <= 2) {
      osc.detune.value = (Math.random() - 0.5) * 8;
    }

    oscGain.gain.value = gain * 0.4;
    osc.connect(oscGain);
    oscGain.connect(gainNode);
    osc.start(now);
    osc.stop(now + duration + 0.5);
    oscillators.push(osc);
  });

  // Add a soft low-frequency pulse for bass notes
  if (freq < 300) {
    const punch = ctx.createOscillator();
    const punchGain = ctx.createGain();
    punch.type = 'sine';
    punch.frequency.value = freq;
    punchGain.gain.setValueAtTime(0.3, now);
    punchGain.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    punch.connect(punchGain);
    punchGain.connect(masterGain);
    punch.start(now);
    punch.stop(now + 0.2);
  }
}

/**
 * Play a sequence of notes (for song preview / listen mode)
 */
function playSongPreview(notes, bpm, onNotePlay, onComplete) {
  const ctx = getAudioCtx();
  if (ctx.state === 'suspended') ctx.resume();

  const secondsPerBeat = 60 / bpm;
  let time = 0;
  let noteIndex = 0;

  notes.forEach((n, i) => {
    const delay = time * 1000;
    setTimeout(() => {
      playNote(n.note, n.duration * secondsPerBeat * 0.9);
      if (onNotePlay) onNotePlay(i, n);
    }, delay);
    time += n.duration * secondsPerBeat;
  });

  const totalTime = time * 1000;
  setTimeout(() => {
    if (onComplete) onComplete();
  }, totalTime + 400);

  return totalTime;
}

/**
 * Play a success sound (ascending arpeggio)
 */
function playSuccess() {
  const notes = ['C5', 'E5', 'G5', 'C6'];
  notes.forEach((n, i) => {
    setTimeout(() => playNote(n, 0.5, 0.6), i * 120);
  });
}

/**
 * Play a soft error sound
 */
function playError() {
  const ctx = getAudioCtx();
  if (ctx.state === 'suspended') ctx.resume();
  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = 'sine';
  osc.frequency.value = 180;
  gain.gain.setValueAtTime(0.3, now);
  gain.gain.exponentialRampToValueAtTime(0.001, now + 0.3);
  osc.connect(gain);
  gain.connect(masterGain);
  osc.start(now);
  osc.stop(now + 0.3);
}

/**
 * Play victory fanfare
 */
function playVictory() {
  const melody = [
    { note: 'C4', dur: 0.15 }, { note: 'E4', dur: 0.15 },
    { note: 'G4', dur: 0.15 }, { note: 'C5', dur: 0.4 },
    { note: 'G4', dur: 0.1 }, { note: 'C5', dur: 0.5 },
  ];
  let t = 0;
  melody.forEach(({ note, dur }) => {
    setTimeout(() => playNote(note, dur, 0.7), t * 1000);
    t += dur + 0.02;
  });
}

// ── WEB SPEECH API ──
let isSpeaking = false;

function speak(text, options = {}) {
  if (!window.speechSynthesis) return;

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = 'en-US';
  utterance.rate = options.rate || 0.95;
  utterance.pitch = options.pitch || 1.2;
  utterance.volume = options.volume || 0.9;

  // Pick a female voice if available
  const voices = window.speechSynthesis.getVoices();
  const femaleVoice = voices.find(v =>
    v.name.toLowerCase().includes('female') ||
    v.name.includes('Samantha') ||
    v.name.includes('Karen') ||
    v.name.includes('Zira') ||
    v.name.includes('Google US English') ||
    v.name.includes('en-US')
  );
  if (femaleVoice) utterance.voice = femaleVoice;

  utterance.onend = () => { isSpeaking = false; };
  isSpeaking = true;
  window.speechSynthesis.speak(utterance);

  // Also show toast
  showVoiceToast(text);
}

function showVoiceToast(text) {
  const toast = document.getElementById('voice-toast');
  const toastText = document.getElementById('voice-toast-text');
  if (!toast || !toastText) return;

  toastText.textContent = text;
  toast.classList.remove('hidden');

  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => {
    toast.classList.add('hidden');
  }, 3000);
}

// Preload voices
window.speechSynthesis?.getVoices();
window.speechSynthesis?.addEventListener('voiceschanged', () => {
  window.speechSynthesis?.getVoices();
});
