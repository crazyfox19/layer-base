"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CORE_FEATURES, LayerId, STACK_LAYERS } from "@/data/layerbase";
import { IsometricSlabSvg } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function CoreFeaturesSection({
  externalHighlightedLayers,
}: {
  externalHighlightedLayers: LayerId[] | null;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const stackColRef = useRef<HTMLDivElement>(null);
  const [activeFeatureIdx, setActiveFeatureIdx] = useState(5); // Default 06 Design tokens as in approved frame
  const [hoveredSlab, setHoveredSlab] = useState<LayerId | null>(null);
  const [hoveredFeatureIdx, setHoveredFeatureIdx] = useState<number | null>(null);
  const [desktopGap, setDesktopGap] = useState(150);
  const [mobileGap, setMobileGap] = useState(32);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 960px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 959px) and (prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { desktop, reduce } = ctx.conditions || {};
          if (reduce) {
            setDesktopGap(150);
            setMobileGap(32);
            return;
          }

          if (desktop && sectionRef.current) {
            const proxy = { gap: 0 };
            ScrollTrigger.create({
              trigger: sectionRef.current,
              start: "top 10%",
              end: "+=1100",
              pin: true,
              scrub: 0.4,
              onUpdate: (self) => {
                // Scrub gaps 0 -> 150px over first ~55% of pinned scroll (first ~600px)
                const gapProgress = Math.min(1, self.progress / 0.55);
                const eased =
                  gapProgress < 0.5
                    ? 2 * gapProgress * gapProgress
                    : 1 - Math.pow(-2 * gapProgress + 2, 2) / 2;
                proxy.gap = Math.round(eased * 150);
                setDesktopGap(proxy.gap);

                const featIdx = Math.min(
                  CORE_FEATURES.length - 1,
                  Math.floor(self.progress * CORE_FEATURES.length)
                );
                setActiveFeatureIdx(featIdx);
              },
            });
          }
        }
      );
    },
    { scope: sectionRef }
  );

  // Mobile IntersectionObserver at 40% viewport height
  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq = window.matchMedia("(max-width: 959px)");
    if (!mq.matches) return;

    const items = Array.from(
      document.querySelectorAll<HTMLElement>("[data-mobile-feature-idx]")
    );
    if (!items.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-mobile-feature-idx"));
            if (!Number.isNaN(idx)) {
              setActiveFeatureIdx(idx);
              setMobileGap(idx >= 1 ? 32 : 14);
            }
          }
        }
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0.05 }
    );

    items.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const effectiveFeatureIdx = hoveredFeatureIdx ?? activeFeatureIdx;
  const activeFeature = CORE_FEATURES[effectiveFeatureIdx] ?? CORE_FEATURES[5];

  const highlightedLayers: LayerId[] = externalHighlightedLayers
    ? externalHighlightedLayers
    : hoveredSlab
      ? [hoveredSlab]
      : activeFeature.layers;

  const isForkEffect =
    !externalHighlightedLayers && !hoveredSlab && activeFeature.effect === "fork";
  const isPulseEffect =
    !externalHighlightedLayers && !hoveredSlab && activeFeature.effect === "pulse";

  return (
    <section
      id="repository"
      ref={sectionRef}
      className="section-block"
      aria-labelledby="repository-heading"
    >
      <div className="section-head-left" style={{ maxWidth: 900 }}>
        <p className="section-label">// 03 repository</p>
        <h2 id="repository-heading" className="section-headline">
          One repository for everything your design system is.
        </h2>
      </div>

      <div className="features-grid">
        {/* Left: Exploded Stack */}
        <div ref={stackColRef} className="features-stack-sticky">
          {/* Desktop Exploded Stack */}
          <div
            className="features-stack-desktop"
            style={{
              position: "relative",
              height: 700,
              width: "100%",
            }}
          >
            {[...STACK_LAYERS].reverse().map((layer, revIdx) => {
              const order = 3 - revIdx; // 0=tokens, 1=components, 2=themes, 3=docs
              const topPx = 20 + order * desktopGap;
              const isLit = highlightedLayers.includes(layer.id);

              return (
                <div
                  key={layer.id}
                  style={{
                    position: "absolute",
                    left: 32,
                    top: topPx,
                    width: 380,
                    height: 222,
                    transition: "top 80ms linear",
                  }}
                >
                  {/* Ghost copy for 05 Forking */}
                  {isForkEffect && (
                    <div
                      aria-hidden="true"
                      style={{
                        position: "absolute",
                        inset: 0,
                        transform: "translateX(12px) translateY(4px)",
                        opacity: 0.28,
                        transition: "transform 300ms var(--ease-out), opacity 300ms var(--ease-out)",
                        pointerEvents: "none",
                      }}
                    >
                      <IsometricSlabSvg fill="#FFF1EB" stroke="#FF5A1F" edgeStroke="#FF5A1F" />
                    </div>
                  )}

                  <button
                    type="button"
                    onMouseEnter={() => setHoveredSlab(layer.id)}
                    onMouseLeave={() => setHoveredSlab(null)}
                    onFocus={() => setHoveredSlab(layer.id)}
                    onBlur={() => setHoveredSlab(null)}
                    aria-label={`${layer.label} ${layer.detail}`}
                    style={{
                      width: "100%",
                      height: "100%",
                      position: "relative",
                      transition: "transform 220ms var(--ease-out)",
                    }}
                  >
                    <IsometricSlabSvg
                      fill={isLit ? "#FF5A1F" : "#FFFFFF"}
                      stroke={isPulseEffect ? "#FF5A1F" : "#16171A"}
                      edgeStroke={isLit ? "#FFFFFF" : isPulseEffect ? "#FF5A1F" : "#16171A"}
                    />
                  </button>

                  {/* Pill label */}
                  <div
                    className="mono"
                    style={{
                      position: "absolute",
                      left: 364 + (isLit ? 6 : 0),
                      top: 20,
                      height: 23,
                      padding: "0 10px",
                      borderRadius: 16,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 6,
                      fontSize: 10.5,
                      whiteSpace: "nowrap",
                      background: isLit ? "#FFF1EB" : "#FFFFFF",
                      border: `1px solid ${isLit ? "#FF5A1F" : "#E6E6E3"}`,
                      color: isLit ? "#C23A0B" : "#16171A",
                      transition:
                        "left 200ms var(--ease-out), background-color 220ms var(--ease-out), border-color 220ms var(--ease-out)",
                    }}
                  >
                    <span style={{ fontWeight: 600 }}>{layer.label}</span>
                    <span style={{ color: "#61646B" }}>{layer.mobileDetail}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Mobile Sticky Compact Stack */}
          <div
            className="features-stack-mobile"
            style={{ position: "relative", height: 248, width: "100%" }}
          >
            {[...STACK_LAYERS].reverse().map((layer, revIdx) => {
              const order = 3 - revIdx;
              const topPx = 4 + order * (20 + mobileGap * 0.65);
              const isLit = highlightedLayers.includes(layer.id);
              return (
                <div
                  key={layer.id}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: topPx,
                    width: 200,
                    height: 117,
                    transform: "translateX(-50%)",
                    transition: "top 240ms var(--ease-out)",
                  }}
                >
                  <IsometricSlabSvg
                    fill={isLit ? "#FF5A1F" : "#FFFFFF"}
                    stroke="#16171A"
                    edgeStroke={isLit ? "#FFFFFF" : "#16171A"}
                  />
                </div>
              );
            })}
          </div>
        </div>

        {/* Right: Numbered README List */}
        <div>
          {CORE_FEATURES.map((feat, idx) => {
            const matchesSlab = hoveredSlab
              ? feat.layers.includes(hoveredSlab)
              : effectiveFeatureIdx === idx;
            const matchesExternal = externalHighlightedLayers
              ? feat.layers.some((l) => externalHighlightedLayers.includes(l))
              : false;
            const isActive = matchesSlab || matchesExternal;

            return (
              <button
                key={feat.id}
                type="button"
                data-mobile-feature-idx={idx}
                onMouseEnter={() => setHoveredFeatureIdx(idx)}
                onMouseLeave={() => setHoveredFeatureIdx(null)}
                onFocus={() => setHoveredFeatureIdx(idx)}
                onBlur={() => setHoveredFeatureIdx(null)}
                onClick={() => setActiveFeatureIdx(idx)}
                className={`feature-row${isActive ? " is-active" : ""}`}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: 11,
                    color: isActive ? "#C23A0B" : "#61646B",
                    paddingTop: 5,
                    flexShrink: 0,
                  }}
                >
                  {feat.num}
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span
                    style={{
                      fontSize: 20,
                      fontWeight: 600,
                      color: "#16171A",
                      lineHeight: 1.25,
                    }}
                  >
                    {feat.title}
                  </span>
                  <span style={{ fontSize: 15, color: "#61646B", lineHeight: 1.5 }}>
                    {feat.desc}
                  </span>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .features-stack-mobile {
          display: none;
        }
        @media (max-width: 959px) {
          .features-stack-desktop {
            display: none;
          }
          .features-stack-mobile {
            display: block;
          }
        }
      `}</style>
    </section>
  );
}
