import { motion } from 'framer-motion';

// Start / Pause / Resume / Reset controls plus a progress bar.
// Reused on the Home page and in comparison mode.
//
// Props:
//   status            - 'idle' | 'running' | 'paused' | 'done'
//   progress          - 0..1
//   currentStepIndex  - for the "Step x / y" readout
//   totalSteps
//   onStart, onPause, onResume, onReset
export default function PlaybackControls({
  status,
  progress,
  currentStepIndex,
  totalSteps,
  onStart,
  onPause,
  onResume,
  onReset,
}) {
  const isRunning = status === 'running';
  const isPaused = status === 'paused';
  const isIdle = status === 'idle';
  const isDone = status === 'done';

  const canStart = !isRunning; // Start always restarts from the beginning.
  const canPause = isRunning;
  const canResume = isPaused;
  const canReset = !isIdle; // nothing to reset when idle

  return (
    <div className="glass flex flex-col gap-4 p-4 sm:p-5">
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" className="btn-gradient" onClick={onStart} disabled={!canStart}>
          <PlayIcon /> Start
        </button>
        <button type="button" className="btn-ghost" onClick={onPause} disabled={!canPause}>
          <PauseIcon /> Pause
        </button>
        <button type="button" className="btn-ghost" onClick={onResume} disabled={!canResume}>
          <PlayIcon /> Resume
        </button>
        <button type="button" className="btn-danger" onClick={onReset} disabled={!canReset}>
          <ResetIcon /> Reset
        </button>

        <div className="ml-auto flex items-center gap-2">
          <StatusBadge status={status} />
          <span className="font-mono text-xs text-slate-400">
            Step {Math.min(currentStepIndex + 1, totalSteps || 1)} / {totalSteps || 0}
          </span>
        </div>
      </div>

      {/* Progress bar. */}
      <div
        className="h-2 w-full overflow-hidden rounded-full bg-white/10"
        role="progressbar"
        aria-valuenow={Math.round(progress * 100)}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <motion.div
          className="h-full rounded-full bg-gradient-to-r from-brand-blue via-indigo-400 to-brand-purple"
          animate={{ width: `${progress * 100}%` }}
          transition={{ ease: 'linear', duration: 0.12 }}
        />
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    idle: { label: 'Ready', cls: 'bg-white/10 text-slate-300' },
    running: { label: 'Running', cls: 'bg-green-500/20 text-green-300' },
    paused: { label: 'Paused', cls: 'bg-yellow-500/20 text-yellow-300' },
    done: { label: 'Sorted', cls: 'bg-emerald-500/20 text-emerald-300' },
  };
  const { label, cls } = map[status] || map.idle;
  return (
    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${cls}`}>{label}</span>
  );
}

const iconClass = 'h-4 w-4';
function PlayIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M8 5v14l11-7z" />
    </svg>
  );
}
function PauseIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M6 5h4v14H6zM14 5h4v14h-4z" />
    </svg>
  );
}
function ResetIcon() {
  return (
    <svg className={iconClass} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M3 12a9 9 0 1 0 3-6.7" />
      <path d="M3 4v5h5" />
    </svg>
  );
}
