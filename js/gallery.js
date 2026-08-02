/* ═══════════════════════════════════════════════════════
   GALLERY.JS — Photo Gallery, Lightbox & Scrapbook
   ═══════════════════════════════════════════════════════ */

/* ── GALLERY DATA ─────────────────────────────────────── */
const PHOTOS = [
  { src: 'assets/photos/photo1.jpg',  caption: '✨ Always shining bright' },
  { src: 'assets/photos/photo2.jpg',  caption: '💕 Beautiful moments' },
  { src: 'assets/photos/photo3.jpg',  caption: '🌸 Pure joy' },
  { src: 'assets/photos/photo4.jpeg', caption: '⭐ Unforgettable' },
  { src: 'assets/photos/photo5.jpg',  caption: '🎀 Forever cherished' },
  { src: 'assets/photos/photo6.jpg',  caption: '💖 Best memories' },
  { src: 'assets/photos/photo7.jpg',  caption: '🌺 Absolutely stunning' },
  { src: 'assets/photos/photo8.jpg',  caption: '✨ Every smile matters' },
  { src: 'assets/photos/photo9.jpg',  caption: '💫 Magical times' },
  { src: 'assets/photos/photo10.jpg', caption: '🎵 Dancing through life' },
  { src: 'assets/photos/photo11.jpg', caption: '🌟 You light up everything' },
  { src: 'assets/photos/photo12.jpg', caption: '💝 Treasure forever' },
  { src: 'assets/photos/photo13.jpg', caption: '🌈 Colorful memories' },
  { src: 'assets/photos/photo14.jpg', caption: '🎭 Every laugh, captured' },
  { src: 'assets/photos/photo15.jpg', caption: '🌙 Moonlit memories' },
  { src: 'assets/photos/photo16.jpg', caption: '🦋 Free spirit' },
  { src: 'assets/photos/photo17.jpg', caption: '🌸 Blooming beautifully' },
  { src: 'assets/photos/photo18.jpg', caption: '💫 Simply magical' },
  { src: 'assets/photos/photo19.jpg', caption: '🎉 Celebration vibes' },
  { src: 'assets/photos/photo20.jpg', caption: '✨ Pure happiness' },
  { src: 'assets/photos/photo21.jpg', caption: '💖 Love and laughter' },
  { src: 'assets/photos/photo22.jpg', caption: '🌟 Bright like a star' },
  { src: 'assets/photos/photo23.jpg', caption: '🎈 Party queen' },
  { src: 'assets/photos/photo24.jpg', caption: '🌺 In full bloom' },
  { src: 'assets/photos/photo25.jpg', caption: '💝 Heart so full' },
  { src: 'assets/photos/photo26.jpg', caption: '🌙 Under the stars' },
  { src: 'assets/photos/photo27.jpg', caption: '✨ Golden moments' },
  { src: 'assets/photos/photo28.jpg', caption: '🎀 Wrapped in joy' },
  { src: 'assets/photos/photo29.jpg', caption: '💫 Dream come true' },
  { src: 'assets/photos/photo30.jpg', caption: '🌸 Petals and smiles' },
  { src: 'assets/photos/photo31.jpg', caption: '💖 Always in my heart' },
  { src: 'assets/photos/photo32.jpg', caption: '🎵 Music and memories' },
  { src: 'assets/photos/photo33.jpg', caption: '⭐ Shining like a star' },
  { src: 'assets/photos/photo34.jpg', caption: '🌈 Full of color' },
  { src: 'assets/photos/photo35.jpg', caption: '🦋 Beautiful soul' },
  { src: 'assets/photos/photo36.jpg', caption: '💝 Endless love' },
  { src: 'assets/photos/photo37.jpg', caption: '🎉 Joyful moments' },
  { src: 'assets/photos/photo38.jpg', caption: '✨ Sparkling personality' },
  { src: 'assets/photos/photo39.jpg', caption: '🌟 You are the star' },
  { src: 'assets/photos/photo40.jpg', caption: '💫 Timeless beauty' },
  { src: 'assets/photos/photo41.jpg', caption: '🎀 Special memories' },
  { src: 'assets/photos/photo42.jpg', caption: '🌸 Spring in your smile' },
  { src: 'assets/photos/photo43.webp',caption: '💖 Warmth and love' },
  { src: 'assets/photos/photo44.jpg', caption: '🌙 Night to remember' },
  { src: 'assets/photos/photo45.jpg', caption: '✨ Pure magic' },
  { src: 'assets/photos/photo46.jpg', caption: '🎵 Soul so beautiful' },
  { src: 'assets/photos/photo47.jpg', caption: '⭐ Forever my person' },
  { src: 'assets/photos/photo48.jpg', caption: '🌺 Radiant as ever' },
  { src: 'assets/photos/photo49.jpg', caption: '💝 Irreplaceable' },
  { src: 'assets/photos/photo50.jpg', caption: '💫 Life is brighter with you' },
  { src: 'assets/photos/photo51.jpg', caption: '🌟 One in a million' },
  { src: 'assets/photos/photo52.jpg', caption: '💖 My favourite person' },
  { src: 'assets/photos/photo53.jpg', caption: '🎀 So much joy' },
  { src: 'assets/photos/photo54.jpg', caption: '🌈 Every day an adventure' },
  { src: 'assets/photos/photo55.jpg', caption: '✨ Simply wonderful' },
  { src: 'assets/photos/photo56.jpg', caption: '🦋 Soaring high' },
  { src: 'assets/photos/photo57.jpg', caption: '🌸 Blossoming beautifully' },
  { src: 'assets/photos/photo58.jpg', caption: '💝 Cherished always' },
  { src: 'assets/photos/photo59.jpg', caption: '🎵 Dancing through life' },
  { src: 'assets/photos/photo60.jpg', caption: '⭐ My shining star' },
  { src: 'assets/photos/photo61.jpg', caption: '🌙 Dreams come true' },
  { src: 'assets/photos/photo62.webp',caption: '💫 Golden heart' },
  { src: 'assets/photos/photo63.jpg', caption: '🌟 Forever & always ♡' },
];

/* ── SCRAPBOOK DATA ───────────────────────────────────── */
const SCRAPBOOK_ITEMS = [
  { photo: 'photo2.jpg',  note: '💌 First day together — so nervous, so excited!', sticker: '🌸', rot: '-3deg' },
  { photo: 'photo7.jpg',  note: '🌟 The night we stayed up until 3am just talking', sticker: '⭐', rot: '2deg' },
  { photo: 'photo13.jpg', note: '🎉 That surprise birthday thing we did — you cried!', sticker: '🎀', rot: '-2deg' },
  { photo: 'photo20.jpg', note: '🌙 Late night drives and your playlist', sticker: '🎵', rot: '3.5deg' },
  { photo: 'photo25.jpg', note: '💕 Every silly moment with you is gold', sticker: '💖', rot: '-1.5deg' },
  { photo: 'photo33.jpg', note: '✨ You make even boring days feel magical', sticker: '🦋', rot: '2.5deg' },
  { photo: 'photo40.jpg', note: '🌺 Remember this? I still laugh every time', sticker: '😂', rot: '-2.5deg' },
  { photo: 'photo50.jpg', note: '🥹 This photo is my favourite. Ever. Period.', sticker: '💫', rot: '1.5deg' },
];

/* ── GALLERY INIT ─────────────────────────────────────── */
let currentLightboxIndex = 0;

function initGallery() {
  const grid = document.getElementById('gallery-grid');
  if (!grid) return;

  PHOTOS.forEach((photo, index) => {
    const card = document.createElement('div');
    card.className = 'gallery-card';
    card.innerHTML = `
      <img src="${photo.src}" alt="${photo.caption}" loading="lazy" />
      <div class="gallery-card-overlay">
        <p class="gallery-card-caption">${photo.caption}</p>
      </div>
    `;
    card.addEventListener('click', () => openLightbox(index));
    grid.appendChild(card);
  });

  // Intersection Observer for staggered card reveal
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        const delay = (parseInt(entry.target.dataset.idx) % 6) * 80;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  document.querySelectorAll('.gallery-card').forEach((card, i) => {
    card.dataset.idx = i;
    observer.observe(card);
  });
}

/* ── LIGHTBOX ─────────────────────────────────────────── */
function openLightbox(index) {
  currentLightboxIndex = index;
  const lb = document.getElementById('lightbox');
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  const counter = document.getElementById('lightbox-counter');

  img.src = PHOTOS[index].src;
  caption.textContent = PHOTOS[index].caption;
  counter.textContent = `${index + 1} / ${PHOTOS.length}`;
  lb.classList.remove('hidden');
  document.body.style.overflow = 'hidden';
}

function closeLightbox() {
  document.getElementById('lightbox').classList.add('hidden');
  document.body.style.overflow = '';
}

function lightboxNav(dir) {
  currentLightboxIndex = (currentLightboxIndex + dir + PHOTOS.length) % PHOTOS.length;
  openLightbox(currentLightboxIndex);
}

function initLightbox() {
  const close = document.getElementById('lightbox-close');
  const prev  = document.getElementById('lightbox-prev');
  const next  = document.getElementById('lightbox-next');
  const lb    = document.getElementById('lightbox');

  close?.addEventListener('click', closeLightbox);
  prev?.addEventListener('click', () => lightboxNav(-1));
  next?.addEventListener('click', () => lightboxNav(1));
  lb?.addEventListener('click', (e) => { if (e.target === lb) closeLightbox(); });

  // Keyboard navigation
  document.addEventListener('keydown', (e) => {
    if (!document.getElementById('lightbox').classList.contains('hidden')) {
      if (e.key === 'ArrowLeft')  lightboxNav(-1);
      if (e.key === 'ArrowRight') lightboxNav(1);
      if (e.key === 'Escape')     closeLightbox();
    }
  });

  // Touch/swipe support
  let touchStartX = 0;
  lb?.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  lb?.addEventListener('touchend', (e) => {
    const diff = touchStartX - e.changedTouches[0].clientX;
    if (Math.abs(diff) > 50) lightboxNav(diff > 0 ? 1 : -1);
  });
}

/* ── SCRAPBOOK ────────────────────────────────────────── */
function initScrapbook() {
  const container = document.getElementById('scrapbook-container');
  if (!container) return;

  SCRAPBOOK_ITEMS.forEach((item, i) => {
    const el = document.createElement('div');
    el.className = 'scrapbook-item';
    el.style.setProperty('--rot', item.rot);
    el.innerHTML = `
      <div class="scrapbook-tape"></div>
      <img src="assets/photos/${item.photo}" alt="Memory" loading="lazy" />
      <p class="scrapbook-note">${item.note}</p>
      <span class="scrapbook-sticker" style="bottom:10px;right:10px;">${item.sticker}</span>
    `;
    container.appendChild(el);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const idx = parseInt(entry.target.dataset.idx);
        setTimeout(() => entry.target.classList.add('visible'), idx * 120);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15 });

  document.querySelectorAll('.scrapbook-item').forEach((el, i) => {
    el.dataset.idx = i;
    observer.observe(el);
  });
}

/* ── EXPOSE ───────────────────────────────────────────── */
window.PHOTOS = PHOTOS;
window.initGallery = initGallery;
window.initLightbox = initLightbox;
window.initScrapbook = initScrapbook;
