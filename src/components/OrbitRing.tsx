import { MotionValue, motion, useTransform } from 'framer-motion';
import { HUB } from '../constants';

interface OrbitRingProps {
  radius: number;
  color: string;
  period: number;
  phase: number;
  time: MotionValue<number>;
  entranceDelay: number;
}

/**
 * A single orbit: a faint static guide circle that "draws in" on entrance,
 * plus a bright glowing arc (light trail) that continuously sweeps around it,
 * synced to the same angle used by the orbiting node so the trail always sits
 * just behind it.
 */
export function OrbitRing({ radius, color, period, phase, time, entranceDelay }: OrbitRingProps) {
  const circumference = 2 * Math.PI * radius;
  const trailLength = circumference * 0.14;

  const dashOffset = useTransform(time, (t) => {
    const angle = (t / 1000 / period) * Math.PI * 2 + phase;
    const progress = angle / (2 * Math.PI);
    return -progress * circumference;
  });

  const guideVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 1.3, delay: entranceDelay, ease: [0.16, 1, 0.3, 1] },
    },
  };

  const trailVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 0.9,
      transition: { duration: 0.8, delay: entranceDelay + 0.9 },
    },
  };

  return (
    <g>
      <motion.circle
        cx={HUB.cx}
        cy={HUB.cy}
        r={radius}
        fill="none"
        stroke={color}
        strokeOpacity={0.18}
        strokeWidth={1.5}
        variants={guideVariants}
      />
      <motion.circle
        cx={HUB.cx}
        cy={HUB.cy}
        r={radius}
        fill="none"
        stroke={color}
        strokeWidth={2.5}
        strokeLinecap="round"
        strokeDasharray={`${trailLength} ${circumference - trailLength}`}
        style={{ strokeDashoffset: dashOffset, filter: 'url(#glowSoft)' }}
        variants={trailVariants}
      />
    </g>
  );
}
