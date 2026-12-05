"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type MouseEvent } from "react";
import { Reveal } from "@/components/sections/Reveal";

const videos = [
  {
    id: "cartoon", vimeoId: "1251934828", image: "cartoon.webp", theme: "",
    title: "The Firefly at Dusk", format: "Fantasy anime", runtime: "0:10", seconds: 10,
    description: "A boy discovers a glowing firefly in a twilight meadow.",
    specs: [
      ["AI model", "Kling AI"], ["Total duration", "10 seconds (5s + 5s)"], ["Aspect ratio", "16:9"],
      ["Style", "Cinematic Japanese 2D anime"], ["Genre", "Magical fantasy, emotional adventure"],
    ],
  },
  {
    id: "cola", vimeoId: "1251934826", image: "coca-cola-ad.webp", theme: "ai-video-card--commercial",
    title: "Coca-Cola in Cold Light", format: "Product commercial", runtime: "0:30", seconds: 30,
    description: "A macro product spot catches the light on a chilled Coca-Cola can.",
    specs: [
      ["Model", "Google Flow — Omni Flash 1.2"], ["Total duration", "30 seconds"], ["Individual clips", "10 seconds × 3"],
      ["Aspect ratio", "16:9"], ["Visual style", "Hollywood-grade photorealistic product commercial"],
    ],
  },
  {
    id: "signal", vimeoId: "1251943400", image: "the-unknown-signal.webp", theme: "ai-video-card--thriller",
    title: "The Unknown Signal", format: "Sci-fi thriller", runtime: "0:10", seconds: 10,
    description: "A lone figure sweeps a dark industrial corridor with a flashlight.",
    specs: [
      ["AI model", "Seedance 2 Mini"], ["Total duration", "10 seconds"], ["Aspect ratio", "16:9"],
      ["Genre", "Sci-fi thriller"], ["Visual style", "Photorealistic live-action Hollywood film"],
      ["Audio", "Natural sound effects and character dialogue only"],
    ],
  },
] as const;

type Video = (typeof videos)[number];

export function AIVideos() {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLAnchorElement | null>(null);
  const [active, setActive] = useState<Video | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (active && dialog && !dialog.open) {
      dialog.showModal();
      dialog.scrollTop = 0;
      buttonRef.current?.focus({ preventScroll: true });
    }
  }, [active]);

  function openVideo(event: MouseEvent<HTMLAnchorElement>, video: Video) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || !dialogRef.current?.showModal) return;
    event.preventDefault();
    triggerRef.current = event.currentTarget;
    setActive(video);
  }

  function closeVideo() {
    setActive(null);
    triggerRef.current?.focus({ preventScroll: true });
    triggerRef.current = null;
  }

  return (
    <section data-scroll-section id="ai-generate" className="py-12 sm:py-16" aria-labelledby="ai-video-title">
      <div className="site-container">
        <Reveal className="mb-8 sm:mb-10">
          <p className="eyebrow mb-5">Generative media</p>
          <h2 id="ai-video-title" className="section-title">AI-generated <span className="text-accent">videos</span></h2>
        </Reveal>
        <div className="ai-video-showcase">
          {videos.map((video) => (
            <article key={video.id} className={`ai-video-card rounded-card ${video.theme}`} aria-labelledby={`ai-film-${video.id}`}>
              <div className="ai-video-frame">
                <a
                  className="ai-video-poster"
                  href={`https://vimeo.com/${video.vimeoId}?share=copy&fl=sv&fe=ci`}
                  aria-label={`Play ${video.title}, ${video.seconds} seconds`}
                  aria-haspopup="dialog"
                  aria-controls="ai-video-dialog"
                  onClick={(event) => openVideo(event, video)}
                >
                  <Image src={`/ai-technology/${video.image}`} alt="" fill sizes="(max-width: 720px) 90vw, (max-width: 1039px) 45vw, 380px" />
                  <span className="ai-video-runtime" aria-hidden="true">{video.runtime}</span>
                  <span className="ai-video-play" aria-hidden="true">Play film</span>
                </a>
              </div>
              <div className="ai-video-caption">
                <span className="ai-video-format">{video.format}</span>
                <h3 id={`ai-film-${video.id}`}>{video.title}</h3>
                <p className="text-sm leading-6 text-secondary">{video.description}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
      <dialog
        ref={dialogRef}
        id="ai-video-dialog"
        aria-labelledby="ai-video-dialog-title"
        onClose={closeVideo}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
      >
        <header className="ai-video-dialog-header">
          <h3 id="ai-video-dialog-title">{active?.title}</h3>
          <form method="dialog">
            <button ref={buttonRef} className="ai-video-close" type="submit" aria-label="Close video">×</button>
          </form>
        </header>
        {active && (
          <div className="ai-video-dialog-content">
            <div className="ai-video-frame">
              <iframe
                title={`${active.title} video`}
                src={`https://player.vimeo.com/video/${active.vimeoId}?autoplay=1`}
                allow="autoplay; fullscreen; picture-in-picture; encrypted-media"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
              />
            </div>
            <h4>Production settings</h4>
            <dl className="ai-video-specs">
              {active.specs.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
          </div>
        )}
      </dialog>
    </section>
  );
}
