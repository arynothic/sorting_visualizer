import { motion } from 'framer-motion';
import { formatMs } from '../utils/generateArray.js';

// Real-time statistics + algorithmic complexity panel.
//
// Run metrics (comparisons / swaps / step / time / size) are read from the
// current animation step so they tick up live. Complexity figures come from
// the algorithm's educational metadata.
//
// Props:
//   comparisons, swaps       - live counters from the current step
//   currentStepIndex, totalSteps
//   executionTimeMs          - algorithm compute time
//   arraySize
//   info                     - ALGORITHM_INFO[key] object
export default function StatisticsPanel({
  comparisons,
  swaps,
  currentStepIndex,
  totalSteps,
  executionTimeMs,
  arraySize,
  info,
}) {
  const runStats = [
    { label: 'Comparisons', value: comparisons?.toLocaleString() ?? 0 },
    { label: 'Swaps', value: swaps?.toLocaleString() ?? 0 },
    { label: 'Current Step', value: `${Math.min((currentStepIndex ?? 0) + 1, totalSteps || 1)} / ${totalSteps || 0}` },
    { label: 'Execution Time', value: formatMs(executionTimeMs) },
    { label: 'Array Size', value: arraySize },
    { label: 'Algorithm', value: info?.name ?? '—' },
  ];

  const complexityStats = [
    { label: 'Best Case', value: info?.timeComplexity?.best ?? '—' },
    { label: 'Average Case', value: info?.timeComplexity?.average ?? '—' },
    { label: 'Worst Case', value: info?.timeComplexity?.worst ?? '—' },
    { label: 'Space Complexity', value: info?.spaceComplexity ?? '—' },
  ];

  return (
    <section className="glass flex flex-col gap-4 p-4 sm:p-5" aria-label="Statistics">
      <header className="flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
          Statistics
        </h2>
        <span className="chip">{info?.name ?? 'No algorithm'}</span>
      </header>

      {/* Run metrics. */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {runStats.map((s) => (
          <StatCard key={s.label} label={s.label} value={s.value} />
        ))}
      </div>

      {/* Complexity. */}
      <div>
        <h3 className="mb-2 text-[11px] font-medium uppercase tracking-wider text-slate-400">
          Complexity
        </h3>
        <div className="grid grid-cols-2 gap-3">
          {complexityStats.map((s) => (
            <StatCard key={s.label} label={s.label} value={s.value} accent />
          ))}
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-slate-400">
        <span
          className={`inline-block h-2 w-2 rounded-full ${info?.stable ? 'bg-green-400' : 'bg-rose-400'}`}
          aria-hidden="true"
        />
        {info ? (info.stable ? 'Stable sort' : 'Unstable sort') : ''}
      </div>
    </section>
  );
}

function StatCard({ label, value, accent = false }) {
  return (
    <motion.div
      className={`glass-soft p-3 ${accent ? 'border-brand-blue/30' : ''}`}
      whileHover={{ y: -2 }}
    >
      <div className="stat-label">{label}</div>
      <div className="stat-value truncate">{value}</div>
    </motion.div>
  );
}
