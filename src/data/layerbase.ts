export type LayerId = "tokens" | "components" | "themes" | "docs";

export interface StackLayer {
  id: LayerId;
  label: string;
  detail: string;
  mobileDetail: string;
  side: "left" | "right";
}

export const STACK_LAYERS: StackLayer[] = [
  {
    id: "tokens",
    label: "tokens/",
    detail: "142 tokens · W3C format",
    mobileDetail: "142 tokens",
    side: "left",
  },
  {
    id: "components",
    label: "components/",
    detail: "38 React components",
    mobileDetail: "38 components",
    side: "right",
  },
  {
    id: "themes",
    label: "themes/",
    detail: "light · dark · brand",
    mobileDetail: "light · dark · brand",
    side: "left",
  },
  {
    id: "docs",
    label: "docs/",
    detail: "usage notes + MCP schema",
    mobileDetail: "usage notes + MCP",
    side: "right",
  },
];

export interface EditorToken {
  group: "color" | "radius" | "space" | "type";
  name: string;
  value: string;
  swatch?: string;
  editable?: boolean;
}

export const INITIAL_EDITOR_TOKENS: EditorToken[] = [
  { group: "color", name: "brand.500", value: "#FF5A1F", swatch: "#FF5A1F", editable: true },
  { group: "color", name: "neutral.100", value: "#F6F6F4", swatch: "#F6F6F4", editable: true },
  { group: "color", name: "neutral.900", value: "#16171A", swatch: "#16171A", editable: true },
  { group: "color", name: "danger.500", value: "#E5484D", swatch: "#E5484D", editable: true },
  { group: "radius", name: "radius.sm", value: "4px" },
  { group: "radius", name: "radius.md", value: "10px", editable: true },
  { group: "radius", name: "radius.lg", value: "16px" },
  { group: "space", name: "space.2", value: "8px" },
  { group: "space", name: "space.4", value: "16px" },
  { group: "type", name: "display.xl", value: "64 / -0.03" },
];

export const BRAND_SWATCH_CHOICES = ["#FF5A1F", "#2257FF", "#128A45", "#16171A", "#E5484D"];

export interface CommitEntry {
  hash: string;
  message: string;
  age: string;
}

export const INITIAL_COMMITS: CommitEntry[] = [
  { hash: "a3f9c21", message: "Softer corners on controls", age: "now" },
  { hash: "7d2e0b4", message: "Warmer neutral ramp", age: "2h" },
  { hash: "e18c5aa", message: "Add Input error state", age: "1d" },
  { hash: "4b07f3e", message: "v2.3.0 release", age: "3d" },
];

export interface EcosystemTool {
  id: string;
  name: string;
  verb: string;
  layers: LayerId[];
  readsLabel: string;
  icon: "figma" | "github" | "codex" | "claude" | "cursor" | "react" | "tailwind";
}

export const ECOSYSTEM_TOOLS: EcosystemTool[] = [
  {
    id: "figma",
    name: "Figma",
    verb: "import",
    layers: ["tokens", "components"],
    readsLabel: "reads tokens/ · components/",
    icon: "figma",
  },
  {
    id: "github",
    name: "GitHub",
    verb: "sync",
    layers: ["tokens", "components", "themes", "docs"],
    readsLabel: "reads all layers",
    icon: "github",
  },
  {
    id: "codex",
    name: "Codex",
    verb: "MCP",
    layers: ["tokens", "components", "docs"],
    readsLabel: "reads tokens/ · components/ · docs/",
    icon: "codex",
  },
  {
    id: "claude",
    name: "Claude Code",
    verb: "MCP",
    layers: ["tokens", "components", "docs"],
    readsLabel: "reads tokens/ · components/ · docs/",
    icon: "claude",
  },
  {
    id: "cursor",
    name: "Cursor",
    verb: "MCP",
    layers: ["tokens", "components", "docs"],
    readsLabel: "reads tokens/ · components/ · docs/",
    icon: "cursor",
  },
  {
    id: "react",
    name: "React",
    verb: "export",
    layers: ["components", "themes"],
    readsLabel: "reads components/ · themes/",
    icon: "react",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    verb: "export",
    layers: ["tokens", "themes"],
    readsLabel: "reads tokens/ · themes/",
    icon: "tailwind",
  },
];

export interface CoreFeature {
  num: string;
  id: string;
  title: string;
  desc: string;
  mobileDesc: string;
  layers: LayerId[];
  effect?: "pulse" | "fork";
}

export const CORE_FEATURES: CoreFeature[] = [
  {
    num: "01",
    id: "repos",
    title: "Design repositories",
    desc: "Every system gets a repo: tokens, components, themes and docs, with history from the first commit.",
    mobileDesc: "Tokens, components, themes and docs, with history from the first commit.",
    layers: ["tokens", "components", "themes", "docs"],
  },
  {
    num: "02",
    id: "visual-editing",
    title: "Visual editing",
    desc: "Change a colour, a radius or a variant on a canvas. Layerbase writes the code.",
    mobileDesc: "Change a colour, a radius or a variant on a canvas. Layerbase writes the code.",
    layers: ["components"],
  },
  {
    num: "03",
    id: "version-control",
    title: "Version control",
    desc: "Every change is a commit you can diff, blame and revert.",
    mobileDesc: "Every change is a commit you can diff, blame and revert.",
    layers: ["tokens", "components", "themes", "docs"],
    effect: "pulse",
  },
  {
    num: "04",
    id: "branching",
    title: "Branching",
    desc: "Explore a rebrand on a branch without touching production.",
    mobileDesc: "Explore a rebrand on a branch without touching production.",
    layers: ["tokens", "components", "themes", "docs"],
    effect: "pulse",
  },
  {
    num: "05",
    id: "forking",
    title: "Forking",
    desc: "Start from any public system and keep pulling its upstream fixes.",
    mobileDesc: "Start from any public system and keep pulling its upstream fixes.",
    layers: ["tokens", "components", "themes", "docs"],
    effect: "fork",
  },
  {
    num: "06",
    id: "tokens",
    title: "Design tokens",
    desc: "W3C-format tokens with aliases, modes and themes, exported to CSS, Tailwind CSS and JSON.",
    mobileDesc: "W3C-format tokens with aliases, modes and themes.",
    layers: ["tokens"],
  },
  {
    num: "07",
    id: "components",
    title: "Component libraries",
    desc: "React components bound to your tokens, previewed in every theme.",
    mobileDesc: "React components bound to your tokens.",
    layers: ["components"],
  },
];

export interface DiffChange {
  token: string;
  oldVal: string;
  newVal: string;
}

export const PR_DIFF_CHANGES: DiffChange[] = [
  { token: "radius.sm", oldVal: "3px", newVal: "4px" },
  { token: "radius.md", oldVal: "6px", newVal: "10px" },
  { token: "radius.lg", oldVal: "12px", newVal: "16px" },
  { token: "neutral.100", oldVal: "#F4F4F4", newVal: "#F2F3F1" },
  { token: "neutral.200", oldVal: "#E8E8E8", newVal: "#E6E5E0" },
  { token: "neutral.900", oldVal: "#111111", newVal: "#141517" },
];

export const MCP_CONFIG_LINES = [
  "{",
  '  "mcpServers": {',
  '    "layerbase": {',
  '      "url": "https://mcp.layerbase.dev/acme",',
  '      "headers": { "Authorization": "$LB_TOKEN" }',
  "    }",
  "  }",
  "}",
];

export const MCP_FACTS = [
  {
    key: "What it exposes",
    val: "Tokens, components and usage docs for every theme.",
  },
  {
    key: "Access",
    val: "A token per repo. Read-only by default.",
  },
  {
    key: "Works with",
    val: "Claude Code, Cursor, Codex and any MCP client.",
  },
];

export interface DxTab {
  id: "install" | "export" | "sync";
  label: string;
  lines: { text: string; tone: "comment" | "cmd" | "success" }[];
  copyText: string;
}

export const DX_STEPS = [
  {
    num: "1",
    title: "Install the CLI",
    desc: "One global package. It signs in with your browser and remembers the repo.",
    mobileDesc: "One global package. It signs in with your browser.",
  },
  {
    num: "2",
    title: "Export to your stack",
    desc: "Tailwind CSS config, CSS variables or W3C JSON, generated from the same tokens.",
    mobileDesc: "Tailwind CSS, CSS variables or W3C JSON.",
  },
  {
    num: "3",
    title: "Sync on every release",
    desc: "A GitHub Action opens a pull request on your app whenever the system's main changes.",
    mobileDesc: "A GitHub Action opens a PR on your app.",
  },
];

export const DX_TABS: DxTab[] = [
  {
    id: "install",
    label: "Install",
    copyText:
      "npm i -g @layerbase/cli\nlb login\nlb pull acme/design-system\nlb export --format tailwind > tailwind.tokens.js",
    lines: [
      { text: "# install the CLI", tone: "comment" },
      { text: "$ npm i -g @layerbase/cli", tone: "cmd" },
      { text: "# sign in and pull your system", tone: "comment" },
      { text: "$ lb login", tone: "cmd" },
      { text: "$ lb pull acme/design-system", tone: "cmd" },
      { text: "  ✓ 142 tokens · 38 components · 3 themes", tone: "success" },
      { text: "# export for Tailwind CSS", tone: "comment" },
      { text: "$ lb export --format tailwind > tailwind.tokens.js", tone: "cmd" },
      { text: "  ✓ wrote tailwind.tokens.js (4.2 kB)", tone: "success" },
    ],
  },
  {
    id: "export",
    label: "Export",
    copyText: "lb export --format tailwind > tailwind.tokens.js",
    lines: [
      { text: "# generated tailwind.tokens.js", tone: "comment" },
      { text: "export default {", tone: "cmd" },
      { text: "  colors: {", tone: "cmd" },
      { text: '    brand: { 500: "var(--color-brand-500)" },', tone: "cmd" },
      { text: '    surface: { raised: "var(--color-neutral-100)" },', tone: "cmd" },
      { text: "  },", tone: "cmd" },
      { text: '  borderRadius: { sm: "4px", md: "10px", lg: "16px" },', tone: "cmd" },
      { text: "};", tone: "cmd" },
      { text: "  ✓ 142 W3C tokens mapped without drift", tone: "success" },
    ],
  },
  {
    id: "sync",
    label: "Sync",
    copyText:
      "on:\n  repository_dispatch:\n    types: [layerbase-release]\njobs:\n  sync:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: layerbase/sync-action@v1",
    lines: [
      { text: "# .github/workflows/layerbase-sync.yml", tone: "comment" },
      { text: "on:", tone: "cmd" },
      { text: "  repository_dispatch:", tone: "cmd" },
      { text: "    types: [layerbase-release]", tone: "cmd" },
      { text: "jobs:", tone: "cmd" },
      { text: "  sync-tokens:", tone: "cmd" },
      { text: "    runs-on: ubuntu-latest", tone: "cmd" },
      { text: "    steps:", tone: "cmd" },
      { text: "      - uses: layerbase/sync-action@v1  # opens PR on main", tone: "success" },
    ],
  },
];

export type CommunityCategory =
  | "All"
  | "Tokens only"
  | "React"
  | "Tailwind CSS"
  | "Dark-first";

export interface CommunitySystem {
  id: string;
  repo: string;
  shortName: string;
  desc: string;
  swatches: [string, string, string, string];
  stars: string;
  forks: number;
  updated: string;
  tags: CommunityCategory[];
  initialForked?: boolean;
}

export const COMMUNITY_FILTERS: CommunityCategory[] = [
  "All",
  "Tokens only",
  "React",
  "Tailwind CSS",
  "Dark-first",
];

export const COMMUNITY_SYSTEMS: CommunitySystem[] = [
  {
    id: "halftone",
    repo: "mira-k / halftone/ui",
    shortName: "halftone/ui",
    desc: "Print-inspired, high contrast",
    swatches: ["#111111", "#F2EFE6", "#E4572E", "#2E86AB"],
    stars: "4.1k",
    forks: 612,
    updated: "2 days ago",
    tags: ["All", "React", "Tailwind CSS"],
  },
  {
    id: "northwind",
    repo: "northwind / northwind-ds",
    shortName: "northwind-ds",
    desc: "Dense product UI for data apps",
    swatches: ["#0F2A44", "#E8EEF4", "#3D8BFD", "#F2B705"],
    stars: "2.8k",
    forks: 301,
    updated: "5 hours ago",
    tags: ["All", "React", "Dark-first"],
  },
  {
    id: "marrow",
    repo: "oskar.dev / marrow",
    shortName: "marrow",
    desc: "Warm, editorial, serif-first",
    swatches: ["#2B2118", "#F5EFE6", "#B5651D", "#6B8F71"],
    stars: "1.9k",
    forks: 245,
    updated: "1 week ago",
    tags: ["All", "Tailwind CSS"],
    initialForked: true,
  },
  {
    id: "field-kit",
    repo: "fieldwork / field-kit",
    shortName: "field-kit",
    desc: "Outdoor-legible, large targets",
    swatches: ["#1E3A2B", "#EFF3EA", "#8BC34A", "#FFB300"],
    stars: "1.2k",
    forks: 97,
    updated: "3 days ago",
    tags: ["All", "React", "Tailwind CSS"],
  },
  {
    id: "quartz",
    repo: "lin / quartz-tokens",
    shortName: "quartz-tokens",
    desc: "Tokens only, 6 themes",
    swatches: ["#1B1B1F", "#FAFAFA", "#7A5CFA", "#00B3A4"],
    stars: "980",
    forks: 133,
    updated: "yesterday",
    tags: ["All", "Tokens only", "Dark-first"],
  },
  {
    id: "paperplane",
    repo: "paperplane / paperplane-ui",
    shortName: "paperplane-ui",
    desc: "Playful, rounded, kid-safe",
    swatches: ["#22223B", "#FFF8F0", "#FF6B6B", "#4ECDC4"],
    stars: "640",
    forks: 58,
    updated: "2 weeks ago",
    tags: ["All", "React", "Tokens only"],
  },
];

export interface HowItWorksStation {
  num: string;
  id: "create" | "version" | "connect" | "ship";
  tag: string;
  doneTag?: string;
  title: string;
  desc: string;
}

export const HOW_IT_WORKS_STATIONS: HowItWorksStation[] = [
  {
    num: "01",
    id: "create",
    tag: "canvas",
    title: "Create",
    desc: "Import from Figma or start from scratch. Tokens and components in one repo.",
  },
  {
    num: "02",
    id: "version",
    tag: "branch",
    title: "Version",
    desc: "Branch, commit and review every change.",
  },
  {
    num: "03",
    id: "connect",
    tag: "MCP + GitHub",
    title: "Connect",
    desc: "Hook up GitHub, your apps and your AI agents.",
  },
  {
    num: "04",
    id: "ship",
    tag: "release v2.4.0",
    doneTag: "release v2.4.0 ✓",
    title: "Ship",
    desc: "Publish a release. Every connected app gets the update.",
  },
];

export const FOOTER_COLUMNS = [
  {
    title: "Product",
    links: [
      { label: "Features", href: "#repository" },
      { label: "Version control", href: "#version-control" },
      { label: "MCP server", href: "#mcp" },
      { label: "CLI", href: "#cli" },
      { label: "Changelog", href: "#hero" },
    ],
  },
  {
    title: "Docs",
    links: [
      { label: "Getting started", href: "#cli" },
      { label: "Tokens", href: "#repository" },
      { label: "Components", href: "#repository" },
      { label: "CLI reference", href: "#cli" },
      { label: "MCP reference", href: "#mcp" },
    ],
  },
  {
    title: "Community",
    links: [
      { label: "Explore systems", href: "#community" },
      { label: "Discord", href: "#community" },
      { label: "Contributing", href: "#community" },
      { label: "Open source", href: "#community" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About", href: "#how-it-works" },
      { label: "Blog", href: "#early-access" },
      { label: "Careers", href: "#early-access" },
      { label: "Contact", href: "#early-access" },
    ],
  },
];
