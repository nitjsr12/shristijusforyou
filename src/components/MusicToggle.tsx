"use client";

import { useState, useRef, useEffect } from "react";
import { FaMusic, FaVolumeMute } from "react-icons/fa";
import { audioData } from "@/data/site-data";

export default function MusicToggle() {
  const [playing, setPlaying] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
    };
  }, []);

  const toggle = () => {
    if (playing) {
      audioRef.current?.pause();
      setPlaying(false);
      return;
    }

    if (!audioRef.current) {
      audioRef.current = new Audio(audioData.backgroundMusicUrl);
      audioRef.current.loop = true;
      audioRef.current.volume = 0.25;
    }

    audioRef.current.play().then(() => setPlaying(true)).catch(() => {});
  };

  return (
    <button
      onClick={toggle}
      className="fixed top-4 right-16 z-[100] w-11 h-11 rounded-full glass flex items-center justify-center text-rose-600 dark:text-rose-300 hover:scale-105 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
      aria-label={playing ? "Mute background music" : audioData.backgroundMusicLabel}
      title={audioData.backgroundMusicLabel}
    >
      {playing ? <FaVolumeMute size={18} /> : <FaMusic size={18} />}
    </button>
  );
}
