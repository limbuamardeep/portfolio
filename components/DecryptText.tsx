"use client";

import * as React from "react";

const GLYPHS = "ABCDEF0123456789#$%&@";
const FRAME_MS = 35;
const FRAMES = 16;

export function DecryptText({ text }: { text: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const timer = React.useRef<number | undefined>(undefined);

  const play = React.useCallback(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.clearInterval(timer.current);
    let frame = 0;
    timer.current = window.setInterval(() => {
      frame += 1;
      const settled = Math.floor((frame / FRAMES) * text.length);
      // Written straight to the DOM so sixteen frames do not mean sixteen renders.
      if (ref.current) {
        ref.current.textContent = Array.from(text, (letter, index) =>
          index < settled || letter === " "
            ? letter
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        ).join("");
      }
      if (frame >= FRAMES) window.clearInterval(timer.current);
    }, FRAME_MS);
  }, [text]);

  React.useEffect(() => {
    if (!ref.current) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        play();
      },
      { rootMargin: "0px 0px -15% 0px" },
    );
    observer.observe(ref.current);
    return () => {
      observer.disconnect();
      window.clearInterval(timer.current);
    };
  }, [play]);

  return (
    <>
      <span className="sr-only">{text}</span>
      <span
        ref={ref}
        aria-hidden="true"
        onPointerEnter={play}
        className="inline-block transition-colors hover:text-panel-accent"
      >
        {text}
      </span>
    </>
  );
}
