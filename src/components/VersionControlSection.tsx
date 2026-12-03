"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ChevronDown, ChevronsLeftRight, Loader2 } from "lucide-react";
import { PR_DIFF_CHANGES } from "@/data/layerbase";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface ReviewComment {
  id: string;
  meta: string;
  body: string;
}

export function VersionControlSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const compareRef = useRef<HTMLDivElement>(null);
  const commentInputRef = useRef<HTMLInputElement>(null);

  const [splitPct, setSplitPct] = useState(50);
  const [dragging, setDragging] = useState(false);
  const [userTouchedSlider, setUserTouchedSlider] = useState(false);

  const [prStatus, setPrStatus] = useState<"open" | "approving" | "merged">("open");
  const [mobileDiffOpen, setMobileDiffOpen] = useState(false);
  const [requestOpen, setRequestOpen] = useState(false);
  const [draftComment, setDraftComment] = useState("");
  const [comments, setComments] = useState<ReviewComment[]>([
    {
      id: "c1",
      meta: "dani · on radius.md",
      body: "Does 10px still feel right on dense tables?",
    },
  ]);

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
          const { reduce, mobile } = ctx.conditions || {};
          if (reduce) return;

          const easeOut = "cubic-bezier(0.22, 1, 0.36, 1)";
          gsap.from(".vc-diff-row", {
            y: 8,
            opacity: 0,
            duration: 0.26,
            stagger: 0.04,
            ease: easeOut,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".pr-panel",
              start: "top 80%",
              once: true,
            },
          });

          gsap.from(".vc-comment-box", {
            y: 8,
            opacity: 0,
            duration: 0.26,
            delay: 0.36,
            ease: easeOut,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: ".pr-panel",
              start: "top 80%",
              once: true,
            },
          });

          // One-time teaching sweep 400ms after panel enters view
          const proxy = { val: 50 };
          const sweepDur = mobile ? 1.2 : 1.4;
          const sweepTl = gsap.timeline({
            delay: 0.4,
            scrollTrigger: {
              trigger: ".pr-panel",
              start: "top 75%",
              once: true,
            },
          });

          sweepTl
            .to(proxy, {
              val: 30,
              duration: sweepDur * 0.28,
              ease: "power2.inOut",
              onUpdate: () => {
                if (!userTouchedSlider) setSplitPct(proxy.val);
              },
            })
            .to(proxy, {
              val: 70,
              duration: sweepDur * 0.44,
              ease: "power2.inOut",
              onUpdate: () => {
                if (!userTouchedSlider) setSplitPct(proxy.val);
              },
            })
            .to(proxy, {
              val: 50,
              duration: sweepDur * 0.28,
              ease: "power2.inOut",
              onUpdate: () => {
                if (!userTouchedSlider) setSplitPct(proxy.val);
              },
            });
        }
      );
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    if (requestOpen) {
      window.setTimeout(() => commentInputRef.current?.focus(), 60);
    }
  }, [requestOpen]);

  const updateSplitFromClientX = (clientX: number) => {
    const el = compareRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const pct = ((clientX - rect.left) / rect.width) * 100;
    setSplitPct(Math.max(8, Math.min(92, pct)));
  };

  const handleApprove = () => {
    if (prStatus !== "open") return;
    setPrStatus("approving");
    window.setTimeout(() => {
      setPrStatus("merged");
    }, 400);
  };

  const handlePostComment = (e: React.FormEvent) => {
    e.preventDefault();
    const text = draftComment.trim();
    if (!text) return;
    setComments((prev) => [
      ...prev,
      { id: `c-${Date.now()}`, meta: "you · on radius.md", body: text },
    ]);
    setDraftComment("");
    setRequestOpen(false);
  };

  return (
    <section
      id="version-control"
      ref={sectionRef}
      className="section-block"
      aria-labelledby="vc-heading"
    >
      <div className="section-head-split">
        <div className="section-head-left">
          <p className="section-label">// 04 version-control</p>
          <h2 id="vc-heading" className="section-headline">
            Review design like you review code.
          </h2>
        </div>
        <p className="section-sub section-head-right">
          Compare any two versions side by side, comment on the exact token that
          changed, and approve before it ships.
        </p>
      </div>

      <div className="pr-panel" data-ui="pull-request">
        {/* PR Header */}
        <div className="pr-header">
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <span
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                padding: "3px 10px",
                borderRadius: 12,
                fontSize: 12,
                fontWeight: 600,
                background: prStatus === "merged" ? "#4A2214" : "#153624",
                color: prStatus === "merged" ? "#FFB89C" : "#7EE2A1",
                transition: "background-color 220ms var(--ease-out), color 220ms var(--ease-out)",
              }}
            >
              {prStatus === "merged" ? "Merged" : "Open"}
            </span>
            <span style={{ fontSize: 16, fontWeight: 600, color: "#E8E9EA" }}>
              #142 Softer corners and a warmer neutral ramp
            </span>
          </div>
          <span className="mono" style={{ fontSize: 10.5, color: "#8B8F96" }}>
            feat/softer-corners → main · 2 reviewers
          </span>
        </div>

        {/* PR Body */}
        <div className="pr-body">
          {/* Left: Before / After Split Comparison */}
          <div ref={compareRef} className="pr-compare">
            {/* AFTER layer (underneath, full width) */}
            <div className="pr-stage-surface" style={{ background: "#F2F3F1" }}>
              <span className="pr-branch-tag mono" style={{ right: 16 }}>
                feat/softer-corners
              </span>
              <div className="pr-form-card" style={{ borderRadius: 12 }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#141517" }}>
                  Notification settings
                </div>
                <div className="pr-field-group">
                  <span className="pr-field-label">Email address</span>
                  <div className="pr-field-box" style={{ borderRadius: 10 }}>
                    maya@acme.dev
                  </div>
                </div>
                <div className="pr-field-group pr-digest-field">
                  <span className="pr-field-label">Digest frequency</span>
                  <div className="pr-field-box" style={{ borderRadius: 10 }}>
                    Weekly
                  </div>
                </div>
                <div
                  className="pr-save-btn"
                  style={{ borderRadius: 10, background: "#141517" }}
                >
                  Save changes
                </div>
              </div>
            </div>

            {/* BEFORE layer (clipped from right by splitPct) */}
            <div
              className="pr-stage-surface"
              style={{
                background: "#F4F4F4",
                clipPath: `inset(0 ${100 - splitPct}% 0 0)`,
              }}
              aria-hidden="true"
            >
              <span className="pr-branch-tag mono" style={{ left: 16 }}>
                main · v2.3.0
              </span>
              <div className="pr-form-card" style={{ borderRadius: 6 }}>
                <div style={{ fontSize: 18, fontWeight: 700, color: "#111111" }}>
                  Notification settings
                </div>
                <div className="pr-field-group">
                  <span className="pr-field-label">Email address</span>
                  <div className="pr-field-box" style={{ borderRadius: 4 }}>
                    maya@acme.dev
                  </div>
                </div>
                <div className="pr-field-group pr-digest-field">
                  <span className="pr-field-label">Digest frequency</span>
                  <div className="pr-field-box" style={{ borderRadius: 4 }}>
                    Weekly
                  </div>
                </div>
                <div
                  className="pr-save-btn"
                  style={{ borderRadius: 4, background: "#111111" }}
                >
                  Save changes
                </div>
              </div>
            </div>

            {/* Split Divider & Handle */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Comparison split position between main and feat/softer-corners"
              aria-valuemin={8}
              aria-valuemax={92}
              aria-valuenow={Math.round(splitPct)}
              onPointerDown={(e) => {
                setUserTouchedSlider(true);
                setDragging(true);
                (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
                updateSplitFromClientX(e.clientX);
              }}
              onPointerMove={(e) => {
                if (!dragging) return;
                updateSplitFromClientX(e.clientX);
              }}
              onPointerUp={() => setDragging(false)}
              onPointerCancel={() => setDragging(false)}
              onKeyDown={(e) => {
                if (e.key === "ArrowLeft") {
                  e.preventDefault();
                  setUserTouchedSlider(true);
                  setSplitPct((p) => Math.max(8, p - 4));
                } else if (e.key === "ArrowRight") {
                  e.preventDefault();
                  setUserTouchedSlider(true);
                  setSplitPct((p) => Math.min(92, p + 4));
                }
              }}
              style={{
                position: "absolute",
                top: 0,
                bottom: 0,
                left: `${splitPct}%`,
                width: 44,
                transform: "translateX(-50%)",
                cursor: "col-resize",
                touchAction: "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                zIndex: 10,
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  bottom: 0,
                  width: 2,
                  background: "#FF5A1F",
                }}
              />
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  background: "#FF5A1F",
                  color: "#FFFFFF",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  boxShadow: "0 4px 12px rgba(22,23,26,0.22)",
                  transform: `scale(${dragging ? 1.1 : 1})`,
                  transition: "transform 140ms var(--ease-out)",
                }}
              >
                <ChevronsLeftRight size={14} />
              </div>
            </div>
          </div>

          {/* Right: Diff List + Comment + Approve */}
          <div className="pr-review">
            {/* Mobile Diff Accordion Trigger */}
            <button
              type="button"
              className="pr-mobile-diff-toggle"
              aria-expanded={mobileDiffOpen}
              onClick={() => setMobileDiffOpen((v) => !v)}
            >
              <span className="mono" style={{ fontSize: 11, color: "#E8E9EA" }}>
                6 changes
              </span>
              <ChevronDown
                size={16}
                color="#8B8F96"
                style={{
                  transform: mobileDiffOpen ? "rotate(180deg)" : "rotate(0deg)",
                  transition: "transform 220ms var(--ease-out)",
                }}
              />
            </button>

            <div
              className={`pr-diff-collapse${
                mobileDiffOpen ? " is-mobile-open" : ""
              }${prStatus === "merged" ? " is-merged" : ""}`}
            >
              <div
                className="mono desktop-only-diff-title"
                style={{ fontSize: 10.5, color: "#E8E9EA", marginBottom: 10 }}
              >
                6 token changes
              </div>

              <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                {PR_DIFF_CHANGES.map((row) => (
                  <div
                    key={row.token}
                    className="vc-diff-row mono"
                    style={{
                      display: "grid",
                      gridTemplateColumns: "1fr auto auto",
                      gap: 10,
                      padding: "6px 10px",
                      borderRadius: 6,
                      background: "#202226",
                      fontSize: 10.5,
                      alignItems: "center",
                    }}
                  >
                    <span style={{ color: "#E8E9EA" }}>{row.token}</span>
                    <span style={{ color: "#FFA198" }}>{row.oldVal}</span>
                    <span style={{ color: "#7EE2A1" }}>{row.newVal}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Comments */}
            <div
              className="vc-comment-box pr-comments-area"
              style={{ display: "flex", flexDirection: "column", gap: 8 }}
            >
              {comments.map((c) => (
                <div
                  key={c.id}
                  style={{
                    background: "#202226",
                    border: "1px solid #2C2E33",
                    borderRadius: 8,
                    padding: 12,
                  }}
                >
                  <div className="mono" style={{ fontSize: 10, color: "#8B8F96" }}>
                    {c.meta}
                  </div>
                  <div style={{ fontSize: 13.5, color: "#E8E9EA", marginTop: 4 }}>
                    {c.body}
                  </div>
                </div>
              ))}

              {requestOpen && (
                <form
                  onSubmit={handlePostComment}
                  style={{
                    display: "flex",
                    gap: 8,
                    marginTop: 4,
                    animation: "digit-roll-in 220ms var(--ease-out)",
                  }}
                >
                  <input
                    ref={commentInputRef}
                    type="text"
                    value={draftComment}
                    onChange={(e) => setDraftComment(e.target.value)}
                    placeholder="Add review note..."
                    aria-label="Review comment"
                    style={{
                      flex: 1,
                      minWidth: 0,
                      height: 36,
                      borderRadius: 6,
                      background: "#16171A",
                      border: "1px solid #2C2E33",
                      padding: "0 10px",
                      fontSize: 13,
                      color: "#FFFFFF",
                    }}
                  />
                  <button
                    type="submit"
                    className="btn-pill btn-accent"
                    style={{ height: 36, padding: "0 12px", fontSize: 12 }}
                  >
                    Post
                  </button>
                </form>
              )}
            </div>

            {/* Action Buttons */}
            <div className="pr-actions-row">
              <button
                type="button"
                onClick={handleApprove}
                disabled={prStatus !== "open"}
                className="btn-pill btn-accent"
                style={{
                  flex: 1,
                  height: 38,
                  fontSize: 14,
                  background: prStatus === "merged" ? "#128A45" : undefined,
                }}
              >
                {prStatus === "approving" && (
                  <Loader2 size={15} className="spin-fast" aria-hidden="true" />
                )}
                {prStatus === "merged" && (
                  <svg
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                  >
                    <path
                      d="M3 8.5L6.5 12L13 4.5"
                      stroke="#FFFFFF"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{
                        strokeDasharray: 20,
                        strokeDashoffset: 0,
                        animation: "draw-check 360ms var(--ease-out)",
                      }}
                    />
                  </svg>
                )}
                <span>
                  {prStatus === "open"
                    ? "Approve and merge"
                    : prStatus === "approving"
                      ? "Merging..."
                      : "Merged"}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setRequestOpen((v) => !v)}
                className="pressable pr-req-btn"
                style={{
                  height: 38,
                  padding: "0 14px",
                  borderRadius: 24,
                  border: "1px solid #2C2E33",
                  color: "#E8E9EA",
                  fontSize: 13.5,
                  fontWeight: 500,
                }}
              >
                Request changes
              </button>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .pr-header {
          padding: 16px 20px;
          border-bottom: 1px solid #2c2e33;
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          flex-wrap: wrap;
        }
        .pr-stage-surface {
          position: absolute;
          inset: 0;
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 36px 20px;
        }
        .pr-branch-tag {
          position: absolute;
          top: 14px;
          font-size: 10px;
          color: #5e6166;
          background: rgba(255, 255, 255, 0.85);
          padding: 2px 8px;
          border-radius: 6px;
          border: 1px solid #e6e6e3;
        }
        .pr-form-card {
          width: 100%;
          max-width: 340px;
          background: #ffffff;
          border: 1px solid #e6e6e3;
          padding: 22px;
          display: flex;
          flex-direction: column;
          gap: 14px;
        }
        .pr-field-group {
          display: flex;
          flex-direction: column;
          gap: 5px;
        }
        .pr-field-label {
          font-size: 12.5px;
          font-weight: 500;
          color: #5e6166;
        }
        .pr-field-box {
          height: 34px;
          border: 1px solid #e6e6e3;
          background: #fafaf9;
          padding: 0 10px;
          display: flex;
          align-items: center;
          font-size: 13.5px;
          color: #141517;
        }
        .pr-save-btn {
          height: 36px;
          color: #ffffff;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 13.5px;
          font-weight: 600;
          width: fit-content;
          padding: 0 16px;
        }
        .pr-mobile-diff-toggle {
          display: none;
        }
        .pr-diff-collapse.is-merged {
          max-height: 0;
          overflow: hidden;
          opacity: 0;
          transition:
            max-height 300ms var(--ease-in-out),
            opacity 220ms var(--ease-out);
        }
        .pr-actions-row {
          margin-top: auto;
          display: flex;
          gap: 8px;
        }
        @keyframes draw-check {
          from {
            stroke-dashoffset: 20;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
        @media (max-width: 959px) {
          .pr-header {
            padding: 14px;
          }
          .pr-stage-surface {
            padding: 46px 16px 18px;
            align-items: flex-end;
          }
          .pr-branch-tag {
            top: 10px;
          }
          .pr-form-card {
            padding: 14px;
            gap: 10px;
            max-width: 260px;
          }
          .pr-digest-field {
            display: none;
          }
          .pr-mobile-diff-toggle {
            display: flex;
            align-items: center;
            justify-content: space-between;
            width: 100%;
            height: 44px;
            padding: 0 16px;
            border-bottom: 1px solid #2c2e33;
          }
          .desktop-only-diff-title,
          .pr-comments-area,
          .pr-req-btn {
            display: none !important;
          }
          .pr-diff-collapse {
            max-height: 0;
            overflow: hidden;
            transition: max-height 260ms var(--ease-out);
            padding: 0 14px;
          }
          .pr-diff-collapse.is-mobile-open {
            max-height: 280px;
            padding: 12px 14px;
          }
          .pr-actions-row {
            padding: 14px;
          }
        }
      `}</style>
    </section>
  );
}
