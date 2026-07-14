import { MotionValue, motion, useTransform } from 'framer-motion';
import { COLORS } from '../constants';

export interface Point {
  x: number;
  y: number;
}

interface EnergyPulseProps {
  points: Point[];
  time: MotionValue<number>;
  /** ms before the first pass starts. */
  delay?: number;
  /** ms to travel the full path once. */
  duration?: number;
  /** ms pause between passes. */
  gap?: number;
  color?: string;
  size?: number;
}

function pointAt(points: Point[], p: number): Point {
  const clamped = Math.max(0, Math.min(1, p));
  const segF = clamped * (points.length - 1);
  const i = Math.min(points.length - 2, Math.floor(segF));
  const localT = segF - i;
  const a = points[i];
  const b = points[i + 1];
  return { x: a.x + (b.x - a.x) * localT, y: a.y + (b.y - a.y) * localT };
}

/**
 * A small glowing dot that travels once along a sampled path (a straight
 * line is just a 2-point path; curves pass more sampled points), then pauses
 * and repeats. Position is derived directly from the shared scene clock
 * (same technique as useOrbitPosition) rather than framer-motion keyframe
 * arrays, which keeps every moving element on one continuous, glitch-free
 * timeline and makes the repeat trivially seamless (opacity fades to 0
 * before each pass restarts).
 */
export function EnergyPulse({ points, time, delay = 0, duration = 2600, gap = 600, color = COLORS.energy, size = 6 }: EnergyPulseProps) {
  const cycle = duration + gap;

  const progress = useTransform(time, (t) => {
    const elapsed = t - delay;
    if (elapsed < 0) return -1;
    const m = elapsed % cycle;
    return m > duration ? -1 : m / duration;
  });

  const x = useTransform(progress, (p) => pointAt(points, p).x);
  const y = useTransform(progress, (p) => pointAt(points, p).y);
  const opacity = useTransform(progress, (p) => {
    if (p < 0) return 0;
    return Math.max(0, Math.min(1, p * 8, (1 - p) * 8));
  });

  return <motion.circle r={size} cx={0} cy={0} fill={color} filter="url(#glowSoft)" style={{ x, y, opacity }} />;
}

/** Samples a quadratic bezier (start -> control -> end) into `steps + 1` points. */
export function sampleQuadratic(p0: Point, c: Point, p1: Point, steps = 8): Point[] {
  return Array.from({ length: steps + 1 }, (_, i) => {
    const t = i / steps;
    const x = (1 - t) ** 2 * p0.x + 2 * (1 - t) * t * c.x + t ** 2 * p1.x;
    const y = (1 - t) ** 2 * p0.y + 2 * (1 - t) * t * c.y + t ** 2 * p1.y;
    return { x, y };
  });
}
