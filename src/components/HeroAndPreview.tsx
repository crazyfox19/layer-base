"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Flip } from "gsap/Flip";
import { useGSAP } from "@gsap/react";
import { Check, Copy, Layers } from "lucide-react";
import {
  BRAND_SWATCH_CHOICES,
  CommitEntry,
  INITIAL_COMMITS,
  INITIAL_EDITOR_TOKENS,
  LayerId,
  STACK_LAYERS,
} from "@/data/layerbase";
import { IsometricSlabSvg } from "./Icons";

gsap.registerPlugin(ScrollTrigger, Flip, useGSAP);

export function HeroAndPreview({
  onWaitlistSubmit,
  heroWaitlistMessage,
  heroWaitlistError,
}: {
  onWaitlistSubmit: (email: string) => "ok" | "duplicate" | "invalid";
  heroWaitlistMessage: string | null;
  heroWaitlistError: boolean;
}) {
  const rootRef = useRef<HTMLDivElement>(null);
  const stackStageRef = useRef<HTMLDivElement>(null);
  const editorWindowRef = useRef<HTMLDivElement>(null);
  const captionPillRef = useRef<HTMLDivElement>(null);
  const previewSectionRef = useRef<HTMLElement>(null);

  const [email, setEmail] = useState("");
  const [cmdCopied, setCmdCopied] = useState(false);

  // Stack interaction state
  const [hoveredLayer, setHoveredLayer] = useState<LayerId | null>(null);
  const [selectedMobileLayer, setSelectedMobileLayer] = useState<LayerId>("tokens");
  const [activeLayerHint, setActiveLayerHint] = useState<LayerId>("tokens");

  // Editor state
  const [radiusMd, setRadiusMd] = useState(10);
  const [brandColor, setBrandColor] = useState("#FF5A1F");
  const [swatchPickerOpen, setSwatchPickerOpen] = useState(false);
  const [commitMsg, setCommitMsg] = useState("Softer corners on controls");
  const [commits, setCommits] = useState<CommitEntry[]>(INITIAL_COMMITS);
  const [justCommittedHash, setJustCommittedHash] = useState<string | null>(null);
  const [commitPressed, setCommitPressed] = useState(false);
  const [userControlled, setUserControlled] = useState(false);

  // Mobile preview tabs
  const [mobilePane, setMobilePane] = useState<"tokens" | "preview" | "changes">("preview");
  const touchStartX = useRef<number | null>(null);

  // Scrubbing radius.md with pointer
  const scrubStart = useRef<{ x: number; startVal: number } | null>(null);

  const handleCopyCommand = async () => {
    try {
      await navigator.clipboard.writeText("npx layerbase init");
    } catch {
      // Clipboard may be unavailable in headless mode
    }
    setCmdCopied(true);
    window.setTimeout(() => setCmdCopied(false), 1500);
  };

  const handleHeroSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onWaitlistSubmit(email);
  };

  const stopAutoplay = () => {
    setUserControlled(true);
  };

  const handleCommit = () => {
    stopAutoplay();
    const hash = Math.random().toString(16).slice(2, 9).padEnd(7, "a");
    const msg = commitMsg.trim() || `Set radius.md to ${radiusMd}px`;
    setCommits((prev) => [{ hash, message: msg, age: "now" }, ...prev.slice(0, 4)]);
    setJustCommittedHash(hash);
    window.setTimeout(() => setJustCommittedHash(null), 900);
  };

  const handleSelectLayerDesktop = (id: LayerId) => {
    setActiveLayerHint(id);
    stopAutoplay();
    document.getElementById("preview")?.scrollIntoView({
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  };

  const handleMobileSlabTap = (id: LayerId) => {
    if (selectedMobileLayer === id) {
      setActiveLayerHint(id);
      setMobilePane(id === "tokens" ? "tokens" : id === "docs" ? "changes" : "preview");
      document.getElementById("preview")?.scrollIntoView({
        behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "auto"
          : "smooth",
      });
    } else {
      setSelectedMobileLayer(id);
    }
  };

  // GSAP Hero Load + Desktop ScrollTrigger Showpiece 1 Part B
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        {
          desktop: "(min-width: 960px) and (prefers-reduced-motion: no-preference)",
          mobile: "(max-width: 959px) and (prefers-reduced-motion: no-preference)",
          reduce: "(prefers-reduced-motion: reduce)",
        },
        (context) => {
          const { desktop, mobile, reduce } = context.conditions || {};
          const easeOut = "cubic-bezier(0.22, 1, 0.36, 1)";

          if (reduce) {
            gsap.from(".hero-anim-fade", {
              autoAlpha: 0,
              duration: 0.15,
              clearProps: "visibility",
            });
            return;
          }

          const mult = mobile ? 0.8 : 1;

          // Hero page-load choreography
          const tl = gsap.timeline({ defaults: { ease: easeOut } });
          tl.from(".hero-line-inner", {
            y: 32 * mult,
            opacity: 0,
            duration: 0.6 * mult,
            stagger: 0.09 * mult,
            clearProps: "transform,opacity",
          })
            .from(
              ".hero-sub-anim",
              {
                y: 16 * mult,
                opacity: 0,
                duration: 0.42 * mult,
                clearProps: "transform,opacity",
              },
              0.18 * mult
            )
            .from(
              ".hero-cta-anim",
              {
                y: 14 * mult,
                opacity: 0,
                duration: 0.4 * mult,
                stagger: 0.05 * mult,
                clearProps: "transform,opacity",
              },
              0.26 * mult
            );

          // Stack drops from bottom up: docs -> themes -> components -> tokens (110 / 90 / 70ms gaps)
          const slabDelays = [0, 0.11, 0.2, 0.27];
          const orderIds: LayerId[] = ["docs", "themes", "components", "tokens"];
          orderIds.forEach((id, idx) => {
            tl.from(
              `[data-hero-slab="${id}"]`,
              {
                y: -48 * mult,
                opacity: 0,
                duration: 0.7 * mult,
                clearProps: "transform,opacity",
              },
              0.22 * mult + slabDelays[idx] * mult
            );
          });

          if (desktop) {
            tl.from(
              ".hero-leader-line",
              {
                scaleX: 0,
                duration: 0.28,
                stagger: 0.06,
                clearProps: "transform",
              },
              0.55
            ).from(
              ".hero-pill-node",
              {
                opacity: 0,
                duration: 0.16,
                stagger: 0.06,
                clearProps: "opacity",
              },
              0.68
            );

            // Showpiece 1 Part B: subtle pin & Flip-inspired opening into Editor Window
            if (stackStageRef.current && editorWindowRef.current) {
              const scrollTl = gsap.timeline({
                scrollTrigger: {
                  trigger: stackStageRef.current,
                  start: "top 24%",
                  end: "+=420",
                  scrub: 0.6,
                  pin: true,
                  pinSpacing: true,
                },
              });

              scrollTl
                .to(
                  '[data-hero-slab="tokens"]',
                  {
                    y: 44,
                    scale: 1.06,
                    duration: 0.5,
                    ease: "power2.inOut",
                  },
                  0
                )
                .to(
                  '[data-hero-slab="components"], [data-hero-slab="themes"], [data-hero-slab="docs"]',
                  {
                    opacity: 0.35,
                    y: 12,
                    duration: 0.45,
                  },
                  0
                )
                .fromTo(
                  editorWindowRef.current,
                  { scale: 0.92, borderRadius: 0 },
                  { scale: 1, borderRadius: 10, duration: 0.6, ease: "power2.out" },
                  0.25
                );

              if (captionPillRef.current) {
                scrollTl.fromTo(
                  captionPillRef.current,
                  { opacity: 0, y: 8 },
                  { opacity: 1, y: 0, duration: 0.3 },
                  0.6
                );
              }
            }
          }
        }
      );
    },
    { scope: rootRef }
  );

  // 6-second Autoplay loop while >= 40% in view
  useEffect(() => {
    if (userControlled) return;
    if (typeof window === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const el = previewSectionRef.current;
    if (!el) return;

    let inView = false;
    let intervalId: number | null = null;
    const timers: number[] = [];

    const clearTimers = () => {
      while (timers.length) {
        const t = timers.pop();
        if (t) window.clearTimeout(t);
      }
    };

    const runCycle = () => {
      clearTimers();
      setRadiusMd(6);
      const steps = [7, 8, 9, 10];
      steps.forEach((val, i) => {
        timers.push(
          window.setTimeout(() => {
            setRadiusMd(val);
          }, 900 + i * 240)
        );
      });

      timers.push(
        window.setTimeout(() => {
          setCommitPressed(true);
        }, 2800)
      );

      timers.push(
        window.setTimeout(() => {
          setCommitPressed(false);
          const autoHash = "c8d1e42";
          setCommits((prev) => {
            if (prev[0]?.hash === autoHash) return prev;
            return [
              { hash: autoHash, message: "Softer corners on controls", age: "now" },
              ...prev.slice(0, 3),
            ];
          });
          setJustCommittedHash(autoHash);
        }, 3050)
      );

      timers.push(
        window.setTimeout(() => {
          setJustCommittedHash(null);
        }, 4200)
      );
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        inView = entry.intersectionRatio >= 0.4;
        if (inView && intervalId === null) {
          runCycle();
          intervalId = window.setInterval(() => {
            if (inView) runCycle();
          }, 6000);
        } else if (!inView && intervalId !== null) {
          window.clearInterval(intervalId);
          intervalId = null;
          clearTimers();
        }
      },
      { threshold: [0, 0.4, 0.8] }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
      if (intervalId !== null) window.clearInterval(intervalId);
      clearTimers();
    };
  }, [userControlled]);

  const activeDesktopLayer = hoveredLayer ?? "tokens";
  const mobilePillLayerObj =
    STACK_LAYERS.find((l) => l.id === selectedMobileLayer) ?? STACK_LAYERS[0];

  return (
    <div ref={rootRef}>
      {/* SECTION 1: HERO */}
      <section id="hero" className="hero-section hero-anim-fade">
        <h1 className="hero-title">
          <span className="hero-line-inner" style={{ display: "block" }}>
            Build, version and ship
          </span>
          <span className="hero-line-inner" style={{ display: "block" }}>
            design systems.
          </span>
        </h1>

        <p className="hero-sub hero-sub-anim">
          Layerbase is the repository for your design system. Edit tokens and
          components visually, branch and review every change, and sync it to
          your codebase and your AI agents.
        </p>

        <form
          onSubmit={handleHeroSubmit}
          className="hero-cta-row"
          noValidate
          aria-label="Join Layerbase early access waitlist"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@company.com"
            aria-label="Work email address"
            className={`hero-email-input hero-cta-anim${
              heroWaitlistError ? " is-error" : ""
            }`}
          />
          <button
            type="submit"
            className="btn-pill btn-accent hero-submit-btn hero-cta-anim"
          >
            Join early access
          </button>
          <button
            type="button"
            onClick={handleCopyCommand}
            className="cmd-chip pressable hero-cta-anim"
            aria-label="Copy CLI command npx layerbase init"
          >
            <span>$ npx layerbase init</span>
            {cmdCopied ? (
              <span
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 4,
                  color: "#128A45",
                  fontSize: 11,
                }}
              >
                <Check size={13} /> copied
              </span>
            ) : (
              <Copy size={13} color="#61646B" />
            )}
          </button>
        </form>

        <div
          className="hero-feedback"
          role="status"
          aria-live="polite"
          style={{
            color: heroWaitlistError ? "#E5484D" : "#128A45",
            fontFamily: heroWaitlistMessage && !heroWaitlistError ? "var(--font-mono)" : undefined,
          }}
        >
          {heroWaitlistMessage}
        </div>

        {/* Isometric Stack Stage */}
        <div
          ref={stackStageRef}
          className="stack-stage"
          aria-label="Layerbase repository layers: tokens, components, themes, docs"
        >
          {/* Desktop 4-slab isometric stack with leader lines and pills */}
          <div className="hero-stack-desktop">
            {[...STACK_LAYERS].reverse().map((layer, revIdx) => {
              const orderFromTop = 3 - revIdx; // docs=3, themes=2, components=1, tokens=0
              const topPx = 76 + orderFromTop * 40;
              const isHighlighted = activeDesktopLayer === layer.id;
              const isOrangeTop = layer.id === "tokens";
              const pillTop = 136 + orderFromTop * 40;

              return (
                <div
                  key={layer.id}
                  data-hero-slab={layer.id}
                  style={{
                    position: "absolute",
                    inset: 0,
                    pointerEvents: "none",
                  }}
                >
                  {/* Slab */}
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredLayer(layer.id)}
                    onMouseLeave={() => setHoveredLayer(null)}
                    onFocus={() => setHoveredLayer(layer.id)}
                    onBlur={() => setHoveredLayer(null)}
                    onClick={() => handleSelectLayerDesktop(layer.id)}
                    aria-label={`${layer.label} ${layer.detail}. Jump to product preview.`}
                    style={{
                      position: "absolute",
                      left: "50%",
                      top: topPx,
                      width: 440,
                      height: 257,
                      pointerEvents: "auto",
                      transform: `translateX(-50%) translateY(${
                        hoveredLayer === layer.id ? -8 : 0
                      }px)`,
                      transition: "transform 220ms var(--ease-out)",
                      cursor: "pointer",
                    }}
                  >
                    <IsometricSlabSvg
                      fill={
                        isOrangeTop
                          ? "#FF5A1F"
                          : hoveredLayer === layer.id
                            ? "#FFF1EB"
                            : "#FFFFFF"
                      }
                      stroke="#16171A"
                      edgeStroke={isOrangeTop ? "#FFFFFF" : "#16171A"}
                    />
                  </button>

                  {/* Leader line */}
                  <div
                    className="hero-leader-line"
                    style={{
                      position: "absolute",
                      top: pillTop + 13,
                      height: 1,
                      background: isHighlighted ? "#FF5A1F" : "#C9CAC7",
                      transition: "background-color 180ms var(--ease-out)",
                      ...(layer.side === "left"
                        ? {
                            right: "50%",
                            marginRight: 118,
                            width: 152,
                            transformOrigin: "right center",
                          }
                        : {
                            left: "50%",
                            marginLeft: 118,
                            width: 190,
                            transformOrigin: "left center",
                          }),
                    }}
                  />

                  {/* Mono pill */}
                  <button
                    type="button"
                    onMouseEnter={() => setHoveredLayer(layer.id)}
                    onMouseLeave={() => setHoveredLayer(null)}
                    onClick={() => handleSelectLayerDesktop(layer.id)}
                    className="hero-pill-node pressable"
                    style={{
                      position: "absolute",
                      top: pillTop,
                      pointerEvents: "auto",
                      height: 26,
                      padding: "0 12px",
                      borderRadius: 20,
                      display: "inline-flex",
                      alignItems: "center",
                      gap: 8,
                      fontFamily: "var(--font-mono)",
                      fontSize: 12,
                      background: isHighlighted ? "#FFF1EB" : "#F6F6F4",
                      border: `1px solid ${isHighlighted ? "#FF5A1F" : "#E6E6E3"}`,
                      transition:
                        "background-color 180ms var(--ease-out), border-color 180ms var(--ease-out)",
                      ...(layer.side === "left"
                        ? { right: "calc(50% + 270px)" }
                        : { left: "calc(50% + 308px)" }),
                    }}
                  >
                    <span
                      style={{
                        fontWeight: 500,
                        color: isHighlighted ? "#C23A0B" : "#16171A",
                      }}
                    >
                      {layer.label}
                    </span>
                    <span style={{ fontSize: 11, color: "#61646B" }}>
                      {layer.detail}
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          {/* Mobile 4-slab isometric stack (3 gaps of 30px + single top pill) */}
          <div className="hero-stack-mobile">
            <div
              className="mono"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                height: 22,
                padding: "0 10px",
                borderRadius: 14,
                background: "#FFF1EB",
                border: "1px solid #FF5A1F",
                fontSize: 10,
                position: "absolute",
                top: 4,
                left: 0,
                zIndex: 5,
              }}
            >
              <span style={{ fontWeight: 600, color: "#C23A0B" }}>
                {mobilePillLayerObj.label}
              </span>
              <span style={{ color: "#61646B" }}>
                {mobilePillLayerObj.mobileDetail}
              </span>
            </div>

            {[...STACK_LAYERS].reverse().map((layer, revIdx) => {
              const orderFromTop = 3 - revIdx;
              const topPx = 30 + orderFromTop * 30;
              const isSelected = selectedMobileLayer === layer.id;

              return (
                <button
                  key={layer.id}
                  type="button"
                  data-hero-slab={layer.id}
                  onClick={() => handleMobileSlabTap(layer.id)}
                  aria-label={`${layer.label} ${layer.mobileDetail}`}
                  style={{
                    position: "absolute",
                    left: "50%",
                    top: topPx,
                    width: 230,
                    height: 134,
                    transform: `translateX(-50%) translateY(${
                      isSelected && layer.id !== "tokens" ? -6 : 0
                    }px)`,
                    transition: "transform 200ms var(--ease-out)",
                  }}
                >
                  <IsometricSlabSvg
                    fill={
                      layer.id === "tokens"
                        ? "#FF5A1F"
                        : isSelected
                          ? "#FFF1EB"
                          : "#FFFFFF"
                    }
                    stroke="#16171A"
                    edgeStroke={layer.id === "tokens" ? "#FFFFFF" : "#16171A"}
                  />
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 2: PRODUCT PREVIEW */}
      <section
        id="preview"
        ref={previewSectionRef}
        className="preview-section"
        aria-label="Interactive Layerbase product preview"
      >
        <div ref={captionPillRef} className="preview-caption-pill">
          <Layers size={13} aria-hidden="true" />
          <span>
            {activeLayerHint}/ opened · editing radius.md on feat/softer-corners
          </span>
        </div>

        <div ref={editorWindowRef} className="editor-window" data-ui="editor">
          {/* Desktop Title Bar */}
          <div className="editor-titlebar desktop-only-bar">
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "#E5484D",
                }}
              />
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "#F2B705",
                }}
              />
              <span
                style={{
                  width: 10,
                  height: 10,
                  borderRadius: "50%",
                  background: "#128A45",
                }}
              />
            </div>
            <span>acme/design-system · feat/softer-corners</span>
            <span>3 editing</span>
          </div>

          {/* Mobile Pane Tabs */}
          <div className="editor-mobile-tabs" role="tablist" aria-label="Editor panes">
            {(["tokens", "preview", "changes"] as const).map((pane) => {
              const selected = mobilePane === pane;
              return (
                <button
                  key={pane}
                  type="button"
                  role="tab"
                  aria-selected={selected}
                  onClick={() => {
                    stopAutoplay();
                    setMobilePane(pane);
                  }}
                  className="editor-mobile-tab"
                >
                  {pane === "tokens"
                    ? "Tokens"
                    : pane === "preview"
                      ? "Preview"
                      : "Changes"}
                </button>
              );
            })}
          </div>

          <div
            className="editor-body"
            onTouchStart={(e) => {
              touchStartX.current = e.touches[0].clientX;
            }}
            onTouchEnd={(e) => {
              if (touchStartX.current === null) return;
              const delta = e.changedTouches[0].clientX - touchStartX.current;
              touchStartX.current = null;
              if (Math.abs(delta) < 40) return;
              stopAutoplay();
              const order: ("tokens" | "preview" | "changes")[] = [
                "tokens",
                "preview",
                "changes",
              ];
              const idx = order.indexOf(mobilePane);
              if (delta < 0 && idx < 2) setMobilePane(order[idx + 1]);
              if (delta > 0 && idx > 0) setMobilePane(order[idx - 1]);
            }}
          >
            {/* LEFT PANE: Tokens */}
            <div
              className={`editor-pane-left ${
                mobilePane === "tokens" ? "mobile-pane-show" : "mobile-pane-hide"
              }`}
            >
              {(["color", "radius", "space", "type"] as const).map((group) => (
                <div key={group} style={{ marginBottom: 10 }}>
                  <div
                    className="mono"
                    style={{
                      fontSize: 10,
                      color: "#8B8F96",
                      padding: "4px 16px",
                    }}
                  >
                    {group}/
                  </div>
                  {INITIAL_EDITOR_TOKENS.filter((t) => t.group === group).map(
                    (tok) => {
                      const isRadiusMd = tok.name === "radius.md";
                      const isBrand = tok.name === "brand.500";
                      const displayVal = isRadiusMd
                        ? `${radiusMd}px`
                        : isBrand
                          ? brandColor
                          : tok.value;

                      return (
                        <div
                          key={tok.name}
                          style={{
                            position: "relative",
                            padding: "6px 16px",
                            display: "flex",
                            alignItems: "center",
                            justifyContent: "space-between",
                            gap: 8,
                            background: isRadiusMd ? "#24262B" : "transparent",
                            borderLeft: isRadiusMd
                              ? `2px solid ${brandColor}`
                              : "2px solid transparent",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              gap: 8,
                              minWidth: 0,
                            }}
                          >
                            {tok.swatch && (
                              <button
                                type="button"
                                aria-label={`Pick ${tok.name} color`}
                                onClick={() => {
                                  stopAutoplay();
                                  if (isBrand) setSwatchPickerOpen((v) => !v);
                                }}
                                style={{
                                  width: 12,
                                  height: 12,
                                  borderRadius: 3,
                                  background: isBrand ? brandColor : tok.swatch,
                                  border: "1px solid rgba(255,255,255,0.22)",
                                  flexShrink: 0,
                                }}
                              />
                            )}
                            <span
                              className="mono"
                              style={{
                                fontSize: 10.5,
                                color: isRadiusMd ? "#FFFFFF" : "#E8E9EA",
                              }}
                            >
                              {tok.name}
                            </span>
                          </div>

                          <span
                            className="mono tabular"
                            style={{
                              fontSize: 10,
                              color: isRadiusMd ? "#FFB89C" : "#8B8F96",
                            }}
                          >
                            {displayVal}
                          </span>

                          {/* Color picker popover anchored to brand.500 */}
                          {isBrand && swatchPickerOpen && (
                            <div
                              role="dialog"
                              aria-label="Pick brand.500 color"
                              style={{
                                position: "absolute",
                                left: 16,
                                top: "100%",
                                zIndex: 20,
                                background: "#202226",
                                border: "1px solid #2C2E33",
                                borderRadius: 8,
                                padding: 8,
                                display: "flex",
                                gap: 6,
                                boxShadow: "0 10px 24px rgba(0,0,0,0.45)",
                                transformOrigin: "left top",
                                animation: "digit-roll-in 160ms var(--ease-out)",
                              }}
                            >
                              {BRAND_SWATCH_CHOICES.map((c) => (
                                <button
                                  key={c}
                                  type="button"
                                  aria-label={`Set brand.500 to ${c}`}
                                  onClick={() => {
                                    stopAutoplay();
                                    setBrandColor(c);
                                    setSwatchPickerOpen(false);
                                  }}
                                  style={{
                                    width: 18,
                                    height: 18,
                                    borderRadius: 4,
                                    background: c,
                                    border:
                                      brandColor === c
                                        ? "2px solid #FFFFFF"
                                        : "1px solid rgba(255,255,255,0.2)",
                                  }}
                                />
                              ))}
                            </div>
                          )}
                        </div>
                      );
                    }
                  )}

                  {/* Accessible radius.md scrubber */}
                  {group === "radius" && (
                    <div
                      style={{
                        padding: "6px 16px 2px",
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                      }}
                    >
                      <label
                        htmlFor="radius-md-range"
                        className="mono"
                        style={{ fontSize: 9.5, color: "#8B8F96" }}
                      >
                        scrub
                      </label>
                      <input
                        id="radius-md-range"
                        type="range"
                        min={2}
                        max={18}
                        step={1}
                        value={radiusMd}
                        onChange={(e) => {
                          stopAutoplay();
                          setRadiusMd(Number(e.target.value));
                        }}
                        aria-label="Scrub radius.md value in pixels"
                        style={{
                          width: "100%",
                          accentColor: brandColor,
                          cursor: "ew-resize",
                        }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>

            {/* MIDDLE PANE: Live Canvas Preview */}
            <div
              className={`editor-pane-canvas ${
                mobilePane === "preview" ? "mobile-pane-show" : "mobile-pane-hide"
              }`}
            >
              <div className="editor-canvas-grid">
                {/* Selected Card component */}
                <div style={{ position: "relative" }}>
                  <div
                    className="mono"
                    style={{
                      display: "inline-block",
                      background: brandColor,
                      color: "#FFFFFF",
                      fontSize: 10,
                      padding: "3px 8px",
                      borderRadius: "4px 4px 0 0",
                    }}
                  >
                    Card / default · radius.md
                  </div>
                  <div
                    style={{
                      border: `1.5px solid ${brandColor}`,
                      padding: 6,
                      background: "rgba(255, 90, 31, 0.04)",
                    }}
                  >
                    <div
                      style={{
                        background: "#FFFFFF",
                        border: "1px solid #E6E6E3",
                        borderRadius: radiusMd,
                        padding: 20,
                        textAlign: "left",
                        transition: "border-radius 80ms linear",
                      }}
                    >
                      <div
                        style={{
                          fontSize: 20,
                          fontWeight: 700,
                          color: "#16171A",
                          lineHeight: 1.2,
                        }}
                      >
                        Invite your team
                      </div>
                      <p
                        className="editor-card-body"
                        style={{
                          fontSize: 14,
                          color: "#61646B",
                          margin: "6px 0 14px",
                        }}
                      >
                        Editors can change tokens and open branches. Viewers can
                        comment.
                      </p>
                      <div
                        style={{
                          height: 36,
                          borderRadius: Math.max(2, radiusMd - 2),
                          border: "1px solid #E6E6E3",
                          background: "#F6F6F4",
                          padding: "0 12px",
                          display: "flex",
                          alignItems: "center",
                          fontSize: 14,
                          color: "#16171A",
                          marginBottom: 12,
                        }}
                      >
                        dani@acme.dev
                      </div>
                      <div style={{ display: "flex", gap: 8 }}>
                        <button
                          type="button"
                          onClick={stopAutoplay}
                          className="pressable"
                          style={{
                            height: 34,
                            padding: "0 14px",
                            borderRadius: Math.max(2, radiusMd - 2),
                            background: brandColor,
                            color: "#FFFFFF",
                            fontSize: 13.5,
                            fontWeight: 600,
                          }}
                        >
                          Send invite
                        </button>
                        <button
                          type="button"
                          onClick={stopAutoplay}
                          className="pressable editor-cancel-btn"
                          style={{
                            height: 34,
                            padding: "0 14px",
                            borderRadius: Math.max(2, radiusMd - 2),
                            border: "1px solid #E6E6E3",
                            color: "#16171A",
                            fontSize: 13.5,
                            fontWeight: 500,
                          }}
                        >
                          Cancel
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Live spec readout (scrubbable with pointer drag) */}
                <div
                  className="editor-spec-box"
                  onPointerDown={(e) => {
                    stopAutoplay();
                    scrubStart.current = { x: e.clientX, startVal: radiusMd };
                    (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                  }}
                  onPointerMove={(e) => {
                    if (!scrubStart.current) return;
                    const delta = Math.round((e.clientX - scrubStart.current.x) / 10);
                    const next = Math.max(2, Math.min(18, scrubStart.current.startVal + delta));
                    setRadiusMd(next);
                  }}
                  onPointerUp={() => {
                    scrubStart.current = null;
                  }}
                  title="Drag horizontally to scrub radius.md"
                  style={{ cursor: "ew-resize", textAlign: "left" }}
                >
                  <div className="mono" style={{ fontSize: 11, color: "#61646B" }}>
                    radius.md
                  </div>
                  <div
                    className="tabular"
                    style={{
                      fontSize: 64,
                      fontWeight: 700,
                      lineHeight: 0.95,
                      letterSpacing: "-0.04em",
                      color: "#16171A",
                      margin: "6px 0",
                    }}
                  >
                    {radiusMd}px
                  </div>
                  <div className="mono" style={{ fontSize: 10, color: "#61646B" }}>
                    was 6px · used by 3 components
                  </div>
                </div>
              </div>

              {/* Mobile quick readout + commit row */}
              <div className="editor-mobile-footer">
                <span className="mono" style={{ fontSize: 10.5, color: "#61646B" }}>
                  radius.md · 6px → {radiusMd}px
                </span>
                <button
                  type="button"
                  onClick={handleCommit}
                  className="btn-pill btn-accent"
                  style={{
                    height: 30,
                    padding: "0 14px",
                    fontSize: 12,
                    transform: commitPressed ? "scale(0.97)" : undefined,
                  }}
                >
                  Commit
                </button>
              </div>
            </div>

            {/* RIGHT PANE: Changes + Commit */}
            <div
              className={`editor-pane-right ${
                mobilePane === "changes" ? "mobile-pane-show" : "mobile-pane-hide"
              }`}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <span className="mono" style={{ fontSize: 10.5, color: "#E8E9EA" }}>
                  Changes 2
                </span>
                <span
                  className="mono"
                  style={{
                    fontSize: 10,
                    background: "#4A2214",
                    color: "#FFB89C",
                    padding: "2px 8px",
                    borderRadius: 10,
                  }}
                >
                  feat/softer-corners
                </span>
              </div>

              <div
                style={{
                  background: "#202226",
                  borderRadius: 6,
                  padding: 10,
                  textAlign: "left",
                }}
              >
                <div className="mono" style={{ fontSize: 10, color: "#8B8F96", marginBottom: 6 }}>
                  tokens/radius.json
                </div>
                <pre
                  className="mono"
                  style={{ margin: 0, fontSize: 10.5, lineHeight: 1.55 }}
                >
                  <div style={{ color: "#8B8F96" }}>{"  \"sm\": \"4px\","}</div>
                  <div style={{ color: "#FFA198" }}>{"- \"md\": \"6px\","}</div>
                  <div style={{ color: "#7EE2A1" }}>
                    {`+ "md": "${radiusMd}px",`}
                  </div>
                  <div style={{ color: "#8B8F96" }}>{"  \"lg\": \"16px\""}</div>
                </pre>
              </div>

              <div
                style={{
                  background: "#202226",
                  borderRadius: 6,
                  padding: 10,
                  textAlign: "left",
                }}
              >
                <div className="mono" style={{ fontSize: 10, color: "#8B8F96", marginBottom: 6 }}>
                  components/Button.tsx
                </div>
                <div className="mono" style={{ fontSize: 10.5, color: "#E8E9EA" }}>
                  {"  rounded-[--radius-md]"}
                </div>
                <div className="mono" style={{ fontSize: 10.5, color: "#8B8F96", marginTop: 4 }}>
                  ~ 3 components updated
                </div>
              </div>

              <div style={{ marginTop: "auto", display: "flex", flexDirection: "column", gap: 8 }}>
                <input
                  type="text"
                  value={commitMsg}
                  onChange={(e) => {
                    stopAutoplay();
                    setCommitMsg(e.target.value);
                  }}
                  aria-label="Commit message"
                  className="mono"
                  style={{
                    height: 34,
                    borderRadius: 6,
                    background: "#202226",
                    border: "1px solid #2C2E33",
                    padding: "0 10px",
                    fontSize: 10.5,
                    color: "#E8E9EA",
                  }}
                />
                <button
                  type="button"
                  onClick={handleCommit}
                  className="btn-pill"
                  style={{
                    height: 36,
                    background: "#FFFFFF",
                    color: "#141517",
                    fontSize: 13,
                    fontWeight: 600,
                    transform: commitPressed ? "scale(0.97)" : undefined,
                  }}
                >
                  Commit to feat/softer-corners
                </button>
              </div>
            </div>
          </div>

          {/* Bottom History Strip */}
          <div className="editor-history desktop-only-bar">
            <span style={{ color: "#8B8F96", flexShrink: 0 }}>history</span>
            {commits.map((c) => (
              <div
                key={c.hash}
                style={{
                  display: "inline-flex",
                  alignItems: "center",
                  gap: 6,
                  whiteSpace: "nowrap",
                  transform:
                    justCommittedHash === c.hash ? "translateX(0)" : undefined,
                  animation:
                    justCommittedHash === c.hash
                      ? "commit-slide-in 240ms var(--ease-out)"
                      : undefined,
                }}
              >
                <span
                  style={{
                    width: 6,
                    height: 6,
                    borderRadius: "50%",
                    background: c.age === "now" ? "#FF5A1F" : "#4D5157",
                  }}
                />
                <span style={{ color: "#FFB89C" }}>{c.hash}</span>
                <span style={{ color: "#E8E9EA" }}>
                  {c.message} · {c.age}
                </span>
              </div>
            ))}
          </div>
        </div>

        <p
          className="mono"
          style={{
            margin: "6px 0 0",
            fontSize: 11,
            color: "#61646B",
            textAlign: "center",
          }}
        >
          v0.9 private beta · 1,240 teams on the waitlist · open-source CLI
        </p>
      </section>

      <style jsx>{`
        .hero-stack-desktop {
          display: block;
          width: 100%;
          height: 100%;
        }
        .hero-stack-mobile {
          display: none;
        }
        .editor-mobile-tabs {
          display: none;
        }
        .editor-mobile-footer {
          display: none;
        }
        .editor-canvas-grid {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 36px;
          width: 100%;
        }
        @keyframes commit-slide-in {
          from {
            opacity: 0;
            transform: translateX(-12px);
          }
          to {
            opacity: 1;
            transform: translateX(0);
          }
        }
        @media (max-width: 959px) {
          .hero-stack-desktop {
            display: none;
          }
          .hero-stack-mobile {
            display: block;
            position: relative;
            width: 100%;
            height: 100%;
          }
          .desktop-only-bar {
            display: none !important;
          }
          .editor-mobile-tabs {
            display: grid;
            grid-template-columns: repeat(3, 1fr);
            border-bottom: 1px solid #2c2e33;
            height: 40px;
          }
          .editor-mobile-tab {
            color: #8b8f96;
            font-size: 13px;
            font-weight: 600;
            position: relative;
            border-bottom: 2px solid transparent;
            transition: color 180ms var(--ease-out), border-color 220ms var(--ease-out);
          }
          .editor-mobile-tab[aria-selected="true"] {
            color: #ffffff;
            border-bottom-color: #ff5a1f;
          }
          .mobile-pane-hide {
            display: none !important;
          }
          .mobile-pane-show {
            display: flex !important;
          }
          .editor-canvas-grid {
            flex-direction: column;
            gap: 16px;
          }
          .editor-card-body,
          .editor-cancel-btn,
          .editor-spec-box {
            display: none;
          }
          .editor-mobile-footer {
            display: flex;
            width: 100%;
            align-items: center;
            justify-content: space-between;
          }
        }
      `}</style>
    </div>
  );
}
