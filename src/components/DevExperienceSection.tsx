"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check, Copy } from "lucide-react";
import { DX_STEPS, DX_TABS, DxTab } from "@/data/layerbase";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function DevExperienceSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const [activeTab, setActiveTab] = useState<DxTab["id"]>("install");
  const [underlineStyle, setUnderlineStyle] = useState<{ left: number; width: number }>({
    left: 8,
    width: 66,
  });
  const [copied, setCopied] = useState(false);

  const currentTab = DX_TABS.find((t) => t.id === activeTab) ?? DX_TABS[0];

  useEffect(() => {
    const idx = DX_TABS.findIndex((t) => t.id === activeTab);
    const btn = tabRefs.current[idx];
    if (btn) {
      setUnderlineStyle({ left: btn.offsetLeft, width: btn.offsetWidth });
    }
  }, [activeTab]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".dx-stagger", {
          y: 16,
          opacity: 0,
          duration: 0.4,
          stagger: 0.07,
          ease: "cubic-bezier(0.22, 1, 0.36, 1)",
          clearProps: "transform,opacity",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top 80%",
            once: true,
          },
        });
      });
    },
    { scope: sectionRef }
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(currentTab.copyText);
    } catch {
      // ignore
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1500);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % DX_TABS.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + DX_TABS.length) % DX_TABS.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = DX_TABS.length - 1;
    else return;

    e.preventDefault();
    setActiveTab(DX_TABS[nextIdx].id);
    tabRefs.current[nextIdx]?.focus();
  };

  return (
    <section
      id="cli"
      ref={sectionRef}
      className="section-block"
      aria-labelledby="cli-heading"
    >
      <div className="dx-grid">
        {/* Left: Steps */}
        <div style={{ display: "flex", flexDirection: "column", gap: 28 }}>
          <p className="section-label dx-stagger">// 06 cli</p>
          <h2 id="cli-heading" className="section-headline dx-stagger">
            Lives in your terminal and your repo.
          </h2>

          <div>
            {DX_STEPS.map((step) => (
              <div
                key={step.num}
                className="dx-stagger"
                style={{
                  borderTop: "1px solid #E6E6E3",
                  padding: "16px 0",
                  display: "flex",
                  gap: 18,
                  alignItems: "flex-start",
                }}
              >
                <span
                  className="mono"
                  style={{ fontSize: 11, color: "#C23A0B", paddingTop: 4 }}
                >
                  {step.num}
                </span>
                <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
                  <span style={{ fontSize: 17, fontWeight: 600, color: "#16171A" }}>
                    {step.title}
                  </span>
                  <span style={{ fontSize: 15, color: "#61646B", lineHeight: 1.5 }}>
                    {step.desc}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Tabbed Dark Code Block */}
        <div className="dx-code-panel" data-ui="code-tabs">
          <div
            style={{
              height: 43,
              padding: "0 12px 0 8px",
              borderBottom: "1px solid #2C2E33",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              position: "relative",
            }}
          >
            <div
              role="tablist"
              aria-label="CLI workflow examples"
              style={{ display: "flex", alignItems: "center", height: "100%", position: "relative" }}
            >
              {DX_TABS.map((tab, idx) => {
                const selected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    ref={(el) => {
                      tabRefs.current[idx] = el;
                    }}
                    type="button"
                    role="tab"
                    id={`dx-tab-${tab.id}`}
                    aria-selected={selected}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActiveTab(tab.id)}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    style={{
                      height: "100%",
                      padding: "0 14px",
                      fontSize: 14,
                      fontWeight: 600,
                      color: selected ? "#FFFFFF" : "#8B8F96",
                      transition: "color 160ms var(--ease-out)",
                    }}
                  >
                    {tab.label}
                  </button>
                );
              })}

              {/* Sliding accent underline */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  bottom: 0,
                  left: 0,
                  height: 2,
                  background: "#FF5A1F",
                  width: underlineStyle.width,
                  transform: `translateX(${underlineStyle.left}px)`,
                  transition:
                    "transform 220ms var(--ease-out), width 220ms var(--ease-out)",
                }}
              />
            </div>

            <button
              type="button"
              onClick={handleCopy}
              className="mono pressable"
              aria-label={`Copy ${currentTab.label} commands`}
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 10,
                color: copied ? "#7EE2A1" : "#8B8F96",
                padding: "4px 8px",
                borderRadius: 6,
                border: "1px solid #2C2E33",
              }}
            >
              {copied ? <Check size={11} /> : <Copy size={11} />}
              <span>{copied ? "copied" : "copy"}</span>
            </button>
          </div>

          <div className="dx-code-scroll-wrap">
            <div
              key={currentTab.id}
              role="tabpanel"
              aria-labelledby={`dx-tab-${currentTab.id}`}
              tabIndex={0}
              className="code-scroll"
              style={{
                padding: 24,
                minHeight: 256,
                overflowX: "auto",
                animation: "dx-tab-in 160ms var(--ease-out)",
              }}
            >
              <pre
                className="mono"
                style={{
                  margin: 0,
                  fontSize: 12,
                  lineHeight: 1.85,
                  whiteSpace: "pre",
                }}
              >
                {currentTab.lines.map((line, i) => (
                  <div
                    key={i}
                    style={{
                      color:
                        line.tone === "comment"
                          ? "#8B8F96"
                          : line.tone === "success"
                            ? "#7EE2A1"
                            : "#E8E9EA",
                    }}
                  >
                    {line.text}
                  </div>
                ))}
              </pre>
            </div>
          </div>

          <div
            style={{
              height: 45,
              padding: "0 24px",
              borderTop: "1px solid #2C2E33",
              display: "flex",
              alignItems: "center",
            }}
          >
            <a
              href="#how-it-works"
              className="link-underline"
              style={{ fontSize: 14, fontWeight: 600, color: "#FF8A5C" }}
            >
              Read the CLI docs →
            </a>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes dx-tab-in {
          from {
            opacity: 0;
            transform: translateY(4px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
      `}</style>
    </section>
  );
}
