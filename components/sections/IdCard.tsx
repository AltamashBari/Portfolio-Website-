"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, PointerEvent as ReactPointerEvent } from "react";
import { profile } from "@/lib/content";

/** Pointer travel, in px, before a press counts as a drag rather than a tap. */
const DRAG_THRESHOLD = 6;
/** Distance from the lanyard pivot to the middle of the card, in px. */
const PENDULUM = 350;
const MAX_ANGLE = 28;
const STIFFNESS = 34;
const DAMPING = 2.1;

const clamp = (v: number) => Math.max(-MAX_ANGLE, Math.min(MAX_ANGLE, v));

/**
 * Lanyard ID card: drag to swing (a damped pendulum), tap to flip to the
 * contact side. The animation loop only runs while the card is moving. The
 * button under the card gives keyboard and screen-reader users the same flip.
 */
export function IdCard({ className = "" }: { className?: string }) {
  const [flipped, setFlipped] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const swingRef = useRef<HTMLDivElement>(null);
  const sim = useRef({
    angle: 0,
    velocity: 0,
    frame: 0,
    last: 0,
    pressed: false,
    moved: false,
    startX: 0,
    startAngle: 0,
    lastMove: 0,
  });

  const paint = useCallback(() => {
    if (swingRef.current) swingRef.current.style.transform = `rotate(${sim.current.angle}deg)`;
  }, []);

  const run = useCallback(() => {
    const s = sim.current;
    if (s.frame) return;
    s.last = performance.now();
    const step = (now: number) => {
      const dt = Math.min((now - s.last) / 1000, 1 / 30);
      s.last = now;
      s.velocity += (-STIFFNESS * s.angle - DAMPING * s.velocity) * dt;
      s.angle = clamp(s.angle + s.velocity * dt);
      if (Math.abs(s.angle) < 0.03 && Math.abs(s.velocity) < 0.08) {
        s.angle = 0;
        s.velocity = 0;
        s.frame = 0;
        paint();
        return;
      }
      paint();
      s.frame = requestAnimationFrame(step);
    };
    s.frame = requestAnimationFrame(step);
  }, [paint]);

  const stop = useCallback(() => {
    cancelAnimationFrame(sim.current.frame);
    sim.current.frame = 0;
  }, []);

  // One gentle swing the first time the card is seen, to show that it moves.
  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        sim.current.velocity = 48;
        run();
      },
      { threshold: 0.35 },
    );
    observer.observe(root);
    return () => {
      observer.disconnect();
      stop();
    };
  }, [run, stop]);

  function onPointerDown(e: ReactPointerEvent<HTMLDivElement>) {
    if (e.button !== 0) return;
    const s = sim.current;
    s.pressed = true;
    s.moved = false;
    s.startX = e.clientX;
    s.startAngle = s.angle;
  }

  function onPointerMove(e: ReactPointerEvent<HTMLDivElement>) {
    const s = sim.current;
    if (!s.pressed) return;
    const dx = e.clientX - s.startX;
    if (!s.moved) {
      if (Math.abs(dx) < DRAG_THRESHOLD) return;
      s.moved = true;
      s.velocity = 0;
      s.lastMove = e.timeStamp;
      stop();
      e.currentTarget.setPointerCapture(e.pointerId);
    }
    const next = clamp(s.startAngle - (Math.atan2(dx, PENDULUM) * 180) / Math.PI);
    const dt = Math.max((e.timeStamp - s.lastMove) / 1000, 1 / 120);
    s.velocity = s.velocity * 0.6 + ((next - s.angle) / dt) * 0.4;
    s.lastMove = e.timeStamp;
    s.angle = next;
    paint();
  }

  function onPointerEnd() {
    const s = sim.current;
    if (!s.pressed) return;
    s.pressed = false;
    if (!s.moved) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      s.angle = 0;
      s.velocity = 0;
      paint();
      return;
    }
    s.velocity = Math.max(-160, Math.min(160, s.velocity));
    run();
  }

  function onClick(e: ReactMouseEvent<HTMLDivElement>) {
    // The click that ends a drag is not a tap.
    if (sim.current.moved) {
      sim.current.moved = false;
      e.preventDefault();
      return;
    }
    if ((e.target as HTMLElement).closest("a")) return;
    setFlipped((f) => !f);
  }

  return (
    <div ref={rootRef} className={`idc ${className}`}>
      <div ref={swingRef} className="idc-swing">
        <svg className="idc-lanyard" viewBox="0 0 300 130" aria-hidden="true">
          <path d="M96 0h24l38 96h-18z" fill="var(--strap)" />
          <path d="M204 0h-24l-38 96h18z" fill="var(--strap-soft)" />
          <rect x="138" y="90" width="24" height="16" rx="2" fill="#b9b4aa" />
          <rect x="145" y="104" width="10" height="18" rx="5" fill="none" stroke="#8f8a80" strokeWidth="3" />
        </svg>

        <div
          className="idc-card"
          data-flipped={flipped}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerEnd}
          onPointerCancel={onPointerEnd}
          onClick={onClick}
        >
          <div className="idc-face" inert={flipped}>
            <span className="idc-slot" aria-hidden="true" />
            <div className="idc-top">
              <span className="idc-mark" aria-hidden="true">AB</span>
              <span>Architecture + BIM</span>
            </div>
            <div className="idc-photo">
              <Image
                src="/portfolio/altamash-portrait.jpg"
                alt="Portrait of Altamash Bari"
                fill
                sizes="260px"
                draggable={false}
                className="object-cover"
              />
            </div>
            <p className="idc-name">{profile.name}</p>
            <p className="idc-role">BIM Architect, Façade Lead</p>
            <dl className="idc-facts">
              <dt>Based in</dt>
              <dd>{profile.location}</dd>
              <dt>Open to</dt>
              <dd>India and the UAE</dd>
            </dl>
            <div className="idc-foot" aria-hidden="true">
              <span className="idc-bars" />
              <span>Tap to flip</span>
            </div>
          </div>

          <div className="idc-face idc-back" inert={!flipped}>
            <span className="idc-slot" aria-hidden="true" />
            <p className="idc-hello">Say hello.</p>
            <dl className="idc-contact">
              <dt>Email</dt>
              <dd>
                <a href={`mailto:${profile.email}`} draggable={false}>{profile.email}</a>
              </dd>
              <dt>Phone</dt>
              <dd>
                <a href={`tel:${profile.phoneUAE.replace(/\s+/g, "")}`} draggable={false}>
                  {profile.phoneUAE}
                </a>
              </dd>
              <dt>LinkedIn</dt>
              <dd>
                <a href={profile.linkedin} target="_blank" rel="noreferrer" draggable={false}>
                  altamash-bari
                </a>
              </dd>
              <dt>Portfolio</dt>
              <dd>
                <a href={profile.issuu} target="_blank" rel="noreferrer" draggable={false}>
                  Issuu
                </a>
              </dd>
            </dl>
            <p className="idc-motto">{profile.motto}</p>
          </div>
        </div>
      </div>

      <button
        type="button"
        className="idc-hint"
        aria-label={flipped ? "Show the photo side of the ID card" : "Show contact details on the ID card"}
        onClick={() => setFlipped((f) => !f)}
      >
        Drag to swing, tap to flip
      </button>
    </div>
  );
}
