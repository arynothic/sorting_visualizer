import { motion } from 'framer-motion';
import Bar from './Bar.jsx';
import {
  DEFAULT_COLOR,
  MAX_VALUE,
  ROLE_COLORS,
  speedToTransitionDuration,
} from '../utils/constants.js';

// Hero bar chart. Renders the current step's array as evenly spaced,
// rounded bars; Framer Motion animates height + colour per step.
//
// Completion wave: when `isDone`, every bar is swept to the sorted green
// with a staggered transitionDelay (index * 18ms), producing a
// left-to-right wave before the toast fires.
export default function Visualizer({ step, isDone, speed }) {
  const values = step ? step.array : [];
  const highlights = step ? step.highlights : {};
  const duration = speedToTransitionDuration(speed);

  return (
    <motion.section
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: 'easeOut' }}
      aria-label="Sorting visualization"
      className="flex h-64 w-full items-end gap-[2px] overflow-hidden rounded-xl border border-border bg-card p-4 sm:h-96"
    >
      {values.map((value, index) => {
        const role = highlights[index];
        const color = isDone
          ? ROLE_COLORS.sorted
          : role
            ? ROLE_COLORS[role]
            : DEFAULT_COLOR;
        return (
          <Bar
            key={index}
            heightPct={(value / MAX_VALUE) * 100}
            color={color}
            duration={duration}
            delay={isDone ? index * 0.018 : 0}
          />
        );
      })}
    </motion.section>
  );
}
