"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { openWhenData } from "@/data/site-data";
import SectionTitle from "@/components/ui/SectionTitle";

export default function OpenWhenLetters() {
  const [openId, setOpenId] = useState<string | null>(null);

  return (
    <section id="open-when" className="section-padding max-w-5xl mx-auto">
      <SectionTitle>{openWhenData.title}</SectionTitle>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 md:gap-4">
        {openWhenData.letters.map((letter, i) => {
          const isOpen = openId === letter.id;

          return (
            <motion.button
              key={letter.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08 }}
              onClick={() => setOpenId(isOpen ? null : letter.id)}
              className="relative text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 rounded-2xl"
              aria-expanded={isOpen}
            >
              <AnimatePresence mode="wait">
                {!isOpen ? (
                  <motion.div
                    key="closed"
                    exit={{ rotateX: 90, opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="glass-card flex flex-col items-center py-5 md:py-6 cursor-pointer hover:shadow-rose-300/30"
                  >
                    <span className="text-4xl mb-3">💌</span>
                    <p className="text-sm text-rose-500 font-semibold uppercase tracking-wider mb-1">
                      Open When
                    </p>
                    <p className="font-display text-lg font-bold text-rose-800 dark:text-rose-100 text-center">
                      {letter.label}
                    </p>
                    <p className="text-xs text-rose-400 mt-3">Tap to open</p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="open"
                    initial={{ rotateX: -90, opacity: 0 }}
                    animate={{ rotateX: 0, opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.4 }}
                    className="glass-card border-rose-300 dark:border-rose-600 min-h-[150px] flex flex-col justify-center"
                  >
                    <p className="text-xs text-rose-500 font-semibold uppercase tracking-wider mb-2">
                      Open When {letter.label}
                    </p>
                    <p className="text-rose-800 dark:text-rose-100 leading-relaxed">
                      {letter.message}
                    </p>
                    <p className="text-xs text-rose-400 mt-4">Tap to close</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
