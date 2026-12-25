import { useEffect, useRef } from 'react';
import type { AmbientParticleMode } from '../types';

interface AmbientCanvasProps {
  mode: AmbientParticleMode;
  burstKey: number;
}

interface FloatingParticle {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  rot: number;
  vRot: number;
  alpha: number;
  swayPhase: number;
  color: string;
}

interface BurstParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rot: number;
  vRot: number;
  alpha: number;
  life: number;
  maxLife: number;
  color: string;
  shape: 'petal' | 'spark';
}

const PETAL_COLORS = ['#E11D48', '#FB7185', '#FDA4AF', '#FECDD3', '#BE123C'];
const BOKEH_COLORS = ['#F59E0B', '#FBBF24', '#FDE68A', '#FB7185', '#FFFFFF'];
const BURST_COLORS = ['#9F1239', '#E11D48', '#FB7185', '#F59E0B', '#FDE68A', '#FFFFFF'];

export function AmbientCanvas({ mode, burstKey }: AmbientCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const burstParticlesRef = useRef<BurstParticle[]>([]);
  const prevBurstKeyRef = useRef<number>(burstKey);

  useEffect(() => {
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    if (burstKey !== prevBurstKeyRef.current && burstKey > 0) {
      prevBurstKeyRef.current = burstKey;
      const w = window.innerWidth;
      const h = window.innerHeight;
      const origins = [
        { x: w * 0.5, y: h * 0.42 },
        { x: w * 0.34, y: h * 0.48 },
        { x: w * 0.66, y: h * 0.48 },
      ];
      origins.forEach((origin, idx) => {
        const count = idx === 0 ? 44 : 24;
        for (let i = 0; i < count; i++) {
          const angle = Math.random() * Math.PI * 2;
          const speed = 2.4 + Math.random() * 6.8;
          burstParticlesRef.current.push({
            x: origin.x,
            y: origin.y,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed - 3.6,
            size: 4 + Math.random() * 6,
            rot: Math.random() * Math.PI * 2,
            vRot: (Math.random() - 0.5) * 0.18,
            alpha: 1,
            life: 0,
            maxLife: 110 + Math.random() * 65,
            color: BURST_COLORS[Math.floor(Math.random() * BURST_COLORS.length)],
            shape: Math.random() > 0.38 ? 'petal' : 'spark',
          });
        }
      });
    }
  }, [burstKey]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    let width = window.innerWidth;
    let height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const count = mode === 'petals' ? 22 : mode === 'bokeh' ? 26 : 0;
    const floaters: FloatingParticle[] = Array.from({ length: count }, () => {
      if (mode === 'petals') {
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          size: 5 + Math.random() * 6,
          vx: -0.3 + Math.random() * 0.6,
          vy: 0.45 + Math.random() * 0.75,
          rot: Math.random() * Math.PI * 2,
          vRot: (Math.random() - 0.5) * 0.02,
          alpha: 0.25 + Math.random() * 0.32,
          swayPhase: Math.random() * Math.PI * 2,
          color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        };
      }
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        size: 6 + Math.random() * 18,
        vx: -0.15 + Math.random() * 0.3,
        vy: -0.25 - Math.random() * 0.35,
        rot: 0,
        vRot: 0,
        alpha: 0.08 + Math.random() * 0.16,
        swayPhase: Math.random() * Math.PI * 2,
        color: BOKEH_COLORS[Math.floor(Math.random() * BOKEH_COLORS.length)],
      };
    });

    let t = 0;
    const render = () => {
      t += 0.014;
      ctx.clearRect(0, 0, width, height);

      // Ambient particles
      for (const p of floaters) {
        if (mode === 'petals') {
          p.x += p.vx + Math.sin(t + p.swayPhase) * 0.42;
          p.y += p.vy;
          p.rot += p.vRot;
          if (p.y > height + 20) {
            p.y = -20;
            p.x = Math.random() * width;
          }
          if (p.x < -20) p.x = width + 20;
          if (p.x > width + 20) p.x = -20;

          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.globalAlpha = p.alpha;
          ctx.fillStyle = p.color;
          ctx.beginPath();
          ctx.ellipse(0, 0, p.size * 0.55, p.size, 0, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        } else if (mode === 'bokeh') {
          p.x += p.vx + Math.sin(t * 0.8 + p.swayPhase) * 0.18;
          p.y += p.vy;
          if (p.y < -30) {
            p.y = height + 30;
            p.x = Math.random() * width;
          }
          ctx.save();
          ctx.globalAlpha = p.alpha * (0.75 + 0.25 * Math.sin(t * 1.4 + p.swayPhase));
          const grad = ctx.createRadialGradient(p.x, p.y, 1, p.x, p.y, p.size);
          grad.addColorStop(0, p.color);
          grad.addColorStop(1, 'rgba(255,255,255,0)');
          ctx.fillStyle = grad;
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }

      // One-shot celebration burst particles
      const activeBursts = burstParticlesRef.current;
      for (let i = activeBursts.length - 1; i >= 0; i--) {
        const b = activeBursts[i];
        b.life += 1;
        b.vy += 0.095;
        b.vx *= 0.985;
        b.vy *= 0.99;
        b.x += b.vx;
        b.y += b.vy;
        b.rot += b.vRot;
        const progress = b.life / b.maxLife;
        b.alpha = Math.max(0, 1 - progress);

        if (b.life >= b.maxLife) {
          activeBursts.splice(i, 1);
          continue;
        }

        ctx.save();
        ctx.translate(b.x, b.y);
        ctx.rotate(b.rot);
        ctx.globalAlpha = b.alpha;
        ctx.fillStyle = b.color;
        if (b.shape === 'petal') {
          ctx.fillRect(-b.size * 0.5, -b.size * 0.32, b.size, b.size * 0.64);
        } else {
          ctx.beginPath();
          ctx.arc(0, 0, b.size * 0.4, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [mode]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40"
    />
  );
}
