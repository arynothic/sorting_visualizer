import { motion } from 'framer-motion';
import { ROLE_COLORS, DEFAULT_COLOR } from '../utils/constants.js';

// A single visualizer bar. Framer Motion only animates properties that
// actually change between steps, so rendering up to 150 of these stays cheap:
// most bars keep the same height/colour between frames and FM does nothing.
//
// Props:
//   value              - numeric height of the bar
//   maxValue           - scale used to compute the height percentage
//   role               - highlight role from the current step (or undefined)
//   transitionDuration - seconds for height/colour transitions
//   index              - bar position (for the tooltip)
export default function Bar({ value, maxValue, role, transitionDuration, index }) {
  const heightPct = maxValue > 0 ? Math.max(2, (value / maxValue) * 100) : 0;
  const color = ROLE_COLORS[role] || DEFAULT_COLOR;

  return (
    <motion.div
      className="min-w-0 flex-1 rounded-t-sm"
      animate={{ height: `${heightPct}%`, backgroundColor: color }}
      transition={{ duration: transitionDuration, ease: 'easeInOut' }}
      style={{ originY: 1 }}
      title={`Index ${index}: ${value}${role ? ` · ${role}` : ''}`}
    />
  );
}
