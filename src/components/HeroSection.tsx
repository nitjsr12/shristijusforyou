"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { heroData } from "@/data/site-data";
import TypewriterText from "@/components/ui/TypewriterText";

export default function HeroSection() {
  const scrollToStory = () => {
    document.getElementById(heroData.ctaTarget)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section id="hero" className="section-hero">
      {/* Particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none" aria-hidden="true">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full bg-rose-300/60 dark:bg-rose-400/40"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 3 + Math.random() * 3,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center text-center max-w-lg mx-auto"
      >
        {/* Photo */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="relative mb-5 md:mb-6"
        >
          <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-rose-400 via-pink-400 to-rose-500 opacity-70 blur-md animate-glow" />
          <div className="relative w-36 h-36 md:w-44 md:h-44 rounded-full overflow-hidden border-4 border-white/80 dark:border-white/20 shadow-2xl shadow-rose-300/50 dark:shadow-rose-900/50">
            <Image
              src={heroData.photo}
              alt={heroData.photoAlt}
              fill
              className="object-cover"
              priority
              sizes="(max-width: 768px) 144px, 176px"
            />
          </div>
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="font-display text-3xl sm:text-4xl md:text-5xl font-bold gradient-text mb-4 md:mb-5"
        >
          {heroData.heading}
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.7 }}
          className="font-body text-sm sm:text-base md:text-lg text-rose-900/80 dark:text-rose-100/80 leading-relaxed min-h-[4.5rem] md:min-h-[3.5rem] mb-6 md:mb-8 px-2"
        >
          <TypewriterText texts={heroData.typewriterLines} speed={35} pauseBetween={2500} />
        </motion.div>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.6 }}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.97 }}
          onClick={scrollToStory}
          className="px-6 py-3.5 md:px-8 md:py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold text-base md:text-lg shadow-lg shadow-rose-400/40 hover:shadow-rose-400/60 transition-shadow"
        >
          {heroData.ctaText}
        </motion.button>
      </motion.div>

      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-4 md:bottom-6 text-rose-400/60 text-xl md:text-2xl"
        aria-hidden="true"
      >
        ↓
      </motion.div>
    </section>
  );
}
