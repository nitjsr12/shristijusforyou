"use client";

import { motion } from "framer-motion";
import { beginningData } from "@/data/site-data";
import SectionTitle from "@/components/ui/SectionTitle";
import GlassCard from "@/components/ui/GlassCard";

export default function OurBeginning() {
  return (
    <section id="our-beginning" className="section-padding max-w-4xl mx-auto">
      <SectionTitle>{beginningData.title}</SectionTitle>

      <div className="relative">
        {/* Timeline line */}
        <div
          className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-rose-300 via-pink-400 to-rose-300 dark:from-rose-700 dark:via-pink-600 dark:to-rose-700 md:-translate-x-px"
          aria-hidden="true"
        />

        <div className="space-y-6 md:space-y-8">
          <GlassCard delay={0.1} className="relative ml-10 md:ml-0 md:w-[calc(50%-2rem)] md:mr-auto">
            <div className="absolute -left-[2.15rem] md:left-auto md:-right-[2.65rem] top-6 w-4 h-4 rounded-full bg-rose-500 ring-4 ring-rose-200 dark:ring-rose-800" />
            <p className="text-sm font-semibold text-rose-500 uppercase tracking-wider mb-1">
              {beginningData.firstChatDateLabel}
            </p>
            <p className="font-display text-2xl md:text-3xl font-bold text-rose-800 dark:text-rose-200">
              {beginningData.firstChatDate}
            </p>
          </GlassCard>

          <GlassCard delay={0.2} className="relative ml-10 md:ml-auto md:w-[calc(50%-2rem)]">
            <div className="absolute -left-[2.15rem] md:-left-[2.65rem] top-6 w-4 h-4 rounded-full bg-pink-500 ring-4 ring-pink-200 dark:ring-pink-800" />
            <p className="text-sm font-semibold text-rose-500 uppercase tracking-wider mb-3">
              First Conversation
            </p>
            <div className="max-w-[280px] mx-auto space-y-3 rounded-2xl bg-white/50 dark:bg-black/20 p-4 shadow-inner">
              {beginningData.firstChatMessages.map((msg, i) => (
                <div
                  key={i}
                  className={`flex ${msg.from === "me" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] px-4 py-2.5 rounded-2xl text-sm md:text-base font-medium ${
                      msg.from === "me"
                        ? "bg-gradient-to-r from-rose-500 to-pink-500 text-white rounded-br-md"
                        : "bg-white dark:bg-rose-950/60 text-rose-800 dark:text-rose-100 rounded-bl-md border border-rose-100 dark:border-rose-800"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard delay={0.3} className="relative ml-10 md:ml-0 md:w-[calc(50%-2rem)] md:mr-auto">
            <div className="absolute -left-[2.15rem] md:left-auto md:-right-[2.65rem] top-6 w-4 h-4 rounded-full bg-rose-500 ring-4 ring-rose-200 dark:ring-rose-800" />
            <p className="text-sm font-semibold text-rose-500 uppercase tracking-wider mb-2">
              {beginningData.memorableMessageLabel}
            </p>
            <blockquote className="font-script text-2xl md:text-3xl text-rose-700 dark:text-rose-200 italic">
              &ldquo;{beginningData.memorableMessage}&rdquo;
            </blockquote>
          </GlassCard>
        </div>
      </div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ delay: 0.4 }}
        className="text-center mt-6 md:mt-8 font-body text-base md:text-lg text-rose-800/80 dark:text-rose-100/80 max-w-2xl mx-auto leading-relaxed"
      >
        {beginningData.closingText}
      </motion.p>
    </section>
  );
}
