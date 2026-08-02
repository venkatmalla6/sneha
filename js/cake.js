document.addEventListener('DOMContentLoaded', () => {
  const cakeWrapper = document.getElementById('cake-wrapper');
  const candlesRow = document.getElementById('candles-row');
  const cakeHint = document.getElementById('cake-hint');
  const cakeScene = document.getElementById('cake-scene');

  if (!cakeWrapper || !candlesRow) return;

  // Add 3 candles
  for (let i = 0; i < 3; i++) {
    const candle = document.createElement('div');
    candle.className = 'candle';
    candle.innerHTML = '<div class="candle-flame"></div>';
    candlesRow.appendChild(candle);
  }

  let state = 0; // 0: unlit, 1: lit, 2: blown out
  let clicksToBlow = 3;

  function createConfetti() {
    const colors = ['#FF4F87', '#C4B5FD', '#F9A8D4', '#FFD700', '#81D4FA'];
    for (let i = 0; i < 50; i++) {
      const conf = document.createElement('div');
      conf.style.position = 'fixed';
      conf.style.width = '10px';
      conf.style.height = '10px';
      conf.style.backgroundColor = colors[Math.floor(Math.random() * colors.length)];
      conf.style.top = '-10px';
      conf.style.left = Math.random() * 100 + 'vw';
      conf.style.opacity = Math.random() + 0.5;
      conf.style.transform = `rotate(${Math.random() * 360}deg)`;
      conf.style.zIndex = '9999';
      conf.style.pointerEvents = 'none';
      
      document.body.appendChild(conf);
      
      const duration = 2 + Math.random() * 3;
      
      conf.animate([
        { transform: `translate3d(0, 0, 0) rotate(0deg)`, opacity: 1 },
        { transform: `translate3d(${Math.random()*200 - 100}px, 100vh, 0) rotate(${Math.random()*720}deg)`, opacity: 0 }
      ], {
        duration: duration * 1000,
        easing: 'cubic-bezier(.37,0,.63,1)',
        fill: 'forwards'
      });
      
      setTimeout(() => {
        conf.remove();
      }, duration * 1000);
    }
  }

  cakeWrapper.addEventListener('click', () => {
    const flames = document.querySelectorAll('.candle-flame');
    
    if (state === 0) {
      // Light candles
      flames.forEach((f, i) => {
        setTimeout(() => f.classList.add('lit'), i * 150);
      });
      cakeHint.textContent = '🖱️ Tap rapidly to blow them out!';
      state = 1;
    } else if (state === 1) {
      clicksToBlow--;
      
      if (clicksToBlow <= 0) {
        // Blow out
        flames.forEach(f => f.classList.remove('lit'));
        cakeHint.textContent = '🎉 Happy 21st Birthday! 🎉';
        state = 2;
        
        // Trigger confetti and dark mode
        cakeScene.classList.add('dark-mode');
        createConfetti();
        
        // Maybe trigger decorative balloons too
        if (typeof biCreateDecorativeBalloons === 'function') {
          biCreateDecorativeBalloons();
        }
      } else {
        // Dim the flames slightly on each tap
        flames.forEach(f => {
          f.style.opacity = (clicksToBlow / 3).toString();
        });
      }
    }
  });
});
