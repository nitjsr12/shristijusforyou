"use client";

import { useState } from "react";
import { FaShareAlt, FaCheck } from "react-icons/fa";

export default function ShareButton() {
  const [copied, setCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    const title = "Something special for you ❤️";
    const text = "I made something for you. Please open this link 💕";

    if (navigator.share) {
      try {
        await navigator.share({ title, text, url });
        return;
      } catch {
        // user cancelled or error
      }
    }

    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // fallback
    }
  };

  return (
    <button
      onClick={share}
      className="fixed top-4 right-28 z-[100] w-11 h-11 rounded-full glass flex items-center justify-center text-rose-600 dark:text-rose-300 hover:scale-105 transition-transform focus:outline-none focus-visible:ring-2 focus-visible:ring-rose-400"
      aria-label="Share this page"
    >
      {copied ? <FaCheck size={16} /> : <FaShareAlt size={16} />}
    </button>
  );
}
