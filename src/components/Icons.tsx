"use client";

import React from "react";

export function LayerbaseMark({ size = 20 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 20 20"
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M10 2L18 6L10 10L2 6L10 2Z"
        fill="#FF5A1F"
        stroke="#16171A"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
      <path
        d="M2 10L10 14L18 10"
        stroke="#16171A"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M2 14L10 18L18 14"
        stroke="#16171A"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function IsometricSlabSvg({
  fill = "#FFFFFF",
  edgeStroke = "#16171A",
  stroke = "#16171A",
  className,
}: {
  fill?: string;
  edgeStroke?: string;
  stroke?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 240 140"
      fill="none"
      className={className}
      aria-hidden="true"
      style={{ width: "100%", height: "100%", display: "block", overflow: "visible" }}
    >
      <path
        d="M0 60l120-60 120 60 0 20-120 60-120-60z"
        fill={fill}
        stroke={stroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M0 60l120 60 120-60m-120 60l0 20"
        stroke={edgeStroke}
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function TokenCubeSvg({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 240 180"
      fill="none"
      className={className}
      aria-hidden="true"
      style={{ width: "100%", height: "100%", display: "block", overflow: "visible" }}
    >
      <path
        d="M0 60l120-60 120 60 0 60-120 60-120-60z"
        fill="#FF5A1F"
        stroke="#16171A"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path
        d="M0 60l120 60 120-60m-120 60l0 60"
        stroke="#16171A"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function EcosystemIcon({
  icon,
}: {
  icon: "figma" | "github" | "codex" | "claude" | "cursor" | "react" | "tailwind";
}) {
  const common = {
    width: 20,
    height: 20,
    viewBox: "0 0 20 20",
    fill: "none",
    "aria-hidden": true as const,
  };
  switch (icon) {
    case "figma":
      return (
        <svg {...common}>
          <path
            d="M7.5 2.5h2.5v5H7.5a2.5 2.5 0 0 1 0-5Zm0 5h2.5v5H7.5a2.5 2.5 0 0 1 0-5Zm0 5H10v2.5a2.5 2.5 0 1 1-2.5-2.5Zm2.5-10h2.5a2.5 2.5 0 0 1 0 5H10v-5Zm2.5 5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "github":
      return (
        <svg {...common}>
          <path
            d="M10 2.5a7.5 7.5 0 0 0-2.37 14.62c.37.07.5-.16.5-.36v-1.27c-2.05.45-2.48-.98-2.48-.98-.33-.85-.82-1.08-.82-1.08-.67-.46.05-.45.05-.45.74.05 1.13.76 1.13.76.66 1.13 1.73.8 2.15.61.07-.48.26-.8.47-.99-1.64-.19-3.36-.82-3.36-3.65 0-.81.29-1.47.76-1.99-.08-.19-.33-.94.07-1.96 0 0 .62-.2 2.04.76a7.1 7.1 0 0 1 3.72 0c1.42-.96 2.04-.76 2.04-.76.4 1.02.15 1.77.07 1.96.47.52.76 1.18.76 1.99 0 2.84-1.72 3.46-3.37 3.64.27.23.5.68.5 1.37v2.03c0 .2.13.43.51.36A7.5 7.5 0 0 0 10 2.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "codex":
      return (
        <svg {...common}>
          <path
            d="M4.5 6.5 8 10l-3.5 3.5M10.5 13.5H15.5"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "claude":
      return (
        <svg {...common}>
          <path
            d="M10 2.5v15M2.5 10h15M4.7 4.7l10.6 10.6M15.3 4.7 4.7 15.3"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );
    case "cursor":
      return (
        <svg {...common}>
          <path
            d="M4 3.5 16 9l-5.2 1.8L9 16 4 3.5Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
        </svg>
      );
    case "react":
      return (
        <svg {...common}>
          <circle cx="10" cy="10" r="1.5" fill="currentColor" />
          <ellipse
            cx="10"
            cy="10"
            rx="7.5"
            ry="3"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <ellipse
            cx="10"
            cy="10"
            rx="7.5"
            ry="3"
            transform="rotate(60 10 10)"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <ellipse
            cx="10"
            cy="10"
            rx="7.5"
            ry="3"
            transform="rotate(120 10 10)"
            stroke="currentColor"
            strokeWidth="1.3"
          />
        </svg>
      );
    case "tailwind":
      return (
        <svg {...common}>
          <path
            d="M3.5 8.5C4.5 5.8 6.5 4.8 9 5.5c1.6.4 2.3 1.7 3.7 2 1.4.3 2.7-.2 3.8-1.5-1 2.7-3 3.7-5.5 3-1.6-.4-2.3-1.7-3.7-2-1.4-.3-2.7.2-3.8 1.5Zm0 5C4.5 10.8 6.5 9.8 9 10.5c1.6.4 2.3 1.7 3.7 2 1.4.3 2.7-.2 3.8-1.5-1 2.7-3 3.7-5.5 3-1.6-.4-2.3-1.7-3.7-2-1.4-.3-2.7.2-3.8 1.5Z"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
}
