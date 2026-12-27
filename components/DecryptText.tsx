"use client";

import * as React from "react";

const GLYPHS = "abcdef0123456789#$";
const FRAME_MS = 35;
const FRAMES = 16;

export function DecryptText({ text }: { text: string }) {
  const ref = React.useRef<HTMLSpanElement>(null);
  const timer = React.useRef<number | undefined>(undefined);

  const play = React.useCallback(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    window.clearInterval(timer.current);
    const words = text.split(" ");
    const spans = Array.from(ref.current?.querySelectorAll("span") ?? []);
    // Hold each word at its real width so scrambled glyphs never move the layout.
    spans.forEach((span, index) => {
      span.textContent = words[index];
      span.style.width = "";
    });
    const widths = spans.map((span) => span.getBoundingClientRect().width);
    spans.forEach((span, index) => {
      span.style.width = `${widths[index]}px`;
    });
    let frame = 0;
    timer.current = window.setInterval(() => {
      frame += 1;
      const settled = Math.floor((frame / FRAMES) * text.length);
      // Written straight to the DOM so sixteen frames do not mean sixteen renders.
      let offset = 0;
      spans.forEach((span, wordIndex) => {
        const start = offset;
        const word = words[wordIndex];
        span.textContent = Array.from(word, (letter, index) =>
          start + index < settled
            ? letter
            : GLYPHS[Math.floor(Math.random() * GLYPHS.length)],
        ).join("");
        offset += word.length + 1;
      });
      if (frame >= FRAMES) {
        window.clearInterval(timer.current);
        spans.forEach((span) => {
          span.style.width = "";
        });
      }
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
        key={text}
        ref={ref}
        aria-hidden="true"
        onPointerEnter={play}
      >
        {text.split(" ").map((word, index) => (
          <React.Fragment key={index}>
            {index > 0 && " "}
            <span className="inline-block whitespace-nowrap">{word}</span>
          </React.Fragment>
        ))}
      </span>
    </>
  );
}
