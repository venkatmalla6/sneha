/* ═══════════════════════════════════════════════════════
   MAIN.JS — App Bootstrap, Interactive Sections
   ═══════════════════════════════════════════════════════ */

/* ════════════════════════════════════════════
   DATA
   ════════════════════════════════════════════ */

const TIMELINE_ITEMS = [
  {
    year: '2021',
    title: 'When We First Met 🌟',
    desc: 'The universe conspired to bring two souls together. Little did we know this would be the beginning of the most beautiful friendship.',
    img: 'assets/photos/photo2.jpg',
    side: 'left',
  },
  {
    year: '2021',
    title: 'First Adventures 🗺️',
    desc: 'We started exploring the world around us, one laughter-filled trip at a time. Every place felt magical with you.',
    img: 'assets/photos/photo5.jpg',
    side: 'right',
  },
  {
    year: '2022',
    title: 'Memories That Last Forever 💕',
    desc: 'Late nights, deep conversations, and the kind of bond that only grows stronger with time. These were the golden days.',
    img: 'assets/photos/photo44.jpg',
    side: 'left',
  },
  {
    year: '2022',
    title: 'Through Every Season 🍂',
    desc: 'Through the highs and lows, you were always there. A constant source of light and laughter in my life.',
    img: 'assets/photos/photo46.jpg',
    side: 'right',
  },
  {
    year: '2023',
    title: 'Growing Together 🌱',
    desc: 'Watching you grow into the incredible person you are today has been one of life\'s greatest privileges.',
    img: 'assets/photos/photo53.jpg',
    side: 'left',
  },
  {
    year: '2026',
    title: 'The Magnificent 22 🎉',
    desc: 'Here you are — 22 and absolutely unstoppable. Wiser, stronger, more beautiful than ever. The world is yours.',
    img: 'assets/photos/photo29.jpg',
    side: 'right',
  },
];

const REASONS = [
  { icon: '😂', text: 'Your laugh is literally contagious — you can brighten anyone\'s day in seconds' },
  { icon: '💖', text: 'You care about people so deeply, sometimes more than yourself' },
  { icon: '🌟', text: 'You have this magical ability to see the best in everyone' },
  { icon: '🎨', text: 'Your creativity and unique perspective make everything more colourful' },
  { icon: '💪', text: 'You\'re stronger than you think — you\'ve overcome so much with grace' },
  { icon: '🤝', text: 'You\'re the most loyal friend anyone could ever ask for' },
  { icon: '🌺', text: 'The way you love is pure, genuine, and utterly beautiful' },
  { icon: '✨', text: 'You walk into a room and the whole energy changes — that\'s just your power' },
  { icon: '🧠', text: 'You\'re so smart, and you don\'t even realize how impressive you are' },
  { icon: '🎵', text: 'Your music taste is impeccable — every playlist you make is perfect' },
  { icon: '🌙', text: 'You make even the most ordinary nights feel like adventures' },
  { icon: '💫', text: 'Your ambition is inspiring — you never stop reaching for the stars' },
  { icon: '🤣', text: 'The way you roast people (lovingly) is an actual art form' },
  { icon: '🌈', text: 'You bring colour into the lives of everyone around you' },
  { icon: '🧸', text: 'You\'re soft and fierce at the same time — a rare combination' },
  { icon: '📚', text: 'Your curiosity about the world is absolutely infectious' },
  { icon: '🫂', text: 'Your hugs feel like home — warm, safe, and genuine' },
  { icon: '🎯', text: 'You\'re focused and determined in ways that leave me in awe' },
  { icon: '🌊', text: 'You go with the flow beautifully — adaptable and resilient' },
  { icon: '💌', text: 'The way you express yourself is thoughtful, honest, and touching' },
  { icon: '🎂', text: 'And most of all — you are YOU, and that is more than enough ♡' },
  { icon: '✨', text: 'You keep growing more amazing with every passing year!' },
];

const COMPLIMENTS = [
  'You are the kind of person that makes ordinary days feel extraordinary ✨',
  'Your smile has literally made someone\'s entire day, more times than you know 💖',
  'You are more capable than you think, more beautiful than you see, more loved than you feel 🌟',
  'The universe spent a very long time making someone as special as you 🌙',
  'You radiate warmth and kindness wherever you go — it\'s your superpower 💫',
  'Your laughter is genuinely one of the best sounds in existence 😂',
  'Every single person who gets to know you is the luckiest 🍀',
  'You have a heart of gold and a spirit that never gives up 💪',
  'You are extraordinary in the most effortless, genuine way 🌺',
  'The world is infinitely better because you are in it 🌍',
  'Your presence is a gift — never forget that 🎁',
  'You deserve every beautiful thing that is coming your way 🦋',
  'You are magic, wrapped in a human being ✨',
  'Anyone who has you in their life is unbelievably blessed 🌸',
  'Your kindness creates ripples you may never even see 💝',
  'You are the main character, and we\'re all just lucky to be in your story 📖',
  'You light up even the darkest rooms just by walking in 🕯️',
  'Your dreams are valid, your feelings matter, and you are more than enough 💫',
  'You\'re going to do incredible things — you already are 🚀',
  'Being loved by you is one of the greatest privileges in this world 🌟',
];

const BALLOON_MESSAGES = [
  '🌟 You are absolutely one of a kind. Never change!',
  '💕 Every memory with you is my favourite memory.',
  '✨ The stars literally aligned when we became friends.',
  '🎁 Your friendship is the greatest gift I\'ve ever received.',
  '🌙 Even the moon shines a little brighter for you.',
  '🎵 Our playlist is a whole vibe and so are you.',
  '💖 You deserve every good thing the universe has to offer.',
  '🌈 Life is so much more colourful because of you.',
  '🦋 May your 22nd year be your most magical one yet.',
  '🌸 You bloom so beautifully — inside and out.',
  '⭐ You were born to shine, and oh, how you do.',
  '💌 Every day I\'m grateful to have you in my corner.',
];

const MEMORY_JAR_NOTES = [
  'That time you texted me at 2am just to share a meme 😂',
  'The way you always know exactly what to say when I\'m sad 💙',
  'Our very first conversation — I knew immediately you were special',
  'The look on your face when you\'re excited about something you love ✨',
  'Every time you\'ve defended me without hesitation ❤️',
  'That trip where everything went wrong but we laughed the whole time',
  'The playlist you made that I still listen to on repeat',
  'How you remember the small things I mention in passing',
  'The time we stayed up all night just talking about life',
  'Your hug when I was having the worst day — it fixed everything',
  'Every inside joke we have that no one else would understand',
  'The way you always order the perfect food 🍕',
  'That photo of us that is absolutely my phone wallpaper 📱',
  'The way your eyes light up when you talk about what you love',
  'How you make everyone around you feel seen and valued',
  'The time we got completely lost and it turned into an adventure',
  'Your reaction when I surprised you with your favourite thing 🎁',
  'Every time you\'ve made me laugh until I couldn\'t breathe',
  'The advice you gave me that changed my perspective completely',
  'How fiercely you love the people who matter to you 💪',
  'That song that is "our song" and always will be 🎵',
  'The way you dance when you think nobody\'s watching 💃',
  'Every time you\'ve been my hype person without question',
  'The look of pure joy on your face when things go right for you',
  'How you make every ordinary moment feel significant',
  'That one time we were supposed to study but ended up doing anything but that',
  'Your ability to make friends with literally anyone you meet',
  'The way you always show up, no matter what',
  'Every time you\'ve pushed me to be better, gently and lovingly',
  'How you make the world feel smaller and warmer and safer',
  'The birthday texts you always send that actually mean something 💌',
  'Your terrible-but-somehow-perfect jokes that I quote constantly',
  'The way you\'ve grown and evolved — watching it has been breathtaking',
  'Every single time you\'ve chosen me and our friendship 🤝',
  'How you always manage to find the silver lining in everything',
  'That voice note you sent that made me cry happy tears',
  'The way you make every celebration feel extra special 🎉',
  'How you\'re always the first to notice when something is off',
  'Every vulnerable conversation we\'ve ever shared in trust 💗',
  'The completely unhinged things we say to each other only 😂',
  'Your ability to turn any bad day into a good one',
  'The time you went out of your way just to make me smile',
  'How you genuinely celebrate others\' wins like they\'re your own',
  'Every time you\'ve told me the truth even when it was hard to hear',
  'The way you love your favourite things with your whole heart',
  'All the dreams you\'ve shared with me — I believe in every one',
  'How safe it feels to be completely myself around you',
  'Every single laugh we\'ve shared — there have been thousands',
  'The fact that you exist and chose to be my friend 💫',
  'All the adventures still to come — I cannot wait for them with you ✈️',
];

const WISHES = [
  { icon: '🌟', text: 'May every dream you\'ve whispered to the stars come true this year' },
  { icon: '💖', text: 'May you always know how deeply and unconditionally you are loved' },
  { icon: '✈️', text: 'May you travel to every place your heart has been longing for' },
  { icon: '💪', text: 'May your confidence grow as beautifully as you do' },
  { icon: '🎓', text: 'May success find you in every form you\'ve imagined it' },
  { icon: '🌺', text: 'May you bloom into the fullest, most radiant version of yourself' },
  { icon: '🤝', text: 'May you always be surrounded by people who truly see you' },
  { icon: '😂', text: 'May every day hold at least one moment of pure, uncontrollable laughter' },
  { icon: '🌙', text: 'May your nights be peaceful and your mornings feel like hope' },
  { icon: '🦋', text: 'May you continue to transform beautifully with each passing year' },
  { icon: '💰', text: 'May abundance in all forms find its way to you effortlessly' },
  { icon: '🎵', text: 'May there always be music that matches exactly how you feel' },
  { icon: '🌈', text: 'May after every storm in your life come the most stunning rainbow' },
  { icon: '💌', text: 'May you receive the kind of love you so freely give to others' },
  { icon: '🧘', text: 'May you find peace, stillness, and joy in the everyday moments' },
  { icon: '🌸', text: 'May beauty surround you in every direction you look' },
  { icon: '🧠', text: 'May your brilliant mind take you to places beyond your imagination' },
  { icon: '🎯', text: 'May every goal you set feel achievable and every milestone celebrated' },
  { icon: '🏡', text: 'May you always have a place — and people — to call home' },
  { icon: '⭐', text: 'May the universe conspire endlessly in your favour, as it should' },
  { icon: '♾️', text: 'May your 22nd year be the beginning of the most magical chapter yet' },
  { icon: '💝', text: 'May you always find reasons to smile, even on the hardest days' },
];

/* ════════════════════════════════════════════
   HERO — TYPEWRITER
   ════════════════════════════════════════════ */
function initTypewriter() {
  const el = document.getElementById('typewriter-text');
  if (!el) return;

  const phrases = [
    'The one who makes every moment magical ✨',
    'The sunshine in everyone\'s life 🌟',
    'My favourite person in the whole world 💖',
    'Twenty-two years of absolute wonder 🎉',
  ];

  let phraseIdx = 0;
  let charIdx   = 0;
  let isDeleting = false;

  function type() {
    const current = phrases[phraseIdx];
    if (isDeleting) {
      el.textContent = current.slice(0, --charIdx);
    } else {
      el.textContent = current.slice(0, ++charIdx);
    }

    let delay = isDeleting ? 40 : 80;

    if (!isDeleting && charIdx === current.length) {
      delay = 2500;
      isDeleting = true;
    } else if (isDeleting && charIdx === 0) {
      isDeleting = false;
      phraseIdx  = (phraseIdx + 1) % phrases.length;
      delay = 400;
    }

    setTimeout(type, delay);
  }
  type();
}

/* ════════════════════════════════════════════
   HERO PHOTO BACKGROUND
   ════════════════════════════════════════════ */
function initHeroPhotoBg() {
  const bg = document.getElementById('hero-photo-bg');
  if (!bg) return;

  const heroPhotos = ['assets/21.jpg', 'assets/20.jpg', 'assets/8.jpg', 'assets/7.jpg', 'assets/photos/photo22.jpg'];
  let idx = 0;

  function setPhoto(i) {
    bg.style.backgroundImage = `url(${heroPhotos[i]})`;
  }
  setPhoto(0);
  setInterval(() => {
    idx = (idx + 1) % heroPhotos.length;
    setPhoto(idx);
  }, 6000);
}

/* ════════════════════════════════════════════
   TIMELINE
   ════════════════════════════════════════════ */
function initTimeline() {
  const container = document.getElementById('timeline-container');
  if (!container) return;

  TIMELINE_ITEMS.forEach(item => {
    const el = document.createElement('div');
    el.className = `timeline-item ${item.side}`;
    el.innerHTML = `
      <div class="timeline-dot"></div>
      <div class="timeline-card">
        <img src="${item.img}" alt="${item.title}" loading="lazy" />
        <div class="timeline-card-body">
          <p class="timeline-year">— ${item.year} —</p>
          <h3 class="timeline-title">${item.title}</h3>
          <p class="timeline-desc">${item.desc}</p>
        </div>
      </div>
    `;
    container.appendChild(el);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  document.querySelectorAll('.timeline-item').forEach(el => observer.observe(el));
}

/* ════════════════════════════════════════════
   LETTER SECTION
   ════════════════════════════════════════════ */
function initLetter() {
  const envelope    = document.getElementById('envelope');
  const letterPaper = document.getElementById('letter-paper');
  const letterBody  = document.getElementById('letter-body');

  const letterText = `
    <p>Happy 22nd Birthday to the person who has been one of the most beautiful parts of my life. ❤️</p>
    <br/>
    <p>You are more than just my best friend—you are someone who has always been there through my happiest moments and my toughest days. Your kindness, your laughter, your support, and the way you genuinely care about the people around you make you truly special.</p>
    <br/>
    <p>I may not always express it, but I'm incredibly grateful to have you in my life. Thank you for believing in me, listening to me when I needed someone, making me smile during difficult times, and creating countless memories that I'll always cherish.</p>
    <br/>
    <p>As you celebrate your <strong>22nd birthday</strong>, I wish you endless happiness, good health, success, peace, and the courage to chase every dream in your heart. May this new chapter of your life bring you beautiful opportunities, unforgettable adventures, and countless reasons to smile.</p>
    <br/>
    <p>I also want you to know something from the bottom of my heart: no matter where life takes us, no matter how busy we become, or even if someday our paths take us in different directions, I'll always be wishing the very best for you. Whether you're beside me or miles away, you'll always have someone who genuinely cares about your happiness.</p>
    <br/>
    <p>Whenever life becomes difficult, remember that you don't have to face everything alone. If you ever need someone to listen, someone to support you, someone to encourage you, or simply someone to remind you that everything will be okay, I'll always do my best to be there for you. Your happiness will always matter to me.</p>
    <br/>
    <p>Thank you for being such an amazing person and such a wonderful friend. Meeting you has been one of the greatest gifts life has given me, and I'm truly grateful for every memory we've shared together.</p>
    <br/>
    <p>Happy Birthday once again! 🎉🎂💖</p>
    <br/>
    <p>May your smile never fade, may your heart always be filled with peace, and may every dream you hold close become a beautiful reality. Keep shining, keep believing in yourself, and never stop being the incredible person you are.</p>
    <br/>
    <p>Here's to another year of laughter, growth, unforgettable memories, and endless happiness.</p>
    <br/>
    <p><strong>Happy 22nd Birthday! ❤️✨</strong></p>
  `;

  if (letterBody) letterBody.innerHTML = letterText;

  if (envelope) {
    envelope.addEventListener('click', () => {
      envelope.classList.toggle('open');
      if (envelope.classList.contains('open') && letterPaper) {
        setTimeout(() => letterPaper.classList.add('open'), 400);
      }
    });
  }
}

/* ════════════════════════════════════════════
   22 REASONS
   ════════════════════════════════════════════ */
function initReasons() {
  const grid = document.getElementById('reasons-grid');
  if (!grid) return;

  REASONS.forEach((r, i) => {
    const card = document.createElement('div');
    card.className = 'reason-card';
    card.innerHTML = `
      <span class="reason-number">#${String(i + 1).padStart(2, '0')}</span>
      <span class="reason-icon">${r.icon}</span>
      <p class="reason-text">${r.text}</p>
    `;
    grid.appendChild(card);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = (parseInt(entry.target.dataset.idx) % 4) * 100;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reason-card').forEach((el, i) => {
    el.dataset.idx = i;
    observer.observe(el);
  });
}

/* ════════════════════════════════════════════
   COMPLIMENT GENERATOR
   ════════════════════════════════════════════ */
function initComplimentGenerator() {
  const btn  = document.getElementById('generate-compliment');
  const text = document.getElementById('compliment-text');
  if (!btn || !text) return;

  let lastIdx = -1;

  btn.addEventListener('click', () => {
    let idx;
    do { idx = Math.floor(Math.random() * COMPLIMENTS.length); } while (idx === lastIdx);
    lastIdx = idx;

    text.style.opacity = '0';
    text.style.transform = 'translateY(10px)';
    setTimeout(() => {
      text.textContent = COMPLIMENTS[idx];
      text.style.transition = 'opacity 0.4s ease, transform 0.4s ease';
      text.style.opacity = '1';
      text.style.transform = 'translateY(0)';
    }, 300);

    // Sparkle burst
    const display = document.querySelector('.compliment-display');
    if (display) {
      for (let i = 0; i < 12; i++) {
        const spark = document.createElement('div');
        spark.className = 'sparkle-burst';
        spark.style.cssText = `
          left: ${Math.random() * 100}%;
          top: ${Math.random() * 100}%;
          animation-delay: ${i * 0.04}s;
          background: ${ ['#FFD700','#FF4F87','#C4B5FD'][i % 3] };
        `;
        display.appendChild(spark);
        setTimeout(() => spark.remove(), 800);
      }
    }
  });
}

/* ════════════════════════════════════════════
   GIFT BOX
   ════════════════════════════════════════════ */
function initGiftBox() {
  const wrapper = document.getElementById('gift-wrapper');
  const box     = document.getElementById('gift-box');
  const reveal  = document.getElementById('gift-reveal');

  if (!wrapper || !box) return;
  let opened = false;

  wrapper.addEventListener('click', () => {
    if (opened) return;
    opened = true;
    box.classList.add('open');
    setTimeout(() => {
      if (reveal) reveal.style.display = 'block';
      triggerConfetti();
    }, 800);
  });
}

function triggerConfetti() {
  const canvas = document.getElementById('confetti-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;

  const COLORS = ['#FF4F87','#C4B5FD','#FFD700','#F9A8D4','#60A5FA','#34D399'];
  const pieces = Array.from({ length: 160 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height - canvas.height,
    size: Math.random() * 10 + 5,
    color: COLORS[Math.floor(Math.random() * COLORS.length)],
    vx: (Math.random() - 0.5) * 4,
    vy: Math.random() * 4 + 2,
    rotation: Math.random() * 360,
    rotSpeed: (Math.random() - 0.5) * 8,
    shape: Math.random() > 0.5 ? 'rect' : 'circle',
  }));

  let frame = 0;
  const MAX_FRAMES = 200;

  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    pieces.forEach(p => {
      p.x += p.vx;
      p.y += p.vy;
      p.rotation += p.rotSpeed;
      p.vy += 0.05;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate((p.rotation * Math.PI) / 180);
      ctx.fillStyle = p.color;
      ctx.globalAlpha = 1 - frame / MAX_FRAMES;

      if (p.shape === 'rect') {
        ctx.fillRect(-p.size / 2, -p.size / 4, p.size, p.size / 2);
      } else {
        ctx.beginPath();
        ctx.arc(0, 0, p.size / 2, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    });

    frame++;
    if (frame < MAX_FRAMES) requestAnimationFrame(draw);
    else ctx.clearRect(0, 0, canvas.width, canvas.height);
  }
  draw();
}

/* ════════════════════════════════════════════
   BIRTHDAY CAKE
   ════════════════════════════════════════════ */
function initCake() {
  const candlesRow = document.getElementById('candles-row');
  const cakeScene  = document.getElementById('cake-scene');
  const hint       = document.getElementById('cake-hint');
  if (!candlesRow || !cakeScene) return;

  const NUM_CANDLES = 7;
  const COLORS = ['#FF4F87','#C4B5FD','#FFD700','#F9A8D4','#60A5FA','#34D399','#FB923C'];
  let state = 'unlit'; // 'unlit' | 'lit' | 'blown'

  // Create candles
  for (let i = 0; i < NUM_CANDLES; i++) {
    const candle = document.createElement('div');
    candle.className = 'candle';
    candle.innerHTML = `
      <div class="candle-flame"></div>
      <div class="candle-body" style="background: linear-gradient(180deg, ${COLORS[i]}, ${COLORS[(i+2)%7]});"></div>
    `;
    candlesRow.appendChild(candle);
  }

  cakeScene.addEventListener('click', () => {
    const candles = document.querySelectorAll('.candle');
    if (state === 'unlit') {
      state = 'lit';
      candles.forEach((c, i) => {
        setTimeout(() => c.classList.add('lit'), i * 150);
      });
      if (hint) hint.textContent = '🎂 Now click again to make a wish and blow!';
    } else if (state === 'lit') {
      state = 'blown';
      candles.forEach((c, i) => {
        setTimeout(() => c.classList.remove('lit'), i * 100);
      });
      if (hint) hint.textContent = '🌟 Wish made! May it come true! ✨';
      // Confetti burst
      setTimeout(triggerConfetti, 300);
      // Reset hint after a while
      setTimeout(() => {
        if (hint) hint.textContent = '🖱️ Click to light again!';
        state = 'unlit';
      }, 4000);
    }
  });
}

/* ════════════════════════════════════════════
   BALLOONS
   ════════════════════════════════════════════ */
function initBalloons() {
  const container = document.getElementById('balloons-container');
  const popup     = document.getElementById('balloon-popup');
  const msgEl     = document.getElementById('balloon-message');
  if (!container) return;

  const BALLOON_COLORS = [
    '#FF4F87','#C4B5FD','#FFD700','#F9A8D4','#60A5FA','#34D399',
    '#FB923C','#A78BFA','#F472B6','#38BDF8','#4ADE80','#FBBF24',
  ];

  BALLOON_MESSAGES.forEach((msg, i) => {
    const balloon = document.createElement('div');
    balloon.className = 'balloon';
    const color = BALLOON_COLORS[i % BALLOON_COLORS.length];
    balloon.style.cssText = `
      left: ${6 + (i % 6) * 15}%;
      top: ${10 + Math.floor(i / 6) * 45}%;
      background: ${color};
      color: ${color};
      animation-delay: ${Math.random() * -4}s;
      animation-duration: ${3 + Math.random() * 2}s;
    `;
    balloon.innerHTML = `<span style="color:#fff;font-size:1.3rem;">${['🎈','🎀','⭐','💖','✨','🎉'][i % 6]}</span>`;

    balloon.addEventListener('click', () => {
      balloon.classList.add('popped');
      if (msgEl) msgEl.textContent = msg;
      if (popup) popup.classList.add('active');

      // Pop particles
      for (let p = 0; p < 10; p++) {
        const particle = document.createElement('div');
        particle.style.cssText = `
          position:fixed;
          left:${balloon.getBoundingClientRect().left + 35}px;
          top:${balloon.getBoundingClientRect().top + 45}px;
          width:8px;height:8px;border-radius:50%;
          background:${color};
          pointer-events:none;z-index:9999;
          animation:sparkle 0.5s ${p*0.04}s ease-out forwards;
          transform: rotate(${p*36}deg) translateX(${20+Math.random()*30}px);
        `;
        document.body.appendChild(particle);
        setTimeout(() => particle.remove(), 700);
      }
    });

    container.appendChild(balloon);
  });
}

/* ════════════════════════════════════════════
   MEMORY JAR
   ════════════════════════════════════════════ */
function initMemoryJar() {
  const jar       = document.getElementById('memory-jar');
  const noteEl    = document.getElementById('jar-note');
  const noteText  = document.getElementById('jar-note-text');
  const remaining = document.getElementById('jar-remaining');
  if (!jar) return;

  const shuffled = [...MEMORY_JAR_NOTES].sort(() => Math.random() - 0.5);
  let idx = 0;

  jar.addEventListener('click', () => {
    if (idx >= shuffled.length) {
      // Reset
      idx = 0;
      shuffled.sort(() => Math.random() - 0.5);
    }

    noteEl?.classList.remove('show');
    setTimeout(() => {
      if (noteText) noteText.textContent = shuffled[idx];
      noteEl?.classList.add('show');
      if (remaining) remaining.textContent = shuffled.length - idx - 1;
      idx++;
    }, 200);

    // Jar bounce
    jar.style.transform = 'scale(1.15) rotate(-3deg)';
    setTimeout(() => jar.style.transform = '', 300);
  });
}

/* ════════════════════════════════════════════
   22 WISHES
   ════════════════════════════════════════════ */
function initWishes() {
  const grid = document.getElementById('wishes-grid');
  if (!grid) return;

  WISHES.forEach((w, i) => {
    const card = document.createElement('div');
    card.className = 'wish-card';
    card.innerHTML = `
      <div class="wish-number">${String(i + 1).padStart(2, '0')}</div>
      <span class="wish-icon">${w.icon}</span>
      <p class="wish-text">${w.text}</p>
    `;
    grid.appendChild(card);
  });

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const delay = (parseInt(entry.target.dataset.idx) % 4) * 100;
        setTimeout(() => entry.target.classList.add('visible'), delay);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.wish-card').forEach((el, i) => {
    el.dataset.idx = i;
    observer.observe(el);
  });
}

/* ════════════════════════════════════════════
   SMOOTH SCROLL (Lenis) — fixed speed
   ════════════════════════════════════════════ */
function initSmoothScroll() {
  if (typeof Lenis === 'undefined') return;
  const lenis = new Lenis({
    lerp: 0.1,
    smooth: true,
    smoothTouch: false,
  });

  window.__lenis = lenis; // expose so balloon intro can stop it

  function raf(time) {
    lenis.raf(time);
    requestAnimationFrame(raf);
  }
  requestAnimationFrame(raf);
}

/* ════════════════════════════════════════════
   SCROLL REVEAL (Intersection Observer fallback)
   ════════════════════════════════════════════ */
function initScrollReveal() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.15, rootMargin: '0px 0px -60px 0px' });

  document.querySelectorAll('.reveal-fade, .reveal-up').forEach(el => observer.observe(el));
}

/* ════════════════════════════════════════════
   FINAL SECTION — PHOTO
   ════════════════════════════════════════════ */
function initFinalSection() {
  const img = document.getElementById('final-photo');
  if (img) img.src = 'assets/photos/photo29.jpg';
}

/* ════════════════════════════════════════════
   22 BALLOON INTRO SEQUENCE
   ════════════════════════════════════════════ */
const BALLOON_INTRO_PHOTOS = [
  { src: 'assets/1.jpg',   caption: '✨ Memory #1 — Always & Forever' },
  { src: 'assets/2.jpg',   caption: '💖 Memory #2 — Pure Joy' },
  { src: 'assets/3.jpg',   caption: '🌟 Memory #3 — You Light Up Everything' },
  { src: 'assets/4.jpg',   caption: '🌸 Memory #4 — Heart So Full' },
  { src: 'assets/5.jpg',   caption: '✨ Memory #5 — Golden Moments' },
  { src: 'assets/6.jpg',   caption: '🌺 Memory #6 — In Full Bloom' },
  { src: 'assets/7.jpg',   caption: '⭐ Memory #7 — Unforgettable' },
  { src: 'assets/8.jpg',   caption: '💫 Memory #8 — Soul So Beautiful' },
  { src: 'assets/9.jpg',   caption: '🌙 Memory #9 — Night to Remember' },
  { src: 'assets/10.jpg',  caption: '🌸 Memory #10 — Blossoming Beautifully' },
  { src: 'assets/11.jpg',  caption: '🦋 Memory #11 — Free Spirit' },
  { src: 'assets/12.jpg',  caption: '💝 Memory #12 — Irreplaceable' },
  { src: 'assets/13.jpg',  caption: '🎵 Memory #13 — Dancing Through Life' },
  { src: 'assets/14.jpg',  caption: '🌸 Memory #14 — Pure Joy' },
  { src: 'assets/15.jpg',  caption: '✨ Memory #15 — Pure Happiness' },
  { src: 'assets/16.jpg',  caption: '🌟 Memory #16 — Bright Like a Star' },
  { src: 'assets/17.jpg',  caption: '🌈 Memory #17 — Full of Color' },
  { src: 'assets/18.webp', caption: '💝 Memory #18 — Endless Love' },
  { src: 'assets/19.jpg',  caption: '🌺 Memory #19 — Absolutely Stunning' },
  { src: 'assets/20.jpg',  caption: '🎉 Memory #20 — Every Day an Adventure' },
  { src: 'assets/21.jpg',  caption: '🌟 Memory #21 — The One Who Makes Life Magic ♡' },
  { src: 'assets/photos/photo22.jpg',  caption: '✨ Memory #22 — Cheers to 22 Years!' },
];

const BI_BALLOON_COLORS = [
  '#FF4F87','#C4B5FD','#FFD700','#F9A8D4','#60A5FA',
  '#34D399','#FB923C','#A78BFA','#F472B6','#38BDF8',
  '#4ADE80','#FBBF24','#E879F9','#67E8F9','#FCA5A5',
  '#86EFAC','#FDE68A','#C4B5FD','#FF4F87','#60A5FA','#FFD700','#F472B6'
];

let biCurrentIdx = 0;
let biStarAnimId = null;

function initBalloonIntro() {
  const intro = document.getElementById('balloon-intro');
  if (!intro) return;
  intro.classList.remove('hidden');
  intro.classList.add('animate-in');
  biCurrentIdx = 0;

  // Stars background
  biInitStars();

  // Decorative balloon release
  biCreateDecorativeBalloons();

  // Delay showing first balloon
  setTimeout(() => {
    biShowBalloon(0);
  }, 1800);

  // Next button
  const nextBtn = document.getElementById('bi-next-btn');
  nextBtn?.addEventListener('click', biHandleNext);
}

function biCreateDecorativeBalloons() {
  const container = document.getElementById('balloon-release-container');
  if (!container) return;
  const colors = ['#FF4F87', '#C4B5FD', '#F9A8D4', '#FFD700', '#FF8A65', '#81D4FA'];
  
  for (let i = 0; i < 25; i++) {
    const b = document.createElement('div');
    b.className = 'deco-balloon';
    
    const left = Math.random() * 100;
    const color = colors[Math.floor(Math.random() * colors.length)];
    const dur = 2 + Math.random() * 1.5;
    const delay = Math.random() * 0.8;
    
    b.style.left = `${left}%`;
    b.style.color = color;
    b.style.animationDuration = `${dur}s`;
    b.style.animationDelay = `${delay}s`;
    
    b.innerHTML = `
      <div class="deco-balloon-body" style="background: ${color};">
        <div class="deco-balloon-shine"></div>
        <div class="deco-balloon-knot" style="background: ${color};"></div>
      </div>
      <div class="deco-balloon-string"></div>
    `;
    
    container.appendChild(b);
    
    // Cleanup
    setTimeout(() => {
      if (container.contains(b)) {
        b.remove();
      }
    }, (dur + delay) * 1000 + 100);
  }
}

function biInitStars() {
  const canvas = document.getElementById('bi-stars-canvas');
  if (!canvas) return;
  const ctx = canvas.getContext('2d');
  canvas.width  = window.innerWidth;
  canvas.height = window.innerHeight;
  window.addEventListener('resize', () => {
    canvas.width  = window.innerWidth;
    canvas.height = window.innerHeight;
  });
  const stars = Array.from({ length: 180 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.4 + 0.3,
    a: Math.random() * Math.PI * 2,
    speed: Math.random() * 0.01 + 0.004,
  }));
  function draw() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    stars.forEach(s => {
      s.a += s.speed;
      const alpha = 0.25 + Math.abs(Math.sin(s.a)) * 0.65;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(255,255,255,${alpha})`;
      ctx.fill();
    });
    biStarAnimId = requestAnimationFrame(draw);
  }
  draw();
}

function biShowBalloon(idx) {
  const scene = document.getElementById('bi-scene');
  const counter = document.getElementById('bi-counter');
  const progressFill = document.getElementById('bi-progress-fill');
  const photoOverlay = document.getElementById('bi-photo-overlay');
  if (!scene) return;

  // Hide photo overlay
  if (photoOverlay) {
    photoOverlay.classList.remove('show');
    // Preload next image after fade-out to prevent flashing the old image
    setTimeout(() => {
      const img = document.getElementById('bi-photo-img');
      if (img && BALLOON_INTRO_PHOTOS[idx]) {
        img.src = BALLOON_INTRO_PHOTOS[idx].src;
      }
    }, 400);
  }

  // Update counter & progress
  if (counter) counter.textContent = `${idx + 1} / 22`;
  if (progressFill) progressFill.style.width = `${(idx / 22) * 100}%`;

  // Clear scene with a quick fade
  scene.style.opacity = '0';
  scene.style.transition = 'opacity 0.3s ease';

  setTimeout(() => {
    scene.innerHTML = '';
    const color = BI_BALLOON_COLORS[idx];

    const balloon = document.createElement('div');
    balloon.className = 'bi-balloon';
    balloon.id = 'bi-current-balloon';
    balloon.innerHTML = `
      <div class="bi-balloon-body" style="background: ${color}; color: ${color};">
        <div class="bi-balloon-shine"></div>
        <span class="bi-balloon-number">${idx + 1}</span>
        <div class="bi-balloon-knot" style="background: ${color};"></div>
      </div>
      <div class="bi-balloon-string"></div>
    `;

    balloon.addEventListener('click', () => biPopBalloon(balloon, idx, color));
    scene.appendChild(balloon);

    scene.style.opacity = '1';
  }, 320);
}

function biPopBalloon(balloon, idx, color) {
  balloon.removeEventListener('click', () => {});
  balloon.style.pointerEvents = 'none';

  // Pop particles
  const scene = document.getElementById('bi-scene');
  const rect = balloon.getBoundingClientRect();
  const sceneRect = scene.getBoundingClientRect();
  const cx = rect.left - sceneRect.left + rect.width / 2;
  const cy = rect.top  - sceneRect.top  + rect.height / 2;

  for (let i = 0; i < 16; i++) {
    const p = document.createElement('div');
    p.className = 'bi-pop-particle';
    const angle = (Math.PI * 2 * i) / 16;
    const dist  = 60 + Math.random() * 70;
    const tx = Math.cos(angle) * dist;
    const ty = Math.sin(angle) * dist;
    p.style.cssText = `
      left: ${cx}px; top: ${cy}px;
      background: ${[color, '#FFD700', '#ffffff'][i % 3]};
      --tx: ${tx}px; --ty: ${ty}px;
      width: ${6 + Math.random() * 8}px;
      height: ${6 + Math.random() * 8}px;
      transform: translate(-50%,-50%);
    `;
    scene.appendChild(p);
    setTimeout(() => p.remove(), 800);
  }

  // Pop animation
  balloon.classList.add('popping');

  // Show photo after pop
  setTimeout(() => biRevealPhoto(idx), 380);
}

function biRevealPhoto(idx) {
  const overlay  = document.getElementById('bi-photo-overlay');
  const img      = document.getElementById('bi-photo-img');
  const caption  = document.getElementById('bi-photo-caption');
  const nextLabel= document.getElementById('bi-next-label');
  if (!overlay || !img) return;

  const data = BALLOON_INTRO_PHOTOS[idx];
  img.src = data.src;
  if (caption) caption.textContent = data.caption;
  if (nextLabel) {
    nextLabel.textContent = idx < 21 ? `Next Balloon 🎈` : '🎉 Celebrate!';
  }

  // Re-animate photo card
  const card = document.getElementById('bi-photo-card');
  if (card) {
    card.style.animation = 'none';
    void card.offsetWidth; // reflow
    card.style.animation = 'scaleIn 0.5s cubic-bezier(0.34,1.56,0.64,1) both';
  }

  overlay.classList.add('show');

  // Confetti burst
  biSpawnConfetti();
}

function biHandleNext() {
  biCurrentIdx++;
  if (biCurrentIdx >= 22) {
    biShowCelebration();
  } else {
    biShowBalloon(biCurrentIdx);
  }
}

function biSpawnConfetti() {
  const container = document.getElementById('bi-confetti');
  if (!container) return;
  const COLORS = ['#FF4F87','#C4B5FD','#FFD700','#F9A8D4','#60A5FA','#34D399'];
  for (let i = 0; i < 40; i++) {
    const p = document.createElement('div');
    const color = COLORS[i % COLORS.length];
    p.style.cssText = `
      position: absolute;
      width: ${6 + Math.random() * 8}px;
      height: ${6 + Math.random() * 6}px;
      background: ${color};
      border-radius: ${Math.random() > 0.5 ? '50%' : '2px'};
      left: ${Math.random() * 100}%;
      top: -10px;
      animation: confettiFall ${1.5 + Math.random() * 1.5}s ${Math.random() * 0.5}s ease-out forwards;
      transform: rotate(${Math.random() * 360}deg);
    `;
    container.appendChild(p);
    setTimeout(() => p.remove(), 3000);
  }
}

function biShowCelebration() {
  const intro = document.getElementById('balloon-intro');
  if (!intro) return;

  // Final confetti burst
  for (let i = 0; i < 3; i++) setTimeout(biSpawnConfetti, i * 400);

  // Progress to 100%
  const fill = document.getElementById('bi-progress-fill');
  if (fill) fill.style.width = '100%';

  // Show celebration screen
  const cel = document.createElement('div');
  cel.className = 'bi-celebration';
  cel.innerHTML = `
    <h1>🎉 Happy 22nd Birthday! 🎂</h1>
    <p>You popped all 22 balloons and relived 22 beautiful memories.<br/>Now step into your magical surprise, Sneha! 🌟</p>
    <button class="bi-enter-btn" id="bi-enter-main">Enter Your Surprise ✨</button>
  `;
  intro.appendChild(cel);

  document.getElementById('bi-enter-main')?.addEventListener('click', biEnterMain);
}

function biEnterMain() {
  const intro = document.getElementById('balloon-intro');
  if (!intro) return;

  // Stop star animation
  if (biStarAnimId) cancelAnimationFrame(biStarAnimId);

  intro.style.transition = 'opacity 0.9s ease';
  intro.style.opacity = '0';
  setTimeout(() => {
    intro.classList.add('hidden');
    intro.style.opacity = '';
    // Show hero section
    window.scrollTo({ top: 0, behavior: 'instant' });
    showMusicPlayer();
    startAmbientEffects();
  }, 900);
}

// Keyframe for confetti fall (injected once)
(function injectConfettiKeyframe() {
  if (document.getElementById('bi-confetti-style')) return;
  const style = document.createElement('style');
  style.id = 'bi-confetti-style';
  style.textContent = `
    @keyframes confettiFall {
      0%   { transform: translateY(0) rotate(0deg); opacity: 1; }
      100% { transform: translateY(110vh) rotate(${Math.random() * 720}deg); opacity: 0; }
    }
  `;
  document.head.appendChild(style);
})();

/* ════════════════════════════════════════════
   DASHBOARD NAVIGATION
   ════════════════════════════════════════════ */
function initDashboard() {
  const dashboard = document.getElementById('dashboard');
  const hero = document.getElementById('hero');
  const backBtn = document.getElementById('btn-back-dashboard');
  const cards = document.querySelectorAll('.dashboard-card');

  if (typeof VanillaTilt !== 'undefined') {
    VanillaTilt.init(cards, {
      max: 12,
      speed: 400,
      glare: true,
      "max-glare": 0.25,
      scale: 1.05
    });
  }

  // Mark all surprise sections
  const surpriseIds = ['gallery', 'timeline', 'scrapbook', 'letter-section', 'reasons', 'compliments', 'gift-section', 'cake-section', 'balloons-section', 'memory-jar-section', 'fireworks-section', 'constellation-section', 'scratch-section', 'wishes-section', 'final-section'];
  surpriseIds.forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.add('surprise-view'); // Hidden by CSS by default
  });

  if (!dashboard || !backBtn) return;

  let currentSurprise = null;
  const transitionEl = document.getElementById('page-transition');

  cards.forEach(card => {
    card.addEventListener('click', () => {
      const targetId = card.getAttribute('data-target');
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      // 1. Trigger transition IN
      if (transitionEl) {
        transitionEl.classList.remove('finish');
        transitionEl.classList.add('active');
      }

      // Wait for transition to cover screen (600ms)
      setTimeout(() => {
        // Hide dashboard & hero
        dashboard.style.display = 'none';
        if (hero) hero.style.display = 'none';

        // Show surprise
        targetEl.classList.add('active-surprise');
        currentSurprise = targetEl;

        // Show back button
        backBtn.classList.remove('hidden');

        // Scroll to top
        window.scrollTo({ top: 0, behavior: 'instant' });
        
        // Refresh ScrollTrigger
        if (typeof ScrollTrigger !== 'undefined') {
          ScrollTrigger.refresh();
        }

        // 2. Trigger transition OUT
        if (transitionEl) {
          transitionEl.classList.remove('active');
          transitionEl.classList.add('finish');
          
          setTimeout(() => {
            transitionEl.classList.remove('finish');
          }, 600);
        }
      }, 600);
    });
  });

  backBtn.addEventListener('click', () => {
    // 1. Trigger transition IN
    if (transitionEl) {
      transitionEl.classList.remove('finish');
      transitionEl.classList.add('active');
    }

    // Wait for transition to cover screen
    setTimeout(() => {
      if (currentSurprise) {
        currentSurprise.classList.remove('active-surprise');
        currentSurprise = null;
      }
      backBtn.classList.add('hidden');

      // Show dashboard & hero
      dashboard.style.display = '';
      if (hero) hero.style.display = '';

      // Scroll to dashboard
      const dashboardTop = dashboard.getBoundingClientRect().top + window.scrollY - 50;
      window.scrollTo({ top: dashboardTop, behavior: 'instant' });

      if (typeof ScrollTrigger !== 'undefined') {
        ScrollTrigger.refresh();
      }

      // 2. Trigger transition OUT
      if (transitionEl) {
        transitionEl.classList.remove('active');
        transitionEl.classList.add('finish');
        
        setTimeout(() => {
          transitionEl.classList.remove('finish');
        }, 600);
      }
    }, 600);
  });
}

function initGlobalEffects() {
  // Global Click Ripples
  document.addEventListener('click', (e) => {
    const ripple = document.createElement('div');
    ripple.className = 'click-ripple';
    ripple.style.left = e.clientX + 'px';
    ripple.style.top = e.clientY + 'px';
    document.body.appendChild(ripple);
    
    setTimeout(() => {
      ripple.remove();
    }, 600);
  });

  // Ambient Particles
  setInterval(() => {
    // Only create particles if dashboard is visible to save performance
    const dashboard = document.getElementById('dashboard-grid');
    if (dashboard && dashboard.style.display !== 'none') {
      const particle = document.createElement('div');
      particle.className = 'ambient-particle';
      const size = Math.random() * 8 + 4;
      particle.style.width = size + 'px';
      particle.style.height = size + 'px';
      particle.style.left = Math.random() * 100 + 'vw';
      
      const duration = Math.random() * 15 + 10;
      particle.style.animationDuration = duration + 's';
      
      document.body.appendChild(particle);
      
      setTimeout(() => {
        particle.remove();
      }, duration * 1000);
    }
  }, 800);
}

/* ════════════════════════════════════════════
   BOOTSTRAP
   ════════════════════════════════════════════ */
document.addEventListener('DOMContentLoaded', () => {
  // Always-on
  initScrollProgress();
  initCursorEffects();
  initSmoothScroll();
  initScrollReveal();
  initGlobalEffects();

  // Loading
  initLoadingScreen();

  // Canvas effects
  initHeroCanvas();
  initFireworks();
  initConstellation();
  initFinalStars();
  initFloatingHearts();

  // Music
  initMusicPlayer();

  // Dashboard routing
  initDashboard();

  // Gallery & scrapbook
  initGallery();
  initLightbox();
  initScrapbook();

  // Content sections
  initTypewriter();
  initHeroPhotoBg();
  initTimeline();
  initLetter();
  initReasons();
  initComplimentGenerator();
  initGiftBox();
  initCake();
  initBalloons();
  initMemoryJar();
  initWishes();
  initFinalSection();
});
