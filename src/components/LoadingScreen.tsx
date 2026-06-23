"use client";

import { useEffect } from "react";
import { motion } from "framer-motion";
import { loadingData } from "@/data/site-data";

interface LoadingScreenProps {
  onComplete: () => void;
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  useEffect(() => {
    const timer = setTimeout(onComplete, loadingData.durationMs);
    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.8, ease: "easeInOut" }}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center animated-gradient-bg"
    >
      <motion.div
        animate={{
          scale: [1, 1.2, 1],
          opacity: [0.7, 1, 0.7],
        }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        className="relative mb-8"
      >
        <div className="absolute inset-0 rounded-full bg-rose-400/40 blur-2xl scale-150" />
        <span className="relative text-6xl md:text-7xl animate-heart-beat">❤️</span>
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.6 }}
        className="font-display text-xl md:text-2xl text-rose-800 dark:text-rose-200 text-center px-6 max-w-md"
      >
        {loadingData.text}
      </motion.p>

      <motion.div
        initial={{ width: 0 }}
        animate={{ width: "120px" }}
        transition={{ duration: loadingData.durationMs / 1000, ease: "linear" }}
        className="mt-8 h-1 rounded-full bg-gradient-to-r from-rose-400 to-pink-500"
      />
    </motion.div>
  );
}
