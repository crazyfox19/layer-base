"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { useGSAP } from "@gsap/react";
import { HOW_IT_WORKS_STATIONS } from "@/data/layerbase";
import { IsometricSlabSvg, TokenCubeSvg } from "./Icons";

gsap.registerPlugin(ScrollTrigger, MotionPathPlugin, useGSAP);

export function HowItWorksSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const cubeWrapRef = useRef<HTMLDivElement>(null);
  const trackProgressRef = useRef<SVGPathElement>(null);
  const trackGuideRef = useRef<SVGPathElement>(null);
  const hintRef = useRef<HTMLParagraphElement>(null);

  const [activeStation, setActiveStation] = useState(1); // 01..04 (default 02 Version as in comp)
  const [hasScrubbed, setHasScrubbed] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 960px) and (prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (ctx) => {
          const { desktop, reduce } = ctx.conditions || {};
          if (reduce) {
            setActiveStation(3);
            return;
          }

          if (
            desktop &&
            sectionRef.current &&
            cubeWrapRef.current &&
            trackGuideRef.current &&
            trackProgressRef.current
          ) {
            const pathLength = trackProgressRef.current.getTotalLength();
            gsap.set(trackProgressRef.current, {
              strokeDasharray: pathLength,
              strokeDashoffset: pathLength,
            });

            const tl = gsap.timeline({
              scrollTrigger: {
                trigger: sectionRef.current,
                start: "top 8%",
                end: "+=1200",
                pin: true,
                scrub: 0.5,
                onUpdate: (self) => {
                  if (self.progress > 0.02 && !hasScrubbed) {
                    setHasScrubbed(true);
                  }
                  const idx = Math.min(
                    3,
                    Math.max(0, Math.round(self.progress * 3))
                  );
                  setActiveStation(idx);
                },
              },
            });

            tl.to(
              cubeWrapRef.current,
              {
                motionPath: {
                  path: trackGuideRef.current,
                  align: trackGuideRef.current,
                  alignOrigin: [0.5, 0.85],
                },
                ease: "none",
                duration: 1,
              },
              0
            ).to(
              trackProgressRef.current,
              {
                strokeDashoffset: 0,
                ease: "none",
                duration: 1,
              },
              0
            );

            if (hintRef.current) {
              tl.to(
                hintRef.current,
                { opacity: 0, duration: 0.15 },
                0
              );
            }
          }
        }
      );
    },
    { scope: sectionRef }
  );

  // Mobile IntersectionObserver at 50% viewport height
  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!window.matchMedia("(max-width: 959px)").matches) return;

    const rows = Array.from(
      document.querySelectorAll<HTMLElement>("[data-mobile-station-idx]")
    );
    if (!rows.length) return;

    const obs = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const idx = Number(entry.target.getAttribute("data-mobile-station-idx"));
            if (!Number.isNaN(idx)) setActiveStation(idx);
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0.05 }
    );

    rows.forEach((r) => obs.observe(r));
    return () => obs.disconnect();
  }, []);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="hiw-section"
      aria-labelledby="hiw-heading"
    >
      <div className="section-head-split">
        <div className="section-head-left" style={{ maxWidth: 720 }}>
          <p className="section-label">// 08 how-it-works</p>
          <h2 id="hiw-heading" className="section-headline">
            From first token to production in four steps.
          </h2>
        </div>
        <p
          ref={hintRef}
          className="mono hiw-scroll-hint"
          style={{
            margin: 0,
            fontSize: 11,
            color: "#61646B",
            opacity: hasScrubbed ? 0 : 1,
            transition: "opacity 200ms var(--ease-out)",
          }}
        >
          Scroll to follow color.brand through the pipeline
        </p>
      </div>

      {/* Desktop Track Stage */}
      <div className="hiw-desktop-stage">
        <div
          style={{
            position: "relative",
            height: 290,
            width: "100%",
            marginTop: 40,
          }}
        >
          {/* Dashed + active SVG track connecting all 4 stations */}
          <svg
            viewBox="0 0 1320 290"
            fill="none"
            aria-hidden="true"
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              overflow: "visible",
              pointerEvents: "none",
            }}
          >
            <path
              ref={trackGuideRef}
              d="M 130 140 C 260 100, 330 100, 460 140 C 590 180, 660 180, 790 140 C 920 100, 1000 100, 1190 140"
              stroke="#B9BAB6"
              strokeWidth="2"
              strokeDasharray="6 6"
            />
            <path
              ref={trackProgressRef}
              d="M 130 140 C 260 100, 330 100, 460 140 C 590 180, 660 180, 790 140 C 920 100, 1000 100, 1190 140"
              stroke="#FF5A1F"
              strokeWidth="2.5"
            />
          </svg>

          {/* 4 Station Slabs */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(4, minmax(0, 1fr))",
              gap: 24,
              height: "100%",
              alignItems: "center",
              position: "relative",
              zIndex: 2,
            }}
          >
            {HOW_IT_WORKS_STATIONS.map((st, idx) => {
              const isActive = activeStation === idx;
              const tagText =
                idx === 3 && activeStation === 3 && st.doneTag
                  ? st.doneTag
                  : st.tag;

              return (
                  <div
                    key={st.id}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 28,
                    }}
                  >
                    <span
                      className="mono"
                      style={{
                        padding: "3px 10px",
                        borderRadius: 14,
                        fontSize: 11,
                        background: isActive ? "#FFF1EB" : "#FFFFFF",
                        border: `1px solid ${isActive ? "#FF5A1F" : "#E6E6E3"}`,
                        color: isActive ? "#C23A0B" : "#61646B",
                        transition:
                          "background-color 200ms var(--ease-out), border-color 200ms var(--ease-out), color 200ms var(--ease-out)",
                      }}
                    >
                      {tagText}
                    </span>

                    <button
                      type="button"
                      onClick={() => setActiveStation(idx)}
                      aria-label={`${st.num} ${st.title}`}
                      style={{ width: 220, height: 128 }}
                    >
                      <IsometricSlabSvg
                        fill={isActive ? "#FFF7F3" : "#FFFFFF"}
                        stroke={isActive ? "#FF5A1F" : "#16171A"}
                        edgeStroke={isActive ? "#FF5A1F" : "#16171A"}
                      />
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Rolling color.brand Token Cube */}
            <div
              ref={cubeWrapRef}
              style={{
                position: "absolute",
                left: 430,
                top: 72,
                width: 60,
                height: 46,
                zIndex: 5,
                pointerEvents: "none",
                transform:
                  activeStation === 3 ? "translateY(8px)" : "translateY(0)",
                transition: "transform 260ms var(--ease-out)",
              }}
            >
              <div
                className="mono"
                style={{
                  position: "absolute",
                  left: 50,
                  top: 34,
                  background: "#16171A",
                  color: "#FFFFFF",
                  fontSize: 11,
                  padding: "2px 7px",
                  borderRadius: 4,
                  whiteSpace: "nowrap",
                }}
              >
                color.brand
              </div>
              <TokenCubeSvg />
            </div>
        </div>

        <div className="hiw-copy-grid">
          {HOW_IT_WORKS_STATIONS.map((st, idx) => {
            const isActive = activeStation === idx;
            return (
              <div
                key={st.id}
                className={`hiw-copy-col${isActive ? " is-active" : ""}`}
              >
                <span
                  className="mono"
                  style={{
                    fontSize: 11,
                    color: isActive ? "#C23A0B" : "#61646B",
                  }}
                >
                  {st.num}
                </span>
                <h3
                  style={{
                    margin: 0,
                    fontSize: 22,
                    fontWeight: 600,
                    color: "#16171A",
                  }}
                >
                  {st.title}
                </h3>
                <p
                  style={{
                    margin: 0,
                    fontSize: 15,
                    color: "#61646B",
                    lineHeight: 1.5,
                  }}
                >
                  {st.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Mobile Vertical 4-Station List */}
      <div className="hiw-mobile-list">
        {HOW_IT_WORKS_STATIONS.map((st, idx) => {
          const isActive = activeStation === idx;
          return (
            <div
              key={st.id}
              data-mobile-station-idx={idx}
              style={{
                display: "grid",
                gridTemplateColumns: "84px minmax(0, 1fr)",
                gap: 16,
                alignItems: "center",
                padding: "16px 0",
                borderTop: idx > 0 ? "1px solid #E6E6E3" : undefined,
              }}
            >
              <div style={{ position: "relative", width: 84, height: 60 }}>
                <div style={{ width: 84, height: 48, marginTop: 10 }}>
                  <IsometricSlabSvg
                    fill={isActive ? "#FFF7F3" : "#FFFFFF"}
                    stroke={isActive ? "#FF5A1F" : "#16171A"}
                    edgeStroke={isActive ? "#FF5A1F" : "#16171A"}
                  />
                </div>
                {isActive && (
                  <div
                    style={{
                      position: "absolute",
                      left: 24,
                      top: 0,
                      width: 36,
                      height: 27,
                      animation: "cube-settle 500ms var(--ease-out)",
                    }}
                  >
                    <TokenCubeSvg />
                  </div>
                )}
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
                <span
                  className="mono"
                  style={{
                    fontSize: 10,
                    color: isActive ? "#C23A0B" : "#61646B",
                  }}
                >
                  {st.num}
                </span>
                <span style={{ fontSize: 18, fontWeight: 600, color: "#16171A" }}>
                  {st.title}
                </span>
                <span style={{ fontSize: 14, color: "#61646B", lineHeight: 1.45 }}>
                  {st.desc}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      <style jsx>{`
        .hiw-mobile-list {
          display: none;
        }
        @keyframes cube-settle {
          from {
            transform: translateY(-10px);
            opacity: 0.7;
          }
          to {
            transform: translateY(0);
            opacity: 1;
          }
        }
        @media (max-width: 959px) {
          .hiw-scroll-hint,
          .hiw-desktop-stage {
            display: none !important;
          }
          .hiw-mobile-list {
            display: flex;
            flex-direction: column;
            margin-top: 16px;
          }
        }
      `}</style>
    </section>
  );
}
