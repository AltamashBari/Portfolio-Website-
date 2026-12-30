"use client";

import Link from "next/link";
import { getImageProps } from "next/image";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/ui/Container";
import { CertificateDialog } from "@/components/sections/CertificateDialog";
import type { Project } from "@/lib/types";

type GroupKey = "architecture" | "interiors" | "competitions";
type SpotKey = GroupKey | "experience" | "contact" | "certificates";

interface WorkDeskProps {
  groups: { key: GroupKey; label: string; projects: Project[] }[];
}

/** Clickable area of each object, in the drawing's own 1360 x 640 units. */
const SPOTS: Record<SpotKey, { x: number; y: number; w: number; h: number; object: string }> = {
  architecture: { x: 436, y: 146, w: 408, h: 296, object: "Monitor" },
  interiors: { x: 850, y: 296, w: 206, h: 146, object: "Material samples" },
  competitions: { x: 84, y: 200, w: 292, h: 242, object: "Drawing board" },
  experience: { x: 1072, y: 306, w: 142, h: 136, object: "Hard hat" },
  contact: { x: 1226, y: 334, w: 72, h: 108, object: "Phone" },
  certificates: { x: 1014, y: 458, w: 206, h: 150, object: "Drawers" },
};

const VIEW_W = 1360;
const VIEW_H = 640;

function screenSrc(project: Project) {
  return getImageProps({ src: project.cover.src, alt: "", width: 640, height: 400 }).props.src;
}

/**
 * Homepage project menu: an architect's desk whose objects lead to each group of
 * projects by scrolling to its moving row below. The numbered links underneath
 * do the same job, so nothing depends on finding the right object.
 */
export function WorkDesk({ groups }: WorkDeskProps) {
  const [hover, setHover] = useState<SpotKey | null>(null);
  const [time, setTime] = useState<{ h: number; m: number } | null>(null);

  const [night, setNight] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  // The theme lives on <html>, so it survives moving between pages.
  useEffect(() => {
    const sync = () => setNight(document.documentElement.classList.contains("night"));
    sync();
    window.addEventListener("nightchange", sync);
    return () => window.removeEventListener("nightchange", sync);
  }, []);

  function toggleNight() {
    setNight(document.documentElement.classList.toggle("night"));
  }

  function openDrawer() {
    setDrawerOpen(true);
    dialogRef.current?.showModal();
  }

  // Wall clock runs on Dubai time (UTC+4, no daylight saving).
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      setTime({ h: (now.getUTCHours() + 4) % 24, m: now.getUTCMinutes() });
    };
    tick();
    const id = setInterval(tick, 20_000);
    return () => clearInterval(id);
  }, []);

  const isGroup = (key: SpotKey): key is GroupKey => groups.some((g) => g.key === key);
  // The monitor previews whichever group is being pointed at, architecture otherwise.
  const preview = hover && isGroup(hover) ? hover : groups[0].key;

  const items: { key: SpotKey; label: string; count?: number; href?: string }[] = [
    ...groups.map((g) => ({ key: g.key, label: g.label, count: g.projects.length, href: `/#work-${g.key}` })),
    { key: "experience", label: "Experience", href: "/#experience" },
    { key: "contact", label: "Contact", href: "/#contact" },
    { key: "certificates", label: "Certificates" },
  ];

  const point = (key: SpotKey) => ({
    onPointerEnter: () => setHover(key),
    onPointerLeave: () => setHover(null),
    onFocus: () => setHover(key),
    onBlur: () => setHover(null),
  });

  const lit = (key: SpotKey) => `desk-item${hover === key ? " is-lit" : ""}`;

  return (
    <Container>
      <div className="desk">
        <svg viewBox={`0 0 ${VIEW_W} ${VIEW_H}`} aria-hidden="true" className="desk-art">
          <defs>
            <linearGradient id="desk-light" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#f3dfae" stopOpacity="0.75" />
              <stop offset="1" stopColor="#f3dfae" stopOpacity="0" />
            </linearGradient>
            <clipPath id="desk-screen">
              <rect x="452" y="162" width="376" height="218" rx="2" />
            </clipPath>
          </defs>

          {/* Wall: clock, lamp, certificate */}
          <g>
            <circle cx="230" cy="96" r="46" fill="var(--color-elevated)" stroke="var(--color-navy)" strokeWidth="5" />
            {Array.from({ length: 12 }, (_, i) => (
              <path key={i} d="M230 58v6" stroke="var(--color-taupe)" strokeWidth={i % 3 ? 1.5 : 3} transform={`rotate(${i * 30} 230 96)`} />
            ))}
            {time && (
              <g>
                <path d="M230 98V74" stroke="var(--color-navy)" strokeWidth="4.5" strokeLinecap="round" transform={`rotate(${(time.h % 12) * 30 + time.m / 2} 230 96)`} />
                <path d="M230 99V63" stroke="var(--color-navy)" strokeWidth="3" strokeLinecap="round" transform={`rotate(${time.m * 6} 230 96)`} />
              </g>
            )}
            <circle cx="230" cy="96" r="4" fill="var(--color-maroon)" />
            <text x="230" y="166" textAnchor="middle" className="desk-small is-wall">DUBAI</text>
          </g>
          <path d="M936 118h64l66 322H870z" fill="url(#desk-light)" className="desk-cone" />
          <path d="M968 0v78" stroke="var(--color-navy)" strokeWidth="3" />
          <path d="M944 78h48l18 42h-84z" fill="var(--color-navy)" />
          <path d="M926 120h84" stroke="#f3dfae" strokeWidth="4" />
          <g>
            <rect x="1096" y="92" width="150" height="112" fill="var(--color-elevated)" stroke="var(--color-navy)" strokeWidth="6" />
            <rect x="1107" y="103" width="128" height="90" fill="none" stroke="var(--color-stone)" strokeWidth="1.5" />
            <text x="1171" y="128" textAnchor="middle" className="desk-small">AUTODESK TRAINING</text>
            <text x="1171" y="152" textAnchor="middle" className="desk-serif">Revit</text>
            <text x="1171" y="174" textAnchor="middle" className="desk-serif">Navisworks</text>
          </g>

          {/* Desk, drawers, stool, drawing tubes */}
          <path d="M20 624h1320" stroke="var(--color-stone)" strokeWidth="2" />
          <path d="M108 456 84 624M132 456l-8 168M1262 456l8 168M1286 456l24 168" stroke="var(--color-navy)" strokeWidth="5" strokeLinecap="round" />
          <rect x="1014" y="456" width="206" height="150" fill="var(--color-navy)" />
          <rect x="1023" y="466" width="188" height="39" fill="#11192a" />
          {/* Certificates rise out of the top drawer as it opens. */}
          <g className={`desk-papers${drawerOpen || hover === "certificates" ? " is-open" : ""}`}>
            <rect x="1040" y="470" width="70" height="32" fill="#fff" stroke="var(--color-stone)" />
            <rect x="1086" y="474" width="70" height="28" fill="#f3dfae" stroke="var(--color-stone)" />
            <rect x="1132" y="470" width="66" height="32" fill="#fff" stroke="var(--color-stone)" />
            <path d="M1048 478h34M1094 482h30M1140 478h32" stroke="var(--color-maroon)" strokeWidth="3" />
          </g>
          {[558, 512, 466].map((y, i) => (
            <g key={y} className={`desk-drawer${i === 2 && (drawerOpen || hover === "certificates") ? " is-open" : ""}`}>
              <rect x="1023" y={y} width="188" height="39" fill="var(--color-navy-soft)" />
              <rect x="1097" y={y + 16} width="40" height="6" rx="3" fill="var(--color-stone)" />
            </g>
          ))}
          <path d="M1030 606v18M1204 606v18" stroke="var(--color-navy)" strokeWidth="6" />
          <g>
            <path d="M196 474 212 612M226 462l-4 150M258 480l-26 132" stroke="var(--color-taupe)" strokeWidth="20" strokeLinecap="round" />
            <path d="M196 474 212 612M226 462l-4 150M258 480l-26 132" stroke="#f1e9da" strokeWidth="16" strokeLinecap="round" />
            <path d="M180 536h90l-10 88h-70z" fill="var(--color-olive)" />
          </g>
          <rect x="572" y="532" width="136" height="16" rx="8" fill="var(--color-maroon)" />
          <path d="M600 548 582 624M680 548l18 76M592 590h96" stroke="var(--color-ink)" strokeWidth="5" strokeLinecap="round" />
          <rect x="40" y="440" width="1280" height="16" fill="#c9a880" />
          <path d="M40 456h1280" stroke="#a98658" strokeWidth="2" />

          {/* 3. Drawing board: competitions */}
          <g className={lit("competitions")}>
            <path d="M150 380 128 440M318 362l22 78" stroke="var(--color-ink)" strokeWidth="6" strokeLinecap="round" />
            <g transform="rotate(-5 230 300)">
              <rect x="98" y="214" width="264" height="172" fill="#fff" stroke="var(--color-navy)" strokeWidth="7" />
              <g fill="none" stroke="var(--color-navy)" strokeWidth="2">
                <path d="M118 340h224" />
                <path d="M140 340v-46c40-34 140-34 180 0v46" />
                <path d="M140 294h180M164 340v-46M196 340v-46M228 340v-46M260 340v-46M292 340v-46" />
                <path d="M176 278v16M212 270v24M248 270v24M284 278v16" strokeWidth="1.2" />
              </g>
              <path d="M118 360h224M118 355v10M342 355v10M230 355v10" stroke="var(--color-maroon)" strokeWidth="1.8" />
              <g fill="none" stroke="var(--color-olive)" strokeWidth="1.8">
                <circle cx="126" cy="318" r="9" /><path d="M126 327v13" />
                <circle cx="334" cy="314" r="10" /><path d="M334 324v16" />
              </g>
              <path d="M118 236h70M118 246h44" stroke="var(--color-taupe)" strokeWidth="2.5" />
              <rect x="92" y="384" width="276" height="9" fill="#c9a880" />
            </g>
          </g>
          <path d="M392 398h30l-4 42h-22z" fill="var(--color-maroon)" />
          <path d="M400 398l-7-34M407 398v-42M414 398l8-32" stroke="var(--color-olive)" strokeWidth="4" strokeLinecap="round" />

          {/* 1. Monitor: architecture, previews the active group */}
          <g className={lit("architecture")}>
            <path d="M622 398h36l8 34h-52z" fill="var(--color-taupe)" />
            <rect x="568" y="430" width="144" height="10" rx="5" fill="var(--color-ink)" />
            <rect x="440" y="150" width="400" height="250" rx="9" fill="var(--color-navy)" />
            <rect x="452" y="162" width="376" height="218" fill="var(--color-ink)" />
            <g clipPath="url(#desk-screen)">
              {groups.map((g) => (
                <image
                  key={g.key}
                  href={screenSrc(g.projects[0])}
                  x="452"
                  y="162"
                  width="376"
                  height="218"
                  preserveAspectRatio="xMidYMid slice"
                  className="desk-shot"
                  style={{ opacity: preview === g.key ? 1 : 0 }}
                />
              ))}
              <rect x="452" y="346" width="376" height="34" fill="var(--color-ink)" fillOpacity="0.78" />
              <text x="464" y="368" className="desk-caption">
                {groups.find((g) => g.key === preview)?.projects[0].title}
              </text>
            </g>
            <circle cx="640" cy="390" r="2.5" fill="var(--color-stone)" />
          </g>

          {/* 2. Material samples: interiors */}
          <g className={lit("interiors")}>
            {[
              [-52, "#c9a880"],
              [-30, "var(--color-maroon)"],
              [-8, "#e9e2d4"],
              [14, "var(--color-olive)"],
              [36, "#7a5536"],
              [56, "#b9b4aa"],
            ].map(([angle, fill]) => (
              <g key={String(angle)} transform={`rotate(${angle} 956 426)`}>
                <rect x="938" y="306" width="36" height="122" rx="3" fill={String(fill)} stroke="var(--color-canvas)" strokeWidth="2.5" />
                {fill === "#c9a880" || fill === "#7a5536" ? (
                  <path d="M946 312c5 34-4 62 1 96M956 312c-4 36 5 60 0 96M965 312c4 30-4 64 0 96" stroke="#000" strokeOpacity="0.16" fill="none" />
                ) : null}
                {fill === "#e9e2d4" ? (
                  <path d="M940 334c14 10 20-4 32 14M940 378c10-10 22 12 32 0" stroke="var(--color-taupe)" strokeOpacity="0.5" fill="none" />
                ) : null}
              </g>
            ))}
            <circle cx="956" cy="424" r="5" fill="var(--color-ink)" />
          </g>

          {/* 4. Hard hat on code books: experience */}
          <g className={lit("experience")}>
            <rect x="1078" y="422" width="126" height="18" fill="var(--color-navy)" />
            <rect x="1086" y="404" width="112" height="18" fill="var(--color-stone)" />
            <rect x="1080" y="386" width="120" height="18" fill="var(--color-maroon)" />
            <text x="1141" y="435" textAnchor="middle" className="desk-spine">LOD400</text>
            <text x="1142" y="417" textAnchor="middle" className="desk-spine is-dark">SHOP DRAWINGS</text>
            <text x="1140" y="399" textAnchor="middle" className="desk-spine">AS-BUILT</text>
            <path d="M1092 374c0-34 20-58 49-58s49 24 49 58z" fill="#e0a93b" />
            <path d="M1131 317h20l5 57h-30z" fill="#c98f22" />
            <rect x="1078" y="372" width="128" height="12" rx="6" fill="#e0a93b" />
          </g>

          {/* 5. Phone: contact */}
          <g className={lit("contact")}>
            <path d="M1244 440h42l-10-24h-22z" fill="var(--color-taupe)" />
            <g transform="rotate(4 1264 384)">
              <rect x="1236" y="338" width="54" height="92" rx="8" fill="var(--color-ink)" />
              <rect x="1241" y="344" width="44" height="80" rx="4" fill="var(--color-elevated)" />
              <rect x="1247" y="356" width="28" height="13" rx="6" fill="var(--color-stone)" />
              <rect x="1253" y="374" width="27" height="13" rx="6" fill="var(--color-olive)" />
              <rect x="1247" y="392" width="20" height="13" rx="6" fill="var(--color-stone)" />
            </g>
          </g>
        </svg>

        {items.map((item, i) => {
          const s = SPOTS[item.key];
          const style = {
            left: `${(s.x / VIEW_W) * 100}%`,
            top: `${(s.y / VIEW_H) * 100}%`,
            width: `${(s.w / VIEW_W) * 100}%`,
            height: `${(s.h / VIEW_H) * 100}%`,
          };
          // The numbered links below are the keyboard route, so the
          // drawn objects stay out of the tab order.
          const name = `${s.object}: ${item.label}`;
          const inner = (
            <>
              <span className="desk-dot">{i + 1}</span>
              <span className="desk-tag">
                {item.label}
                {item.count ? `, ${item.count} projects` : ""}
              </span>
            </>
          );
          return item.href ? (
            <Link key={item.key} href={item.href} className="desk-spot" style={style} tabIndex={-1} aria-label={name} {...point(item.key)}>
              {inner}
            </Link>
          ) : (
            <button key={item.key} type="button" onClick={openDrawer} className="desk-spot" style={style} tabIndex={-1} aria-label={name} {...point(item.key)}>
              {inner}
            </button>
          );
        })}

        <button
          type="button"
          className="desk-spot desk-lamp"
          style={{ left: "67.6%", top: "6%", width: "7.2%", height: "14.5%" }}
          aria-pressed={night}
          aria-label="Night mode"
          onClick={toggleNight}
        >
          <span className="desk-tag">{night ? "Back to daylight" : "Switch to night"}</span>
        </button>
      </div>

      <nav aria-label="Desk menu" className="desk-menu">
        {items.map((item, i) => {
          const className = `desk-pill${hover === item.key ? " is-lit" : ""}`;
          const inner = (
            <>
              <span aria-hidden="true">{i + 1}</span>
              {item.label}
            </>
          );
          return item.href ? (
            <Link key={item.key} href={item.href} className={className} {...point(item.key)}>
              {inner}
            </Link>
          ) : (
            <button key={item.key} type="button" aria-haspopup="dialog" onClick={openDrawer} className={className} {...point(item.key)}>
              {inner}
            </button>
          );
        })}
      </nav>

      <CertificateDialog ref={dialogRef} onClose={() => setDrawerOpen(false)} />
    </Container>
  );
}
