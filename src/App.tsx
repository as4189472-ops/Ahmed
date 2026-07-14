import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Scene } from './components/Scene';
import { CYCLE_DURATION_MS } from './constants';

const wrapperVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 1 } },
};

/**
 * Restarts the full entrance choreography every CYCLE_DURATION_MS so the
 * animation "loops" in the literal sense requested (a repeating 12-15s
 * cycle), crossfading old -> new so the restart never reads as a jump cut.
 * Continuous ambient motion (orbits, rotation, particles, pulses) keeps
 * running smoothly inside each Scene instance regardless of this restart.
 */
export default function App() {
  const [cycle, setCycle] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setCycle((c) => c + 1), CYCLE_DURATION_MS);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="stage">
      <div className="canvas-9x16">
        <AnimatePresence initial={false}>
          <motion.div
            key={cycle}
            className="scene-layer"
            variants={wrapperVariants}
            initial="hidden"
            animate="visible"
            exit="hidden"
          >
            <Scene />
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
}
