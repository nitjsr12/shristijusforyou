"use client";

import { useState, useRef } from "react";
import { motion } from "framer-motion";
import { FaSpotify, FaYoutube, FaPlay, FaPause, FaExternalLinkAlt } from "react-icons/fa";
import { musicData } from "@/data/site-data";
import SectionTitle from "@/components/ui/SectionTitle";
import GlassCard from "@/components/ui/GlassCard";

export default function MusicSection() {
  const [playingId, setPlayingId] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const toggleCustom = (id: string, url: string) => {
    if (playingId === id) {
      audioRef.current?.pause();
      setPlayingId(null);
      return;
    }
    if (audioRef.current) audioRef.current.pause();
    const audio = new Audio(url);
    audioRef.current = audio;
    audio.play().catch(() => {});
    audio.onended = () => setPlayingId(null);
    setPlayingId(id);
  };

  const platformIcon = (platform: string) => {
    if (platform === "spotify") return <FaSpotify className="text-green-500" />;
    if (platform === "youtube") return <FaYoutube className="text-red-500" />;
    return <FaPlay className="text-rose-500" />;
  };

  return (
    <section id="music" className="section-padding max-w-3xl mx-auto">
      <SectionTitle>{musicData.title}</SectionTitle>

      <div className="space-y-4">
        {musicData.songs.map((song, i) => (
          <GlassCard key={song.id} delay={i * 0.08} className="!p-0 overflow-hidden">
            <div className="flex items-center gap-4 p-5 md:p-6">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-rose-400 to-pink-500 flex items-center justify-center text-white text-xl shadow-lg flex-shrink-0">
                {platformIcon(song.platform)}
              </div>

              <div className="flex-1 min-w-0">
                <h3 className="font-display font-bold text-rose-800 dark:text-rose-100 truncate">
                  {song.title}
                </h3>
                <p className="text-sm text-rose-600/70 dark:text-rose-300/70">{song.artist}</p>
                <p className="text-xs text-rose-400 mt-1 italic">{song.note}</p>
              </div>

              <div className="flex-shrink-0">
                {song.platform === "custom" ? (
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={() => toggleCustom(song.id, song.url)}
                    className="w-12 h-12 rounded-full bg-rose-500 text-white flex items-center justify-center shadow-lg"
                    aria-label={playingId === song.id ? "Pause" : "Play"}
                  >
                    {playingId === song.id ? <FaPause /> : <FaPlay className="ml-0.5" />}
                  </motion.button>
                ) : (
                  <a
                    href={song.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-12 h-12 rounded-full bg-rose-100 dark:bg-rose-900/50 text-rose-600 dark:text-rose-300 flex items-center justify-center hover:bg-rose-200 dark:hover:bg-rose-800/50 transition-colors"
                    aria-label={`Open ${song.title} on ${song.platform}`}
                  >
                    <FaExternalLinkAlt />
                  </a>
                )}
              </div>
            </div>

            {/* Progress bar decoration */}
            <div className="h-1 bg-rose-100 dark:bg-rose-900/30">
              <motion.div
                className="h-full bg-gradient-to-r from-rose-400 to-pink-400"
                initial={{ width: "0%" }}
                whileInView={{ width: `${30 + i * 15}%` }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.3 }}
              />
            </div>
          </GlassCard>
        ))}
      </div>
    </section>
  );
}
