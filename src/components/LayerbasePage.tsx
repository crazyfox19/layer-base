"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { LayerId } from "@/data/layerbase";
import { PageGutter } from "./PageGutter";
import { NavBar } from "./NavBar";
import { HeroAndPreview } from "./HeroAndPreview";
import { EcosystemSection } from "./EcosystemSection";
import { CoreFeaturesSection } from "./CoreFeaturesSection";
import { VersionControlSection } from "./VersionControlSection";
import { AiMcpSection } from "./AiMcpSection";
import { DevExperienceSection } from "./DevExperienceSection";
import { CommunitySection } from "./CommunitySection";
import { HowItWorksSection } from "./HowItWorksSection";
import { FinalCtaAndFooter } from "./FinalCtaAndFooter";

const SECTION_IDS = [
  "hero",
  "preview",
  "ecosystem",
  "repository",
  "version-control",
  "mcp",
  "cli",
  "community",
  "how-it-works",
  "early-access",
];

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function LayerbasePage() {
  const [activeSectionId, setActiveSectionId] = useState("hero");
  const [highlightedLayers, setHighlightedLayers] = useState<LayerId[] | null>(
    null
  );
  const [submittedEmails, setSubmittedEmails] = useState<string[]>([]);
  const [heroWaitlistMessage, setHeroWaitlistMessage] = useState<string | null>(
    null
  );
  const [heroWaitlistError, setHeroWaitlistError] = useState(false);

  const finalEmailRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    const els = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      Boolean
    ) as HTMLElement[];
    if (!els.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        let best: IntersectionObserverEntry | null = null;
        for (const e of entries) {
          if (e.isIntersecting) {
            if (!best || e.intersectionRatio > best.intersectionRatio) best = e;
          }
        }
        if (best?.target?.id) {
          setActiveSectionId(best.target.id);
        }
      },
      { rootMargin: "-25% 0px -45% 0px", threshold: [0.05, 0.25, 0.5] }
    );

    els.forEach((el) => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  const handleWaitlistSubmit = useCallback(
    (rawEmail: string, source: "hero" | "final" = "final") => {
      const normalized = rawEmail.trim().toLowerCase();
      if (!EMAIL_RE.test(normalized)) {
        if (source === "hero") {
          setHeroWaitlistError(true);
          setHeroWaitlistMessage("That doesn't look like an email address.");
        }
        return "invalid" as const;
      }

      if (submittedEmails.includes(normalized)) {
        if (source === "hero") {
          setHeroWaitlistError(false);
          setHeroWaitlistMessage(
            "You're already on the list. We'll email you."
          );
        }
        return "duplicate" as const;
      }

      setSubmittedEmails((prev) => [...prev, normalized]);
      if (source === "hero") {
        setHeroWaitlistError(false);
        setHeroWaitlistMessage("✓ you're on the list — #1,241");
      }
      return "ok" as const;
    },
    [submittedEmails]
  );

  const handleJumpEarlyAccess = useCallback(() => {
    const el = document.getElementById("early-access");
    el?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
    window.setTimeout(() => finalEmailRef.current?.focus(), 400);
  }, []);

  return (
    <div className="page-shell">
      <PageGutter activeSectionId={activeSectionId} sectionIds={SECTION_IDS} />

      <div id="main-content" className="main-col">
        <NavBar onJumpEarlyAccess={handleJumpEarlyAccess} />
        <main>
          <HeroAndPreview
            onWaitlistSubmit={(email) => handleWaitlistSubmit(email, "hero")}
            heroWaitlistMessage={heroWaitlistMessage}
            heroWaitlistError={heroWaitlistError}
          />
          <EcosystemSection onHoverLayers={setHighlightedLayers} />
          <CoreFeaturesSection externalHighlightedLayers={highlightedLayers} />
          <VersionControlSection />
          <AiMcpSection />
          <DevExperienceSection />
          <CommunitySection />
          <HowItWorksSection />
          <FinalCtaAndFooter
            onWaitlistSubmit={(email) => handleWaitlistSubmit(email, "final")}
            finalEmailRef={finalEmailRef}
          />
        </main>
      </div>
    </div>
  );
}
