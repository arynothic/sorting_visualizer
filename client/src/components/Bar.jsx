import { memo } from 'react';
import { motion } from 'framer-motion';

// A single animated bar, wrapped so it can also carry pointer markers.
// Memoised: most bars don't change between steps, so only the highlighted
// handful re-render per frame.
//
// - `dimmed`  -> bar outside the active range (rendered at low opacity)
// - `marker`  -> 'wall'   : caret under the bar (Quick Sort wall pointer i)
//                'split'  : hairline at the bar's right edge (Merge Sort
//                           left/right half boundary)
// - `delay`   -> completion-wave stagger (index * 18ms)
function Bar({ heightPct, color, duration, delay = 0, dimmed = false, marker = null }) {
  return (
    <div className="relative flex h-full min-w-px flex-1 flex-col justify-end">
      <motion.div
        className="w-full rounded-t-[3px]"
        initial={false}
        animate={{
          height: `${heightPct}%`,
          backgroundColor: color,
          opacity: dimmed ? 0.22 : 1,
        }}
        transition={{ duration, ease: 'easeOut', delay }}
      />

      {marker === 'wall' && (
        <div
          aria-hidden
          className="absolute bottom-0 left-1/2 -translate-x-1/2 border-x-4 border-b-[6px] border-x-transparent border-b-foreground/70"
        />
      )}

      {marker === 'split' && (
        <div
          aria-hidden
          className="absolute -right-px top-0 h-full w-px bg-muted-foreground/50"
        />
      )}
    </div>
  );
}

export default memo(Bar);
