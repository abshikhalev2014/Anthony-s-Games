import { useEffect, useRef } from 'react';

interface Flake {
  x: number;
  y: number;
  radius: number;
  speedY: number;
  driftPhase: number;
  driftSpeed: number;
  driftAmp: number;
  opacity: number;
  tint: string;
}

const FLAKE_TINTS = ['#ffffff', '#e0f2fe', '#bae6fd', '#cbd5e1'];

export function SnowfallOverlay() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const targetCount = Math.min(110, Math.max(45, Math.floor((width * height) / 16000)));
    const flakes: Flake[] = Array.from({ length: targetCount }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      radius: 1.8 + Math.random() * 3.2,
      speedY: 0.65 + Math.random() * 1.45,
      driftPhase: Math.random() * Math.PI * 2,
      driftSpeed: 0.01 + Math.random() * 0.02,
      driftAmp: 0.35 + Math.random() * 0.75,
      opacity: 0.55 + Math.random() * 0.4,
      tint: FLAKE_TINTS[Math.floor(Math.random() * FLAKE_TINTS.length)],
    }));

    let rafId = 0;

    function handleResize() {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    }

    function drawFrame() {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      for (const flake of flakes) {
        if (!reducedMotion) {
          flake.y += flake.speedY;
          flake.driftPhase += flake.driftSpeed;
          flake.x += Math.sin(flake.driftPhase) * flake.driftAmp;

          if (flake.y > height + flake.radius * 2) {
            flake.y = -flake.radius * 2;
            flake.x = Math.random() * width;
          }
          if (flake.x > width + flake.radius * 2) {
            flake.x = -flake.radius * 2;
          } else if (flake.x < -flake.radius * 2) {
            flake.x = width + flake.radius * 2;
          }
        }

        ctx.save();
        ctx.globalAlpha = flake.opacity;
        ctx.fillStyle = flake.tint;
        ctx.shadowColor = 'rgba(15, 36, 23, 0.22)';
        ctx.shadowBlur = 3;
        ctx.beginPath();
        ctx.arc(flake.x, flake.y, flake.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      if (!reducedMotion) {
        rafId = window.requestAnimationFrame(drawFrame);
      }
    }

    window.addEventListener('resize', handleResize);
    drawFrame();

    return () => {
      window.removeEventListener('resize', handleResize);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-40"
    />
  );
}
