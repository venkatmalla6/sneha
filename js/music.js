/* ═══════════════════════════════════════════════════════
   MUSIC.JS — Floating Music Player
   ═══════════════════════════════════════════════════════ */

/* ── PLAYLIST ─────────────────────────────────────────── */
// Add .mp3/.ogg files to assets/music/ folder with these names:
// song1.mp3, song2.mp3, song3.mp3 ...
// If no music files exist, the player shows but gracefully handles absence.
const PLAYLIST = [
  { title: 'Sogasuchuda', artist: 'Special Song 🎵', src: 'assets/Sogasuchuda-SenSongsMp3.Co.mp3.mpeg' },
];

let currentTrack = 0;
let isPlaying    = false;
let audio        = null;

/* ── MUSIC PLAYER INIT ────────────────────────────────── */
function initMusicPlayer() {
  audio = new Audio();
  audio.loop = false;
  audio.volume = 0.7;

  loadTrack(currentTrack);

  // Controls
  document.getElementById('music-play')?.addEventListener('click', togglePlay);
  document.getElementById('music-prev')?.addEventListener('click', prevTrack);
  document.getElementById('music-next')?.addEventListener('click', nextTrack);
  document.getElementById('music-toggle')?.addEventListener('click', togglePlayerCollapse);

  // Progress
  audio.addEventListener('timeupdate', updateProgress);
  audio.addEventListener('ended', nextTrack);
  audio.addEventListener('error', handleAudioError);

  // Progress bar click to seek
  const progressBar = document.querySelector('.music-progress-bar');
  progressBar?.addEventListener('click', (e) => {
    const rect = progressBar.getBoundingClientRect();
    const ratio = (e.clientX - rect.left) / rect.width;
    if (audio.duration) audio.currentTime = ratio * audio.duration;
  });
}

function loadTrack(index) {
  const track = PLAYLIST[index];
  const titleEl  = document.querySelector('.music-title');
  const artistEl = document.querySelector('.music-artist');

  if (titleEl)  titleEl.textContent  = track.title;
  if (artistEl) artistEl.textContent = track.artist;

  audio.src = track.src;
  audio.load();

  if (isPlaying) {
    audio.play().catch(handleAudioError);
  }

  // Reset progress
  const progressFill = document.getElementById('music-progress');
  if (progressFill) progressFill.style.width = '0%';
}

function togglePlay() {
  if (isPlaying) {
    pauseMusic();
  } else {
    playMusic();
  }
}

function playMusic() {
  const promise = audio.play();
  if (promise !== undefined) {
    promise.then(() => {
      isPlaying = true;
      updatePlayIcon();
      document.getElementById('music-album')?.classList.add('rotating');
    }).catch(handleAudioError);
  }
}

function pauseMusic() {
  audio.pause();
  isPlaying = false;
  updatePlayIcon();
  document.getElementById('music-album')?.classList.remove('rotating');
}

function updatePlayIcon() {
  const btn = document.getElementById('music-play');
  if (!btn) return;
  const icon = btn.querySelector('i');
  if (icon) {
    icon.className = isPlaying ? 'fas fa-pause' : 'fas fa-play';
  }
}

function prevTrack() {
  currentTrack = (currentTrack - 1 + PLAYLIST.length) % PLAYLIST.length;
  loadTrack(currentTrack);
  if (isPlaying) audio.play().catch(handleAudioError);
}

function nextTrack() {
  currentTrack = (currentTrack + 1) % PLAYLIST.length;
  loadTrack(currentTrack);
  if (isPlaying) audio.play().catch(handleAudioError);
}

function updateProgress() {
  if (!audio.duration) return;
  const pct = (audio.currentTime / audio.duration) * 100;
  const fill = document.getElementById('music-progress');
  if (fill) fill.style.width = pct + '%';
}

function handleAudioError() {
  // Silently handle missing music files — player stays visible but disabled
  isPlaying = false;
  updatePlayIcon();
  document.getElementById('music-album')?.classList.remove('rotating');
}

function togglePlayerCollapse() {
  const player = document.getElementById('music-player');
  player?.classList.toggle('collapsed');
}

/* ── SHOW PLAYER ON ENTER ─────────────────────────────── */
function showMusicPlayer() {
  const player = document.getElementById('music-player');
  if (player) {
    player.classList.remove('hidden');
    // Auto-play: attempt to play first track
    setTimeout(() => {
      if (audio) playMusic();
    }, 800);
  }
}

window.initMusicPlayer = initMusicPlayer;
window.showMusicPlayer = showMusicPlayer;
window.playMusic = playMusic;
window.pauseMusic = pauseMusic;
