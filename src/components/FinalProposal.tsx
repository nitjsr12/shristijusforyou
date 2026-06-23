"use client";

import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { proposalData } from "@/data/site-data";
import { fireConfetti, heartBurst, fireworks, heartRain } from "@/lib/confetti";

export default function FinalProposal() {
  const [phase, setPhase] = useState<"intro" | "question" | "success">("intro");
  const [visibleParagraphs, setVisibleParagraphs] = useState(0);
  const [noPos, setNoPos] = useState({ x: 0, y: 0 });
  const wrapRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (phase !== "intro") return;
    if (visibleParagraphs >= proposalData.paragraphs.length) {
      const t = setTimeout(() => setPhase("question"), 1500);
      return () => clearTimeout(t);
    }
    const t = setTimeout(
      () => setVisibleParagraphs((v) => v + 1),
      visibleParagraphs === 0 ? 800 : 1200
    );
    return () => clearTimeout(t);
  }, [visibleParagraphs, phase]);

  const moveNoButton = () => {
    const wrap = wrapRef.current;
    if (!wrap) return;
    const rect = wrap.getBoundingClientRect();
    const maxX = rect.width - 100;
    const maxY = rect.height - 50;
    setNoPos({
      x: 10 + Math.random() * Math.max(0, maxX - 20),
      y: 10 + Math.random() * Math.max(0, maxY - 10),
    });
  };

  const handleYes = () => {
    setPhase("success");
    fireConfetti(4000);
    heartBurst();
    setTimeout(fireworks, 400);
    setTimeout(heartRain, 800);
    setTimeout(fireConfetti, 1200);

    const audio = new Audio(proposalData.yesMusicUrl);
    audioRef.current = audio;
    audio.play().catch(() => {});

    try {
      const key = proposalData.analyticsKey;
      const existing = localStorage.getItem(key);
      const data = existing
        ? JSON.parse(existing)
        : { totalClicks: 0, clicks: [] };
      data.totalClicks = (data.totalClicks || 0) + 1;
      data.clicks = data.clicks || [];
      data.clicks.push({ at: new Date().toISOString() });
      localStorage.setItem(key, JSON.stringify(data));
    } catch {
      // ignore
    }
  };

  return (
    <section
      id="proposal"
      className="section-full"
    >
      <AnimatePresence mode="wait">
        {phase === "success" ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center z-10"
          >
            <motion.span
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
              className="text-7xl md:text-8xl block mb-6"
            >
              💕
            </motion.span>
            <h2 className="font-display text-3xl md:text-5xl font-bold gradient-text">
              {proposalData.successMessage}
            </h2>
          </motion.div>
        ) : (
          <motion.div
            key="proposal-content"
            className="max-w-2xl mx-auto text-center z-10"
          >
            <motion.span
              animate={{ scale: [1, 1.15, 1] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="text-5xl md:text-6xl block mb-5 md:mb-6"
            >
              ❤️
            </motion.span>

            <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-bold text-rose-800 dark:text-rose-100 mb-5 md:mb-6">
              {proposalData.title}
            </h2>

            {phase === "intro" && (
              <div className="space-y-3 md:space-y-4 mb-4 min-h-[140px] md:min-h-[160px]">
                {proposalData.paragraphs.slice(0, visibleParagraphs).map((p, i) => (
                  <motion.p
                    key={i}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="font-body text-base md:text-lg text-rose-800/85 dark:text-rose-100/85 leading-relaxed"
                  >
                    {p}
                  </motion.p>
                ))}
              </div>
            )}

            {phase === "question" && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
              >
                <h3 className="font-display text-xl sm:text-2xl md:text-4xl font-bold gradient-text mb-6 md:mb-8">
                  {proposalData.question}
                </h3>

                <div
                  ref={wrapRef}
                  className="relative flex items-center justify-center gap-6 min-h-[140px]"
                >
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleYes}
                    className="relative z-10 px-10 py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-bold text-xl shadow-xl shadow-rose-400/50 animate-pulse"
                  >
                    {proposalData.yesText}
                  </motion.button>

                  <motion.button
                    style={{
                      position: "absolute",
                      left: noPos.x || undefined,
                      top: noPos.y || undefined,
                      transform: noPos.x ? undefined : "translate(80px, 0)",
                    }}
                    onMouseEnter={moveNoButton}
                    onTouchStart={moveNoButton}
                    onClick={(e) => {
                      e.preventDefault();
                      moveNoButton();
                    }}
                    className="px-6 py-3 rounded-full bg-gray-300 dark:bg-gray-600 text-gray-600 dark:text-gray-300 font-medium text-sm z-[1]"
                  >
                    {proposalData.noText}
                  </motion.button>
                </div>
              </motion.div>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {phase === "success" && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 pointer-events-none z-[5] bg-rose-400/10 dark:bg-rose-600/10"
          aria-hidden="true"
        />
      )}
    </section>
  );
}
