---
name: Joshua Johnson Portfolio Design System
version: "4.0.0"
direction: "Editorial Studio Craft: Matte Dark Ground, Hairline Structure, Single Accent, Zero AI-Slop Chrome"
colors:
  canvas: "#0A0C10"
  surface: "#11141B"
  surface-elevated: "#171B24"
  border-hairline: "rgba(255, 255, 255, 0.09)"
  border-hover: "rgba(255, 255, 255, 0.22)"
  accent: "#38BDF8"
  research-accent: "#C89D66"
  text-primary: "#F4F5F7"
  text-secondary: "#B4BCC8"
  text-muted: "#7B8494"
typography:
  display: "Space Grotesk, sans-serif"
  editorial: "Newsreader, Georgia, serif"
  mono: "JetBrains Mono, monospace"
  body: "Plus Jakarta Sans, sans-serif"
spacing:
  container_max: "1440px"
  gutter: "clamp(16px, 4vw, 64px)"
  section_y: "clamp(64px, 8vh, 96px)"
---

# Design System v4.0 — Editorial Studio Craft

## 1. Visual Discipline
- **Matte dark studio ground (`#0A0C10`)** with quiet surface elevation (`#11141B`, `#171B24`) and crisp `1px` hairlines (`rgba(255,255,255,0.09)`). No background grid/circuit wallpaper, no vignette glow blobs, no neon box rims.
- **Single accent (`#38BDF8`)** across the portfolio UI. Warm muted gold (`#C89D66`) is reserved strictly for the MS6033 Dissertation monograph (`ResearchSection.jsx`). Game screenshots and videos carry all color and personality.
- **Two button styles only**:
  - Primary: solid high-contrast light button (`bg-slate-100 hover:bg-white text-slate-950 font-semibold`) or `#C89D66` inside Research.
  - Secondary: subtle outline button (`bg-transparent hover:bg-white/[0.06] text-slate-200 border border-white/15 hover:border-white/30`).
  - Zero rainbow button docks (no rose/amber/emerald/red/LinkedIn-blue solid button walls).

## 2. Subtraction Budgets
- **0 blocking intros or loading curtains**: First paint renders the Hero immediately (no fake OS boot overlay, no theatrical modal wipe curtains).
- **0 decorative `animate-pulse` status dots** and **0 `Sparkles` icons**.
- **0 fake CLI/HUD cosplay prefixes** (`// ARCH //`, `[STAGE: ...]`, `WORKBENCH: ACTIVE`, `REEL 01 //`, `FORM // DIRECT-MAILTO`).
- **0 conflicting OS window chrome** (no macOS traffic lights, no Win11 taskbar).
- **Max 2 buttons per project card** (`Full breakdown` primary + `Play on Itch.io` or `Play in Browser` secondary). Extra links (Source, GDD, Video, Companion Site, LinkedIn) sit as plain text links beneath.
- **0 thumbnail overlay badges** on project cards and archive tiles — keep game art unobstructed.
- **0 `truncate` on key stats, engine labels, or academic module titles**.

## 3. Copy & Motion
- Plain, active, first-person engineering prose with zero em-dashes, zero cliché filler (`cleanly`, `craft`, `seamless`, `elevate`, `first-principles`, `zero buzzwords`), and no repeated slogans.
- All motion respects `<MotionConfig reducedMotion="user">`. Never hide content behind `whileInView={{ opacity: 0 }}` scroll traps.
