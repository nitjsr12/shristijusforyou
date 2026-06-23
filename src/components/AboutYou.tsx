"use client";

import { motion } from "framer-motion";
import {
  FaFaceSmile,
  FaHeart,
  FaStar,
  FaMusic,
  FaHandHoldingHeart,
  FaSun,
  FaCloud,
  FaFire,
  FaFaceLaugh,
  FaWandMagicSparkles,
} from "react-icons/fa6";
import { aboutYouData } from "@/data/site-data";
import SectionTitle from "@/components/ui/SectionTitle";

const iconMap: Record<string, React.ComponentType<{ className?: string }>> = {
  smile: FaFaceSmile,
  heart: FaHeart,
  star: FaStar,
  music: FaMusic,
  hand: FaHandHoldingHeart,
  sun: FaSun,
  cloud: FaCloud,
  fire: FaFire,
  laugh: FaFaceLaugh,
  sparkle: FaWandMagicSparkles,
};

export default function AboutYou() {
  return (
    <section id="about-you" className="section-padding max-w-6xl mx-auto">
      <SectionTitle>{aboutYouData.title}</SectionTitle>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6">
        {aboutYouData.traits.map((trait, i) => {
          const Icon = iconMap[trait.icon] ?? FaHeart;
          return (
            <motion.div
              key={trait.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              whileHover={{
                y: -8,
                scale: 1.02,
                transition: { duration: 0.2 },
              }}
              className="glass-card group cursor-default"
            >
              <div className="flex items-start gap-4">
                <div className="flex-shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-white shadow-lg shadow-rose-300/40 group-hover:shadow-rose-400/60 transition-shadow">
                  <Icon className="text-xl" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-rose-800 dark:text-rose-100 mb-2">
                    {trait.title}
                  </h3>
                  <p className="text-sm md:text-base text-rose-700/70 dark:text-rose-200/70 leading-relaxed">
                    {trait.description}
                  </p>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
