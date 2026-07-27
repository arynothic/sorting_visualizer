import { motion } from 'framer-motion';
import Bar from './Bar.jsx';
import { speedToTransitionDuration } from '../utils/constants.js';

// The animated bar-chart visualizer.
//
// Renders the array snapshot contained in `step`. Each bar's colour comes
// from `step.highlights[index]` (a role string) so the colour scheme required
// by the spec (blue/yellow/red/green/purple/cyan) is driven entirely by the
// algorithm's recorded steps.
//
// An aria-live region announces the current step description so the
// visualisation remains meaningful for screen-reader users.
export default function Visualizer({ step, speed, className = '' }) {
  const array = step?.array ?? [];
  const highlights = step?.highlights ?? {};
  const description = step?.description ?? '';
  const transitionDuration = speedToTransitionDuration(speed);
  const maxValue = array.length ? Math.max(...array) : 1;
  const showLabels = array.length > 0 && array.length <= 25;

  return (
    <section
      className={`glass flex flex-col p-4 sm:p-5 ${className}`}
      aria-label="Sorting visualization"
    >
      {/* Live description (announced to assistive tech). */}
      <div className="mb-3 flex min-h-[24px] items-center">
        <p className="text-sm text-slate-300" aria-live="polite">
          {description || 'Press Start to begin sorting.'}
        </p>
      </div>

      {array.length === 0 ? (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex h-[360px] w-full items-center justify-center text-slate-500 sm:h-[440px] lg:h-[480px]"
        >
          Generate an array to begin.
        </motion.div>
      ) : (
        <>
          {/* Bar area. */}
          <div
            className="flex h-[360px] w-full items-end gap-[2px] sm:h-[440px] lg:h-[480px]"
            role="img"
            aria-label={`Array of ${array.length} values being sorted.`}
          >
            {array.map((value, index) => (
              <Bar
                key={index}
                index={index}
                value={value}
                maxValue={maxValue}
                role={highlights[index]}
                transitionDuration={transitionDuration}
              />
            ))}
          </div>

          {/* Numeric labels (only for small arrays). */}
          {showLabels && (
            <div className="mt-1 flex gap-[2px]">
              {array.map((value, index) => (
                <div
                  key={index}
                  className="min-w-0 flex-1 truncate text-center font-mono text-[9px] leading-none text-slate-500"
                >
                  {value}
                </div>
              ))}
            </div>
          )}
        </>
      )}
    </section>
  );
}
