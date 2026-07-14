import { MotionValue, useTransform } from 'framer-motion';
import { HUB } from '../constants';

interface OrbitParams {
  radius: number;
  period: number; // seconds per revolution
  phase: number; // radians
  floatAmp?: number;
  floatPeriod?: number;
  centerX?: number;
  centerY?: number;
}

/**
 * Derives an (x, y) position on an orbit directly from elapsed time, rather than
 * rotating a <g> with a transform-origin. This keeps card content always upright
 * (no counter-rotation needed) and makes the motion trivially seamless-loopable,
 * since it's pure circular/sinusoidal math with no discrete reset.
 */
export function useOrbitPosition(time: MotionValue<number>, params: OrbitParams) {
  const { radius, period, phase, floatAmp = 0, floatPeriod = 8, centerX = HUB.cx, centerY = HUB.cy } = params;

  const angleAt = (t: number) => (t / 1000 / period) * Math.PI * 2 + phase;
  const radiusAt = (t: number) =>
    radius + (floatAmp ? Math.sin(((t / 1000) * 2 * Math.PI) / floatPeriod) * floatAmp : 0);

  const angle = useTransform(time, angleAt);
  const x = useTransform(time, (t) => centerX + Math.cos(angleAt(t)) * radiusAt(t));
  const y = useTransform(time, (t) => centerY + Math.sin(angleAt(t)) * radiusAt(t));

  return { x, y, angle };
}
