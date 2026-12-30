"use client";

import { useState } from "react";
import { Container } from "@/components/ui/Container";
import type { BuildingDiagram } from "@/lib/diagrams";

/** How far a selected floor slides out of the stack, in drawing units. */
const SLIDE = 128;

/**
 * Exploded diagram that opens floor by floor. The list is the real control
 * (keyboard and screen reader); clicking the drawing is a shortcut to it.
 */
export function BuildingExplorer({ diagram }: { diagram: BuildingDiagram }) {
  const [active, setActive] = useState(diagram.initial);
  const { floors } = diagram;
  const level = (i: number) => floors.length - i;

  return (
    <section aria-labelledby="floors-heading" className="pb-[var(--spacing-section)]">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16">
          <div className="bx-sheet">
            <svg viewBox="0 0 905 1240" role="img" aria-label={diagram.alt} className="block h-auto w-full">
              <image href={diagram.base} width="905" height="1240" />
              {floors.map((f, i) =>
                f.area ? (
                  <rect key={f.name} {...{ x: f.area.x, y: f.area.y, width: f.area.w, height: f.area.h }} fill="transparent" className="cursor-pointer" onClick={() => setActive(i)} />
                ) : null,
              )}
              {/* Lowest plate first, so upper floors overlap the ones below. */}
              {floors
                .map((f, i) => ({ f, i }))
                .reverse()
                .map(({ f, i }) =>
                  f.plate ? (
                    <g
                      key={f.name}
                      className={`bx-plate${active === i ? " is-out" : ""}`}
                      style={{ transform: active === i ? `translateX(${SLIDE}px)` : "none" }}
                      onClick={() => setActive(i)}
                    >
                      <image href={f.plate.src} x={f.plate.x} y={f.plate.y} width={f.plate.w} height={f.plate.h} />
                    </g>
                  ) : null,
                )}
              {floors.map((f, i) => (
                <g
                  key={f.name}
                  className="bx-dot"
                  style={{ transform: active === i && f.plate ? `translateX(${SLIDE}px)` : "none" }}
                  onClick={() => setActive(i)}
                >
                  <circle cx={f.dot[0]} cy={f.dot[1]} r={active === i ? 25 : 20} fill={active === i ? "#6a2330" : "#1f2c43"} stroke="#fff" strokeWidth="5" />
                  <text x={f.dot[0]} y={f.dot[1] + 7} textAnchor="middle">
                    {level(i)}
                  </text>
                </g>
              ))}
            </svg>
          </div>

          <div>
            <h2 id="floors-heading" className="font-display text-[clamp(1.8rem,3.6vw,2.9rem)] font-medium leading-[1.1] text-ink">
              Open it up, floor by floor
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-brown/85">
              Choose a level to slide it out of the building.
            </p>
            <ol className="mt-8 border-b border-stone">
              {floors.map((f, i) => {
                const on = active === i;
                return (
                  <li key={f.name} className="border-t border-stone">
                    <button
                      type="button"
                      aria-expanded={on}
                      aria-controls={`floor-${i}`}
                      onClick={() => setActive(i)}
                      className="flex w-full items-center gap-4 py-4 text-left"
                    >
                      <span aria-hidden="true" className={`bx-num${on ? " is-on" : ""}`}>
                        {level(i)}
                      </span>
                      <span className={`font-display text-2xl transition-colors ${on ? "text-navy" : "text-ink/75"}`}>
                        {f.name}
                      </span>
                    </button>
                    <div id={`floor-${i}`} hidden={!on} className="bx-body pb-6 pl-14">
                      <p className="max-w-md leading-relaxed text-brown">{f.summary}</p>
                      <ul className="tk-chips mt-4">
                        {f.rooms.map((room) => (
                          <li key={room}>{room}</li>
                        ))}
                      </ul>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </Container>
    </section>
  );
}
