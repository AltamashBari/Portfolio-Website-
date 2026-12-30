"use client";

import { useEffect, useRef } from "react";

/** x and y are fractions of the hero; size in px; speed in px per second. */
const FLOCK = [
  { x: 0.1, y: 0.2, size: 44, speed: 26 },
  { x: 0.14, y: 0.165, size: 33, speed: 25 },
  { x: 0.17, y: 0.22, size: 38, speed: 27 },
  { x: 0.21, y: 0.185, size: 28, speed: 25 },
  { x: 0.24, y: 0.245, size: 30, speed: 26 },
  { x: 0.62, y: 0.15, size: 49, speed: 32 },
  { x: 0.67, y: 0.2, size: 36, speed: 31 },
  { x: 0.72, y: 0.135, size: 30, speed: 32 },
  { x: 0.88, y: 0.29, size: 25, speed: 22 },
];

/** Birds scatter when the pointer comes this close, in px. */
const SCARE_RADIUS = 150;

/**
 * A small flock crossing the hero. Birds veer away from the pointer and then
 * settle back into formation. Decorative; not rendered as moving content for
 * people who prefer reduced motion, and paused while the hero is off screen.
 */
export function HeroBirds() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const box = ref.current;
    if (!box || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const els = [...box.children] as HTMLElement[];
    const pointer = { x: -9999, y: -9999 };
    let width = box.clientWidth;
    let height = box.clientHeight;
    const birds = FLOCK.map((b, i) => ({ ...b, px: b.x * width, ox: 0, oy: 0, vx: 0, vy: 0, phase: i * 1.7 }));
    let frame = 0;
    let last = 0;

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.04);
      last = now;
      birds.forEach((b, i) => {
        b.px += b.speed * dt;
        if (b.px > width + 60) b.px = -60;
        const baseY = b.y * height + Math.sin(now / 1400 + b.phase) * 7;
        const dx = b.px + b.ox - pointer.x;
        const dy = baseY + b.oy - pointer.y;
        const dist = Math.hypot(dx, dy) || 1;
        if (dist < SCARE_RADIUS) {
          const push = (1 - dist / SCARE_RADIUS) * 1500;
          b.vx += (dx / dist) * push * dt;
          b.vy += (dy / dist) * push * dt;
        }
        b.vx += (-b.ox * 2.4 - b.vx * 1.9) * dt;
        b.vy += (-b.oy * 2.4 - b.vy * 1.9) * dt;
        b.ox += b.vx * dt;
        b.oy += b.vy * dt;
        const tilt = Math.max(-24, Math.min(24, b.vy * 0.16));
        els[i].style.transform = `translate3d(${b.px + b.ox}px, ${baseY + b.oy}px, 0) rotate(${tilt}deg)`;
        els[i].style.opacity = "1";
      });
      frame = requestAnimationFrame(step);
    };

    const onMove = (e: PointerEvent) => {
      const r = box.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
    };
    const onResize = () => {
      width = box.clientWidth;
      height = box.clientHeight;
    };
    const observer = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = requestAnimationFrame(step);
      }
    });

    observer.observe(box);
    window.addEventListener("pointermove", onMove);
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  return (
    <div ref={ref} aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {FLOCK.map((b, i) => (
        <span key={i} className="bird" style={{ width: b.size }}>
          <svg viewBox="0 0 40 22" style={{ animationDuration: `${0.62 + (i % 4) * 0.09}s`, animationDelay: `${-i * 0.17}s` }}>
            <path d="M0 5C7 1 15 3 20 11 25 3 33 1 40 5 33 5 27 8 21.5 16L20 18.5 18.5 16C13 8 7 5 0 5Z" fill="currentColor" />
          </svg>
        </span>
      ))}
    </div>
  );
}
