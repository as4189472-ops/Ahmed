import { useMemo } from 'react';
import { motion } from 'framer-motion';
import { CANVAS, COLORS } from '../constants';

interface Particle {
  id: number;
  x: number;
  startY: number;
  travel: number;
  r: number;
  duration: number;
  delay: number;
  opacity: number;
}

function makeParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, id) => ({
    id,
    x: Math.random() * CANVAS.width,
    startY: CANVAS.height * (0.2 + Math.random() * 0.75),
    travel: 160 + Math.random() * 260,
    r: 1.2 + Math.random() * 2.4,
    duration: 9 + Math.random() * 8,
    delay: Math.random() * 6,
    opacity: 0.25 + Math.random() * 0.35,
  }));
}

/**
 * Minimal ambient environment: a faint perspective grid, a couple of soft
 * light rays, and slow-rising particles. Kept low-contrast on purpose so it
 * never competes with the hub / orbit system in the foreground.
 */
export function BackgroundParticles() {
  const particles = useMemo(() => makeParticles(22), []);
  const gridLines = useMemo(() => {
    const lines: { key: string; x1: number; y1: number; x2: number; y2: number }[] = [];
    for (let i = 1; i < 6; i++) {
      const y = (CANVAS.height / 6) * i;
      lines.push({ key: `h${i}`, x1: 0, y1: y, x2: CANVAS.width, y2: y });
    }
    for (let i = 1; i < 4; i++) {
      const x = (CANVAS.width / 4) * i;
      lines.push({ key: `v${i}`, x1: x, y1: 0, x2: x, y2: CANVAS.height });
    }
    return lines;
  }, []);

  return (
    <g pointerEvents="none">
      <g opacity={0.05} stroke={COLORS.accent} strokeWidth={1}>
        {gridLines.map((l) => (
          <line key={l.key} x1={l.x1} y1={l.y1} x2={l.x2} y2={l.y2} />
        ))}
      </g>

      {/* Soft diagonal light rays from the top corners */}
      <polygon points={`0,0 340,0 -60,900 -260,900`} fill={COLORS.primary} opacity={0.05} />
      <polygon
        points={`${CANVAS.width},0 ${CANVAS.width - 320},0 ${CANVAS.width + 80},860 ${CANVAS.width + 280},860`}
        fill={COLORS.secondary}
        opacity={0.045}
      />

      {particles.map((p) => (
        <motion.circle
          key={p.id}
          cx={p.x}
          r={p.r}
          fill={COLORS.accent}
          initial={{ cy: p.startY, opacity: 0 }}
          animate={{
            cy: [p.startY, p.startY - p.travel],
            opacity: [0, p.opacity, 0],
          }}
          transition={{
            duration: p.duration,
            delay: p.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}
    </g>
  );
}
