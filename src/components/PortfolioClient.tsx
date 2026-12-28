"use client";

import { useCallback, useState } from "react";
import { SmoothScrollProvider } from "./SmoothScrollProvider";
import { Preloader } from "./Preloader";
import { CustomCursor } from "./CustomCursor";
import { Navbar } from "./Navbar";
import { Hero360 } from "./Hero360";
import { EditorialBand } from "./EditorialBand";
import { WorkShowcase } from "./WorkShowcase";
import { AboutSection } from "./AboutSection";
import { StackLedger } from "./StackLedger";
import { CredentialsLedger } from "./CredentialsLedger";
import { CursorWavesCanvas } from "./CursorWavesCanvas";
import { PaperBurnTransition } from "./PaperBurnTransition";
import { ContactSection } from "./ContactSection";
import { Footer } from "./Footer";

interface PortfolioClientProps {
  framePaths: string[];
}

export function PortfolioClient({ framePaths }: PortfolioClientProps) {
  const [preloadProgress, setPreloadProgress] = useState(
    framePaths.length === 0 ? 100 : 0
  );
  const [heroReady, setHeroReady] = useState(framePaths.length === 0);

  const handleProgress = useCallback((pct: number) => {
    setPreloadProgress(pct);
  }, []);

  const handleReady = useCallback(() => {
    setHeroReady(true);
  }, []);

  return (
    <SmoothScrollProvider>
      <a
        href="#work"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[200] focus:border focus:border-espresso focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:text-espresso"
      >
        Skip to selected work
      </a>

      <Preloader
        progress={preloadProgress}
        ready={heroReady}
        hasFrames={framePaths.length > 0}
      />
      <CustomCursor />
      <CursorWavesCanvas />
      <Navbar />

      <main className="min-h-screen w-full bg-paper text-espresso">
        <Hero360
          framePaths={framePaths}
          onPreloadProgress={handleProgress}
          onReady={handleReady}
        />
        <EditorialBand />
        <WorkShowcase />
        <AboutSection />
        <StackLedger />
        <CredentialsLedger />
        <PaperBurnTransition />
        <ContactSection />
      </main>

      <Footer />
    </SmoothScrollProvider>
  );
}
