"use client";

import { useEffect, useRef } from "react";

type Season = "winter" | "spring" | "summer" | "autumn";

function getCurrentSeason(): Season {
  const m = new Date().getMonth(); // 0=Jan .. 11=Dec
  if (m === 11 || m === 0 || m === 1) return "winter";
  if (m >= 2 && m <= 4) return "spring";
  if (m >= 5 && m <= 7) return "summer";
  return "autumn";
}

interface Particle {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedX: number;
  angle: number;
  spin: number;
  swayPhase: number;
  swayAmp: number;
  opacity: number;
  color: string;
}

function drawCrystalSnowflake(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  angle: number,
  opacity: number,
  isLight: boolean
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.strokeStyle = isLight
    ? `rgba(14, 116, 144, ${opacity * 0.7})`
    : `rgba(224, 242, 254, ${opacity})`;
  ctx.lineWidth = Math.max(0.8, r * 0.11);
  ctx.lineCap = "round";

  // 6 symmetric crystalline arms with dendritic V-branches
  for (let i = 0; i < 6; i++) {
    ctx.rotate(Math.PI / 3);
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -r);

    // Outer crystalline chevron
    const b1 = r * 0.65;
    const len1 = r * 0.3;
    ctx.moveTo(0, -b1);
    ctx.lineTo(-len1 * 0.72, -(b1 + len1 * 0.72));
    ctx.moveTo(0, -b1);
    ctx.lineTo(len1 * 0.72, -(b1 + len1 * 0.72));

    // Inner crystalline chevron
    const b2 = r * 0.36;
    const len2 = r * 0.22;
    ctx.moveTo(0, -b2);
    ctx.lineTo(-len2 * 0.72, -(b2 + len2 * 0.72));
    ctx.moveTo(0, -b2);
    ctx.lineTo(len2 * 0.72, -(b2 + len2 * 0.72));
    ctx.stroke();
  }

  // Tiny center crystal core
  ctx.fillStyle = isLight
    ? `rgba(2, 132, 199, ${opacity * 0.55})`
    : `rgba(255, 255, 255, ${opacity})`;
  ctx.beginPath();
  ctx.arc(0, 0, Math.max(0.9, r * 0.13), 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

function drawPetal(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  angle: number,
  opacity: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = opacity;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.bezierCurveTo(r * 0.85, -r * 0.4, r * 0.65, r * 0.7, 0, r);
  ctx.bezierCurveTo(-r * 0.65, r * 0.7, -r * 0.85, -r * 0.4, 0, -r);
  ctx.fill();
  ctx.restore();
}

function drawLeaf(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  angle: number,
  opacity: number,
  color: string
) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angle);
  ctx.globalAlpha = opacity;
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.moveTo(0, -r);
  ctx.quadraticCurveTo(r * 0.9, -r * 0.2, 0, r);
  ctx.quadraticCurveTo(-r * 0.9, -r * 0.2, 0, -r);
  ctx.fill();
  ctx.strokeStyle = "rgba(0,0,0,0.22)";
  ctx.lineWidth = 0.7;
  ctx.beginPath();
  ctx.moveTo(0, -r * 0.8);
  ctx.lineTo(0, r * 0.9);
  ctx.stroke();
  ctx.restore();
}

function drawFirefly(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  r: number,
  opacity: number,
  color: string
) {
  ctx.save();
  const grad = ctx.createRadialGradient(x, y, 0, x, y, r * 2.2);
  grad.addColorStop(0, color);
  grad.addColorStop(1, "rgba(255,255,255,0)");
  ctx.globalAlpha = opacity;
  ctx.fillStyle = grad;
  ctx.beginPath();
  ctx.arc(x, y, r * 2.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.restore();
}

export function SeasonalEffect() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const season = getCurrentSeason();
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    window.addEventListener("resize", handleResize);

    const count = width < 640 ? 24 : 40;
    const palettes: Record<Season, string[]> = {
      winter: ["#e0f2fe", "#ffffff", "#bae6fd"],
      spring: ["#fbcfe8", "#f9a8d4", "#fce7f3"],
      summer: ["#fde047", "#67e8f9", "#fef08a"],
      autumn: ["#f59e0b", "#ea580c", "#d97706", "#b45309"],
    };

    const particles: Particle[] = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      size:
        season === "winter"
          ? 4.5 + Math.random() * 6.5
          : season === "summer"
          ? 2 + Math.random() * 3
          : 5 + Math.random() * 6,
      speedY:
        season === "summer"
          ? -(0.2 + Math.random() * 0.45)
          : 0.45 + Math.random() * 0.95,
      speedX: (Math.random() - 0.5) * 0.4,
      angle: Math.random() * Math.PI * 2,
      spin: (Math.random() - 0.5) * 0.018,
      swayPhase: Math.random() * Math.PI * 2,
      swayAmp: 0.35 + Math.random() * 0.65,
      opacity: 0.32 + Math.random() * 0.48,
      color: palettes[season][Math.floor(Math.random() * palettes[season].length)],
    }));

    let rafId = 0;
    let tick = 0;

    const render = () => {
      tick += 0.012;
      ctx.clearRect(0, 0, width, height);
      const isLight = !document.documentElement.classList.contains("dark");

      for (const p of particles) {
        p.y += p.speedY;
        p.x += p.speedX + Math.sin(tick + p.swayPhase) * p.swayAmp;
        p.angle += p.spin;

        if (season === "summer") {
          if (p.y < -20) {
            p.y = height + 15;
            p.x = Math.random() * width;
          }
          const pulse = p.opacity * (0.55 + 0.45 * Math.sin(tick * 2.5 + p.swayPhase));
          drawFirefly(ctx, p.x, p.y, p.size, pulse, p.color);
        } else {
          if (p.y > height + 20) {
            p.y = -18;
            p.x = Math.random() * width;
          }
          if (p.x > width + 20) p.x = -18;
          if (p.x < -20) p.x = width + 18;

          if (season === "winter") {
            drawCrystalSnowflake(ctx, p.x, p.y, p.size, p.angle, p.opacity, isLight);
          } else if (season === "spring") {
            drawPetal(ctx, p.x, p.y, p.size, p.angle, p.opacity, p.color);
          } else {
            drawLeaf(ctx, p.x, p.y, p.size, p.angle, p.opacity, p.color);
          }
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-full w-full"
    />
  );
}
