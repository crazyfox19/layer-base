"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Github, Linkedin, Loader2, MessageCircle, Twitter } from "lucide-react";
import { FOOTER_COLUMNS } from "@/data/layerbase";
import { LayerbaseMark } from "./Icons";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function FinalCtaAndFooter({
  onWaitlistSubmit,
  finalEmailRef,
}: {
  onWaitlistSubmit: (email: string) => "ok" | "duplicate" | "invalid";
  finalEmailRef: React.RefObject<HTMLInputElement | null>;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const footerRef = useRef<HTMLElement>(null);

  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "confirmed" | "duplicate" | "invalid"
  >("idle");
  const [typedConfirm, setTypedConfirm] = useState("");
  const CONFIRM_STR = "✓ you're on the list — #1,241";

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
          const { mobile, reduce } = ctx.conditions || {};
          if (reduce) return;
          const easeOut = "cubic-bezier(0.22, 1, 0.36, 1)";

          gsap.from(".final-cta-anim", {
            y: mobile ? 14 : 28,
            opacity: 0,
            duration: 0.6,
            stagger: 0.09,
            ease: easeOut,
            clearProps: "transform,opacity",
            scrollTrigger: {
              trigger: "#early-access",
              start: "top 80%",
              once: true,
            },
          });

          gsap.from(".footer-letter", {
            yPercent: 100,
            clipPath: "inset(0 0 100% 0)",
            duration: 0.7,
            stagger: mobile ? 0.025 : 0.03,
            ease: easeOut,
            clearProps: "transform,clipPath",
            scrollTrigger: {
              trigger: footerRef.current,
              start: "top 85%",
              once: true,
            },
          });
        }
      );
    },
    { scope: containerRef }
  );

  useEffect(() => {
    if (status !== "confirmed") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTypedConfirm(CONFIRM_STR);
      return;
    }
    setTypedConfirm("");
    let i = 0;
    const id = window.setInterval(() => {
      i += 1;
      setTypedConfirm(CONFIRM_STR.slice(0, i));
      if (i >= CONFIRM_STR.length) window.clearInterval(id);
    }, 28);
    return () => window.clearInterval(id);
  }, [status]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = onWaitlistSubmit(email);
    if (res === "invalid") {
      setStatus("invalid");
      finalEmailRef.current?.focus();
      return;
    }
    if (res === "duplicate") {
      setStatus("duplicate");
      return;
    }
    setStatus("submitting");
    window.setTimeout(() => {
      setStatus("confirmed");
    }, 260);
  };

  return (
    <div ref={containerRef}>
      {/* SECTION 10: FINAL CTA */}
      <section
        id="early-access"
        className="final-cta-section"
        aria-labelledby="early-access-heading"
      >
        <p className="section-label final-cta-anim">// 09 early-access</p>
        <h2 id="early-access-heading" className="final-headline final-cta-anim">
          Your design system deserves a repository.
        </h2>
        <p
          className="final-cta-anim"
          style={{
            maxWidth: 560,
            margin: 0,
            fontSize: 18,
            lineHeight: 1.5,
            color: "#61646B",
          }}
        >
          Layerbase is in private beta. Join the waitlist and we&apos;ll send
          your invite as we open new seats.
        </p>

        {status === "confirmed" ? (
          <div
            role="status"
            aria-live="polite"
            className="mono"
            style={{
              background: "#16171A",
              color: "#7EE2A1",
              borderRadius: 8,
              padding: "10px 16px",
              fontSize: 12,
              minWidth: 268,
            }}
          >
            {typedConfirm || CONFIRM_STR}
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            noValidate
            className="final-cta-anim final-form-row"
            aria-label="Early access waitlist sign-up"
          >
            <input
              ref={finalEmailRef}
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (status === "invalid" || status === "duplicate") {
                  setStatus("idle");
                }
              }}
              placeholder="you@company.com"
              aria-label="Work email address"
              className={`final-email-input${
                status === "invalid" ? " is-error" : ""
              }`}
            />
            <button
              type="submit"
              disabled={status === "submitting"}
              className="btn-pill btn-accent final-submit-btn"
            >
              {status === "submitting" ? (
                <Loader2 size={16} className="spin-fast" aria-hidden="true" />
              ) : (
                "Join the waitlist"
              )}
            </button>
          </form>
        )}

        {status === "invalid" && (
          <p
            role="alert"
            style={{
              margin: "-10px 0 0",
              fontSize: 13,
              color: "#E5484D",
            }}
          >
            That doesn&apos;t look like an email address.
          </p>
        )}
        {status === "duplicate" && (
          <p
            role="status"
            style={{
              margin: "-10px 0 0",
              fontSize: 13,
              color: "#61646B",
            }}
          >
            You&apos;re already on the list. We&apos;ll email you.
          </p>
        )}

        <p style={{ margin: 0, fontSize: 13, color: "#61646B" }}>
          No spam. One email when your invite is ready.
        </p>
      </section>

      {/* SECTION 11: FOOTER */}
      <footer ref={footerRef} className="site-footer">
        <div className="footer-top">
          <div
            className="footer-brand-col"
            style={{ display: "flex", flexDirection: "column", gap: 14 }}
          >
            <a href="#hero" className="nav-wordmark" style={{ width: "fit-content" }}>
              <LayerbaseMark size={20} />
              <span>layerbase</span>
            </a>
            <p style={{ margin: 0, fontSize: 15, color: "#61646B" }}>
              The repository for your design system.
            </p>
            <div style={{ display: "flex", gap: 16, marginTop: 4 }}>
              {[
                { label: "GitHub", Icon: Github, href: "#community" },
                { label: "X", Icon: Twitter, href: "#community" },
                { label: "Discord", Icon: MessageCircle, href: "#community" },
                { label: "LinkedIn", Icon: Linkedin, href: "#community" },
              ].map(({ label, Icon, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="footer-social-link"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {FOOTER_COLUMNS.map((col) => (
            <div
              key={col.title}
              style={{ display: "flex", flexDirection: "column", gap: 10 }}
            >
              <div style={{ fontSize: 14, fontWeight: 600, color: "#16171A" }}>
                {col.title}
              </div>
              {col.links.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="footer-col-link link-underline"
                >
                  {link.label}
                </a>
              ))}
            </div>
          ))}
        </div>

        <div className="footer-big-wordmark" aria-hidden="true">
          {"layerbase".split("").map((char, idx) => (
            <span key={idx} className="footer-letter">
              {char}
            </span>
          ))}
        </div>

        <div className="footer-bottom">
          <span>© 2026 Layerbase · Privacy · Terms</span>
          <span className="mono" style={{ fontSize: 10 }}>
            build 7f3a2c1
          </span>
        </div>
      </footer>

      <style jsx>{`
        .final-form-row {
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 10px;
          width: 100%;
          max-width: 468px;
        }
        .final-email-input {
          flex: 1;
          min-width: 0;
          height: 45px;
          border-radius: 24px;
          background: #f6f6f4;
          border: 1px solid #e6e6e3;
          padding: 0 18px;
          font-size: 15px;
          color: #16171a;
        }
        .final-email-input.is-error {
          border-color: #e5484d;
        }
        .final-submit-btn {
          height: 45px;
          min-width: 158px;
          padding: 0 22px;
          font-size: 15px;
        }
        .footer-social-link {
          color: #16171a;
          opacity: 0.7;
          transition: opacity 120ms var(--ease-out);
          display: inline-flex;
          align-items: center;
          justify-content: center;
        }
        @media (hover: hover) and (pointer: fine) {
          .footer-social-link:hover {
            opacity: 1;
          }
        }
        .footer-col-link {
          font-size: 14px;
          color: #61646b;
          width: fit-content;
        }
        @media (max-width: 959px) {
          .final-form-row {
            flex-direction: column;
            gap: 12px;
          }
          .final-email-input,
          .final-submit-btn {
            width: 100%;
          }
          .footer-col-link {
            min-height: 36px;
            display: inline-flex;
            align-items: center;
          }
        }
      `}</style>
    </div>
  );
}
