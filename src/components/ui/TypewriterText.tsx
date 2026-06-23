"use client";

import { useEffect, useState } from "react";

interface TypewriterTextProps {
  texts: string[];
  speed?: number;
  pauseBetween?: number;
  className?: string;
  onComplete?: () => void;
  once?: boolean;
}

export default function TypewriterText({
  texts,
  speed = 40,
  pauseBetween = 2000,
  className = "",
  onComplete,
  once = false,
}: TypewriterTextProps) {
  const [textIndex, setTextIndex] = useState(0);
  const [charIndex, setCharIndex] = useState(0);
  const [display, setDisplay] = useState("");
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (done && once) return;

    const current = texts[textIndex];
    if (!current) return;

    if (charIndex < current.length) {
      const timer = setTimeout(() => {
        setDisplay(current.slice(0, charIndex + 1));
        setCharIndex((c) => c + 1);
      }, speed);
      return () => clearTimeout(timer);
    }

    const isLast = textIndex >= texts.length - 1;
    if (isLast) {
      setDone(true);
      onComplete?.();
      if (once) return;
    }

    const pause = setTimeout(() => {
      if (isLast && !once) {
        setTextIndex(0);
        setCharIndex(0);
        setDisplay("");
      } else if (!isLast) {
        setTextIndex((i) => i + 1);
        setCharIndex(0);
        setDisplay("");
      }
    }, pauseBetween);

    return () => clearTimeout(pause);
  }, [charIndex, textIndex, texts, speed, pauseBetween, onComplete, once, done]);

  return (
    <span className={className}>
      {display}
      {!done && (
        <span className="inline-block w-0.5 h-[1em] bg-rose-500 ml-0.5 animate-pulse align-middle" />
      )}
    </span>
  );
}
