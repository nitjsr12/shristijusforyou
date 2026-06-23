"use client";

import { motion } from "framer-motion";
import { loveLetterData } from "@/data/site-data";
import SectionTitle from "@/components/ui/SectionTitle";
import TypewriterText from "@/components/ui/TypewriterText";

export default function LoveLetter() {
  const fullText = loveLetterData.paragraphs.join("\n\n");

  return (
    <section id="love-letter" className="section-padding max-w-3xl mx-auto">
      <SectionTitle>{loveLetterData.title}</SectionTitle>

      <motion.div
        initial={{ opacity: 0, rotateX: 10 }}
        whileInView={{ opacity: 1, rotateX: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="relative"
      >
        {/* Envelope flap decoration */}
        <div
          className="absolute -top-px left-0 right-0 h-16 bg-gradient-to-b from-rose-200/80 to-transparent dark:from-rose-900/40 rounded-t-3xl"
          aria-hidden="true"
        />

        <div className="glass-card relative pt-7 pb-6 px-5 md:px-8">
          <div className="absolute top-3 left-1/2 -translate-x-1/2 w-16 h-1 rounded-full bg-rose-300/50 dark:bg-rose-600/50" />

          <div className="font-script text-base md:text-lg leading-relaxed text-rose-800 dark:text-rose-100 whitespace-pre-line min-h-[200px] md:min-h-[240px]">
            <TypewriterText
              texts={[fullText]}
              speed={25}
              once
            />
          </div>

          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 1, type: "spring" }}
            className="mt-4 text-right text-2xl md:text-3xl"
            aria-hidden="true"
          >
            💌
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
