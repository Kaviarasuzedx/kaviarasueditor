"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { Reveal } from "@/components/sections/Reveal";
import { domains, tools } from "./toolkit-data";

const exitPoses = [
  { time: 0, x: 0, y: 0, pitch: 0, opacity: 1 },
  { time: .20, x: -.027, y: .005, pitch: 0, opacity: 1 },
  { time: .32, x: -.049, y: .02, pitch: 0, opacity: 1 },
  { time: .46, x: -.070, y: .075, pitch: 0, opacity: 1 },
  { time: .60, x: -.098, y: .19, pitch: 0, opacity: .99 },
  { time: .70, x: -.114, y: .31, pitch: 0, opacity: .96 },
  { time: .80, x: -.135, y: .51, pitch: -3, opacity: .81 },
  { time: .88, x: -.150, y: .75, pitch: -8, opacity: .58 },
  { time: .94, x: -.161, y: .96, pitch: -14, opacity: .29 },
  { time: 1, x: -.170, y: 1.16, pitch: -21, opacity: 0 },
];

function ToolLogo({ tool }: { tool: (typeof tools)[number] }) {
  const [domain, slug] = tool.brand;
  const [fallback, setFallback] = useState(false);
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const src = fallback ? `https://cdn.simpleicons.org/${slug}` : `https://www.google.com/s2/favicons?domain=${domain}&sz=128`;

  return (
    <div className="toolkit-logo" aria-hidden="true">
      <div className="mark">
        {tool.name === "CVAT" ? <span className="toolkit-cvat-emblem" /> : (
          <>
            {!loaded && <span>{tool.name.slice(0, 2).toUpperCase()}</span>}
            {!failed && (
              // Favicons use multiple external sources and have an initials fallback.
              // eslint-disable-next-line @next/next/no-img-element
              <img key={src} src={src} alt="" loading="lazy" decoding="async" style={{ visibility: loaded ? "visible" : "hidden" }} onLoad={() => setLoaded(true)} onError={() => {
                if (slug && !fallback) setFallback(true);
                else setFailed(true);
              }} />
            )}
          </>
        )}
      </div>
    </div>
  );
}

export function Toolkit() {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const controlsRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    const controls = controlsRef.current;
    const positionLabel = positionRef.current;
    if (!viewport || !track || !controls || !positionLabel) return;

    const cards = Array.from(track.querySelectorAll<HTMLElement>(".toolkit-card"));
    const count = cards.length;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const listeners = new AbortController();
    const options = { signal: listeners.signal };
    let inView = false;
    let paused = false;
    let touchStart: number | undefined;
    let frame = 0;
    let lastTime: number | undefined;
    let position = 0;
    let active = -1;
    let deckWidth = 0;
    let cardHeight = 0;
    let frontCard: HTMLElement | undefined;

    function render(cardPosition: number) {
      const front = Math.floor(cardPosition);
      const phase = cardPosition - front;
      if (frontCard !== cards[front]) {
        frontCard?.removeAttribute("data-front");
        frontCard = cards[front];
        frontCard.setAttribute("data-front", "");
      }
      const sweep = Math.max(0, Math.min(1, (phase - .12) / .46));
      track!.style.setProperty("--toolkit-sweep-x", `${sweep * 510}%`);
      track!.style.setProperty("--toolkit-sweep-opacity", String(Math.sin(sweep * Math.PI) * .78));

      const nextPose = exitPoses.findIndex(({ time }, index) => index > 0 && time >= phase);
      const from = exitPoses[nextPose - 1];
      const to = exitPoses[nextPose];
      const progress = (phase - from.time) / (to.time - from.time);
      const interpolate = (property: "x" | "y" | "pitch" | "opacity") =>
        from[property] + (to[property] - from[property]) * progress;
      const nearest = Math.round(cardPosition) % count;
      if (nearest !== active) {
        active = nearest;
        positionLabel!.textContent = `Tool ${active + 1} of ${count}`;
      }

      cards.forEach((card, index) => {
        if (index === front) {
          const x = interpolate("x") * deckWidth;
          const y = interpolate("y") * cardHeight;
          card.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${y}px), ${phase * 44}px) rotateX(${interpolate("pitch")}deg)`;
          card.style.opacity = String(interpolate("opacity"));
        } else {
          const half = count / 2;
          const offset = (index - cardPosition + half + count) % count - half;
          const x = offset * deckWidth * .155;
          card.style.transform = `translate3d(calc(-50% + ${x}px), calc(-50% + ${offset * 4}px), ${offset * -83}px) rotateY(${offset * -6}deg) rotateZ(${offset * 1.4}deg)`;
          card.style.opacity = String(offset > 0 ? Math.max(0, Math.min(1, (3.7 - offset) * .9)) : 0);
        }
      });
    }

    function fitStack() {
      if (!viewport!.hasAttribute("data-depth")) return;
      deckWidth = viewport!.clientWidth;
      cardHeight = cards[0].offsetHeight;
      render(position);
    }

    function tick(time: number) {
      const delta = lastTime === undefined ? 0 : Math.min(time - lastTime, 50);
      lastTime = time;
      position = (position + delta / (50 * 1000 / 30)) % count;
      render(position);
      frame = requestAnimationFrame(tick);
    }

    function syncPlayback() {
      if (!paused && !reducedMotion.matches && document.activeElement !== viewport && inView && !document.hidden) {
        if (!frame) frame = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(frame);
        frame = 0;
        lastTime = undefined;
      }
    }

    function updateMotion() {
      const enabled = !reducedMotion.matches;
      viewport!.toggleAttribute("data-depth", enabled);
      controls!.hidden = !enabled;
      if (enabled) {
        viewport!.scrollLeft = 0;
        fitStack();
      } else {
        for (const card of cards) {
          card.style.removeProperty("transform");
          card.style.removeProperty("opacity");
        }
        if (active > 0) viewport!.scrollLeft = cards[active].offsetLeft - track!.offsetLeft;
      }
      syncPlayback();
    }

    function selectCard(index: number) {
      position = (index + count) % count;
      render(position);
    }

    controls.addEventListener("click", (event) => {
      const button = event.target instanceof Element ? event.target.closest("button") : null;
      if (!button) return;
      if (button.dataset.toolkitAction === "pause") {
        paused = !paused;
        button.textContent = paused ? "Play" : "Pause";
        syncPlayback();
      } else {
        selectCard(active + Number(button.dataset.toolkitAction));
      }
    }, options);
    viewport.addEventListener("keydown", (event) => {
      if (reducedMotion.matches || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const targets: Record<string, number> = {
        ArrowUp: active - 1, ArrowLeft: active - 1, ArrowDown: active + 1, ArrowRight: active + 1,
        Home: 0, End: count - 1,
      };
      const target = targets[event.key];
      if (typeof target !== "number") return;
      event.preventDefault();
      selectCard(target);
    }, options);
    viewport.addEventListener("focus", syncPlayback, options);
    viewport.addEventListener("blur", syncPlayback, options);
    viewport.addEventListener("pointerdown", (event) => {
      if (event.pointerType === "touch" && !reducedMotion.matches) touchStart = event.clientX;
    }, options);
    viewport.addEventListener("pointerup", (event) => {
      if (touchStart === undefined || event.pointerType !== "touch") return;
      const distance = touchStart - event.clientX;
      touchStart = undefined;
      if (Math.abs(distance) >= 36) selectCard(active + Math.sign(distance));
    }, options);
    viewport.addEventListener("pointercancel", () => { touchStart = undefined; }, options);
    document.addEventListener("visibilitychange", syncPlayback, options);
    reducedMotion.addEventListener("change", updateMotion, options);

    const visibility = new IntersectionObserver(([entry]) => {
      inView = entry.intersectionRatio >= .15;
      syncPlayback();
    }, { threshold: .15 });
    const size = new ResizeObserver(fitStack);
    visibility.observe(viewport);
    size.observe(viewport);
    updateMotion();

    return () => {
      listeners.abort();
      visibility.disconnect();
      size.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section data-scroll-section id="ai-toolkit" className="border-b border-stroke py-12 sm:py-16" aria-labelledby="toolkit-title">
      <div className="site-container grid items-center gap-8 lg:grid-cols-[minmax(0,4fr)_minmax(0,6fr)] lg:gap-12">
        <Reveal className="min-w-0">
          <p className="eyebrow mb-5">Technology index</p>
          <h2 id="toolkit-title" className="section-title">The technology <span className="text-accent">express.</span></h2>
          <p className="mt-5 max-w-md text-sm leading-7 text-secondary sm:text-base">Browse tools for generating media, finishing edits, and evaluating AI output.</p>
          <ul className="toolkit-domains" aria-label="Technology domains">
            {Object.entries(domains).map(([category, description]) => (
              <li className="toolkit-domain" key={category}>
                <strong>{category}</strong>
                <span className="toolkit-domain-count">{String(tools.filter((tool) => tool.category === category).length).padStart(2, "0")}</span>
                <small>{description}</small>
              </li>
            ))}
          </ul>
        </Reveal>
        <div className="toolkit-showcase">
          <div ref={viewportRef} className="toolkit-viewport" role="region" aria-label="Technology tools" tabIndex={0}>
            <div ref={trackRef} className="toolkit-track">
              {tools.map((tool) => {
                const [motif, accent, angle, lightCenter, radius] = tool.design;
                const style = {
                  "--card-accent": accent, "--art-angle": `${angle}deg`,
                  "--art-x": `${lightCenter}%`, "--badge-radius": radius,
                } as CSSProperties;
                return (
                  <article key={tool.name} className="toolkit-card" data-art={motif} style={style}>
                    <div className="toolkit-art" aria-hidden="true" />
                    <span className="toolkit-category">{tool.category}</span>
                    <ToolLogo tool={tool} />
                    <div className="toolkit-card-copy"><h3>{tool.name}</h3><p>{tool.description}</p></div>
                  </article>
                );
              })}
            </div>
          </div>
          <div ref={controlsRef} className="toolkit-controls" hidden>
            <button type="button" data-toolkit-action="-1" aria-label="Previous tool">←</button>
            <span ref={positionRef} className="toolkit-position">Tool 1 of {tools.length}</span>
            <button type="button" data-toolkit-action="1" aria-label="Next tool">→</button>
            <button type="button" data-toolkit-action="pause">Pause</button>
          </div>
        </div>
      </div>
    </section>
  );
}
