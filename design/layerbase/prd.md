<!-- prd-source: claude (codex unavailable: ChatGPT login expired, token refresh failed) -->
# PRD: Layerbase marketing homepage

## Goal
Get design-system teams and frontend developers to join the Layerbase early access waitlist. They should leave believing that Layerbase is
the place a design system lives: versioned like code, edited like a design file, and readable by their tools and AI agents. Primary
action: email sign-up. Secondary: copy the CLI command.

## Audience
Design engineers, design-system maintainers and frontend developers at product companies (React and Tailwind shops), plus teams who
build with AI coding agents (Claude Code, Cursor, Codex). They read docs for fun, distrust marketing adjectives and judge a tool by
whether the demo looks real. They're fluent in Git and know Figma.

## Sections

**Concept that runs through the page:** the page reads like a source file (r11). A quiet mono line-number gutter runs down the left
edge of the whole page, and each section opens with a mono comment label like `// 03 version-control`. The canvas is warm off-white with
dark product panels (r04). There is one accent colour, used only for interactive states, diffs and the CTA. Type: grotesk display and
body, mono for labels, code, numbers and metadata. Dense like Stripe docs: two-column text-plus-demo rows, small type in the demos and
hairline rules instead of cards.

### 1. Nav
- Purpose: orientation plus an always-visible CTA.
- Content: Layerbase wordmark (a small isometric layer-stack mark plus the word), links: Product, Docs, Community, Changelog, Pricing
  (marked "soon"). Right side: GitHub link with star count, "Join early access" button. Links are in mono caps with keyboard-shortcut
  hints (`D` for Docs, `E` for early access).
- Borrows: r04 (compact, squared nav).

### 2. Hero
- Purpose: say what Layerbase is in one line and prove it with a working product in the first screen.
- Headline: **Build, version and ship design systems.**
- Sub-copy: "Layerbase is the repository for your design system. Edit tokens and components visually, branch and review every change, and
  sync it to your codebase and your AI agents."
- CTAs: email field + **Join early access**; beside it a copyable command `npx layerbase init` with a copy button.
- Proof line under the CTA (mono, small): `v0.9 private beta · 1,240 teams on the waitlist · open-source CLI`.
- Product preview (interactive, full width below the headline, dark panel, three panes, r04):
  - Left, **Tokens:** a tree of `color`, `radius`, `space` and `type` tokens. Clicking a swatch opens a small picker; dragging the
    `radius.md` value scrubs it.
  - Middle, **Preview:** a live Button, Input and Card built from those tokens, updating instantly.
  - Right, **Changes:** a running diff (`- radius.md: 6px` / `+ radius.md: 10px`) with a branch pill `feat/softer-corners` and a
    **Commit** button. Committing adds a row to a mini history strip under the panes.
  - It starts on a 6-second autoplay of one edit-and-commit loop; any interaction hands control to the user.

### 3. Ecosystem
- Purpose: show it fits the stack they already have.
- Headline: **Plugs into the tools you already ship with.**
- Sub-copy: "Pull from Figma, push to GitHub, export to React and Tailwind CSS, and serve your system to Claude Code, Cursor and Codex
  over MCP."
- Content: a single horizontal strip (not cards): Figma · GitHub · Codex · Claude Code · Cursor · React · Tailwind CSS. Each item is the
  tool's name in mono with a one-word verb under it (import, sync, MCP, MCP, MCP, export, export). Hovering one item draws a thin line
  from it to the matching layer in the stack in section 4.
- Note: tool names are set as text; use official logos only where their brand guidelines allow.

### 4. Core features: the anatomy of a design repo
- Purpose: cover the seven capabilities without a card grid.
- Headline: **One repository for everything your design system is.**
- Imagery: the isometric layer stack (r06), centred and large, with four labelled layers: `tokens/`, `components/`, `themes/` and
  `docs/`, plus mono pill labels on leader lines. On scroll the stack splits apart vertically and each layer lights up as its
  feature text arrives.
- Content: beside the stack, a numbered README-style list of the seven features, each with a headline and one line:
  1. **Design repositories:** "Every system gets a repo: tokens, components, themes and docs, with history from the first commit."
  2. **Visual editing:** "Change a colour, a radius or a variant on a canvas. Layerbase writes the code."
  3. **Version control:** "Every change is a commit you can diff, blame and revert."
  4. **Branching:** "Explore a rebrand on a branch without touching production."
  5. **Forking:** "Start from any public system and keep pulling its upstream fixes."
  6. **Design tokens:** "W3C-format tokens with aliases, modes and themes, exported to CSS, Tailwind CSS and JSON."
  7. **Component libraries:** "React components bound to your tokens, previewed in every theme."
- Hovering a feature highlights its layer, and hovering a layer highlights its features.

### 5. Visual version control
- Purpose: the GitHub moment. Reviewing design changes the way you review code.
- Headline: **Review design like you review code.**
- Sub-copy: "Compare any two versions side by side, comment on the exact token that changed, and approve before it ships."
- Content: a pull-request view, dark panel:
  - Header: `#142 Softer corners and a warmer neutral ramp` · `feat/softer-corners → main` · 2 reviewers.
  - Left: a before/after comparison of a real screen (a settings form) with a draggable split handle.
  - Right: the token diff list (`neutral.100`, `radius.md`, `radius.lg`: 6 changes), one inline comment thread ("Does 10px still feel
    right on dense tables?"), and an **Approve** button that works: it flips the PR state to `Approved` and merges with a small motion.
- Borrows: r04 (density and real UI), plus GitHub's review conventions.

### 6. AI integration
- Purpose: show agents building with the real system instead of guessing.
- Headline: **Your design system, readable by every AI agent.**
- Sub-copy: "Layerbase runs an MCP server for your system. Claude Code, Cursor and Codex read your tokens and components directly, so
  generated UI uses your design system, not a guess."
- Content: two columns. Left: a terminal panel replaying an agent session. The prompt is "Build a pricing card", then come the tool calls
  `layerbase.get_tokens(theme: "light")` and `layerbase.get_component("Card")`, then the generated JSX using `bg-surface-raised` and
  `rounded-md`, not hex values. Right: a copyable MCP config snippet and a three-line explainer: what the server exposes (tokens,
  components, usage docs), access tokens per repo, read-only by default.

### 7. Developer experience
- Purpose: Stripe-docs density. Prove it's real software.
- Headline: **Lives in your terminal and your repo.**
- Content: a two-column docs row. Left: three short steps with prose. Right: a tabbed code block with tabs **Install**, **Export** and
  **Sync**:
  - Install: `npm i -g @layerbase/cli` · `lb login` · `lb pull acme/design-system`
  - Export: `lb export --format tailwind > tailwind.tokens.js`, with a preview of the generated file
  - Sync: a GitHub Actions snippet that opens a PR on your app repo whenever the system's `main` changes.
- Each code block has a copy button. A small "Read the CLI docs →" link sits under it.

### 8. Community
- Purpose: show a living ecosystem of public systems to discover and fork.
- Headline: **Start from a system someone already got right.**
- Sub-copy: "Browse public design systems, fork one, and make it yours. Upstream fixes keep flowing in."
- Content: an explore table like GitHub's, not cards. Columns: name, author, a token swatch strip, stars, forks, last updated, and a
  **Fork** button. Six rows of invented systems: `halftone/ui`, `northwind-ds`, `marrow`, `field-kit`, `quartz-tokens`,
  `paperplane-ui`. Filter chips above: All, Tokens only, React, Tailwind CSS, Dark-first. Clicking Fork bumps the count and shows a
  toast: `forked to you/marrow`.
- Note: no real companies' design systems, to avoid implying they're on Layerbase.

### 9. How it works: Create, version, connect, ship
- Purpose: the showpiece (r08). One scroll-driven moment that ties the page together.
- Headline: **From first token to production in four steps.**
- Imagery: an isometric grid world in the page's neutral palette with four stations: **Create** (a canvas tile), **Version** (a branch
  fork in the track), **Connect** (a hub with MCP and GitHub cables) and **Ship** (a package box going into an app frame). A single
  accent-coloured token, a small cube labelled `color.brand`, rolls through all four as you scroll.
- Copy per step (mono number, grotesk headline, one line):
  - `01` **Create:** "Import from Figma or start from scratch. Tokens and components in one repo."
  - `02` **Version:** "Branch, commit and review every change."
  - `03` **Connect:** "Hook up GitHub, your apps and your AI agents."
  - `04` **Ship:** "Publish a release. Every connected app gets the update."

### 10. Final CTA
- Purpose: convert.
- Headline: **Your design system deserves a repository.**
- Sub-copy: "Layerbase is in private beta. Join the waitlist and we'll send your invite as we open new seats."
- CTA: email field + **Join the waitlist**. On submit, a terminal-style confirmation appears: `✓ you're on the list — #1,241`.
- Small print: "No spam. One email when your invite is ready."

### 11. Footer
- Columns: **Product** (Features, Version control, MCP server, CLI, Changelog), **Docs** (Getting started, Tokens, Components, CLI
  reference, MCP reference), **Community** (Explore systems, Discord, Contributing, Open source), **Company** (About, Blog, Careers,
  Contact).
- Social: GitHub, X, Discord, LinkedIn.
- Bottom row: © 2026 Layerbase, Privacy, Terms, and a build hash in mono (`build 7f3a2c1`). The gutter line numbers end on the final line.

## Interactions & motion
- **Three showpieces, no more:** the hero's edit-and-commit loop, the layer stack splitting apart in Core features, and the token
  rolling through How it works. Everything else is quiet: 150–250 ms fades and short slides as content enters, with no bouncy springs
  on text.
- **Real interactivity:** the hero tokens, the PR comparison slider and Approve button, the Fork buttons, the code tabs and copy
  buttons all work. Copying shows `copied` for 1.5 s.
- **Cross-highlights:** hovering an ecosystem item highlights its stack layer, and hovering a feature highlights its layer (and the
  reverse).
- **Gutter:** line numbers stay fixed to the content (they don't animate); the current section's number range takes the accent colour.
- **Reduced motion:** autoplay is off, the stack shows already split apart, and the token sits still at each station with its step text.
  Every interaction still works.
- **Keyboard:** every demo control is reachable by tab, and the nav shortcut keys work.

## Responsive notes
- **Gutter:** 48 px of line numbers at 1440; at 390 it becomes a 20 px rail with a number every 5 lines.
- **Nav:** 1440 shows all links; 390 shows the wordmark, Join, and a menu sheet.
- **Hero:** 1440 has the headline over a full-width three-pane demo. At 390 the headline is 40–44 px and the demo becomes one pane with
  tabs (Tokens · Preview · Changes), autoplaying on the Preview tab.
- **Ecosystem:** 1440 is one row; 390 is a 2-column list.
- **Core features:** 1440 has the stack left and the list right. At 390 a smaller stack sits at the top, with the list below;
  scrolling the list highlights layers.
- **Version control:** 1440 has the comparison left and the diff and comments right. At 390 the comparison stacks over a collapsed
  diff ("6 changes ▾").
- **AI:** two columns at 1440; at 390 the terminal comes first, then the config.
- **DX:** two columns at 1440; at 390 the steps sit above the code, and code scrolls sideways inside its block, never the page.
- **Community:** a full table at 1440. At 390 each system is a row with name, swatches and Fork, with stars and forks in a mono
  meta line.
- **How it works:** the scroll-driven grid at 1440. At 390 the grid is simplified to a vertical track of four stations and the token
  drops down it.
- **Final CTA and footer:** at 390 the email field and button stack, and the footer becomes 2 columns.

## Copy
Voice: plain, exact and a little dry, like a good README. Verbs over adjectives, with real filenames, commands and numbers. Never
"revolutionize", "seamless" or "supercharge".

Extra copy:
- Section labels: `// 01 hero`, `// 02 ecosystem`, `// 03 repository`, `// 04 version-control`, `// 05 mcp`, `// 06 cli`,
  `// 07 community`, `// 08 how-it-works`, `// 09 early-access`.
- Hero demo autoplay caption: `editing radius.md on feat/softer-corners`.
- Empty or invalid email: "That doesn't look like an email address."
- Already on the list: "You're already on the list. We'll email you."
- Copy button states: `copy` → `copied`.

## Out of scope
- Pricing page, docs site, sign-in or the app itself (links can go to placeholders).
- A real backend for the waitlist (the form posts to a stub; the integration is decided at the code stage).
- Real company logos for social proof, and testimonials (pre-launch: nothing to cite yet).
- Dark-mode toggle (the page is light with dark product panels; revisit after the first design).
- Blog, careers and changelog content.
