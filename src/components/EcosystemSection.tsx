"use client";

import React, { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ECOSYSTEM_TOOLS, LayerId } from "@/data/layerbase";
import { EcosystemIcon } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function EcosystemSection({
  onHoverLayers,
}: {
  onHoverLayers: (layers: LayerId[] | null) => void;
}) {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeToolId, setActiveToolId] = useState<string>("claude");
  const [tooltipToolId, setTooltipToolId] = useState<string | null>(null);
  const [mobileExpandedId, setMobileExpandedId] = useState<string | null>(null);
  const tooltipTimerRef = useRef<number | null>(null);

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
          const { desktop, mobile, reduce } = ctx.conditions || {};
          if (reduce) return;
          const easeOut = "cubic-bezier(0.22, 1, 0.36, 1)";

          gsap.from(".eco-head-anim", {
            y: mobile ? 12 : 20,
            opacity: 0,
            duration: 0.42,
            stagger: mobile ? 0.05 : 0.07,
            ease: easeOut,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          });

          if (desktop) {
            gsap.from(".eco-cell-anim", {
              y: 12,
              opacity: 0,
              duration: 0.36,
              stagger: 0.045,
              ease: easeOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: ".ecosystem-strip",
                start: "top 85%",
                once: true,
              },
            });
          } else if (mobile) {
            gsap.from(".eco-cell-anim", {
              y: 10,
              opacity: 0,
              duration: 0.32,
              stagger: { each: 0.06, grid: [4, 2] },
              ease: easeOut,
              clearProps: "transform,opacity",
              scrollTrigger: {
                trigger: ".ecosystem-strip",
                start: "top 85%",
                once: true,
              },
            });
          }
        }
      );
    },
    { scope: sectionRef }
  );

  const handleEnter = (toolId: string, layers: LayerId[]) => {
    setActiveToolId(toolId);
    onHoverLayers(layers);
    if (tooltipTimerRef.current) window.clearTimeout(tooltipTimerRef.current);
    tooltipTimerRef.current = window.setTimeout(() => {
      setTooltipToolId(toolId);
    }, 80);
  };

  const handleLeave = () => {
    if (tooltipTimerRef.current) window.clearTimeout(tooltipTimerRef.current);
    setTooltipToolId(null);
    onHoverLayers(null);
  };

  const handleClick = (toolId: string, layers: LayerId[]) => {
    setActiveToolId(toolId);
    onHoverLayers(layers);
    setTooltipToolId((prev) => (prev === toolId ? null : toolId));
    setMobileExpandedId((prev) => (prev === toolId ? null : toolId));
  };

  return (
    <section
      id="ecosystem"
      ref={sectionRef}
      className="section-block"
      aria-labelledby="ecosystem-heading"
    >
      <div className="section-head-split">
        <div className="section-head-left">
          <p className="section-label eco-head-anim">// 02 ecosystem</p>
          <h2 id="ecosystem-heading" className="section-headline eco-head-anim">
            Plugs into the tools you already ship with.
          </h2>
        </div>
        <p className="section-sub section-head-right eco-head-anim">
          Pull from Figma, push to GitHub, export to React and Tailwind CSS,
          and serve your system to Claude Code, Cursor and Codex over MCP.
        </p>
      </div>

      <div className="ecosystem-strip" role="list">
        {ECOSYSTEM_TOOLS.map((tool) => {
          const isActive = activeToolId === tool.id;
          const showTooltip = tooltipToolId === tool.id;
          const isMobileOpen = mobileExpandedId === tool.id;

          return (
            <button
              key={tool.id}
              type="button"
              role="listitem"
              onMouseEnter={() => handleEnter(tool.id, tool.layers)}
              onMouseLeave={handleLeave}
              onFocus={() => handleEnter(tool.id, tool.layers)}
              onBlur={handleLeave}
              onClick={() => handleClick(tool.id, tool.layers)}
              className={`ecosystem-cell eco-cell-anim pressable${
                isActive ? " is-active" : ""
              }`}
            >
              <EcosystemIcon icon={tool.icon} />
              <span
                style={{
                  fontSize: 18,
                  fontWeight: 600,
                  letterSpacing: "-0.4px",
                  color: "#16171A",
                }}
              >
                {tool.name}
              </span>
              <span className="ecosystem-verb">{tool.verb}</span>

              {/* Desktop tooltip */}
              {showTooltip && (
                <span
                  className="eco-desktop-tooltip mono"
                  role="status"
                  style={{
                    position: "absolute",
                    left: 18,
                    bottom: -30,
                    zIndex: 15,
                    background: "#16171A",
                    color: "#FFFFFF",
                    fontSize: 10,
                    padding: "4px 8px",
                    borderRadius: 6,
                    whiteSpace: "nowrap",
                    pointerEvents: "none",
                  }}
                >
                  {tool.readsLabel}
                </span>
              )}

              {/* Mobile expanded reads line */}
              <div
                className="eco-mobile-reads mono"
                style={{
                  maxHeight: isMobileOpen ? 28 : 0,
                  opacity: isMobileOpen ? 1 : 0,
                  overflow: "hidden",
                  transition:
                    "max-height 200ms var(--ease-out), opacity 180ms var(--ease-out)",
                  fontSize: 10,
                  color: "#C23A0B",
                }}
              >
                {tool.readsLabel}
              </div>
            </button>
          );
        })}
      </div>

      <p
        className="mono eco-desktop-note"
        style={{ margin: "24px 0 0", fontSize: 10, color: "#61646B" }}
      >
        Hover a tool to see which layer it reads.
      </p>

      <style jsx>{`
        .eco-mobile-reads {
          display: none;
        }
        @media (max-width: 959px) {
          .eco-desktop-tooltip,
          .eco-desktop-note {
            display: none !important;
          }
          .eco-mobile-reads {
            display: block;
          }
        }
      `}</style>
    </section>
  );
}
