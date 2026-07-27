import { motion } from 'framer-motion';
import { cn } from '../lib/utils.js';

// Radix Sort bucket strip — 10 cells (digits 0-9) shown under the chart
// while radix distributes / collects. The active bucket lights up and its
// count ticks up during distribution, then drains during collection.
export default function BucketStrip({ buckets }) {
  const { active, counts } = buckets;

  return (
    <div className="mt-3">
      <div className="mb-1.5 text-[10px] font-medium uppercase tracking-wide text-muted-foreground">
        Buckets
      </div>
      <div className="grid grid-cols-10 gap-1">
        {counts.map((count, digit) => {
          const isActive = digit === active;
          return (
            <motion.div
              key={digit}
              initial={false}
              animate={{ scale: isActive ? 1.06 : 1 }}
              transition={{ duration: 0.12, ease: 'easeOut' }}
              className={cn(
                'flex flex-col items-center rounded-md border px-1 py-1.5 transition-colors',
                isActive
                  ? 'border-primary bg-primary/10'
                  : 'border-border bg-background',
              )}
            >
              <span
                className={cn(
                  'text-[10px] leading-none',
                  isActive ? 'text-primary' : 'text-muted-foreground',
                )}
              >
                {digit}
              </span>
              <span className="mt-1 font-mono text-xs leading-none tabular-nums">
                {count}
              </span>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
