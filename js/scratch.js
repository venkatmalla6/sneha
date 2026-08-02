document.addEventListener('DOMContentLoaded', () => {
  const canvas = document.getElementById('scratch-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  let isDrawing = false;
  let scratched = false;

  // Resize canvas to match container
  function resizeCanvas() {
    const rect = canvas.parentElement.getBoundingClientRect();
    if(rect.width === 0) return; // Hidden
    
    canvas.width = rect.width;
    canvas.height = rect.height;
    
    if (!scratched) {
      fillCanvas();
    } else {
      // Re-apply destination-out if resized during scratching
      ctx.globalCompositeOperation = 'destination-out';
    }
  }

  function fillCanvas() {
    ctx.globalCompositeOperation = 'source-over';
    ctx.fillStyle = '#C0C0C0'; // Silver foil color
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Add some noise/texture to look like foil
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;
    for (let i = 0; i < data.length; i += 4) {
      const val = 170 + Math.random() * 50;
      data[i] = val;
      data[i+1] = val;
      data[i+2] = val;
      data[i+3] = 255;
    }
    ctx.putImageData(imgData, 0, 0);

    // Draw text
    ctx.font = 'bold 30px sans-serif';
    ctx.fillStyle = '#888';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText('SCRATCH HERE', canvas.width / 2, canvas.height / 2);
    
    // Setup composite operation to erase
    ctx.globalCompositeOperation = 'destination-out';
  }

  // Initial setup
  setTimeout(resizeCanvas, 100);
  window.addEventListener('resize', resizeCanvas);

  // If section becomes active, resize to ensure dimensions are correct
  const observer = new MutationObserver((mutations) => {
    mutations.forEach((mutation) => {
      if (mutation.target.classList.contains('active-surprise')) {
        resizeCanvas();
      }
    });
  });
  
  const section = document.getElementById('scratch-section');
  if (section) {
    observer.observe(section, { attributes: true, attributeFilter: ['class'] });
  }

  function getMousePos(e) {
    const rect = canvas.getBoundingClientRect();
    let clientX = e.clientX;
    let clientY = e.clientY;
    
    if (e.touches && e.touches.length > 0) {
      clientX = e.touches[0].clientX;
      clientY = e.touches[0].clientY;
    }
    
    return {
      x: clientX - rect.left,
      y: clientY - rect.top
    };
  }

  function startDrawing(e) {
    isDrawing = true;
    scratched = true;
    const pos = getMousePos(e);
    scratch(pos.x, pos.y);
  }

  function stopDrawing() {
    isDrawing = false;
    checkScratchCompletion();
  }

  function draw(e) {
    if (!isDrawing) return;
    if (e.cancelable) e.preventDefault(); // Prevent scrolling on touch
    const pos = getMousePos(e);
    scratch(pos.x, pos.y);
  }

  function scratch(x, y) {
    ctx.beginPath();
    ctx.arc(x, y, 35, 0, Math.PI * 2);
    ctx.fill();
  }

  function checkScratchCompletion() {
    if(!scratched) return;
    const imgData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imgData.data;
    let cleared = 0;
    
    // Check alpha channel (every 4th value)
    for (let i = 3; i < data.length; i += 4) {
      if (data[i] === 0) cleared++;
    }
    
    const clearedPercentage = cleared / (canvas.width * canvas.height);
    
    // Reveal if more than 45% scratched
    if (clearedPercentage > 0.45) {
      canvas.style.transition = 'opacity 0.6s ease';
      canvas.style.opacity = '0';
      setTimeout(() => {
        canvas.style.pointerEvents = 'none';
      }, 600);
    }
  }

  canvas.addEventListener('mousedown', startDrawing);
  canvas.addEventListener('mousemove', draw);
  canvas.addEventListener('mouseup', stopDrawing);
  canvas.addEventListener('mouseleave', stopDrawing);

  canvas.addEventListener('touchstart', startDrawing, { passive: false });
  canvas.addEventListener('touchmove', draw, { passive: false });
  canvas.addEventListener('touchend', stopDrawing);
});
