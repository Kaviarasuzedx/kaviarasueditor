"use client";

import { useEffect } from "react";
import Lenis from "lenis";

export function SmoothScroll() {
  useEffect(() => {
    const desktopMotion = window.matchMedia("(any-pointer: fine) and (prefers-reduced-motion: no-preference)");
    let disable: (() => void) | undefined;

    function update() {
      disable?.();
      disable = undefined;
      if (!desktopMotion.matches) return;

      const scroll = new Lenis({
        autoRaf: true,
        duration: 0.18,
        easing: (progress) => 1 - (1 - progress) ** 3,
        allowNestedScroll: true,
        virtualScroll: ({ event, deltaX, deltaY }) => {
          const smooth = event instanceof WheelEvent
            && event.cancelable && !event.defaultPrevented
            && !event.altKey && !event.ctrlKey && !event.metaKey && !event.shiftKey
            && Math.abs(deltaY) > Math.abs(deltaX)
            && !document.querySelector("dialog[open]");
          if (!smooth || (scroll.direction !== 0 && scroll.direction !== Math.sign(deltaY))) interrupt();
          return smooth;
        },
      });

      function interrupt() {
        if (scroll.isScrolling !== "smooth") return;
        scroll.stop();
        scroll.start();
      }

      const listeners = new AbortController();
      const options = { signal: listeners.signal, capture: true, passive: true };
      window.addEventListener("pointerdown", interrupt, options);
      window.addEventListener("keydown", interrupt, options);
      window.addEventListener("popstate", interrupt, options);
      window.addEventListener("click", (event) => {
        if (event.target instanceof Element && event.target.closest("a[href]")) interrupt();
      }, options);

      disable = () => {
        listeners.abort();
        scroll.destroy();
      };
    }

    update();
    desktopMotion.addEventListener("change", update);
    return () => {
      desktopMotion.removeEventListener("change", update);
      disable?.();
    };
  }, []);

  return null;
}
