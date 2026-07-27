import { memo } from 'react';
import { motion } from 'framer-motion';

// A single animated bar. Memoised: most bars don't change between steps, so
// only the highlighted handful re-render per frame.
//
// `delay` is used by the completion wave (index * 18ms) to stagger the
// left-to-right green sweep when sorting finishes.
function Bar({ heightPct, color, duration, delay = 0 }) {
  return (
    <motion.div
      className="min-w-px flex-1 rounded-t-[3px]"
      initial={false}
      animate={{ height: `${heightPct}%`, backgroundColor: color }}
      transition={{ duration, ease: 'easeOut', delay }}
    />
  );
}

export default memo(Bar);
