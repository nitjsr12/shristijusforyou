"use client";

import confetti from "canvas-confetti";

const COLORS = ["#f43f5e", "#fb7185", "#fda4af", "#fff1f2", "#e11d48"];

export function fireConfetti(duration = 3000) {
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 3,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.7 },
      colors: COLORS,
    });
    confetti({
      particleCount: 3,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.7 },
      colors: COLORS,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}

export function heartBurst() {
  confetti({
    particleCount: 120,
    spread: 100,
    origin: { y: 0.6 },
    colors: COLORS,
    shapes: ["circle"],
  });
}

export function fireworks() {
  const count = 200;
  const defaults = { origin: { y: 0.7 }, colors: COLORS };

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({
      ...defaults,
      ...opts,
      particleCount: Math.floor(count * particleRatio),
    });
  }

  fire(0.25, { spread: 26, startVelocity: 55 });
  fire(0.2, { spread: 60 });
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8 });
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2 });
  fire(0.1, { spread: 120, startVelocity: 45 });
}

export function heartRain() {
  const duration = 4000;
  const end = Date.now() + duration;

  const frame = () => {
    confetti({
      particleCount: 2,
      angle: 270,
      spread: 40,
      origin: { x: Math.random(), y: 0 },
      colors: COLORS,
      gravity: 0.8,
      scalar: 1.2,
      drift: Math.random() * 0.5 - 0.25,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  };
  frame();
}
