import React, { useEffect, useRef } from 'react';
import { soundtrackPlayer } from '../../utils/soundtrack';

interface FireworksCanvasProps {
  active: boolean;
  burstSignal: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  color: string;
  size: number;
}

const COLORS = ['#C9A461', '#F4A6C0', '#D8B4FE', '#FFEED7', '#FB7185', '#FDE047'];

export const FireworksCanvas: React.FC<FireworksCanvasProps> = ({ active, burstSignal }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);

  const spawnBurst = (cx: number, cy: number, isMobile: boolean) => {
    const count = isMobile ? 28 : 48;
    const baseColor = COLORS[Math.floor(Math.random() * COLORS.length)];
    for (let i = 0; i < count; i++) {
      const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.25;
      const speed = 1.4 + Math.random() * 3.4;
      particlesRef.current.push({
        x: cx,
        y: cy,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: i % 3 === 0 ? '#FFFFFF' : baseColor,
        size: 1.8 + Math.random() * 2.2,
      });
    }
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    const isMobile = window.innerWidth < 768;
    const w = canvas.clientWidth || 640;
    const h = canvas.clientHeight || 360;
    if (burstSignal > 0) {
      spawnBurst(w * (0.25 + Math.random() * 0.5), h * (0.2 + Math.random() * 0.35), isMobile);
    }
  }, [burstSignal, active]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || !active) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isMobile = window.innerWidth < 768;
    const dpr = Math.min(window.devicePixelRatio || 1, isMobile ? 1.5 : 2);

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      canvas.width = Math.max(300, Math.floor(rect.width * dpr));
      canvas.height = Math.max(220, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    let rafId = 0;
    let lastAutoSpawn = 0;

    // Initial celebratory bursts
    spawnBurst(canvas.clientWidth * 0.3, canvas.clientHeight * 0.32, isMobile);
    spawnBurst(canvas.clientWidth * 0.7, canvas.clientHeight * 0.28, isMobile);

    const tick = (time: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      ctx.fillStyle = 'rgba(13, 21, 40, 0.22)';
      ctx.fillRect(0, 0, w, h);

      if (!reducedMotion && time - lastAutoSpawn > (isMobile ? 1450 : 1050)) {
        lastAutoSpawn = time;
        spawnBurst(w * (0.18 + Math.random() * 0.64), h * (0.18 + Math.random() * 0.36), isMobile);
      }

      const nextParticles: Particle[] = [];
      for (const p of particlesRef.current) {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.035; // gentle gravity
        p.vx *= 0.985;
        p.alpha -= 0.015;
        if (p.alpha > 0.03) {
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          nextParticles.push(p);
        }
      }
      ctx.globalAlpha = 1;
      particlesRef.current = nextParticles;

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
      particlesRef.current = [];
    };
  }, [active]);

  const handleCanvasTap = (e: React.MouseEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const isMobile = window.innerWidth < 768;
    spawnBurst(e.clientX - rect.left, e.clientY - rect.top, isMobile);
    soundtrackPlayer.playFireworkPop();
  };

  return (
    <canvas
      ref={canvasRef}
      onClick={handleCanvasTap}
      className="w-full h-full cursor-pointer block rounded-2xl"
      aria-label="Interactive fireworks celebration sky — tap anywhere to launch fireworks"
    />
  );
};
