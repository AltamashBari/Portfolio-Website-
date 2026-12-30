"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Shot } from "@/lib/caseStudies";
import type { Slide } from "@/lib/slides";

/** Opens the zoom viewer from anywhere on a project page. */
export function openLightbox(shots: Shot[], index = 0) {
  window.dispatchEvent(new CustomEvent("lightbox", { detail: { shots, index } }));
}

/** Original file behind a next/image URL, so zooming shows full detail. */
function originalSrc(img: HTMLImageElement) {
  const url = new URL(img.currentSrc || img.src, window.location.href);
  return url.searchParams.get("url") ?? url.pathname;
}

function Lightbox() {
  const ref = useRef<HTMLDialogElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const [shots, setShots] = useState<Shot[]>([]);
  const [index, setIndex] = useState(0);
  const [zoomed, setZoomed] = useState(false);
  const shot = shots[index];

  const go = useCallback(
    (step: number) => {
      setZoomed(false);
      setIndex((i) => (i + step + shots.length) % Math.max(shots.length, 1));
    },
    [shots.length],
  );

  useEffect(() => {
    const open = (e: Event) => {
      const { shots: list, index: at } = (e as CustomEvent<{ shots: Shot[]; index: number }>).detail;
      setShots(list);
      setIndex(at);
      setZoomed(false);
      if (!ref.current?.open) ref.current?.showModal();
    };
    // Older project images are plain figures: make every one of them zoomable.
    const onClick = (e: MouseEvent) => {
      const img = e.target as HTMLElement;
      if (!(img instanceof HTMLImageElement) || img.closest("a, button, dialog, .day")) return;
      const all = [...document.querySelectorAll<HTMLImageElement>("article img")].filter(
        (el) => !el.closest("a, button, dialog, .day"),
      );
      const list = all.map((el) => ({
        src: originalSrc(el),
        width: el.naturalWidth || 1600,
        height: el.naturalHeight || 1100,
        alt: el.alt,
        caption: el.closest("figure")?.querySelector("figcaption")?.textContent ?? el.alt,
      }));
      window.dispatchEvent(new CustomEvent("lightbox", { detail: { shots: list, index: all.indexOf(img) } }));
    };
    const article = document.querySelector("article");
    window.addEventListener("lightbox", open);
    article?.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("lightbox", open);
      article?.removeEventListener("click", onClick);
    };
  }, []);

  function toggleZoom(e: React.MouseEvent<HTMLImageElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    const fx = (e.clientX - box.left) / box.width;
    const fy = (e.clientY - box.top) / box.height;
    const next = !zoomed;
    setZoomed(next);
    if (next)
      requestAnimationFrame(() => {
        const s = stage.current;
        if (s) s.scrollTo(fx * s.scrollWidth - s.clientWidth / 2, fy * s.scrollHeight - s.clientHeight / 2);
      });
  }

  return (
    <dialog
      ref={ref}
      className="lb"
      aria-label="Image viewer"
      onKeyDown={(e) => {
        if (e.key === "ArrowRight") go(1);
        if (e.key === "ArrowLeft") go(-1);
      }}
    >
      {shot && (
        <>
          <div ref={stage} className={`lb-stage${zoomed ? " is-zoomed" : ""}`} onClick={(e) => e.target === e.currentTarget && ref.current?.close()}>
            {/* Shown at full resolution, so the optimiser is bypassed on purpose. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img key={shot.src} src={shot.src} alt={shot.alt} onClick={toggleZoom} />
          </div>
          <div className="lb-bar">
            <p>{shot.caption ?? shot.alt}</p>
            <span className="tabular">
              {index + 1} / {shots.length}
            </span>
            <button type="button" onClick={() => go(-1)} aria-label="Previous image">←</button>
            <button type="button" onClick={() => go(1)} aria-label="Next image">→</button>
            <button type="button" onClick={() => setZoomed((z) => !z)}>{zoomed ? "Fit" : "Zoom"}</button>
            <button type="button" onClick={() => ref.current?.close()}>Close</button>
          </div>
        </>
      )}
    </dialog>
  );
}

function SlideView({ slide }: { slide: Slide }) {
  const shots = slide.shots ?? [];
  if (slide.kind === "cover") {
    return (
      <div className="pr-cover">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {shots[0] && <img src={shots[0].src} alt={shots[0].alt} />}
        <div>
          <p>{slide.kicker}</p>
          <h2>{slide.title}</h2>
          <p className="pr-role">{slide.points?.[0]}</p>
        </div>
      </div>
    );
  }
  if (slide.kind === "end") {
    return (
      <div className="pr-end">
        <h2>{slide.title}</h2>
        {slide.points?.map((p) => <p key={p}>{p}</p>)}
      </div>
    );
  }
  if (slide.kind === "facts") {
    return (
      <div className="pr-plain">
        <h2>{slide.title}</h2>
        <dl className="pr-facts">
          {slide.facts?.map((f) => (
            <div key={f.label}>
              <dt>{f.value}</dt>
              <dd>{f.label}</dd>
            </div>
          ))}
        </dl>
      </div>
    );
  }
  if (slide.kind === "brief") {
    return (
      <div className="pr-plain">
        <h2>{slide.title}</h2>
        <div className="pr-brief">
          {["Challenge", "Approach", "Result"].map((label, i) => (
            <div key={label}>
              <h3>{label}</h3>
              <p>{slide.points?.[i]}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }
  return (
    <div className="pr-content">
      <div className={`pr-shots n${shots.length}`}>
        {shots.length > 0
          ? shots.map((s) => (
              <button key={s.src} type="button" onClick={() => openLightbox(shots, shots.indexOf(s))} aria-label={`Zoom: ${s.caption ?? s.alt}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={s.src} alt={s.alt} />
                {shots.length > 1 && <span>{s.caption ?? s.alt}</span>}
              </button>
            ))
          : slide.facts && (
              <div className="pr-figures">
                {slide.bar && (
                  <div className="pr-chart" aria-hidden="true">
                    {slide.bar.map((b) => (
                      <i key={b.color} style={{ flexGrow: b.value, background: b.color }} />
                    ))}
                  </div>
                )}
                <dl className="pr-facts is-small">
                {slide.facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.value}</dt>
                    <dd>{f.label}</dd>
                  </div>
                ))}
              </dl>
              </div>
            )}
      </div>
      <div className="pr-text">
        <h2>{slide.title}</h2>
        <ul>{slide.points?.map((p) => <li key={p}>{p}</li>)}</ul>
      </div>
    </div>
  );
}

/** Full-screen slides for interviews. Arrow keys, space, or the buttons. */
function Presentation({ slides, title }: { slides: Slide[]; title: string }) {
  const ref = useRef<HTMLDialogElement>(null);
  const next = useRef<HTMLButtonElement>(null);
  const [at, setAt] = useState(0);
  const last = slides.length - 1;
  const go = (step: number) => setAt((i) => Math.max(0, Math.min(last, i + step)));

  function start() {
    setAt(0);
    ref.current?.showModal();
    next.current?.focus();
    document.documentElement.requestFullscreen?.().catch(() => {});
  }
  function finish() {
    ref.current?.close();
  }

  return (
    <>
      <button type="button" className="pr-start" onClick={start}>
        <span aria-hidden="true">▶</span> Present this project
      </button>
      <dialog
        ref={ref}
        className="pr"
        aria-label={`Presentation: ${title}`}
        onClose={() => {
          if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
        }}
        onKeyDown={(e) => {
          if (["ArrowRight", "ArrowDown", "PageDown"].includes(e.key)) go(1);
          else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(e.key)) go(-1);
          else if (e.key === "Home") setAt(0);
          else if (e.key === "End") setAt(last);
          else return;
          e.preventDefault();
        }}
      >
        <div className="pr-stage" key={at}>
          <SlideView slide={slides[at]} />
        </div>
        <div className="pr-bar">
          <span className="pr-progress" style={{ width: `${((at + 1) / slides.length) * 100}%` }} />
          <p>{title}</p>
          <span className="tabular" aria-live="polite">
            {at + 1} / {slides.length}
          </span>
          <button type="button" onClick={() => go(-1)} aria-disabled={at === 0} aria-label="Previous slide">←</button>
          <button ref={next} type="button" onClick={() => go(1)} aria-disabled={at === last} aria-label="Next slide">→</button>
          <button type="button" onClick={finish}>Close</button>
        </div>
      </dialog>
    </>
  );
}

export function ProjectTools({ slides, title }: { slides: Slide[]; title: string }) {
  return (
    <>
      <Presentation slides={slides} title={title} />
      <Lightbox />
    </>
  );
}
