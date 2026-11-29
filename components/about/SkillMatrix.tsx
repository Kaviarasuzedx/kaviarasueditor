"use client";

import { useEffect, useRef, type PointerEvent } from "react";
import { creativeSkills, type SkillIcon } from "@/data/about";
import { Reveal } from "@/components/sections/Reveal";
import styles from "./SkillMatrix.module.css";

const shots = [
  { name: "Wide", framing: styles.wideShot },
  { name: "Medium", framing: styles.mediumShot },
  { name: "Close-up", framing: styles.closeShot },
];

const editTracks = [
  { name: "V2", clips: [30, 23, 36] },
  { name: "V1", clips: [20, 34, 16, 24] },
  { name: "A1", clips: [54, 39] },
];

// Fixed pixel heights keep the waveform identical during server rendering and hydration.
const waveformHeights = [
  8, 110, 33, 91, 47, 60, 43, 28, 20, 10, 31, 14, 66, 16,
  91, 42, 97, 69, 84, 86, 58, 85, 29, 64, 10, 30, 9, 23,
  23, 50, 53, 60, 84, 51, 106, 28, 111, 15, 95, 33, 65,
];

function Shot({ framing }: { framing: string }) {
  return <span className={`${styles.shot} ${framing}`}><i className={styles.subject} /></span>;
}

function SkillArt({ type }: { type: SkillIcon }) {
  switch (type) {
    case "cut":
      return (
        <div className={styles.workspace}>
          <div className={styles.toolbar}><span>Sequence 01</span><span>00:00:12:08</span></div>
          <div className={styles.editPanels}>
            <div className={styles.mediaBin}>
              <span>Media</span>
              <div>{shots.map(({ name, framing }) => <Shot key={name} framing={framing} />)}</div>
            </div>
            <div className={styles.monitor}>
              <Shot framing={styles.mediumShot} />
              <span className={styles.transport}>|◂&ensp; ▶ &ensp;▸|</span>
            </div>
            <div className={styles.meters}><i /><i /></div>
          </div>
          <div className={styles.timeline}>
            <div className={styles.ruler} />
            <div className={styles.playhead} />
            {editTracks.map(({ name, clips }) => (
              <div className={styles.track} key={name}>
                <span>{name}</span>
                {clips.map((width, index) => <i key={index} style={{ flexBasis: `${width}%` }} />)}
              </div>
            ))}
          </div>
        </div>
      );
    case "palette":
      return (
        <div className={`${styles.workspace} ${styles.grading}`}>
          <div className={styles.toolbar}><span>Color grade</span><span>RGB</span></div>
          <div className={styles.gradePanels}>
            <div className={styles.gradePreview}><Shot framing={styles.mediumShot} /></div>
            <div className={styles.scope}><i /><i /><i /></div>
          </div>
          <div className={styles.wheels}>
            {["Shadows", "Midtones", "Highlights"].map(range => (
              <div key={range}><i /><span>{range}</span></div>
            ))}
          </div>
        </div>
      );
    case "audio":
      return (
        <div className={styles.wave}>
          {waveformHeights.map((height, index) => (
            <i key={index} style={{ height, animationDelay: `${(index % 9) * 80}ms` }} />
          ))}
        </div>
      );
    case "motion":
      return <><i className={styles.shape} /><i className={styles.shape} /><i className={styles.shape} /></>;
    case "story":
      return (
        <div className={styles.boards}>
          <span>Shot sequence</span>
          <div className={styles.boardRow}>
            {shots.map(({ name, framing }, index) => (
              <div className={styles.board} key={name}>
                <Shot framing={framing} />
                <span>{index + 1} / {name}</span>
              </div>
            ))}
          </div>
        </div>
      );
  }
}

const pointerStyles = ["--mx", "--my", "--rx", "--ry", "--px", "--py"] as const;

function tilt(event: PointerEvent<HTMLElement>) {
  if (event.pointerType !== "mouse" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const tile = event.currentTarget;
  const { left, top, width, height } = tile.getBoundingClientRect();
  const x = (event.clientX - left) / width;
  const y = (event.clientY - top) / height;
  const values = [`${x * 100}%`, `${y * 100}%`, `${(0.5 - y) * 7}deg`, `${(x - 0.5) * 7}deg`, `${(x - 0.5) * 16}px`, `${(y - 0.5) * 12}px`];
  pointerStyles.forEach((property, index) => tile.style.setProperty(property, values[index]));
}

function resetTilt(event: PointerEvent<HTMLElement>) {
  pointerStyles.forEach(property => event.currentTarget.style.removeProperty(property));
}

export function SkillMatrix() {
  const grid = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!grid.current || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) entry.target.toggleAttribute("data-craft-playing", entry.isIntersecting);
    });

    grid.current.querySelectorAll("[data-craft-tile]").forEach(tile => observer.observe(tile));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="about-skills" className={styles.section} aria-labelledby="skills-title">
      <div className={`site-container ${styles.container}`}>
        <Reveal>
          <p className="eyebrow">The creative approach / 01</p>
          <h2 id="skills-title" className={`font-display ${styles.title}`}>Crafted with <span>intention.</span></h2>
        </Reveal>
        <div ref={grid} className={styles.grid}>
          {creativeSkills.map((skill, index) => (
            <Reveal key={skill.number} className={index === 0 ? styles.wide : index === 1 ? styles.side : undefined}>
              <article className={styles.tile} data-craft-tile={skill.icon} onPointerMove={tilt} onPointerLeave={resetTilt} onPointerCancel={resetTilt}>
                <span className={styles.number} aria-hidden="true">/{skill.number}</span>
                <div className={styles.art} aria-hidden="true"><SkillArt type={skill.icon} /></div>
                <h3>{skill.title}</h3>
                <p>{skill.description}</p>
              </article>
            </Reveal>
          ))}
          <Reveal className={styles.full}>
            <article className={`${styles.tile} ${styles.statement}`} onPointerMove={tilt} onPointerLeave={resetTilt} onPointerCancel={resetTilt}>
              <div className={styles.orbit} aria-hidden="true" />
              <small>Made to connect</small>
              <strong>Picture. Sound. <span>Feeling.</span></strong>
              <p>Never separate. Always in sync.</p>
            </article>
          </Reveal>
        </div>
        <p className={styles.foot}>Every frame has a purpose</p>
      </div>
    </section>
  );
}
