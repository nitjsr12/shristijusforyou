"use client";

import { motion } from "framer-motion";
import { useMemo } from "react";

const HEARTS = ["❤️", "💕", "💖", "💗", "💝", "🩷"];

interface Heart {
  id: number;
  emoji: string;
  left: string;
  top: string;
  delay: number;
  duration: number;
  size: string;
}

export default function FloatingHearts({ count = 12 }: { count?: number }) {
  const hearts = useMemo<Heart[]>(
    () =>
      Array.from({ length: count }, (_, i) => ({
        id: i,
        emoji: HEARTS[i % HEARTS.length],
        left: `${5 + Math.random() * 90}%`,
        top: `${5 + Math.random() * 90}%`,
        delay: Math.random() * 4,
        duration: 5 + Math.random() * 4,
        size: `${0.8 + Math.random() * 1.2}rem`,
      })),
    [count]
  );

  return (
    <div
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
      aria-hidden="true"
    >
      {hearts.map((heart) => (
        <motion.span
          key={heart.id}
          className="absolute select-none opacity-30 dark:opacity-20"
          style={{
            left: heart.left,
            top: heart.top,
            fontSize: heart.size,
          }}
          animate={{
            y: [0, -25, 0],
            rotate: [0, 10, -5, 0],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "easeInOut",
          }}
        >
          {heart.emoji}
        </motion.span>
      ))}
    </div>
  );
}
