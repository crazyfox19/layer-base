"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";
import { Check, GitFork, Star } from "lucide-react";
import {
  COMMUNITY_FILTERS,
  COMMUNITY_SYSTEMS,
  CommunityCategory,
} from "@/data/layerbase";

gsap.registerPlugin(ScrollTrigger, Flip, useGSAP);

export function CommunitySection() {
  const sectionRef = useRef<HTMLElement>(null);
  const tableBodyRef = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);

  const [activeFilter, setActiveFilter] = useState<CommunityCategory>("All");
  const [forkedIds, setForkedIds] = useState<Record<string, boolean>>({
    marrow: true,
  });
  const [justRolledId, setJustRolledId] = useState<string | null>(null);
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [toastLeaving, setToastLeaving] = useState(false);
  const toastTimerRef = useRef<number | null>(null);

  const filteredSystems =
    activeFilter === "All"
      ? COMMUNITY_SYSTEMS
      : COMMUNITY_SYSTEMS.filter((s) => s.tags.includes(activeFilter));

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".comm-row-anim", {
          y: 8,
          opacity: 0,
          duration: 0.3,
          stagger: 0.04,
          ease: "cubic-bezier(0.22, 1, 0.36, 1)",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: ".community-table-wrap",
            start: "top 82%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  // Run GSAP Flip after filter change
  useEffect(() => {
    if (!flipStateRef.current) return;
    const state = flipStateRef.current;
    flipStateRef.current = null;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    Flip.from(state, {
      duration: 0.26,
      ease: "cubic-bezier(0.22, 1, 0.36, 1)",
      stagger: 0.02,
      onEnter: (els) =>
        gsap.fromTo(els, { opacity: 0, y: 6 }, { opacity: 1, y: 0, duration: 0.2 }),
    });
  }, [activeFilter]);

  const handleFilterClick = (cat: CommunityCategory) => {
    if (cat === activeFilter) return;
    if (tableBodyRef.current) {
      flipStateRef.current = Flip.getState(
        tableBodyRef.current.querySelectorAll("[data-flip-row]")
      );
    }
    setActiveFilter(cat);
  };

  const showToast = (msg: string) => {
    if (toastTimerRef.current) window.clearTimeout(toastTimerRef.current);
    setToastLeaving(false);
    setToastMsg(msg);
    toastTimerRef.current = window.setTimeout(() => {
      setToastLeaving(true);
      toastTimerRef.current = window.setTimeout(() => {
        setToastMsg(null);
        setToastLeaving(false);
      }, 200);
    }, 2400);
  };

  const handleFork = (id: string, shortName: string) => {
    if (forkedIds[id]) {
      showToast(`Already forked: you/${shortName}`);
      return;
    }
    setForkedIds((prev) => ({ ...prev, [id]: true }));
    setJustRolledId(id);
    showToast(`forked to you/${shortName}`);
    window.setTimeout(() => setJustRolledId(null), 400);
  };

  return (
    <section
      id="community"
      ref={sectionRef}
      className="section-block"
      aria-labelledby="community-heading"
    >
      <p className="section-label">// 07 community</p>

      <div className="section-head-split" style={{ marginTop: 14 }}>
        <div className="section-head-left" style={{ maxWidth: 760 }}>
          <h2 id="community-heading" className="section-headline">
            Start from a system someone already got right.
          </h2>
        </div>
        <p className="section-sub section-head-right" style={{ maxWidth: 380 }}>
          Browse public design systems, fork one, and make it yours. Upstream
          fixes keep flowing in.
        </p>
      </div>

      {/* Filter Chips */}
      <div
        className="chips-scroll"
        role="group"
        aria-label="Filter community design systems"
        style={{
          marginTop: 28,
          display: "flex",
          gap: 8,
          overflowX: "auto",
          scrollSnapType: "x proximity",
          paddingBottom: 4,
        }}
      >
        {COMMUNITY_FILTERS.map((cat) => {
          const active = activeFilter === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => handleFilterClick(cat)}
              aria-pressed={active}
              className="pressable"
              style={{
                height: 30,
                padding: "0 13px",
                borderRadius: 20,
                fontSize: 13,
                fontWeight: 500,
                whiteSpace: "nowrap",
                flexShrink: 0,
                scrollSnapAlign: "start",
                background: active ? "#16171A" : "#FFFFFF",
                color: active ? "#FFFFFF" : "#16171A",
                border: `1px solid ${active ? "#16171A" : "#E6E6E3"}`,
                transition:
                  "background-color 150ms var(--ease-out), color 150ms var(--ease-out)",
              }}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Systems Table / Mobile List */}
      <div className="community-table-wrap">
        {/* Desktop Table Header */}
        <div className="comm-table-head mono">
          <span>System</span>
          <span>Tokens</span>
          <span>Stars</span>
          <span>Forks</span>
          <span>Updated</span>
          <span style={{ textAlign: "right" }}>Action</span>
        </div>

        <div ref={tableBodyRef}>
          {filteredSystems.map((sys) => {
            const isForked = Boolean(forkedIds[sys.id]);
            const forkCount = sys.forks + (isForked && !sys.initialForked ? 1 : 0);

            return (
              <div
                key={sys.id}
                data-flip-row={sys.id}
                className={`comm-row-anim comm-row-wrapper${
                  isForked ? " is-forked" : ""
                }`}
              >
                {/* Desktop Row */}
                <div
                  className={`community-row-desktop${
                    isForked ? " is-forked" : ""
                  }`}
                >
                  <div style={{ minWidth: 0, paddingRight: 16 }}>
                    <div
                      style={{
                        fontSize: 16,
                        fontWeight: 600,
                        color: "#16171A",
                      }}
                    >
                      {sys.repo}
                    </div>
                    <div style={{ fontSize: 13, color: "#61646B", marginTop: 2 }}>
                      {sys.desc}
                    </div>
                  </div>

                  <div style={{ display: "flex", gap: 6 }}>
                    {sys.swatches.map((hex) => (
                      <span
                        key={hex}
                        style={{
                          width: 20,
                          height: 20,
                          borderRadius: 4,
                          background: hex,
                          border: "1px solid rgba(22,23,26,0.12)",
                        }}
                        title={hex}
                      />
                    ))}
                  </div>

                  <div
                    className="mono tabular"
                    style={{
                      fontSize: 12,
                      color: "#16171A",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <Star size={11} fill="currentColor" aria-hidden="true" />
                    <span>{sys.stars}</span>
                  </div>

                  <div
                    className="mono tabular"
                    style={{
                      fontSize: 12,
                      color: isForked ? "#C23A0B" : "#16171A",
                      overflow: "hidden",
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 5,
                    }}
                  >
                    <GitFork size={11} aria-hidden="true" />
                    <span className={justRolledId === sys.id ? "digit-roll" : undefined}>
                      {forkCount}
                    </span>
                  </div>

                  <div style={{ fontSize: 13, color: "#61646B" }}>
                    {sys.updated}
                  </div>

                  <div style={{ display: "flex", justifyContent: "flex-end" }}>
                    <button
                      type="button"
                      onClick={() => handleFork(sys.id, sys.shortName)}
                      className="btn-pill"
                      style={{
                        height: 30,
                        padding: "0 14px",
                        fontSize: 13,
                        background: isForked ? "#FF5A1F" : "#FFFFFF",
                        color: isForked ? "#FFFFFF" : "#16171A",
                        border: `1px solid ${isForked ? "#FF5A1F" : "#16171A"}`,
                      }}
                    >
                      <GitFork size={12} aria-hidden="true" />
                      <span>{isForked ? "Forked" : "Fork"}</span>
                    </button>
                  </div>
                </div>

                {/* Mobile Stacked Row */}
                <div
                  className={`comm-row-mobile${isForked ? " is-forked" : ""}`}
                >
                  <div style={{ minWidth: 0 }}>
                    <div
                      style={{
                        fontSize: 14.5,
                        fontWeight: 600,
                        color: "#16171A",
                      }}
                    >
                      {sys.repo}
                    </div>
                    <div style={{ display: "flex", gap: 4, marginTop: 6 }}>
                      {sys.swatches.map((hex) => (
                        <span
                          key={hex}
                          style={{
                            width: 14,
                            height: 14,
                            borderRadius: 3,
                            background: hex,
                            border: "1px solid rgba(22,23,26,0.12)",
                          }}
                        />
                      ))}
                    </div>
                    <div
                      className="mono tabular"
                      style={{
                        fontSize: 10.5,
                        color: isForked ? "#C23A0B" : "#61646B",
                        marginTop: 6,
                        display: "inline-flex",
                        alignItems: "center",
                        gap: 6,
                      }}
                    >
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                        <Star size={10} fill="currentColor" aria-hidden="true" />
                        {sys.stars}
                      </span>
                      <span>·</span>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: 3 }}>
                        <GitFork size={10} aria-hidden="true" />
                        {forkCount}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => handleFork(sys.id, sys.shortName)}
                    className="btn-pill"
                    style={{
                      height: 34,
                      padding: "0 14px",
                      fontSize: 13,
                      background: isForked ? "#FF5A1F" : "#FFFFFF",
                      color: isForked ? "#FFFFFF" : "#16171A",
                      border: `1px solid ${isForked ? "#FF5A1F" : "#16171A"}`,
                    }}
                  >
                    {isForked ? "Forked" : "Fork"}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom-left Toast */}
      {toastMsg && (
        <div
          className="fork-toast"
          role="status"
          aria-live="polite"
          data-leaving={toastLeaving ? "true" : "false"}
        >
          <Check size={14} color="#7EE2A1" aria-hidden="true" />
          <span>{toastMsg}</span>
        </div>
      )}

      <style jsx>{`
        .comm-table-head {
          display: grid;
          grid-template-columns: minmax(220px, 1.8fr) minmax(140px, 1fr) 100px 100px 130px 110px;
          padding: 12px 20px;
          font-size: 11px;
          color: #61646b;
          background: #ffffff;
        }
        .comm-row-mobile {
          display: none;
        }
        @media (max-width: 959px) {
          .comm-table-head,
          .community-row-desktop {
            display: none !important;
          }
          .comm-row-mobile {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            padding: 14px;
            border-top: 1px solid #e6e6e3;
          }
          .comm-row-wrapper:first-child .comm-row-mobile {
            border-top: none;
          }
          .comm-row-mobile.is-forked {
            background: #fff7f3;
          }
        }
      `}</style>
    </section>
  );
}
