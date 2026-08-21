import React, { useEffect, useRef } from 'react';

const FRAME_COUNT = 300;
const LERP = 0.14;
const MAX_DPR = 1.75;
const PRELOAD_CONCURRENCY = 8;

function frameUrl(index: number): string {
  const padded = String(index + 1).padStart(3, '0');
  return encodeURI(`/Plane window/ezgif-frame-${padded}.jpg`);
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

export interface ScrollBackgroundProps {
  sceneId?: string;
}

export const ScrollBackground: React.FC<ScrollBackgroundProps> = ({
  sceneId = 'plane-scroll-scene',
}) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(Array(FRAME_COUNT).fill(null));
  const progressRef = useRef(0);
  const targetRef = useRef(0);
  const lastFrameRef = useRef(-1);
  const rafRef = useRef(0);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d', { alpha: false });
    if (!ctx) return;

    const images = imagesRef.current;
    let cancelled = false;

    const drawCover = (img: HTMLImageElement) => {
      const w = canvas.width;
      const h = canvas.height;
      if (!w || !h || !img.naturalWidth) return;

      const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight);
      const sw = img.naturalWidth * scale;
      const sh = img.naturalHeight * scale;
      const sx = (w - sw) / 2;
      const sy = (h - sh) / 2;

      ctx.drawImage(img, sx, sy, sw, sh);
    };

    const closestLoaded = (index: number): HTMLImageElement | null => {
      const exact = images[index];
      if (exact?.complete && exact.naturalWidth > 0) return exact;

      for (let offset = 1; offset < FRAME_COUNT; offset += 1) {
        const prev = images[index - offset];
        if (prev?.complete && prev.naturalWidth > 0) return prev;
        const next = images[index + offset];
        if (next?.complete && next.naturalWidth > 0) return next;
      }
      return null;
    };

    const renderIndex = (index: number, force = false) => {
      if (!force && index === lastFrameRef.current) return;
      const img = closestLoaded(index);
      if (!img) return;
      drawCover(img);
      lastFrameRef.current = index;
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR);
      canvas.width = Math.round(window.innerWidth * dpr);
      canvas.height = Math.round(window.innerHeight * dpr);
      lastFrameRef.current = -1;
      const frame = Math.round(progressRef.current * (FRAME_COUNT - 1));
      renderIndex(frame, true);
    };

    const readScrollProgress = () => {
      const scene = document.getElementById(sceneId);
      if (!scene) {
        const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
        targetRef.current = maxScroll > 0 ? clamp(window.scrollY / maxScroll, 0, 1) : 0;
        return;
      }

      const rect = scene.getBoundingClientRect();
      const range = Math.max(1, scene.offsetHeight - window.innerHeight);
      targetRef.current = clamp(-rect.top / range, 0, 1);
    };

    const tick = () => {
      if (cancelled) return;
      const diff = targetRef.current - progressRef.current;
      if (Math.abs(diff) > 0.0004) {
        progressRef.current += diff * LERP;
      } else {
        progressRef.current = targetRef.current;
      }

      const frame = Math.round(progressRef.current * (FRAME_COUNT - 1));
      renderIndex(clamp(frame, 0, FRAME_COUNT - 1));
      rafRef.current = requestAnimationFrame(tick);
    };

    const loadImage = (index: number) =>
      new Promise<void>((resolve) => {
        const img = new Image();
        img.decoding = 'async';
        img.onload = () => {
          images[index] = img;
          if (index === 0 || lastFrameRef.current < 0) {
            renderIndex(0, true);
          }
          resolve();
        };
        img.onerror = () => resolve();
        img.src = frameUrl(index);
      });

    const preload = async () => {
      await loadImage(0);
      if (cancelled) return;

      let cursor = 1;
      const workers = Array.from({ length: PRELOAD_CONCURRENCY }, async () => {
        while (!cancelled) {
          const index = cursor;
          cursor += 1;
          if (index >= FRAME_COUNT) return;
          await loadImage(index);
        }
      });
      await Promise.all(workers);
    };

    resize();
    readScrollProgress();
    void preload();
    rafRef.current = requestAnimationFrame(tick);

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', readScrollProgress, { passive: true });

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafRef.current);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', readScrollProgress);
    };
  }, [sceneId]);

  return (
    <canvas
      id="animation-canvas"
      ref={canvasRef}
      className="fixed inset-0 z-0 h-[100dvh] w-screen pointer-events-none"
      aria-hidden="true"
    />
  );
};
