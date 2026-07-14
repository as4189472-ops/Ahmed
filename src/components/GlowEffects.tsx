import { COLORS, CANVAS, HUB } from '../constants';

/**
 * Centralized SVG <defs>: gradients + filters reused across the whole scene.
 * Rendered once at the top of the <svg> so every other component can reference
 * these ids without duplicating definitions (keeps the DOM lightweight).
 */
export function GlowEffects() {
  return (
    <defs>
      {/* Hub glass body */}
      <radialGradient id="hubGlass" cx="35%" cy="28%" r="75%">
        <stop offset="0%" stopColor="#173B57" stopOpacity={0.95} />
        <stop offset="55%" stopColor="#0E2740" stopOpacity={0.92} />
        <stop offset="100%" stopColor="#081827" stopOpacity={0.85} />
      </radialGradient>

      {/* Hub outer glow (screen-like soft halo) */}
      <radialGradient id="hubGlow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={COLORS.primary} stopOpacity={0.55} />
        <stop offset="45%" stopColor={COLORS.primary} stopOpacity={0.16} />
        <stop offset="100%" stopColor={COLORS.primary} stopOpacity={0} />
      </radialGradient>

      {/* Light reflection streak across the hub */}
      <linearGradient id="hubSheen" x1="15%" y1="0%" x2="85%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.28} />
        <stop offset="35%" stopColor="#FFFFFF" stopOpacity={0.04} />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0} />
      </linearGradient>

      {/* Glass card fill used by orbit nodes + SDG panels */}
      <linearGradient id="glassFill" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor="#FFFFFF" stopOpacity={0.14} />
        <stop offset="100%" stopColor="#FFFFFF" stopOpacity={0.02} />
      </linearGradient>

      <linearGradient id="panelBorder" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stopColor={COLORS.accent} stopOpacity={0.7} />
        <stop offset="100%" stopColor={COLORS.primary} stopOpacity={0.15} />
      </linearGradient>

      {/* Connection line gradient (hub -> SDG panels) */}
      <linearGradient id="connectionLine" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stopColor={COLORS.accent} stopOpacity={0.9} />
        <stop offset="100%" stopColor={COLORS.secondary} stopOpacity={0.35} />
      </linearGradient>

      {/* Ambient background glow blobs */}
      <radialGradient id="ambientGlowTop" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={COLORS.primary} stopOpacity={0.14} />
        <stop offset="100%" stopColor={COLORS.primary} stopOpacity={0} />
      </radialGradient>
      <radialGradient id="ambientGlowBottom" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={COLORS.secondary} stopOpacity={0.12} />
        <stop offset="100%" stopColor={COLORS.secondary} stopOpacity={0} />
      </radialGradient>

      <radialGradient id="energyDot" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stopColor={COLORS.energy} stopOpacity={1} />
        <stop offset="100%" stopColor={COLORS.energy} stopOpacity={0} />
      </radialGradient>

      {/* Blur filters, graded by strength */}
      <filter id="glowSoft" x="-60%" y="-60%" width="220%" height="220%">
        <feGaussianBlur stdDeviation="6" />
      </filter>
      <filter id="glowMedium" x="-100%" y="-100%" width="300%" height="300%">
        <feGaussianBlur stdDeviation="16" />
      </filter>
      <filter id="glowLarge" x="-150%" y="-150%" width="400%" height="400%">
        <feGaussianBlur stdDeviation="42" />
      </filter>

      <filter id="cardShadow" x="-40%" y="-40%" width="180%" height="180%">
        <feDropShadow dx="0" dy="8" stdDeviation="14" floodColor="#000814" floodOpacity="0.45" />
      </filter>

      {/* Subtle vignette to focus attention toward the hub */}
      <radialGradient id="vignette" cx="50%" cy="34%" r="75%">
        <stop offset="0%" stopColor={COLORS.background} stopOpacity={0} />
        <stop offset="78%" stopColor={COLORS.backgroundDeep} stopOpacity={0.35} />
        <stop offset="100%" stopColor={COLORS.backgroundDeep} stopOpacity={0.7} />
      </radialGradient>
    </defs>
  );
}

interface AmbientBackdropProps {
  /** When true, skips the solid navy fill + vignette so the SVG composites over a transparent stage. */
  transparent?: boolean;
}

/** Faint ambient glow blobs + vignette, sitting behind everything else. */
export function AmbientBackdrop({ transparent = false }: AmbientBackdropProps) {
  return (
    <g>
      {!transparent && <rect x={0} y={0} width={CANVAS.width} height={CANVAS.height} fill={COLORS.background} />}
      <ellipse cx={HUB.cx} cy={HUB.cy - 40} rx={620} ry={620} fill="url(#ambientGlowTop)" />
      <ellipse cx={HUB.cx} cy={1600} rx={560} ry={420} fill="url(#ambientGlowBottom)" />
      {!transparent && <rect x={0} y={0} width={CANVAS.width} height={CANVAS.height} fill="url(#vignette)" />}
    </g>
  );
}
