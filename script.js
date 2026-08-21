const canvas = document.getElementById('animation-canvas');
const ctx = canvas.getContext('2d');

const FRAME_COUNT = 300;
const images = [];
let loadedCount = 0;
let lastRenderedIndex = -1;

let currentProgress = 0;
let targetProgress = 0;
const LERP_FACTOR = 0.08;

// Format frame index: 1 -> "001", 300 -> "300"
function getFramePath(index) {
  const paddedIndex = String(index).padStart(3, '0');
  return `Plane window/ezgif-frame-${paddedIndex}.jpg`;
}

// Adjust canvas resolution for high-DPI displays
function resizeCanvas() {
  const dpr = window.devicePixelRatio || 1;
  canvas.width = window.innerWidth * dpr;
  canvas.height = window.innerHeight * dpr;
  
  // Re-render current frame on resize
  if (lastRenderedIndex >= 0 && images[lastRenderedIndex] && images[lastRenderedIndex].complete) {
    renderFrame(lastRenderedIndex);
  }
}

// Render image with cover scaling to fill canvas
function renderFrame(index) {
  const img = images[index];
  if (!img || !img.complete || img.naturalWidth === 0) {
    // If the exact frame isn't ready, find closest loaded frame
    for (let offset = 1; offset < FRAME_COUNT; offset++) {
      const prev = images[index - offset];
      if (prev && prev.complete && prev.naturalWidth > 0) {
        drawImageCover(prev);
        lastRenderedIndex = index - offset;
        return;
      }
      const next = images[index + offset];
      if (next && next.complete && next.naturalWidth > 0) {
        drawImageCover(next);
        lastRenderedIndex = index + offset;
        return;
      }
    }
    return;
  }

  drawImageCover(img);
  lastRenderedIndex = index;
}

function drawImageCover(img) {
  const w = canvas.width;
  const h = canvas.height;
  const imgW = img.naturalWidth;
  const imgH = img.naturalHeight;

  const scale = Math.max(w / imgW, h / imgH);
  const sw = imgW * scale;
  const sh = imgH * scale;
  const sx = (w - sw) / 2;
  const sy = (h - sh) / 2;

  ctx.clearRect(0, 0, w, h);
  ctx.drawImage(img, sx, sy, sw, sh);
}

// Preload all frames
function preloadImages() {
  for (let i = 1; i <= FRAME_COUNT; i++) {
    const img = new Image();
    img.src = getFramePath(i);
    img.onload = () => {
      loadedCount++;
      if (i === 1 && lastRenderedIndex === -1) {
        renderFrame(0);
      }
    };
    images.push(img);
  }
}

// Update scroll target progress
function onScroll() {
  const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
  if (maxScroll > 0) {
    targetProgress = Math.min(1, Math.max(0, window.scrollY / maxScroll));
  } else {
    targetProgress = 0;
  }
}

// Smooth animation loop using LERP
function animationLoop() {
  const diff = targetProgress - currentProgress;
  
  if (Math.abs(diff) > 0.00001) {
    currentProgress += diff * LERP_FACTOR;
  } else {
    currentProgress = targetProgress;
  }

  const frameIndex = Math.min(
    FRAME_COUNT - 1,
    Math.max(0, Math.floor(currentProgress * (FRAME_COUNT - 1)))
  );

  if (frameIndex !== lastRenderedIndex) {
    renderFrame(frameIndex);
  }

  requestAnimationFrame(animationLoop);
}

// Event Listeners
window.addEventListener('resize', resizeCanvas);
window.addEventListener('scroll', onScroll, { passive: true });

// Initialize
resizeCanvas();
preloadImages();
onScroll();
requestAnimationFrame(animationLoop);
