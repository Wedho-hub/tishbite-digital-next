"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";

const MS_PER_CHAR = 45;
const MAX_MS = 1800; // long titles type faster rather than keeping people waiting
const START_DELAY_MS = 250;

// Types `text` out the first time it scrolls into view. The whole string is
// always in the HTML, with the untyped part only made transparent: search
// engines get the full title, and the space is reserved so nothing moves.
// Put aria-label={text} on the heading so screen readers get one clean
// title. app/globals.css (.typed-*) shows everything at once for visitors
// who prefer reduced motion or have JavaScript off.
export default function TypedText({ text }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = Math.min(text.length * MS_PER_CHAR, MAX_MS);
    let frame;
    let start;
    const step = (now) => {
      start ??= now + START_DELAY_MS;
      const progress = Math.min(Math.max((now - start) / duration, 0), 1);
      setCount(Math.round(progress * text.length));
      if (progress < 1) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [inView, text]);

  return (
    <span ref={ref}>
      {text.slice(0, count)}
      {count < text.length && <span className="typed-caret" aria-hidden="true" />}
      <span className="typed-rest">{text.slice(count)}</span>
    </span>
  );
}
