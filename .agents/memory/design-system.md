---
name: Psikotes Hillz design system
description: Color palette, key CSS utilities, and architectural decisions for the redesigned app
---

## Brand & Colors
- App name: **Psikotes Hillz** (renamed from PsikotesMaster)
- Primary: violet `#7C3AED` / purple `#A855F7`
- Accent: cyan `#06B6D4`
- Hero/dark sections bg: `#0D0A1E` → `#1A0A3D` → `#2D1B69`
- Light body bg: `#F5F3FF`

## Key CSS utilities (index.css @layer utilities)
- `bg-gradient-hero` — dark navy→violet gradient for hero sections
- `bg-gradient-violet-cyan` — violet→cyan gradient for CTAs and icon backgrounds
- `bg-gradient-cta` — violet→purple→cyan for CTA blocks
- `glass` — white/8 bg + backdrop-blur for dark section overlays
- `glass-dark` — dark glassmorphism for modals/quiz screen
- `glass-card` — white/90 + violet border for light section cards
- `gradient-border` — hover purple gradient border effect on cards
- `shadow-glow-primary` — violet glow shadow
- `orb` — floating ambient blur circles (hero backgrounds)

## Architecture decisions
- Vite port: 5000, host: 0.0.0.0, allowedHosts: true (required for Replit webview)
- Sound effects: Web Audio API via `src/utils/sounds.ts` (no external files needed)
- Font: Plus Jakarta Sans (replaced Inter)

## Bug fixes applied (Latihan.tsx)
- shuffleArray before slicing to 20 questions (randomization)
- `totalTime` state tracks start time, shows "Waktu Digunakan" = totalTime - timeLeft
- `finishQuiz` uses refs (quizSoalRef, answersRef, activeCategoryRef) to avoid stale closure in timer
- `quizFinishedRef` guards double-finish calls
