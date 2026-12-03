"use client";

import React, { useEffect, useState } from "react";
import { Dialog } from "@base-ui/react/dialog";
import { Github, Menu, X } from "lucide-react";
import { LayerbaseMark } from "./Icons";

const NAV_LINKS = [
  { label: "Product", href: "#repository", keyHint: "P" },
  { label: "Docs", href: "#cli", keyHint: "D" },
  { label: "Community", href: "#community", keyHint: "C" },
  { label: "Changelog", href: "#version-control", keyHint: "L" },
];

export function NavBar({
  onJumpEarlyAccess,
}: {
  onJumpEarlyAccess: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      const key = e.key.toUpperCase();
      if (key === "E") {
        e.preventDefault();
        onJumpEarlyAccess();
        return;
      }
      const match = NAV_LINKS.find((item) => item.keyHint === key);
      if (match) {
        e.preventDefault();
        document.querySelector(match.href)?.scrollIntoView({
          behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "auto"
            : "smooth",
        });
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onJumpEarlyAccess]);

  return (
    <header className={`site-nav${scrolled ? " is-scrolled" : ""}`}>
      <a href="#hero" className="nav-wordmark" aria-label="Layerbase home">
        <LayerbaseMark size={20} />
        <span>layerbase</span>
      </a>

      <nav className="nav-links" aria-label="Primary">
        {NAV_LINKS.map((link) => (
          <a key={link.label} href={link.href} className="nav-link-item">
            <span className="link-underline">{link.label}</span>
            <kbd className="nav-kbd" aria-hidden="true">
              {link.keyHint}
            </kbd>
          </a>
        ))}
      </nav>

      <div className="nav-right">
        <a
          href="#community"
          className="nav-gh link-underline"
          aria-label="GitHub 2.4k stars"
        >
          <Github size={14} strokeWidth={1.75} aria-hidden="true" />
          <span className="tabular">2.4k</span>
        </a>
        <button
          type="button"
          onClick={onJumpEarlyAccess}
          className="btn-pill btn-ink nav-cta-desktop"
        >
          <span>Join early access</span>
        </button>
      </div>

      <div className="nav-mobile-right">
        <button
          type="button"
          onClick={onJumpEarlyAccess}
          className="btn-pill btn-ink"
          style={{ height: 32, padding: "0 12px", fontSize: 13 }}
        >
          Join
        </button>

        <Dialog.Root open={menuOpen} onOpenChange={setMenuOpen}>
          <Dialog.Trigger
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="pressable"
            style={{
              width: 44,
              height: 44,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              marginRight: -10,
            }}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </Dialog.Trigger>

          <Dialog.Portal>
            <Dialog.Backdrop className="mobile-sheet-backdrop" />
            <Dialog.Popup
              className="mobile-sheet-panel"
              aria-label="Mobile navigation"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="mobile-sheet-link pressable"
                  onClick={() => setMenuOpen(false)}
                >
                  <span>{link.label}</span>
                  <span className="mono" style={{ fontSize: 11, color: "#61646B" }}>
                    {link.keyHint}
                  </span>
                </a>
              ))}
              <a
                href="#community"
                className="mobile-sheet-link pressable"
                onClick={() => setMenuOpen(false)}
              >
                <span>GitHub</span>
                <span className="mono" style={{ fontSize: 11, color: "#61646B" }}>
                  ★ 2.4k
                </span>
              </a>
              <button
                type="button"
                className="btn-pill btn-accent"
                style={{ height: 44, marginTop: 12, width: "100%", fontSize: 15 }}
                onClick={() => {
                  setMenuOpen(false);
                  onJumpEarlyAccess();
                }}
              >
                Join early access
              </button>
            </Dialog.Popup>
          </Dialog.Portal>
        </Dialog.Root>
      </div>
    </header>
  );
}
