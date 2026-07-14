import { MotionValue, motion } from 'framer-motion';
import { useOrbitPosition } from '../hooks/useOrbitPosition';
import type { OrbitNodeConfig } from '../data/orbitData';

interface OrbitNodeProps {
  config: OrbitNodeConfig;
  time: MotionValue<number>;
}

/**
 * A single orbiting glass card. Position is driven directly by time (see
 * useOrbitPosition) rather than by rotating a parent group, so the card
 * content never has to be counter-rotated to stay upright.
 */
export function OrbitNode({ config, time }: OrbitNodeProps) {
  const { x, y } = useOrbitPosition(time, {
    radius: config.radius,
    period: config.period,
    phase: config.phase,
    floatAmp: config.floatAmp,
    floatPeriod: config.floatPeriod,
  });

  const size = config.size;
  const r = size / 2;

  const variants = {
    hidden: { opacity: 0, scale: 0.4 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.9, delay: config.entranceDelay, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.g variants={variants} style={{ x, y }}>
      <circle r={r + 14} fill={config.color} opacity={0.14} filter="url(#glowMedium)" />
      <circle r={r} fill="url(#glassFill)" stroke={config.color} strokeOpacity={0.55} strokeWidth={1.4} filter="url(#cardShadow)" />
      <circle r={r} fill="none" stroke="#ffffff" strokeOpacity={0.08} strokeWidth={1} />

      <g transform={`translate(0, ${-size * 0.22})`}>
        <circle r={3.5} fill={config.color} />
        <circle r={9} fill="none" stroke={config.color} strokeOpacity={0.5} strokeWidth={1.2} />
      </g>

      <text
        y={size * 0.28}
        textAnchor="middle"
        fontFamily="'Inter', sans-serif"
        fontSize={15}
        fontWeight={600}
        letterSpacing={0.3}
        fill="#ffffff"
      >
        {config.label}
      </text>
    </motion.g>
  );
}
