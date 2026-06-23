"use client";

import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "@/components/LoadingScreen";
import FloatingHearts from "@/components/ui/FloatingHearts";
import ThemeToggle from "@/components/ThemeToggle";
import HeroSection from "@/components/HeroSection";
import OurBeginning from "@/components/OurBeginning";
import LoveLetter from "@/components/LoveLetter";
import OpenWhenLetters from "@/components/OpenWhenLetters";
import LongDistanceMap from "@/components/LongDistanceMap";
import FutureWishlist from "@/components/FutureWishlist";
import SurpriseSection from "@/components/SurpriseSection";
import FinalProposal from "@/components/FinalProposal";
import EndingSection from "@/components/EndingSection";

export default function HomePage() {
  const [loading, setLoading] = useState(true);

  return (
    <>
      <AnimatePresence>
        {loading && (
          <LoadingScreen onComplete={() => setLoading(false)} />
        )}
      </AnimatePresence>

      {!loading && (
        <main className="relative animated-gradient-bg text-rose-900 dark:text-rose-50 overflow-x-hidden">
          <FloatingHearts />
          <ThemeToggle />

          <HeroSection />
          <OurBeginning />
          <LoveLetter />
          <OpenWhenLetters />
          <LongDistanceMap />
          <FutureWishlist />
          <SurpriseSection />
          <FinalProposal />
          <EndingSection />
        </main>
      )}
    </>
  );
}
