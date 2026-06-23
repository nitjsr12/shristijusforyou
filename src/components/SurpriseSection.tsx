"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { surpriseData } from "@/data/site-data";

export default function SurpriseSection() {
  const [active, setActive] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const trigger = () => {
    setActive(true);
    const audio = new Audio(surpriseData.musicUrl);
    audioRef.current = audio;
    audio.volume = 0.4;
    audio.play().catch(() => {});
  };

  const close = () => {
    setActive(false);
    audioRef.current?.pause();
  };

  return (
    <section id="surprise" className="section-padding max-w-2xl mx-auto text-center">
      {!active && (
        <motion.button
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={trigger}
          className="px-10 py-5 rounded-full bg-gradient-to-r from-rose-500 via-pink-500 to-rose-600 text-white font-display text-xl font-bold shadow-xl shadow-rose-400/40"
        >
          {surpriseData.buttonText}
        </motion.button>
      )}

      <AnimatePresence>
        {active && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[140] bg-black flex flex-col items-center justify-center p-6 cursor-pointer"
            onClick={close}
            role="dialog"
            aria-label="Surprise reveal"
          >
            {/* Stars */}
            {Array.from({ length: 60 }).map((_, i) => (
              <motion.div
                key={i}
                className="absolute w-1 h-1 rounded-full bg-white"
                style={{
                  left: `${Math.random() * 100}%`,
                  top: `${Math.random() * 100}%`,
                }}
                initial={{ opacity: 0, scale: 0 }}
                animate={{
                  opacity: [0.2, 1, 0.2],
                  scale: [0.5, 1.2, 0.5],
                }}
                transition={{
                  duration: 2 + Math.random() * 3,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}

            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5, duration: 1.2, ease: "easeOut" }}
              className="relative z-10 flex flex-col items-center"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="relative w-48 h-48 md:w-56 md:h-56 rounded-full overflow-hidden border-4 border-white/30 shadow-2xl shadow-rose-500/30 mb-8">
                <Image
                  src={surpriseData.image}
                  alt={surpriseData.imageAlt}
                  fill
                  className="object-cover"
                  sizes="224px"
                  priority
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.2, duration: 0.8 }}
                className="font-display text-xl md:text-2xl text-white/90 leading-relaxed max-w-md whitespace-pre-line"
              >
                {surpriseData.text}
              </motion.p>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 2.5 }}
                className="mt-8 text-white/40 text-sm"
              >
                Tap anywhere to close
              </motion.p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
