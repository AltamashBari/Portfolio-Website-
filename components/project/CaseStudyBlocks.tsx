"use client";

import Image from "next/image";
import { useId, useState } from "react";
import { Container } from "@/components/ui/Container";
import { openLightbox } from "@/components/project/ProjectTools";
import type { CaseBlock, CaseStudy, Shot } from "@/lib/caseStudies";

type Of<T extends CaseBlock["type"]> = Extract<CaseBlock, { type: T }>;

const format = (n: number) => n.toLocaleString("en-US");

function ShotButton({ shot, all, sizes, className = "" }: { shot: Shot; all?: Shot[]; sizes: string; className?: string }) {
  const list = all ?? [shot];
  return (
    <button type="button" className={`cs-shot ${className}`} onClick={() => openLightbox(list, list.indexOf(shot))} aria-label={`Zoom: ${shot.caption ?? shot.alt}`}>
      <Image src={shot.src} alt={shot.alt} width={shot.width} height={shot.height} sizes={sizes} />
    </button>
  );
}

function Rows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="cs-rows">
      {rows.map(([k, v]) => (
        <div key={k}>
          <dt>{k}</dt>
          <dd>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

/* ---------- Tower: floors and lifts ---------- */

const LOW = -3;
const HIGH = 23;
const FLOOR_H = 17;
const TOP = 26;
const yOf = (floor: number) => TOP + (HIGH - floor) * FLOOR_H;
const TONES = { owner: "#5f6b80", office: "#d9c9ab", refuge: "#c4b08a", ground: "#e0a93b", basement: "#8d8a84" };

function Tower({ block }: { block: Of<"tower"> }) {
  const [active, setActive] = useState(0);
  const [lift, setLift] = useState<number | null>(null);
  const level = block.levels[active];
  const shown = lift === null ? null : block.lifts[lift];
  const floors = Array.from({ length: HIGH - LOW + 1 }, (_, i) => HIGH - i);
  const refuge = [4, 7, 10, 13, 16, 19, 22];
  // The 4th and 7th floors sit inside the range of the lower offices, so match them first.
  const groupOf = (floor: number) => {
    if (floor === 4 || floor === 7) return block.levels.findIndex((l) => l.tone === "refuge");
    return block.levels.findIndex((l) => floor >= l.from && floor <= l.to);
  };
  const height = yOf(LOW) + FLOOR_H + 16;

  return (
    <div className="cs-tower">
      <div className="cs-tower-fig">
        <svg viewBox={`0 0 330 ${height}`} role="img" aria-label="Section diagram of the tower with 23 floors above ground and three basements">
          <rect x="0" y={yOf(0) + FLOOR_H} width="330" height={height} fill="var(--color-sand)" />
          <path d={`M0 ${yOf(0) + FLOOR_H}h330`} stroke="var(--color-taupe)" strokeWidth="1.5" />
          {floors.map((floor) => {
            const g = groupOf(floor);
            const l = block.levels[g];
            const basement = floor < 0;
            const on = g === active;
            const served = !shown || (floor >= shown.from && floor <= shown.to);
            return (
              <g key={floor} className="cs-floor" onClick={() => setActive(g)} opacity={served ? 1 : 0.28}>
                <rect x={basement ? 22 : 72} y={yOf(floor) + 1} width={basement ? 266 : 166} height={FLOOR_H - 2} fill={on ? "#6a2330" : TONES[l.tone]} />
                {refuge.includes(floor) && <rect x="54" y={yOf(floor) + 1} width="18" height={FLOOR_H - 2} fill="none" stroke="var(--color-taupe)" />}
                <text x={basement ? 318 : 248} y={yOf(floor) + 12.5} textAnchor={basement ? "end" : "start"} className={on ? "is-on" : ""}>
                  {floor === 0 ? "G" : basement ? `B${-floor}` : floor}
                </text>
              </g>
            );
          })}
          <path d={`M66 ${TOP - 1}h178`} stroke="var(--color-taupe)" strokeWidth="2" />
          {block.lifts.map((l, i) => {
            const x = 92 + i * 25;
            const n = l.shafts ?? 1;
            const off = lift !== null && lift !== i;
            return Array.from({ length: n }, (_, k) => (
              <rect key={`${l.name}-${k}`} x={x + k * 6 - (n > 1 ? 6 : 0)} y={yOf(l.to) + 1} width={n > 1 ? 4.5 : 9} height={(l.to - l.from + 1) * FLOOR_H - 2} rx="1.5" fill={l.color} stroke="#fff" strokeWidth="0.8" opacity={off ? 0.12 : lift === i ? 1 : 0.8} pointerEvents="none" />
            ));
          })}
        </svg>
      </div>

      <div>
        <div className="cs-lifts" role="group" aria-label="Lifts">
          {block.lifts.map((l, i) => (
            <button key={l.name} type="button" aria-pressed={lift === i} onClick={() => setLift(lift === i ? null : i)}>
              <span style={{ background: l.color }} aria-hidden="true" />
              {l.name}
            </button>
          ))}
        </div>
        <p className="cs-lift-note" aria-live="polite">
          {shown ? `${shown.name} lift. ${shown.text}` : "Choose a lift to see where it stops."}
        </p>

        <label className="cs-select">
          <span>Part of the tower</span>
          <select value={active} onChange={(e) => setActive(Number(e.target.value))}>
            {block.levels.map((l, i) => (
              <option key={l.name} value={i}>
                {l.name}
              </option>
            ))}
          </select>
        </label>

        <div key={active} className="cs-swap cs-level">
          <div>
            <h3>{level.name}</h3>
            <p>{level.text}</p>
            <Rows rows={level.rows} />
          </div>
          {level.shot && <ShotButton shot={level.shot} all={block.levels.flatMap((l) => (l.shot ? [l.shot] : []))} sizes="(max-width: 768px) 90vw, 380px" className="is-paper" />}
        </div>
      </div>
    </div>
  );
}

/* ---------- Area bar ---------- */

function Bars({ block }: { block: Of<"bars"> }) {
  const [active, setActive] = useState(0);
  const total = block.parts.reduce((a, p) => a + p.value, 0);
  const part = block.parts[active];
  return (
    <div>
      <div className="cs-bar" role="group" aria-label={block.title}>
        {block.parts.map((p, i) => (
          <button
            key={p.label}
            type="button"
            aria-pressed={i === active}
            aria-label={`${p.label}: ${format(p.value)} ${block.unit}`}
            style={{ flexGrow: p.value, background: p.color }}
            onClick={() => setActive(i)}
            onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
          />
        ))}
        <i style={{ flexGrow: block.limit.value - total }} aria-hidden="true" />
      </div>
      <div className="cs-bar-info">
        <p aria-live="polite">
          <strong>{part.label}</strong>
          <span>
            {format(part.value)} {block.unit}, {((part.value / total) * 100).toFixed(1)}% of the area used
          </span>
          <span>{part.note}</span>
        </p>
        <dl>
          <div>
            <dt>{block.limit.label}</dt>
            <dd>{format(block.limit.value)}</dd>
          </div>
          <div>
            <dt>Used</dt>
            <dd>{format(total)}</dd>
          </div>
          <div>
            <dt>Share used</dt>
            <dd>{((total / block.limit.value) * 100).toFixed(1)}%</dd>
          </div>
        </dl>
      </div>
      <ul className="cs-key">
        {block.parts.map((p, i) => (
          <li key={p.label}>
            <button type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
              <span style={{ background: p.color }} aria-hidden="true" />
              {p.label}
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ---------- Two options ---------- */

function Options({ block }: { block: Of<"options"> }) {
  const [active, setActive] = useState(block.options.findIndex((o) => o.chosen));
  const option = block.options[active];
  return (
    <div>
      <div className="cs-toggle" role="group" aria-label="Options">
        {block.options.map((o, i) => (
          <button key={o.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            {o.name}
            {o.chosen && <em>Chosen</em>}
          </button>
        ))}
      </div>
      <div className="cs-options">
        <div key={active} className="cs-swap cs-pair">
          {option.shots.map((s) => (
            <ShotButton key={s.src} shot={s} all={block.options.flatMap((o) => o.shots)} sizes="(max-width: 1024px) 90vw, 560px" className="is-paper" />
          ))}
        </div>
        <div>
          <dl className="cs-metrics">
            {block.metrics.map((m, i) => {
              const values = block.options.map((o) => o.values[i]);
              const best = m.better === "none" ? null : m.better === "high" ? Math.max(...values) : Math.min(...values);
              return (
                <div key={m.label}>
                  <dt>{m.label}</dt>
                  {block.options.map((o, k) => (
                    <dd key={o.name} className={k === active ? "is-on" : ""}>
                      <span>{o.name}</span>
                      <i style={{ width: `${(o.values[i] / Math.max(...values)) * 100}%` }} />
                      <b>
                        {format(o.values[i])}
                        {m.unit}
                        {best === o.values[i] && <em>better</em>}
                      </b>
                    </dd>
                  ))}
                </div>
              );
            })}
          </dl>
          <p className="cs-verdict">{block.verdict}</p>
        </div>
      </div>
      {block.board && (
        <figure className="cs-sections">
          <div>
            <ShotButton shot={block.board} sizes="(max-width: 1400px) 95vw, 1270px" className="is-paper" />
            <figcaption>{block.board.caption}</figcaption>
          </div>
        </figure>
      )}
    </div>
  );
}

/* ---------- Tabs with a drawing ---------- */

function Tabs({ block }: { block: Of<"tabs"> }) {
  const [active, setActive] = useState(0);
  const tab = block.tabs[active];
  const id = useId();
  return (
    <div>
      <div className="cs-tabs" role="tablist" aria-label={block.title}>
        {block.tabs.map((t, i) => (
          <button
            key={t.label}
            type="button"
            role="tab"
            id={`${id}-t${i}`}
            aria-selected={i === active}
            aria-controls={`${id}-p`}
            tabIndex={i === active ? 0 : -1}
            onClick={() => setActive(i)}
            onKeyDown={(e) => {
              const step = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
              if (!step) return;
              const next = (i + step + block.tabs.length) % block.tabs.length;
              setActive(next);
              (e.currentTarget.parentElement?.children[next] as HTMLElement).focus();
            }}
          >
            {t.label}
          </button>
        ))}
      </div>
      <div key={active} id={`${id}-p`} role="tabpanel" aria-labelledby={`${id}-t${active}`} className="cs-swap cs-tabpanel">
        <ShotButton shot={tab.shot} all={block.tabs.map((t) => t.shot)} sizes="(max-width: 1024px) 90vw, 820px" className="is-paper" />
        <div>
          <h3>{tab.label}</h3>
          <p>{tab.text}</p>
          <Rows rows={tab.rows} />
        </div>
      </div>
    </div>
  );
}

/* ---------- Before and after ---------- */

function Compare({ block }: { block: Of<"compare"> }) {
  const [split, setSplit] = useState(50);
  const { before, after } = block;
  return (
    <div>
      <div className="cs-compare" style={{ aspectRatio: `${after.shot.width} / ${after.shot.height}` }}>
        <Image src={after.shot.src} alt={after.shot.alt} fill sizes="(max-width: 1400px) 95vw, 1270px" />
        <div style={{ clipPath: `inset(0 ${100 - split}% 0 0)` }}>
          <Image src={before.shot.src} alt={before.shot.alt} fill sizes="(max-width: 1400px) 95vw, 1270px" />
        </div>
        <span className="is-before">{before.label}</span>
        <span className="is-after">{after.label}</span>
        <i style={{ left: `${split}%` }} aria-hidden="true" />
        <input type="range" min="0" max="100" value={split} onChange={(e) => setSplit(Number(e.target.value))} aria-label={`Compare ${before.label} with ${after.label}`} />
      </div>
      <table className="cs-table">
        <thead>
          <tr>
            <th scope="col">What changed</th>
            <th scope="col">{before.label}</th>
            <th scope="col">{after.label}</th>
          </tr>
        </thead>
        <tbody>
          {block.changes.map(([label, a, b]) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              <td>{a}</td>
              <td>{b}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {block.sections && (
        <div className="cs-sections">
          {block.sections.map((s) => (
            <figure key={s.src}>
              <ShotButton shot={s} all={block.sections} sizes="(max-width: 1400px) 95vw, 1270px" className="is-paper" />
              <figcaption>{s.caption}</figcaption>
            </figure>
          ))}
        </div>
      )}
    </div>
  );
}

/* ---------- Gallery ---------- */

function Gallery({ block }: { block: Of<"gallery"> }) {
  return (
    <ul className="cs-gallery">
      {block.shots.map((s) => (
        <li key={s.src} style={{ flexGrow: s.width / s.height, flexBasis: `${(s.width / s.height) * 260}px` }}>
          <ShotButton shot={s} all={block.shots} sizes="(max-width: 640px) 95vw, 600px" />
          <p>{s.caption}</p>
        </li>
      ))}
    </ul>
  );
}

/* ---------- Drawing register ---------- */

function Register({ block }: { block: Of<"register"> }) {
  const [active, setActive] = useState(0);
  const group = block.groups[active];
  const max = Math.max(...group.counts);
  const totalOf = (counts: number[]) => counts.reduce((a, b) => a + b, 0);
  return (
    <div className="cs-register">
      <div className="cs-packages" role="group" aria-label="Packages">
        {block.groups.map((g, i) => (
          <button key={g.code} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
            <b>{totalOf(g.counts)}</b>
            <span>{g.name}</span>
            <span className="cs-sheets" aria-hidden="true">
              {Array.from({ length: totalOf(g.counts) }, (_, k) => (
                <i key={k} />
              ))}
            </span>
          </button>
        ))}
      </div>
      <div key={active} className="cs-swap cs-package">
        <h3>{group.name}</h3>
        <p>{group.text}</p>
        <dl>
          {block.kinds.map((kind, i) => (
            <div key={kind}>
              <dt>{kind}</dt>
              <dd>
                <i style={{ width: `${(group.counts[i] / max) * 100}%` }} />
                <b>{group.counts[i]}</b>
              </dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="cs-note">{block.note}</p>
    </div>
  );
}

function Body({ block }: { block: CaseBlock }) {
  switch (block.type) {
    case "tower":
      return <Tower block={block} />;
    case "bars":
      return <Bars block={block} />;
    case "options":
      return <Options block={block} />;
    case "tabs":
      return <Tabs block={block} />;
    case "compare":
      return <Compare block={block} />;
    case "gallery":
      return <Gallery block={block} />;
    case "register":
      return <Register block={block} />;
  }
}

export function CaseStudyBlocks({ study }: { study: CaseStudy }) {
  return (
    <>
      {study.blocks.map((block) => (
        <section key={block.title} className="cs-block">
          <Container>
            <h2 className="font-display text-[clamp(1.9rem,4vw,3.2rem)] font-medium leading-[1.08] text-ink">{block.title}</h2>
            <p className="cs-lead">{block.intro}</p>
            <Body block={block} />
          </Container>
        </section>
      ))}
      {study.credits && (
        <Container>
          <p className="cs-credits">{study.credits}</p>
        </Container>
      )}
    </>
  );
}
