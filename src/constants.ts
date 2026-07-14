// Central design tokens for the Processing Eco System infographic.
// Edit colors, canvas size, and layout anchors here — everything downstream reads from this file.

export const COLORS = {
  background: '#081827',
  backgroundDeep: '#04101c',
  primary: '#00C2FF',
  secondary: '#00E6A8',
  accent: '#7FE8FF',
  text: '#FFFFFF',
  textMuted: 'rgba(255,255,255,0.62)',
  energy: '#FFD54F',
} as const;

export const CANVAS = {
  width: 1080,
  height: 1920,
} as const;

// Hub sits in the upper-middle of the composition, leaving room below for the SDG panels.
export const HUB = {
  cx: 540,
  cy: 640,
  radius: 172,
};

// Concentric orbit radii (px from hub center). Kept inside canvas width with margin.
export const ORBIT_RADII = [222, 282, 342, 402, 462] as const;

export const SDG_PANEL = {
  y: 1440,
  width: 392,
  height: 402,
  leftX: 540 - 40 - 392,
  rightX: 540 + 40,
};

// Total duration (ms) of one full choreographed cycle (entrance + settle).
// Chosen inside the requested 12-15s window.
export const CYCLE_DURATION_MS = 14000;
