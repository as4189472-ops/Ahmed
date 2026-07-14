import { useTime } from 'framer-motion';
import { ORBIT_NODES } from '../data/orbitData';
import { HUB, SDG_PANEL, CANVAS } from '../constants';
import { GlowEffects, AmbientBackdrop } from './GlowEffects';
import { BackgroundParticles } from './BackgroundParticles';
import { ProcessingHub } from './ProcessingHub';
import { OrbitRing } from './OrbitRing';
import { OrbitNode } from './OrbitNode';
import { ConnectionLine } from './ConnectionLine';
import { SDGCard } from './SDGCard';

const CONNECTION_ENTRANCE_DELAY = 3.6;
const SDG_ENTRANCE_DELAY = 4.9;

interface SceneProps {
  /** Render without a solid backdrop, for compositing over slides/video. */
  transparentBg?: boolean;
}

/**
 * Full composition. Entrance choreography (hub -> rings -> nodes -> lines ->
 * SDG cards) is expressed purely through each child's own `variants` +
 * per-component delay; this component and its parent just need to flip the
 * ancestor `animate` prop to "visible" once, and every descendant motion
 * element inherits that trigger automatically (see App.tsx).
 */
export function Scene({ transparentBg = false }: SceneProps) {
  // Single shared clock driving every orbit position + light-trail sweep,
  // so all motion in the scene stays perfectly in sync.
  const time = useTime();

  const hubBottom = { x: HUB.cx, y: HUB.cy + HUB.radius + 4 };
  const leftPanelTop = { x: SDG_PANEL.leftX + SDG_PANEL.width / 2, y: SDG_PANEL.y };
  const rightPanelTop = { x: SDG_PANEL.rightX + SDG_PANEL.width / 2, y: SDG_PANEL.y };

  return (
    <svg
      viewBox={`0 0 ${CANVAS.width} ${CANVAS.height}`}
      width="100%"
      height="100%"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="Processing Eco System animated infographic"
    >
      <GlowEffects />
      <AmbientBackdrop transparent={transparentBg} />
      <BackgroundParticles />

      {ORBIT_NODES.map((node) => (
        <OrbitRing
          key={`ring-${node.id}`}
          radius={node.radius}
          color={node.color}
          period={node.period}
          phase={node.phase}
          time={time}
          entranceDelay={Math.max(0.3, node.entranceDelay - 0.35)}
        />
      ))}

      <ConnectionLine
        x1={hubBottom.x - 90}
        y1={hubBottom.y}
        x2={leftPanelTop.x}
        y2={leftPanelTop.y}
        time={time}
        entranceDelay={CONNECTION_ENTRANCE_DELAY}
      />
      <ConnectionLine
        x1={hubBottom.x + 90}
        y1={hubBottom.y}
        x2={rightPanelTop.x}
        y2={rightPanelTop.y}
        time={time}
        entranceDelay={CONNECTION_ENTRANCE_DELAY + 0.2}
        pulseDelay={0.8}
      />

      {ORBIT_NODES.map((node) => (
        <OrbitNode key={node.id} config={node} time={time} />
      ))}

      <ProcessingHub />

      {/* Edit labels/lines below to relabel the SDG panels. */}
      <SDGCard
        x={SDG_PANEL.leftX}
        y={SDG_PANEL.y}
        width={SDG_PANEL.width}
        height={SDG_PANEL.height}
        goalNumber={9}
        titleLines={['Industry,', 'Innovation &', 'Infrastructure']}
        entranceDelay={SDG_ENTRANCE_DELAY}
      />
      <SDGCard
        x={SDG_PANEL.rightX}
        y={SDG_PANEL.y}
        width={SDG_PANEL.width}
        height={SDG_PANEL.height}
        goalNumber={12}
        titleLines={['Responsible', 'Consumption &', 'Production']}
        entranceDelay={SDG_ENTRANCE_DELAY + 0.15}
      />
    </svg>
  );
}
