# Processing Eco System — Animated Infographic

A premium, looping animated infographic built with **React + SVG + Framer Motion**. A glowing central hub ("Processing Eco System") orbited by five business-function nodes (Maintenance, Production, Processing, Procurement, Utilities), connecting down to two UN Sustainable Development Goal panels (SDG 9 and SDG 12).

- Canvas: 1080 × 1920 (9:16, vertical)
- Loop cycle: 14 seconds (entrance choreography + ambient motion), inside the requested 12–15s window
- Stack: React 18, TypeScript, Framer Motion, Vite

## Running locally

```bash
npm install
npm run dev
```

Open the printed local URL (default `http://localhost:5173`). The composition is centered and scaled to fit the viewport at a fixed 9:16 aspect ratio.

To type-check and produce a production build:

```bash
npm run build
npm run preview
```

## Project structure

```
src/
  constants.ts          Design tokens: colors, canvas size, hub position, orbit radii, SDG panel layout
  data/orbitData.ts      The 5 orbiting nodes: label, radius, speed, phase, size, entrance timing
  hooks/useOrbitPosition.ts   Derives (x, y) on an orbit directly from a shared clock (no counter-rotation needed)
  components/
    Scene.tsx            Full composition + choreography wiring
    ProcessingHub.tsx     Central glass hub: rotating rings, glow, pulsing halo, title
    OrbitRing.tsx         Per-orbit guide circle + glowing light-trail sweep
    OrbitNode.tsx         A single orbiting glass card (label + icon glyph)
    ConnectionLine.tsx    Curved glowing line from hub to an SDG panel + traveling energy pulses
    EnergyPulse.tsx       Reusable glowing dot that travels along a sampled path, clock-driven
    SDGCard.tsx           Glass panel for a UN SDG, with a marked icon replacement slot
    GlowEffects.tsx        Centralized SVG <defs>: gradients + blur filters, plus the ambient backdrop
    BackgroundParticles.tsx  Faint grid, light rays, slow-rising particles
  App.tsx                 Mounts <Scene>, restarts the whole choreography every ~14s with a crossfade
                           (see "How the loop works" below)
  styles/global.css       9:16 stage layout / centering
```

## Editing content

- **Node labels / speeds / sizes**: edit `src/data/orbitData.ts`. Each node has its own `period` (seconds per revolution), `phase` (starting angle), `floatAmp`/`floatPeriod` (subtle radial breathing), and `entranceDelay`.
- **Colors**: edit `src/constants.ts` → `COLORS`. Everything (gradients, glows, strokes) reads from these.
- **SDG panel copy**: edit the `titleLines` arrays passed to `<SDGCard>` in `src/components/Scene.tsx`.
- **Hub title**: edit the `<text>` elements inside `src/components/ProcessingHub.tsx`.

## Replacing the SDG icon placeholders

Each `<SDGCard>` currently renders a dashed 128×128 placeholder clearly labeled `SDG {n} / ICON 128×128` (no attempt is made to recreate the official UN SDG artwork). To use the real icon:

```tsx
<SDGCard
  ...
  iconSrc="/assets/sdg-9-icon.png" // or .svg — square, ~128x128 recommended
/>
```

Passing `iconSrc` swaps the placeholder for an `<image>` element automatically (see `src/components/SDGCard.tsx`).

## How the loop works

Two motion systems run at once, by design:

1. **Ambient motion** (orbits, ring rotation, hub rotation, particles, energy pulses) is driven by a single shared clock (`useTime()` in `Scene.tsx`) using pure trigonometry — it has no "reset" point, so it never jumps.
2. **Entrance choreography** (hub → rings → nodes → connection lines → SDG panels fading/drawing in) plays once per cycle. `App.tsx` restarts this every `CYCLE_DURATION_MS` (14s, in `constants.ts`) by remounting `<Scene>` with a new `key` inside `AnimatePresence`, crossfading the outgoing and incoming instance over ~1s so the restart reads as a soft breath, never a jump cut.

To change the cycle length, edit `CYCLE_DURATION_MS` in `src/constants.ts` (keep it inside 12,000–15,000 to match the brief) — it must stay long enough for the choreography (~6s) to finish and settle before the next restart.

## Transparent background

`<Scene transparentBg />` skips the solid navy fill + vignette so the SVG composites over a transparent stage (e.g. for layering over a slide or video). Ambient glows remain since they're additive, not solid fills.

## Performance notes

- All motion is transform/opacity driven (GPU-friendly); no layout-triggering properties are animated.
- Gradients and blur filters are defined once in `<GlowEffects>` and referenced by `url(#id)` everywhere, instead of being duplicated per element.
- Orbit position math runs through Framer Motion's `useTransform`, which updates via its own render loop without triggering React re-renders.
