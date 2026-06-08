// ═══════════════════════════════════════════════════
// APP.JS — Main Application Controller
// ═══════════════════════════════════════════════════

// ── APP STATE ──
const APP = {
  users: {},
  currentUserId: null,
  currentSong: null,
  lastResultsData: null,

  get currentUser() {
    return this.users[this.currentUserId] || null;
  }
};

// ── INIT ──
document.addEventListener('DOMContentLoaded', () => {
  APP.users = loadUsers();

  // Check if a user was previously selected
  const saved = loadCurrentUser();
  if (saved && APP.users[saved]) {
    APP.currentUserId = saved;
  }

  // Build splash stars
  buildSplashStars();

  // Show splash
  showScreen('screen-splash');

  // Populate who screen
  updateWhoScreen();

  // Init free piano
  buildFreePiano();

  // If we had a returning user, offer home shortcut (still show splash)
});

// ── SCREEN MANAGEMENT ──
function showScreen(screenId) {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  const target = document.getElementById(screenId);
  if (target) {
    target.classList.add('active');
    target.scrollTop = 0;
  }

  // Lazy init screens
  if (screenId === 'screen-home') refreshHome();
  if (screenId === 'screen-songs') renderSongLibrary();
  if (screenId === 'screen-parents') renderParentsDashboard();
  if (screenId === 'screen-freeplay') buildFreePiano();
}

function showFreePlay() {
  buildFreePiano();
  showScreen('screen-freeplay');
  speak("Free play mode! Play any key you want and make beautiful music! 🎵");
}

// ── WHO'S PLAYING ──
function updateWhoScreen() {
  ['eliza', 'aislinn', 'calin'].forEach(id => {
    const user = APP.users[id];
    if (!user) return;
    const levelEl = document.getElementById(`level-${id}`);
    if (levelEl) {
      const level = getLevelFromXP(user.xp);
      const songs = Object.keys(user.songProgress || {}).length;
      levelEl.textContent = `Level ${level} · ${songs} songs played`;
    }
  });
}

function selectUser(userId) {
  APP.currentUserId = userId;
  saveCurrentUser(userId);

  // Update daily streak
  updateStreak(userId);

  // Check first-note achievement
  const user = APP.users[userId];
  if (!user.achievements.includes('first-note')) {
    unlockAchievement(userId, 'first-note');
  }

  showScreen('screen-home');

  const user2 = APP.currentUser;
  speak(`Welcome back, ${user2.name}! Ready to make some music? 🎵`);
}

// ── HOME SCREEN ──
function refreshHome() {
  const user = APP.currentUser;
  if (!user) { showScreen('screen-who'); return; }

  // Greeting
  document.getElementById('greeting-emoji').textContent = user.emoji;
  document.getElementById('greeting-name').textContent = user.name;

  // XP + Level
  const level = getLevelFromXP(user.xp);
  const pct = getXPProgressInLevel(user.xp);
  document.getElementById('home-xp').textContent = user.xp;
  document.getElementById('home-level').textContent = level;
  document.getElementById('xp-bar-fill').style.width = pct + '%';

  // Stats
  const progress = user.songProgress || {};
  let totalStars = 0;
  Object.values(progress).forEach(p => { totalStars += (p.stars || 0); });

  document.getElementById('stat-stars').textContent = totalStars;
  document.getElementById('stat-songs').textContent = Object.keys(progress).length;
  document.getElementById('stat-streak').textContent = user.streak || 0;

  // Badges
  renderBadges();

  // Update who screen
  updateWhoScreen();
}

// ── SONG LIBRARY ──
let currentFilter = 'all';

function renderSongLibrary(filter) {
  if (filter !== undefined) currentFilter = filter;

  const grid = document.getElementById('songs-grid');
  if (!grid) return;

  const user = APP.currentUser;
  const progress = user?.songProgress || {};

  let filtered;
  if (currentFilter === 'all') {
    filtered = SONGS;
  } else if (typeof currentFilter === 'number') {
    filtered = SONGS.filter(s => s.level === currentFilter);
  } else {
    // Genre filter: 'disney', 'taylor', 'rock', 'classic'
    filtered = SONGS.filter(s => s.genre === currentFilter);
  }

  grid.innerHTML = '';

  filtered.forEach(song => {
    const sp     = progress[song.id] || {};
    const stars  = sp.stars || 0;

    const card = document.createElement('div');
    card.className = 'song-card';
    card.onclick = () => openSongDetail(song);

    const starsHtml = [1, 2, 3].map(i =>
      `<span class="song-star ${stars >= i ? 'filled' : ''}">⭐</span>`
    ).join('');

    const handLabel = song.hand === 'both'  ? '👐 Two Hands' :
                      song.hand === 'right' ? '🤚 Right Hand' : '🫲 Left Hand';

    const genreTag = song.genre === 'taylor' ? '💌 Taylor Swift' :
                     song.genre === 'rock'   ? '🎸 Rock' :
                     song.genre === 'disney' ? '🏰 Disney' : '';

    card.innerHTML = `
      <div class="song-art" style="background: ${song.color}">${song.emoji}</div>
      <div class="song-info">
        <div class="song-title">${song.title}</div>
        <div class="song-subtitle">${song.subtitle}</div>
        <div class="song-meta">
          <span class="meta-tag tag-level-${song.level}">Level ${song.level}</span>
          <span class="meta-tag tag-hand">${handLabel}</span>
          ${genreTag ? `<span class="meta-tag tag-hand">${genreTag}</span>` : ''}
        </div>
      </div>
      <div class="song-stars">${starsHtml}</div>
    `;
    grid.appendChild(card);
  });
}

function filterSongs(level, btn) {
  currentFilter = level;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  if (btn) btn.classList.add('active');
  renderSongLibrary();
}

// ── SONG DETAIL ──
function openSongDetail(song) {
  APP.currentSong = song;

  document.getElementById('detail-title').textContent = song.title;
  document.getElementById('detail-art').style.background = song.color;
  document.getElementById('detail-art').textContent = song.emoji;
  document.getElementById('detail-art').style.fontSize = '60px';
  document.getElementById('detail-art').style.display = 'flex';
  document.getElementById('detail-art').style.alignItems = 'center';
  document.getElementById('detail-art').style.justifyContent = 'center';
  document.getElementById('detail-desc').textContent = song.description;

  const levelBadge = document.getElementById('detail-level-badge');
  const handBadge = document.getElementById('detail-hand-badge');
  levelBadge.textContent = `⭐ Level ${song.level}`;
  handBadge.textContent = song.hand === 'both' ? '👐 Two Hands' :
                           song.hand === 'right' ? '🤚 Right Hand' : '🫲 Left Hand';

  // Stars
  const user = APP.currentUser;
  const savedStars = user?.songProgress?.[song.id]?.stars || 0;
  const starsEl = document.getElementById('detail-stars');
  starsEl.innerHTML = [1, 2, 3].map(i =>
    `<span class="song-star ${savedStars >= i ? 'filled' : ''}">⭐</span>`
  ).join('');

  // Reset listen button
  const listenBtn = document.getElementById('btn-listen');
  if (listenBtn) { listenBtn.textContent = '🎧 Listen First'; listenBtn.disabled = false; }

  showScreen('screen-song-detail');
  speak(`${song.title}! Let's first listen, then try it together! 🎵`);
}

// ── RESULTS SCREEN ──
function showResults(data) {
  APP.lastResultsData = data;

  document.getElementById('res-xp').textContent = `+${data.xp}`;
  document.getElementById('res-correct').textContent = `${data.correct}/${data.total}`;
  document.getElementById('res-streak').textContent = data.combo;

  // Stars with delay animation
  const starsEl = document.getElementById('results-stars');
  starsEl.innerHTML = [1, 2, 3].map(i =>
    `<span class="star ${data.stars >= i ? 'filled' : ''}" style="animation-delay: ${i * 0.3}s">⭐</span>`
  ).join('');

  // Message
  let emoji = '🌟', title = 'Amazing!', msg = '';
  if (data.stars === 3) {
    emoji = '🏆'; title = 'PERFECT!';
    msg = "You nailed every single note! You\'re a superstar! 🌟";
  } else if (data.stars === 2) {
    emoji = '🎉'; title = 'Great Job!';
    msg = "Almost perfect! Keep practicing and you'll get 3 stars! 💪";
  } else {
    emoji = '💫'; title = 'Keep Going!';
    msg = "Every practice makes you better! You\'re doing amazing! 🌈";
  }

  document.getElementById('results-emoji').textContent = emoji;
  document.getElementById('results-title').textContent = title;
  document.getElementById('results-message').textContent = msg;

  // New badges
  const newBadges = checkForNewBadges(data);
  const badgesEl = document.getElementById('results-badges');
  badgesEl.innerHTML = '';
  newBadges.forEach(b => {
    const div = document.createElement('div');
    div.innerHTML = `
      <div style="text-align:center; animation: bounce 0.5s ease">
        <div style="font-size:40px">${b.emoji}</div>
        <div style="font-size:12px; color: var(--magic-gold); font-weight:700">${b.label}</div>
      </div>`;
    badgesEl.appendChild(div);
  });

  // Confetti
  spawnConfetti(data.stars);

  showScreen('screen-results');
  speak(msg);
}

function replaySession() {
  const data = APP.lastResultsData;
  if (!data) { showScreen('screen-songs'); return; }
  if (data.type === 'learn') startLearnMode();
  else startPracticeMode();
}

// ── CONFETTI ──
function spawnConfetti(stars) {
  const container = document.getElementById('results-confetti');
  if (!container) return;
  container.innerHTML = '';

  const count = stars === 3 ? 60 : stars === 2 ? 35 : 15;
  const colors = ['#ec4899', '#8b5cf6', '#f59e0b', '#10b981', '#38bdf8', '#f97316'];

  for (let i = 0; i < count; i++) {
    const piece = document.createElement('div');
    piece.className = 'confetti-piece';
    const color = colors[Math.floor(Math.random() * colors.length)];
    const size = 6 + Math.random() * 8;
    piece.style.cssText = `
      left: ${Math.random() * 100}%;
      top: -20px;
      width: ${size}px;
      height: ${size * 2}px;
      background: ${color};
      --dur: ${2 + Math.random() * 2}s;
      --delay: ${Math.random() * 1.5}s;
    `;
    container.appendChild(piece);
  }
}

// ── CELEBRATION OVERLAY ──
function showCelebration(text, emoji) {
  const overlay = document.getElementById('celebration-overlay');
  const celText = document.getElementById('cel-text');
  const celEmoji = document.getElementById('cel-emoji');

  if (!overlay) return;
  if (celText) celText.textContent = text;
  if (celEmoji) celEmoji.textContent = emoji || '🎉';

  overlay.classList.remove('hidden');
  setTimeout(() => overlay.classList.add('hidden'), 2400);
}

// ── BADGES & ACHIEVEMENTS ──
function renderBadges() {
  const container = document.getElementById('badges-row');
  if (!container) return;
  const user = APP.currentUser;
  if (!user) return;

  container.innerHTML = '';
  ACHIEVEMENTS.forEach(ach => {
    const earned = user.achievements.includes(ach.id);
    const div = document.createElement('div');
    div.className = 'badge-item';
    div.title = ach.desc;
    div.innerHTML = `
      <div class="badge-icon ${earned ? 'earned' : 'locked'}">${ach.emoji}</div>
      <div class="badge-label">${ach.label}</div>
    `;
    container.appendChild(div);
  });
}

function checkForNewBadges(data) {
  const user = APP.currentUser;
  if (!user) return [];
  const newBadges = [];

  const song = SONGS.find(s => s.id === data.songId);

  // First song
  if (!user.achievements.includes('first-song')) {
    newBadges.push(unlockAchievement(user.id, 'first-song'));
  }

  // Perfect 3 stars
  if (data.stars === 3 && !user.achievements.includes('perfect')) {
    newBadges.push(unlockAchievement(user.id, 'perfect'));
  }

  // Genre achievements
  if (song?.genre === 'taylor' && !user.achievements.includes('swiftie')) {
    newBadges.push(unlockAchievement(user.id, 'swiftie'));
  }
  if (song?.genre === 'rock' && !user.achievements.includes('rock-star')) {
    newBadges.push(unlockAchievement(user.id, 'rock-star'));
  }

  // Song-specific Disney
  if (data.songId === 'let-it-go-melody' && !user.achievements.includes('frozen-fan')) {
    newBadges.push(unlockAchievement(user.id, 'frozen-fan'));
  }
  if (data.songId === 'remember-me' && !user.achievements.includes('coco-fan')) {
    newBadges.push(unlockAchievement(user.id, 'coco-fan'));
  }
  if (data.songId === 'how-far-ill-go' && !user.achievements.includes('moana-fan')) {
    newBadges.push(unlockAchievement(user.id, 'moana-fan'));
  }
  if (data.songId === 'what-makes-you' && !user.achievements.includes('two-hands')) {
    newBadges.push(unlockAchievement(user.id, 'two-hands'));
  }

  // Level 1 complete
  const level1Songs = SONGS.filter(s => s.level === 1).map(s => s.id);
  const prog = user.songProgress || {};
  const allLevel1Done = level1Songs.every(id => prog[id]?.stars > 0);
  if (allLevel1Done && !user.achievements.includes('level-1-complete')) {
    newBadges.push(unlockAchievement(user.id, 'level-1-complete'));
  }

  return newBadges.filter(Boolean);
}

function unlockAchievement(userId, achId) {
  const user = APP.users[userId];
  if (!user) return null;
  if (user.achievements.includes(achId)) return null;

  user.achievements.push(achId);
  saveUsers(APP.users);

  const ach = ACHIEVEMENTS.find(a => a.id === achId);
  if (ach && ach.xp) awardXP(ach.xp);

  return ach;
}

// ── XP & PROGRESS ──
function awardXP(amount) {
  const user = APP.currentUser;
  if (!user) return;

  const prevLevel = getLevelFromXP(user.xp);
  user.xp += amount;
  const newLevel = getLevelFromXP(user.xp);

  saveUsers(APP.users);

  if (newLevel > prevLevel) {
    showCelebration(`Level Up! You're now Level ${newLevel}! 🏆`, '⬆️');
    speak(`Level up! You're now level ${newLevel}! Incredible! 🌟`);
  }
}

function markSongProgress(songId, data) {
  const user = APP.currentUser;
  if (!user) return;

  if (!user.songProgress) user.songProgress = {};
  const existing = user.songProgress[songId] || {};

  // Keep best stars
  user.songProgress[songId] = {
    ...existing,
    ...data,
    stars: Math.max(existing.stars || 0, data.stars || 0),
    playCount: (existing.playCount || 0) + 1,
    lastPlayed: Date.now(),
  };

  user.totalNotes = (user.totalNotes || 0) + (data.correct || 0);
  user.lastPlayed = Date.now();

  saveUsers(APP.users);
}

function updateStreak(userId) {
  const user = APP.users[userId];
  if (!user) return;

  const now = Date.now();
  const oneDay = 86400000;
  const lastPlayed = user.lastPlayed || 0;
  const daysSince = (now - lastPlayed) / oneDay;

  if (daysSince < 1) {
    // Same day, no change
  } else if (daysSince < 2) {
    // Yesterday — increment streak
    user.streak = (user.streak || 0) + 1;
    if (user.streak >= 3 && !user.achievements.includes('streak-3')) {
      unlockAchievement(userId, 'streak-3');
    }
  } else {
    // Missed a day — reset streak
    user.streak = 1;
  }

  saveUsers(APP.users);
}

// ── PARENT DASHBOARD ──
function renderParentsDashboard() {
  const container = document.getElementById('parents-content');
  if (!container) return;
  container.innerHTML = '';

  ['eliza', 'aislinn', 'calin'].forEach(userId => {
    const user = APP.users[userId];
    if (!user) return;

    const level = getLevelFromXP(user.xp);
    const progress = user.songProgress || {};
    const totalSongs = Object.keys(progress).length;
    let totalStars = 0;
    Object.values(progress).forEach(p => { totalStars += (p.stars || 0); });
    const totalNotes = user.totalNotes || 0;
    const achievements = user.achievements?.length || 0;

    // Level progress bar pct
    const pct = Math.round(getXPProgressInLevel(user.xp));

    // Song list
    const songRows = Object.entries(progress).map(([id, sp]) => {
      const song = SONGS.find(s => s.id === id);
      if (!song) return '';
      const stars = [1,2,3].map(i =>
        `<span style="font-size:14px; ${sp.stars >= i ? '' : 'filter:grayscale(1); opacity:0.3'}">⭐</span>`
      ).join('');
      return `<div style="display:flex; justify-content:space-between; align-items:center; padding: 6px 0; border-bottom: 1px solid rgba(255,255,255,0.06); font-size:13px; color: var(--text-secondary)">
        <span>${song.emoji} ${song.title}</span>
        <span>${stars}</span>
      </div>`;
    }).join('');

    const card = document.createElement('div');
    card.className = 'parent-player-card';
    card.innerHTML = `
      <div class="ppc-header">
        <div class="ppc-avatar" style="background: ${user.avatarGradient}">${user.emoji}</div>
        <div>
          <div class="ppc-name">${user.name}</div>
          <div class="ppc-level">Level ${level} · ${user.xp} XP total</div>
        </div>
      </div>
      <div class="ppc-stats">
        <div class="ppc-stat">
          <div class="ppc-stat-val">${totalSongs}</div>
          <div class="ppc-stat-label">Songs Played</div>
        </div>
        <div class="ppc-stat">
          <div class="ppc-stat-val">${totalStars}</div>
          <div class="ppc-stat-label">Stars Earned</div>
        </div>
        <div class="ppc-stat">
          <div class="ppc-stat-val">${achievements}</div>
          <div class="ppc-stat-label">Badges</div>
        </div>
      </div>
      <div class="ppc-progress-label">Level Progress (${pct}%)</div>
      <div class="lp-bar-bg" style="margin-bottom: 12px">
        <div class="lp-bar-fill" style="width:${pct}%"></div>
      </div>
      ${totalSongs > 0 ? `
        <div class="ppc-progress-label">Songs Completed</div>
        <div>${songRows}</div>
      ` : '<div style="color: var(--text-muted); font-size: 13px; text-align:center; padding: 12px 0">No songs played yet — let\'s start! 🎹</div>'}
    `;

    container.appendChild(card);
  });
}

// ── SPLASH STARS ──
function buildSplashStars() {
  const container = document.getElementById('stars');
  if (!container) return;
  for (let i = 0; i < 60; i++) {
    const star = document.createElement('div');
    star.className = 'star';
    const size = 1 + Math.random() * 3;
    star.style.cssText = `
      left: ${Math.random() * 100}%;
      top: ${Math.random() * 100}%;
      width: ${size}px;
      height: ${size}px;
      --dur: ${2 + Math.random() * 3}s;
      animation-delay: ${Math.random() * 3}s;
    `;
    container.appendChild(star);
  }
}
