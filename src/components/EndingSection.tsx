"use client";

import { motion } from "framer-motion";
import { endingData } from "@/data/site-data";

export default function EndingSection() {
  return (
    <footer id="ending" className="section-padding text-center !pt-6 !pb-10 md:!pb-12">
      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="font-display text-2xl md:text-3xl font-bold gradient-text mb-4"
      >
        {endingData.thankYou}
      </motion.p>

      <motion.p
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.3 }}
        className="text-rose-600/70 dark:text-rose-300/70 font-medium"
      >
        {endingData.signature}
      </motion.p>

      <div className="mt-8 flex justify-center gap-3" aria-hidden="true">
        {["❤️", "💕", "💖"].map((h, i) => (
          <motion.span
            key={i}
            animate={{ y: [0, -12, 0] }}
            transition={{ duration: 2, repeat: Infinity, delay: i * 0.3 }}
            className="text-2xl"
          >
            {h}
          </motion.span>
        ))}
      </div>
    </footer>
  );
}
