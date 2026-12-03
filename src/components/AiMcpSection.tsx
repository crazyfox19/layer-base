"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { Check, Copy, RotateCcw } from "lucide-react";
import { MCP_CONFIG_LINES, MCP_FACTS } from "@/data/layerbase";

const PROMPT_TEXT = "Build a pricing card for the Pro plan";
const MOBILE_PROMPT_TEXT = "Build a pricing card";

const JSX_LINES = [
  '<Card className="bg-surface-raised rounded-md p-6">',
  '  <Text variant="title">Pro</Text>',
  '  <Price value={24} period="month" />',
  '  <Button variant="primary">Start trial</Button>',
  "</Card>",
];

export function AiMcpSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const hasPlayedOnce = useRef(false);

  const [typedLen, setTypedLen] = useState(PROMPT_TEXT.length);
  const [tool1State, setTool1State] = useState<"hidden" | "loading" | "done">("done");
  const [tool2State, setTool2State] = useState<"hidden" | "loading" | "done">("done");
  const [jsxCount, setJsxCount] = useState(JSX_LINES.length);
  const [showSummary, setShowSummary] = useState(true);
  const [isReplaying, setIsReplaying] = useState(false);
  const [configCopied, setConfigCopied] = useState(false);

  const timersRef = useRef<number[]>([]);

  const clearAllTimers = () => {
    while (timersRef.current.length) {
      const t = timersRef.current.pop();
      if (t) window.clearTimeout(t);
    }
  };

  const startReplay = useCallback(() => {
    clearAllTimers();
    const isReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const isMobile = window.matchMedia("(max-width: 959px)").matches;
    const promptTarget = isMobile ? MOBILE_PROMPT_TEXT : PROMPT_TEXT;

    if (isReduced) {
      setTypedLen(promptTarget.length);
      setTool1State("done");
      setTool2State("done");
      setJsxCount(JSX_LINES.length);
      setShowSummary(true);
      setIsReplaying(false);
      return;
    }

    setIsReplaying(true);
    setTypedLen(0);
    setTool1State("hidden");
    setTool2State("hidden");
    setJsxCount(0);
    setShowSummary(false);

    const charMs = isMobile ? 24 : 28;
    const resolveMs = isMobile ? 400 : 500;

    for (let i = 1; i <= promptTarget.length; i++) {
      timersRef.current.push(
        window.setTimeout(() => setTypedLen(i), i * charMs)
      );
    }

    let cursor = promptTarget.length * charMs + 160;
    timersRef.current.push(window.setTimeout(() => setTool1State("loading"), cursor));
    cursor += resolveMs;
    timersRef.current.push(window.setTimeout(() => setTool1State("done"), cursor));

    cursor += 180;
    timersRef.current.push(window.setTimeout(() => setTool2State("loading"), cursor));
    cursor += resolveMs;
    timersRef.current.push(window.setTimeout(() => setTool2State("done"), cursor));

    cursor += 200;
    const lineCount = isMobile ? 2 : JSX_LINES.length;
    for (let j = 1; j <= lineCount; j++) {
      timersRef.current.push(
        window.setTimeout(() => setJsxCount(j), cursor + (j - 1) * 70)
      );
    }

    cursor += lineCount * 70 + 180;
    timersRef.current.push(
      window.setTimeout(() => {
        setShowSummary(true);
        setIsReplaying(false);
      }, cursor)
    );
  }, []);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.intersectionRatio >= 0.4 && !hasPlayedOnce.current) {
          hasPlayedOnce.current = true;
          startReplay();
        }
      },
      { threshold: [0, 0.4] }
    );
    obs.observe(el);
    return () => {
      obs.disconnect();
      clearAllTimers();
    };
  }, [startReplay]);

  const handleCopyConfig = async () => {
    try {
      await navigator.clipboard.writeText(MCP_CONFIG_LINES.join("\n"));
    } catch {
      // ignore
    }
    setConfigCopied(true);
    window.setTimeout(() => setConfigCopied(false), 1500);
  };

  return (
    <section
      id="mcp"
      ref={sectionRef}
      className="dark-section"
      aria-labelledby="mcp-heading"
    >
      <div className="section-head-split">
        <div className="section-head-left">
          <p className="section-label" style={{ color: "#FF8A5C" }}>
            // 05 mcp
          </p>
          <h2
            id="mcp-heading"
            className="section-headline"
            style={{ color: "#FFFFFF" }}
          >
            Your design system, readable by every AI agent.
          </h2>
        </div>
        <p
          className="section-sub section-head-right"
          style={{ color: "#A9ACB2" }}
        >
          Layerbase runs an MCP server for your system. Claude Code, Cursor and
          Codex read your tokens and components directly, so generated UI uses
          your design system, not a guess.
        </p>
      </div>

      <div className="ai-body">
        {/* Left: Agent Terminal */}
        <div
          style={{
            border: "1px solid #2C2E33",
            borderRadius: 10,
            overflow: "hidden",
            background: "#17181A",
            minWidth: 0,
          }}
        >
          <div
            style={{
              height: 36,
              padding: "0 14px",
              background: "#202226",
              borderBottom: "1px solid #2C2E33",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span className="mono" style={{ fontSize: 11, color: "#8B8F96" }}>
              claude · ~/acme/web
            </span>
            <button
              type="button"
              onClick={startReplay}
              className="mono pressable ai-replay-btn"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 6,
                fontSize: 10,
                color: "#FF8A5C",
              }}
            >
              <RotateCcw size={11} aria-hidden="true" />
              <span>{isReplaying ? "replaying session" : "Replay"}</span>
            </button>
          </div>

          <div
            className="mono ai-terminal-body"
            style={{
              padding: 20,
              fontSize: 12,
              lineHeight: 1.65,
              display: "flex",
              flexDirection: "column",
              gap: 8,
              minHeight: 270,
              overflowX: "auto",
            }}
          >
            <div style={{ color: "#FFFFFF" }}>
              <span>{"> "}</span>
              <span>{PROMPT_TEXT.slice(0, typedLen)}</span>
              {typedLen < PROMPT_TEXT.length && (
                <span
                  className="caret-blink"
                  style={{
                    display: "inline-block",
                    width: 7,
                    height: 13,
                    background: "#FF8A5C",
                    verticalAlign: "middle",
                    marginLeft: 2,
                  }}
                />
              )}
            </div>

            {tool1State !== "hidden" && (
              <div>
                <div style={{ color: "#FF8A5C" }}>
                  {tool1State === "loading" ? "●" : "✓"} layerbase.get_tokens(theme: &quot;light&quot;)
                </div>
                {tool1State === "done" && (
                  <div style={{ color: "#8B8F96" }}>
                    {"  ⎿ 142 tokens · color, radius, space, type"}
                  </div>
                )}
              </div>
            )}

            {tool2State !== "hidden" && (
              <div>
                <div style={{ color: "#FF8A5C" }}>
                  {tool2State === "loading" ? "●" : "✓"} layerbase.get_component(&quot;Card&quot;)
                </div>
                {tool2State === "done" && (
                  <div style={{ color: "#8B8F96" }}>
                    {"  ⎿ Card · 3 variants · usage notes"}
                  </div>
                )}
              </div>
            )}

            {jsxCount > 0 && (
              <pre
                className="mono"
                style={{
                  margin: "4px 0 0",
                  color: "#7EE2A1",
                  fontSize: 12,
                  lineHeight: 1.6,
                }}
              >
                {JSX_LINES.slice(0, jsxCount).join("\n")}
              </pre>
            )}

            {showSummary && (
              <div style={{ color: "#FFFFFF", marginTop: 4 }}>
                ✓ Used 6 tokens, 0 hard-coded values
              </div>
            )}
          </div>
        </div>

        {/* Right: .mcp.json + Fact rows */}
        <div style={{ display: "flex", flexDirection: "column", gap: 20, minWidth: 0 }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span className="mono" style={{ fontSize: 11, color: "#8B8F96" }}>
              .mcp.json
            </span>
            <button
              type="button"
              onClick={handleCopyConfig}
              className="mono pressable"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 5,
                fontSize: 10,
                color: configCopied ? "#7EE2A1" : "#8B8F96",
                padding: "3px 8px",
                borderRadius: 6,
                border: "1px solid #2C2E33",
              }}
            >
              {configCopied ? <Check size={11} /> : <Copy size={11} />}
              <span>{configCopied ? "copied" : "copy"}</span>
            </button>
          </div>

          <div
            className="code-scroll"
            style={{
              background: "#202226",
              borderRadius: 8,
              padding: "14px 0",
              overflowX: "auto",
            }}
          >
            {MCP_CONFIG_LINES.map((line, i) => (
              <div
                key={i}
                className="mono"
                style={{
                  display: "flex",
                  gap: 16,
                  padding: "1px 16px",
                  fontSize: 11,
                  lineHeight: 1.65,
                  whiteSpace: "pre",
                }}
              >
                <span style={{ color: "#4D5157", userSelect: "none", width: 12 }}>
                  {i + 1}
                </span>
                <span style={{ color: "#E8E9EA" }}>{line}</span>
              </div>
            ))}
          </div>

          <div>
            {MCP_FACTS.map((fact) => (
              <div
                key={fact.key}
                style={{
                  display: "grid",
                  gridTemplateColumns: "140px 1fr",
                  gap: 12,
                  padding: "12px 0",
                  borderTop: "1px solid #2C2E33",
                  fontSize: 14,
                }}
              >
                <span style={{ fontWeight: 600, color: "#FFFFFF" }}>
                  {fact.key}
                </span>
                <span style={{ color: "#A9ACB2" }}>{fact.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <style jsx>{`
        @media (prefers-reduced-motion: reduce) {
          .ai-replay-btn {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
}
