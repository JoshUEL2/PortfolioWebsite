---
name: Joshua Johnson Portfolio Design System
version: "5.0.0"
direction: "Tactile Game Studio Craft: Distinct Per-Game Color Worlds, Semantic Action Controls & 10 High-Craft Motion Primitives"
colors:
  canvas: "#090B10"
  surface: "#10141D"
  surface-elevated: "#161B26"
  border-hairline: "rgba(255, 255, 255, 0.09)"
  border-hover: "rgba(255, 255, 255, 0.22)"
  accent-default: "#38BDF8"
  research-accent: "#C89D66"
  semantic-itch: "#E11D48"
  semantic-browser: "#0284C7"
  semantic-gdd: "#D97706"
  semantic-companion: "#10B981"
  semantic-video: "#DC2626"
  semantic-linkedin: "#0EA5E9"
  text-primary: "#F4F5F7"
  text-secondary: "#B4BCC8"
  text-muted: "#848E9F"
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

# Design System v5.0 — Tactile Game Studio Craft

Restores the visual personality, per-game color worlds (`src/utils/projectThemes.js`), subtle atmospheric backgrounds (`src/components/gameAtmospheres.jsx`), and semantic action colors while preserving 100% of v4.0's clean, human copy and zero-clutter layout discipline.

## 1. Per-Section Studio Grounds
- **Hero (`.bg-studio-hero`)**: Subtle micro-dot studio canvas over `#090B10` with dynamic ambient radial wash crossfading to the active showreel game's `accentHex` (cyan `#22d3ee`, amber `#f59e0b`, sky `#38bdf8`, crimson `#f43f5e`).
- **Research (`.bg-editorial-paper`)**: Warm obsidian monograph ground (`#0E0D0B`) with muted `#C89D66` ambient top glow.
- **Hardware Lab (`.bg-workbench-surface`)**: Dark technical bench (`#080C11`) with faint cyan/emerald schematic crosshairs (`0.025` opacity).
- **About & Contact (`.bg-about-surface`)**: Deep slate canvas (`#0A0D15`) with calm steel-blue top light.

## 2. Semantic Button Colors & Per-Game Identity
- **Itch.io**: Rose (`#E11D48` / `bg-rose-600`)
- **Play in Browser / Contact Submit / CV**: Sky (`#0284C7` / `bg-sky-600`)
- **Design Doc (GDD)**: Warm Amber tint (`amber-400/500`)
- **Companion Website / Live Tool**: Emerald tint (`emerald-400/500`)
- **YouTube Walkthrough**: Crimson tint (`red-400/500`)
- **Source Code**: Graphite slate (`slate-200/300`)
- **LinkedIn**: Ocean Sky (`sky-400`)
- **Full Breakdown / Archive**: Matches each game's own `accentHex` from `projectThemes.js`.

## 3. High-Craft Motion Primitives (`src/components/MotionPrimitives.jsx`)
1. **Edge glow (`EdgeGlowFrame`)**: Rotating CSS `@property --edge-angle` conic border ring on active/switching media + pointer-tracking radial spotlight glow tinted to the game's accent.
2. **Arc paths (`ArcSwap`)**: Curved parabolic transitions for showreel previews, research slides, and lightbox images.
3. **Squash and stretch (`SquashToggle`, `TactileTabPill`)**: Weighted spring toggles and shared-layout pills with press deformation.
4. **Text morph (`MorphText`)**: Blur-crossfade baseline transitions between text states.
5. **Stagger (`StaggerGroup`, `StaggerItem`)**: Sequential mount/key-change entrances (never `whileInView={{ opacity: 0 }}`).
6. **Genie effect (`GenieModalShell`)**: Gentle bottom-anchored elastic pull-in / collapse-out for case-study, credential, and showcase modals.
7. **Icon swap (`BlurIconSwap`)**: Blurred-to-sharp crossfades for toggling icons.
8. **Odometer (`OdometerNumber`)**: Digit-by-digit spring reels for stats, archive filter counts, and slide counters.
9. **Icon to search bar (`MorphSearchBar`)**: Layout-animated morph from search icon to expanded input in Navbar and Archive.
10. **Ring to checkbox (`RingToCheckButton`)**: Animated SVG loading ring morphing into a drawn checkmark for copy-email, mailto draft, and GDD download confirmation.

## 4. Kept Anti-Slop Guardrails
- Zero blocking OS boot intros or 2.35s modal curtains.
- Zero fake CLI/HUD cosplay strings, zero `Sparkles`, zero decorative `animate-pulse` dots.
- Zero thumbnail overlay badge stacks on project cards or archive tiles.
- Zero truncated stats, engine labels, or academic module titles.
- Universal `prefers-reduced-motion` support across CSS and Framer Motion.
