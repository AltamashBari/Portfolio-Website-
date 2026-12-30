"use client";

import { useState, type ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";
import { playbooks, suite, type AutomationTool } from "@/lib/automation";

const ICONS: Record<AutomationTool["icon"], ReactNode> = {
  lintel: <path d="M3 21V4h18v17M8 21V11h8v10M6 8.5h12" />,
  roof: <path d="M2.5 13 12 5l9.5 8M5 11v9h14v-9M12 5v15" />,
  tag: <path d="M3 12V4h8l10 10-8 8zM7.5 8.5v0" />,
  dimension: <path d="M3 6v12M21 6v12M3 12h18M6 9.5 3 12l3 2.5M18 9.5l3 2.5-3 2.5" />,
  room: <path d="M4 4h16v16h-6M4 4v16h5M9 20a5 5 0 0 1 5-5v5M7.5 7.5h9" />,
  rooms: <path d="M3 4h18v16H3zM12 4v7M3 11h12M15 20v-9h6" />,
  building: <path d="M4 21h16M6 21V9l6-3 6 3v12M6 13h12M6 17h12" />,
  eye: <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6S2 12 2 12ZM12 9.5a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z" />,
  search: <path d="M10.5 4a6.5 6.5 0 1 0 0 13 6.5 6.5 0 0 0 0-13ZM15.5 15.5 21 21" />,
  check: <path d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18ZM8 12.5l2.800 2.800L16 9.5" />,
};

/** AI and scripting, shown as the ribbon of Bari's own Revit extension. */
export function Automation() {
  const [active, setActive] = useState(0);
  const tool = suite[active];
  const panels = [...new Set(suite.map((t) => t.panel))];

  return (
    <section id="automation" className="py-[var(--spacing-section)]">
      <Container>
        <Reveal className="max-w-2xl">
          <h2 className="font-display text-[clamp(2rem,4.5vw,3.6rem)] font-medium leading-[1.05] tracking-[-0.01em]">
            I build my own tools, with AI.
          </h2>
          <p className="mt-5 leading-relaxed text-brown">
            A lot of BIM work is repetition. I use AI every day to write scripts and test ideas faster, so tagging,
            dimensioning and checking take less of the week and design gets more of it. I know what these tools should
            do because I have done the same work by hand.
          </p>
        </Reveal>

        <Reveal className="mt-12">
          <div className="rb">
            <div className="rb-tab">
              <span>Bari Automation Suite</span>
              <em>In development, 10 tools being tested in Revit</em>
            </div>
            <div className="rb-panels" role="group" aria-label="Tools in the suite">
              {panels.map((panel) => (
                <div key={panel} className="rb-panel">
                  <div>
                    {suite.map((t, i) =>
                      t.panel === panel ? (
                        <button key={t.name} type="button" aria-pressed={i === active} onClick={() => setActive(i)}>
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                            {ICONS[t.icon]}
                          </svg>
                          {t.name}
                        </button>
                      ) : null,
                    )}
                  </div>
                  <p>{panel}</p>
                </div>
              ))}
            </div>
            <div key={active} className="cs-swap rb-info" aria-live="polite">
              <div>
                <h3>{tool.name}</h3>
                <p>{tool.does}</p>
              </div>
              <div>
                <h4>Replaces</h4>
                <p>{tool.saves}</p>
              </div>
            </div>
          </div>
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1fr_1.6fr] lg:gap-16">
          <Reveal>
            <h3 className="font-display text-2xl text-ink md:text-3xl">Rules I set for every tool</h3>
            <ul className="rb-rules">
              <li>Show a preview and ask before changing the model</li>
              <li>Never touch anything a person has placed</li>
              <li>Safe to run twice, and undone in one step</li>
            </ul>
          </Reveal>
          <Reveal delay={0.05}>
            <h3 className="font-display text-2xl text-ink md:text-3xl">Playbooks and scripts</h3>
            <p className="mt-3 max-w-xl leading-relaxed text-brown/85">
              Written methods that teach an AI assistant to work the way I do, so the result follows my standards.
            </p>
            <dl className="rb-books">
              {playbooks.map((p) => (
                <div key={p.name}>
                  <dt>{p.name}</dt>
                  <dd>{p.text}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
