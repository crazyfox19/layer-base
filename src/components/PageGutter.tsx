"use client";

import React, { useEffect, useMemo, useState } from "react";

export interface GutterRange {
  id: string;
  startRatio: number;
  endRatio: number;
}

export function PageGutter({
  activeSectionId,
  sectionIds,
}: {
  activeSectionId: string;
  sectionIds: string[];
}) {
  const [lineCount, setLineCount] = useState(380);
  const [activeRange, setActiveRange] = useState<[number, number]>([1, 38]);
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 959px)");
    const updateMode = () => setIsMobile(mq.matches);
    updateMode();
    mq.addEventListener("change", updateMode);
    return () => mq.removeEventListener("change", updateMode);
  }, []);

  useEffect(() => {
    const compute = () => {
      const main = document.getElementById("main-content");
      if (!main) return;
      const totalH = main.scrollHeight;
      const stepPx = isMobile ? 11 : 22;
      const needed = Math.max(120, Math.min(620, Math.floor((totalH - 24) / stepPx)));
      setLineCount(needed);

      const el = document.getElementById(activeSectionId);
      if (el) {
        const mainRect = main.getBoundingClientRect();
        const secRect = el.getBoundingClientRect();
        const topOffset = Math.max(0, secRect.top - mainRect.top);
        const bottomOffset = Math.max(topOffset + 40, secRect.bottom - mainRect.top);
        const startLine = Math.max(1, Math.floor(topOffset / stepPx) + 1);
        const endLine = Math.min(needed, Math.ceil(bottomOffset / stepPx));
        setActiveRange([startLine, endLine]);
      }
    };

    compute();
    const ro = new ResizeObserver(compute);
    const main = document.getElementById("main-content");
    if (main) ro.observe(main);
    window.addEventListener("resize", compute);
    return () => {
      ro.disconnect();
      window.removeEventListener("resize", compute);
    };
  }, [activeSectionId, isMobile, sectionIds]);

  const desktopLines = useMemo(() => {
    const arr: number[] = [];
    for (let i = 1; i <= lineCount; i++) arr.push(i);
    return arr;
  }, [lineCount]);

  const mobileLines = useMemo(() => {
    const arr: number[] = [];
    const maxNum = Math.max(100, Math.ceil(lineCount / 5) * 5);
    for (let i = 5; i <= maxNum; i += 5) arr.push(i);
    return arr;
  }, [lineCount]);

  const activeMobileStep = useMemo(() => {
    const mid = Math.round((activeRange[0] + activeRange[1]) / 2);
    return Math.max(5, Math.round(mid / 5) * 5);
  }, [activeRange]);

  return (
    <aside className="gutter-col" aria-hidden="true">
      <div className="gutter-list">
        {isMobile
          ? mobileLines.map((n) => (
              <span
                key={n}
                className={`gutter-num${n === activeMobileStep ? " is-active" : ""}`}
              >
                {n}
              </span>
            ))
          : desktopLines.map((n) => (
              <span
                key={n}
                className={`gutter-num${
                  n >= activeRange[0] && n <= activeRange[1] ? " is-active" : ""
                }`}
              >
                {String(n).padStart(3, "0")}
              </span>
            ))}
      </div>
    </aside>
  );
}
