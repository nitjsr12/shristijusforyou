"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaCheck, FaPaperPlane } from "react-icons/fa";
import { questionsData } from "@/data/site-data";
import SectionTitle from "@/components/ui/SectionTitle";
import GlassCard from "@/components/ui/GlassCard";
import { useLocalStorage } from "@/hooks/useLocalStorage";

type Answers = Record<string, string>;

export default function QuestionsSection() {
  const [answers, setAnswers, hydrated] = useLocalStorage<Answers>(
    questionsData.storageKey,
    {}
  );
  const [showSuccess, setShowSuccess] = useState(false);
  const [expandedId, setExpandedId] = useState<string | null>(null);

  const updateAnswer = (id: string, value: string) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = () => {
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3500);
  };

  const answeredCount = Object.values(answers).filter((v) => v.trim()).length;

  return (
    <section id="questions" className="section-padding max-w-3xl mx-auto">
      <SectionTitle>{questionsData.title}</SectionTitle>

      {!hydrated ? (
        <div className="text-center text-rose-400 animate-pulse">Loading...</div>
      ) : (
        <>
          <div className="space-y-4">
            {questionsData.questions.map((q, i) => {
              const isExpanded = expandedId === q.id;
              const hasAnswer = !!answers[q.id]?.trim();

              return (
                <GlassCard key={q.id} delay={i * 0.05} className="!p-0 overflow-hidden">
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : q.id)}
                    className="w-full flex items-center justify-between p-5 md:p-6 text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400 rounded-3xl"
                    aria-expanded={isExpanded}
                  >
                    <span className="font-medium text-rose-800 dark:text-rose-100 pr-4">
                      <span className="text-rose-400 mr-2">{i + 1}.</span>
                      {q.question}
                    </span>
                    <span className={`flex-shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-xs ${hasAnswer ? "bg-green-400 text-white" : "bg-rose-200 dark:bg-rose-800 text-rose-600 dark:text-rose-300"}`}>
                      {hasAnswer ? <FaCheck /> : "?"}
                    </span>
                  </button>

                  <AnimatePresence>
                    {isExpanded && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <div className="px-5 md:px-6 pb-5 md:pb-6">
                          <textarea
                            value={answers[q.id] ?? ""}
                            onChange={(e) => updateAnswer(q.id, e.target.value)}
                            placeholder={q.placeholder}
                            rows={3}
                            className="w-full rounded-2xl border border-rose-200 dark:border-rose-700 bg-white/60 dark:bg-black/20 px-4 py-3 text-rose-900 dark:text-rose-100 placeholder:text-rose-300 dark:placeholder:text-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-400 resize-none"
                          />
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </GlassCard>
              );
            })}
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="mt-8 text-center"
          >
            <p className="text-sm text-rose-600/70 dark:text-rose-300/70 mb-4">
              {answeredCount} of {questionsData.questions.length} answered · Saved locally on your device
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              onClick={handleSubmit}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-rose-500 to-pink-500 text-white font-semibold shadow-lg shadow-rose-400/30"
            >
              <FaPaperPlane />
              Save My Answers
            </motion.button>
          </motion.div>
        </>
      )}

      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="fixed inset-0 z-[160] flex items-center justify-center p-4 pointer-events-none"
          >
            <div className="glass-card text-center pointer-events-auto max-w-sm">
              <motion.span
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 0.5 }}
                className="text-5xl block mb-4"
              >
                💕
              </motion.span>
              <p className="font-display text-xl font-bold gradient-text">
                Thank you for sharing your heart with me!
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
