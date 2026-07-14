import { motion } from 'framer-motion';
import { COLORS } from '../constants';

interface SDGCardProps {
  x: number;
  y: number;
  width: number;
  height: number;
  goalNumber: number;
  titleLines: string[];
  entranceDelay: number;
  /**
   * Optional path/URL to the official SDG icon artwork. Leave undefined to
   * render a clearly-labeled placeholder slot sized for a square icon.
   * Replace with the real UN SDG icon (do not recreate the logo manually).
   */
  iconSrc?: string;
}

const ICON_SIZE = 128;

/** Premium glass panel referencing a UN Sustainable Development Goal. */
export function SDGCard({ x, y, width, height, goalNumber, titleLines, entranceDelay, iconSrc }: SDGCardProps) {
  const cx = x + width / 2;
  const iconX = cx - ICON_SIZE / 2;
  const iconY = y + 34;

  const variants = {
    hidden: { opacity: 0, y: 24, scale: 0.96 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: { duration: 1, delay: entranceDelay, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <motion.g variants={variants}>
      <rect x={x} y={y} width={width} height={height} rx={28} fill="url(#glassFill)" filter="url(#cardShadow)" />
      <rect x={x} y={y} width={width} height={height} rx={28} fill="none" stroke="url(#panelBorder)" strokeWidth={1.5} />

      {/* --- SDG ICON SLOT (replace me) ---
          Drop a 128x128 official UN SDG icon at `iconSrc` and it renders here.
          Until then a clearly-marked placeholder is shown. */}
      {iconSrc ? (
        <image href={iconSrc} x={iconX} y={iconY} width={ICON_SIZE} height={ICON_SIZE} />
      ) : (
        <g>
          <rect
            x={iconX}
            y={iconY}
            width={ICON_SIZE}
            height={ICON_SIZE}
            rx={20}
            fill="rgba(255,255,255,0.04)"
            stroke={COLORS.accent}
            strokeOpacity={0.4}
            strokeDasharray="6 6"
          />
          <text x={cx} y={iconY + ICON_SIZE / 2 - 8} textAnchor="middle" fontSize={15} fontWeight={700} fill={COLORS.accent}>
            SDG {goalNumber}
          </text>
          <text x={cx} y={iconY + ICON_SIZE / 2 + 14} textAnchor="middle" fontSize={11} fill={COLORS.textMuted} letterSpacing={1}>
            ICON 128×128
          </text>
        </g>
      )}

      <text
        x={cx}
        y={iconY + ICON_SIZE + 40}
        textAnchor="middle"
        fontFamily="'Inter', sans-serif"
        fontSize={12.5}
        fontWeight={600}
        letterSpacing={1.2}
        fill={COLORS.textMuted}
      >
        <tspan x={cx}>UN SUSTAINABLE DEVELOPMENT</tspan>
        <tspan x={cx} dy={16}>
          GOAL {goalNumber}
        </tspan>
      </text>

      <text
        x={cx}
        y={iconY + ICON_SIZE + 92}
        textAnchor="middle"
        fontFamily="'Manrope', sans-serif"
        fontWeight={700}
        fontSize={24}
        fill={COLORS.text}
      >
        {titleLines.map((line, i) => (
          <tspan key={line} x={cx} dy={i === 0 ? 0 : 30}>
            {line}
          </tspan>
        ))}
      </text>
    </motion.g>
  );
}
