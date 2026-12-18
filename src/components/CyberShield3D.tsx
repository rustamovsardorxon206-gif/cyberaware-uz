"use client";

import { useEffect, useRef } from "react";
import { ShieldCheck } from "lucide-react";

export function CyberShield3D() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;
    let width = 0;
    let height = 0;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    // 3D Geodesic Shield Vertices (Fibonacci Sphere)
    const count = 42;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    const points = Array.from({ length: count }, (_, i) => {
      const y = 1 - (i / (count - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      return { x: Math.cos(theta) * r, y, z: Math.sin(theta) * r };
    });

    // Orbiting threat nodes
    const orbits = [
      { radius: 1.24, speed: 0.7, tiltX: 0.55, tiltZ: 0.2, color: "#22D3EE", label: "EMAIL" },
      { radius: 1.32, speed: -0.55, tiltX: -0.45, tiltZ: 0.4, color: "#8B5CF6", label: "SMS" },
      { radius: 1.28, speed: 0.45, tiltX: 0.25, tiltZ: -0.6, color: "#4B93F2", label: "TG" },
    ];

    let angle = 0;

    const render = () => {
      const isDark = document.documentElement.classList.contains("dark");
      ctx.clearRect(0, 0, width, height);

      const cx = width / 2;
      const cy = height / 2;
      const scale = Math.min(width, height) * 0.32;

      const rotY = angle + pointerRef.current.x * 0.45;
      const rotX = 0.22 + pointerRef.current.y * 0.35;

      const cosY = Math.cos(rotY);
      const sinY = Math.sin(rotY);
      const cosX = Math.cos(rotX);
      const sinX = Math.sin(rotX);

      // Ambient core glow
      const grad = ctx.createRadialGradient(cx, cy, scale * 0.1, cx, cy, scale * 1.45);
      if (isDark) {
        grad.addColorStop(0, "rgba(0, 102, 230, 0.32)");
        grad.addColorStop(0.5, "rgba(139, 92, 246, 0.14)");
        grad.addColorStop(1, "rgba(10, 16, 36, 0)");
      } else {
        grad.addColorStop(0, "rgba(0, 102, 230, 0.16)");
        grad.addColorStop(0.55, "rgba(139, 92, 246, 0.08)");
        grad.addColorStop(1, "rgba(242, 244, 248, 0)");
      }
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(cx, cy, scale * 1.45, 0, Math.PI * 2);
      ctx.fill();

      // Project sphere points
      const projected = points.map((p) => {
        const x1 = p.x * cosY - p.z * sinY;
        const z1 = p.x * sinY + p.z * cosY;
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;
        const persp = 2.8 / (2.8 - z2);
        return {
          sx: cx + x1 * scale * persp,
          sy: cy + y2 * scale * persp,
          z: z2,
          persp,
        };
      });

      // Draw mesh edges between nearby vertices
      ctx.lineWidth = 1;
      for (let i = 0; i < projected.length; i++) {
        for (let j = i + 1; j < projected.length; j++) {
          const dx = points[i].x - points[j].x;
          const dy = points[i].y - points[j].y;
          const dz = points[i].z - points[j].z;
          const dist = Math.sqrt(dx * dx + dy * dy + dz * dz);
          if (dist < 0.68) {
            const avgZ = (projected[i].z + projected[j].z) / 2;
            const alpha = Math.max(0.06, Math.min(0.45, (avgZ + 1.2) * 0.22));
            ctx.strokeStyle = isDark
              ? `rgba(126, 184, 250, ${alpha})`
              : `rgba(0, 102, 230, ${alpha * 0.85})`;
            ctx.beginPath();
            ctx.moveTo(projected[i].sx, projected[i].sy);
            ctx.lineTo(projected[j].sx, projected[j].sy);
            ctx.stroke();
          }
        }
      }

      // Draw vertices
      for (const pt of projected) {
        const alpha = Math.max(0.2, Math.min(0.95, (pt.z + 1.2) * 0.45));
        const r = Math.max(1.4, pt.persp * 2.1);
        ctx.fillStyle = isDark
          ? `rgba(34, 211, 238, ${alpha})`
          : `rgba(11, 67, 148, ${alpha})`;
        ctx.beginPath();
        ctx.arc(pt.sx, pt.sy, r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Draw orbiting threat rings & nodes
      for (const o of orbits) {
        const t = angle * o.speed * 1.4;
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(o.tiltZ);
        ctx.strokeStyle = isDark ? "rgba(183, 196, 217, 0.16)" : "rgba(52, 72, 121, 0.18)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.ellipse(0, 0, scale * o.radius, scale * o.radius * 0.42, 0, 0, Math.PI * 2);
        ctx.stroke();

        const ox = Math.cos(t) * scale * o.radius;
        const oy = Math.sin(t) * scale * o.radius * 0.42;

        ctx.fillStyle = o.color;
        ctx.beginPath();
        ctx.arc(ox, oy, 4.5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = isDark ? "rgba(242, 244, 248, 0.85)" : "rgba(10, 16, 36, 0.85)";
        ctx.font = "700 9px Inter, system-ui, sans-serif";
        ctx.fillText(o.label, ox + 8, oy + 3);
        ctx.restore();
      }

      if (!reducedMotion) {
        angle += 0.0045;
        rafId = requestAnimationFrame(render);
      }
    };

    render();

    const onMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      pointerRef.current = {
        x: ((e.clientX - rect.left) / Math.max(1, rect.width) - 0.5) * 2,
        y: ((e.clientY - rect.top) / Math.max(1, rect.height) - 0.5) * 2,
      };
    };

    window.addEventListener("mousemove", onMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
    };
  }, []);

  return (
    <div
      className="relative flex h-[220px] w-full items-center justify-center overflow-hidden rounded-3xl border border-line/70 bg-gradient-to-br from-surface-2/60 via-surface to-indigo-50/40 dark:border-storm-800/80 dark:from-storm-900/90 dark:via-storm-950 dark:to-[#13193A]"
      aria-label="3D Kiberxavfsizlik qalqoni vizualizatsiyasi"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#0066E6]/35 bg-surface/85 text-[#0066E6] shadow-lg backdrop-blur-md dark:border-cyan-400/40 dark:bg-storm-950/80 dark:text-cyan-300">
          <ShieldCheck className="h-7 w-7" />
        </div>
      </div>
      <div className="pointer-events-none absolute bottom-3 left-4 flex items-center gap-2 rounded-full border border-line/80 bg-surface/90 px-3 py-1 text-[10px] font-bold tracking-wider text-ink backdrop-blur-md dark:border-storm-700/70 dark:bg-storm-900/85 dark:text-storm-100">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-500 dark:bg-emerald-300" />
        3D CYBER LAB · LIVE SHIELD
      </div>
    </div>
  );
}
