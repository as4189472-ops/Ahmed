import { motion } from 'framer-motion';
import { HUB, COLORS } from '../constants';

const { cx, cy, radius } = HUB;
const origin = `${cx}px ${cy}px`;

const hubEntrance = {
  hidden: { opacity: 0, scale: 0.75 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 1.1, delay: 0.25, ease: [0.16, 1, 0.3, 1] },
  },
};

/**
 * The central glowing "intelligence" hub. Decorative rings + the glass body
 * rotate slowly and independently; the title text sits in its own
 * non-rotating layer on top so it always stays upright and legible.
 */
export function ProcessingHub() {
  return (
    <motion.g variants={hubEntrance}>
      <defs>
        <clipPath id="hubClip">
          <circle cx={cx} cy={cy} r={radius} />
        </clipPath>
      </defs>

      {/* Outer ambient glow */}
      <circle cx={cx} cy={cy} r={radius + 70} fill="url(#hubGlow)" filter="url(#glowLarge)" />

      {/* Slow pulsing halo, breathing in and out */}
      <motion.circle
        cx={cx}
        cy={cy}
        r={radius + 22}
        fill="none"
        stroke={COLORS.primary}
        strokeOpacity={0.25}
        strokeWidth={2}
        animate={{ r: [radius + 18, radius + 34, radius + 18], opacity: [0.4, 0.05, 0.4] }}
        transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
      />

      {/* Slowly rotating glass body + sheen (independent of the fixed title layer) */}
      <motion.g
        style={{ transformOrigin: origin }}
        animate={{ rotate: 360 }}
        transition={{ duration: 160, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx={cx} cy={cy} r={radius} fill="url(#hubGlass)" filter="url(#cardShadow)" />
        <g clipPath="url(#hubClip)">
          <ellipse cx={cx - radius * 0.15} cy={cy - radius * 0.55} rx={radius * 0.95} ry={radius * 0.6} fill="url(#hubSheen)" />
        </g>
      </motion.g>

      <circle cx={cx} cy={cy} r={radius} fill="none" stroke={COLORS.accent} strokeOpacity={0.45} strokeWidth={1.5} />

      {/* Rotating decorative rings, each a different speed + direction */}
      <motion.g
        style={{ transformOrigin: origin }}
        animate={{ rotate: 360 }}
        transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx={cx} cy={cy} r={radius - 20} fill="none" stroke={COLORS.primary} strokeOpacity={0.4} strokeWidth={1.4} strokeDasharray="2 13" />
      </motion.g>
      <motion.g
        style={{ transformOrigin: origin }}
        animate={{ rotate: -360 }}
        transition={{ duration: 95, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx={cx} cy={cy} r={radius - 40} fill="none" stroke={COLORS.accent} strokeOpacity={0.3} strokeWidth={1.2} strokeDasharray="70 34" />
      </motion.g>
      <motion.g
        style={{ transformOrigin: origin }}
        animate={{ rotate: 360 }}
        transition={{ duration: 50, repeat: Infinity, ease: 'linear' }}
      >
        <circle cx={cx} cy={cy} r={radius - 58} fill="none" stroke={COLORS.secondary} strokeOpacity={0.35} strokeWidth={1} strokeDasharray="1 9" />
      </motion.g>

      {/* Fixed (non-rotating) title layer */}
      <g textAnchor="middle" fontFamily="'Manrope', 'Inter', sans-serif">
        <text x={cx} y={cy - 10} fontSize={46} fontWeight={800} letterSpacing={2} fill={COLORS.text}>
          PROCESSING
        </text>
        <text x={cx} y={cy + 38} fontSize={40} fontWeight={700} letterSpacing={3} fill={COLORS.accent}>
          ECO SYSTEM
        </text>
        <text x={cx} y={cy + 74} fontSize={14} fontWeight={600} letterSpacing={4} fill={COLORS.textMuted}>
          CENTRAL INTELLIGENCE
        </text>
      </g>
    </motion.g>
  );
}
