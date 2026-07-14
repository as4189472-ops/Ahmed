import { MotionValue, motion } from 'framer-motion';
import { EnergyPulse, sampleQuadratic } from './EnergyPulse';
import { COLORS } from '../constants';

interface ConnectionLineProps {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  time: MotionValue<number>;
  entranceDelay: number;
  pulseDelay?: number;
}

/**
 * A glowing curved line from the hub down to an SDG panel, drawing itself in
 * once the orbital system has settled, then carrying a continuous stream of
 * energy pulses to visually communicate contribution toward that SDG.
 */
export function ConnectionLine({ x1, y1, x2, y2, time, entranceDelay, pulseDelay = 0 }: ConnectionLineProps) {
  const control = { x: (x1 + x2) / 2, y: y1 + (y2 - y1) * 0.32 };
  const d = `M ${x1} ${y1} Q ${control.x} ${control.y} ${x2} ${y2}`;
  const pulsePoints = sampleQuadratic({ x: x1, y: y1 }, control, { x: x2, y: y2 }, 8);

  const lineVariants = {
    hidden: { pathLength: 0, opacity: 0 },
    visible: {
      pathLength: 1,
      opacity: 1,
      transition: { duration: 1.5, delay: entranceDelay, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <g>
      <motion.path
        d={d}
        fill="none"
        stroke="url(#connectionLine)"
        strokeWidth={2.5}
        strokeLinecap="round"
        filter="url(#glowSoft)"
        variants={lineVariants}
      />
      <EnergyPulse
        points={pulsePoints}
        time={time}
        delay={(entranceDelay + 1.6 + pulseDelay) * 1000}
        duration={2800}
        gap={900}
        color={COLORS.energy}
      />
      <EnergyPulse
        points={pulsePoints}
        time={time}
        delay={(entranceDelay + 1.6 + pulseDelay + 1.7) * 1000}
        duration={2800}
        gap={900}
        color={COLORS.accent}
        size={4.5}
      />
    </g>
  );
}
