"use client";

import { motion } from "framer-motion";
import { wishlistData } from "@/data/site-data";
import SectionTitle from "@/components/ui/SectionTitle";

export default function FutureWishlist() {
  return (
    <section id="wishlist" className="section-padding max-w-4xl mx-auto">
      <SectionTitle>{wishlistData.title}</SectionTitle>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {wishlistData.items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: i % 2 === 0 ? -30 : 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-40px" }}
            transition={{ delay: i * 0.08, duration: 0.5 }}
            whileHover={{ scale: 1.02, x: 4 }}
            className="glass-card flex items-center gap-4 cursor-default"
          >
            <span className="text-2xl flex-shrink-0" aria-hidden="true">
              {item.emoji}
            </span>
            <div className="flex items-center gap-3">
              <span className="w-5 h-5 rounded border-2 border-rose-300 dark:border-rose-600 flex-shrink-0" aria-hidden="true" />
              <span className="font-medium text-rose-800 dark:text-rose-100">
                {item.label}
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
