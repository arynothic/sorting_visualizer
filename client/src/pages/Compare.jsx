import { useCallback, useEffect, useState } from 'react';
import Visualizer from '../components/Visualizer.jsx';
import { useSortAnimation } from '../hooks/useSortAnimation.js';
import { generateRandomArray, formatMs } from '../utils/generateArray.js';
import {
  ALGORITHMS,
  DEFAULT_ARRAY_SIZE,
  DEFAULT_SPEED,
  MIN_ARRAY_SIZE,
  MAX_ARRAY_SIZE,
} from '../utils/constants.js';
import { getAlgorithmInfo } from '../algorithms/index.js';

// Comparison mode: run two algorithms side-by-side on the same array and
// summarise execution time, comparisons and swaps once both finish.
export default function Compare() {
  const [arraySize, setArraySize] = useState(DEFAULT_ARRAY_SIZE);
  const [speed, setSpeedState] = useState(DEFAULT_SPEED);
  const [algoA, setAlgoA] = useState('bubble');
  const [algoB, setAlgoB] = useState('quick');
  const [array, setArray] = useState(() => generateRandomArray(DEFAULT_ARRAY_SIZE));

  const hookA = useSortAnimation(DEFAULT_SPEED);
  const hookB = useSortAnimation(DEFAULT_SPEED);

  const infoA = getAlgorithmInfo(algoA);
  const infoB = getAlgorithmInfo(algoB);

  // Load each side independently when its algorithm or the shared array changes.
  useEffect(() => {
    hookA.load(algoA, array);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [algoA, array]);
  useEffect(() => {
    hookB.load(algoB, array);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [algoB, array]);

  const setSpeed = useCallback((s) => {
    setSpeedState(s);
    hookA.setSpeed(s);
    hookB.setSpeed(s);
  }, [hookA, hookB]);

  const handleArraySizeChange = useCallback(
    (n) => {
      setArraySize(n);
      hookA.reset();
      hookB.reset();
      setArray(generateRandomArray(n));
    },
    [hookA, hookB],
  );

  const handleGenerateNewArray = useCallback(() => {
    hookA.reset();
    hookB.reset();
    setArray(generateRandomArray(arraySize));
  }, [arraySize, hookA, hookB]);

  const busy =
    hookA.isRunning || hookA.isPaused || hookB.isRunning || hookB.isPaused;
  const bothDone = hookA.isDone && hookB.isDone;

  const startBoth = useCallback(() => {
    hookA.start();
    hookB.start();
  }, [hookA, hookB]);
  const pauseBoth = useCallback(() => {
    hookA.pause();
    hookB.pause();
  }, [hookA, hookB]);
  const resumeBoth = useCallback(() => {
    hookA.resume();
    hookB.resume();
  }, [hookA, hookB]);
  const resetBoth = useCallback(() => {
    hookA.reset();
    hookB.reset();
  }, [hookA, hookB]);

  return (
    <div className="space-y-6 py-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">Comparison Mode</h1>
        <p className="text-sm text-slate-400">
          Run two algorithms on the identical array and compare their cost.
        </p>
      </div>

      {/* Shared controls. */}
      <div className="glass grid gap-4 p-4 sm:p-5 md:grid-cols-3">
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="cmp-size" className="stat-label">Array Size</label>
            <span className="font-mono text-sm text-slate-200">{arraySize}</span>
          </div>
          <input
            id="cmp-size"
            type="range"
            min={MIN_ARRAY_SIZE}
            max={MAX_ARRAY_SIZE}
            value={arraySize}
            onChange={(e) => handleArraySizeChange(Number(e.target.value))}
            disabled={busy}
            className="w-full"
          />
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="cmp-speed" className="stat-label">Animation Speed</label>
            <span className="font-mono text-sm text-slate-200">{speed}</span>
          </div>
          <input
            id="cmp-speed"
            type="range"
            min={1}
            max={100}
            value={speed}
            onChange={(e) => setSpeed(Number(e.target.value))}
            className="w-full"
          />
        </div>
        <div className="flex items-end">
          <button
            type="button"
            className="btn-gradient w-full"
            onClick={handleGenerateNewArray}
            disabled={busy}
          >
            Generate New Array
          </button>
        </div>
      </div>

      {/* Playback (shared). */}
      <div className="glass flex flex-wrap items-center gap-2 p-4 sm:p-5">
        <button type="button" className="btn-gradient" onClick={startBoth} disabled={busy}>
          Start Both
        </button>
        <button type="button" className="btn-ghost" onClick={pauseBoth} disabled={!busy}>
          Pause Both
        </button>
        <button type="button" className="btn-ghost" onClick={resumeBoth} disabled={!busy}>
          Resume Both
        </button>
        <button type="button" className="btn-danger" onClick={resetBoth} disabled={hookA.isIdle && hookB.isIdle}>
          Reset Both
        </button>
      </div>

      {/* Side-by-side visualizers. */}
      <div className="grid gap-6 lg:grid-cols-2">
        <CompareSide
          label="A"
          algorithmKey={algoA}
          onAlgorithmChange={setAlgoA}
          disabled={busy}
          hook={hookA}
          info={infoA}
          speed={speed}
        />
        <CompareSide
          label="B"
          algorithmKey={algoB}
          onAlgorithmChange={setAlgoB}
          disabled={busy}
          hook={hookB}
          info={infoB}
          speed={speed}
        />
      </div>

      {/* Summary. */}
      {bothDone && (
        <CompareSummary
          infoA={infoA}
          infoB={infoB}
          metricsA={hookA.metrics}
          metricsB={hookB.metrics}
        />
      )}
    </div>
  );
}

function CompareSide({ label, algorithmKey, onAlgorithmChange, disabled, hook, info, speed }) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-3">
        <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-gradient-to-br from-brand-blue to-brand-purple text-sm font-bold text-white">
          {label}
        </span>
        <select
          className="input-field flex-1"
          value={algorithmKey}
          onChange={(e) => onAlgorithmChange(e.target.value)}
          disabled={disabled}
        >
          {ALGORITHMS.map((a) => (
            <option key={a.key} value={a.key}>{a.name}</option>
          ))}
        </select>
        <StatusPill status={hook.status} />
      </div>

      <Visualizer step={hook.currentStep} speed={speed} />

      <div className="glass-soft grid grid-cols-3 gap-2 p-3 text-center">
        <MiniStat label="Time" value={formatMs(hook.metrics.executionTimeMs)} />
        <MiniStat label="Comparisons" value={hook.liveComparisons.toLocaleString()} />
        <MiniStat label="Swaps" value={hook.liveSwaps.toLocaleString()} />
      </div>
    </div>
  );
}

function MiniStat({ label, value }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wider text-slate-400">{label}</div>
      <div className="font-mono text-sm font-semibold text-white">{value}</div>
    </div>
  );
}

function StatusPill({ status }) {
  const map = {
    idle: 'bg-white/10 text-slate-300',
    running: 'bg-green-500/20 text-green-300',
    paused: 'bg-yellow-500/20 text-yellow-300',
    done: 'bg-emerald-500/20 text-emerald-300',
  };
  return (
    <span className={`rounded-full px-2.5 py-1 text-[11px] font-semibold ${map[status] || map.idle}`}>
      {status}
    </span>
  );
}

function CompareSummary({ infoA, infoB, metricsA, metricsB }) {
  const rows = [
    {
      label: 'Execution Time',
      a: metricsA.executionTimeMs,
      b: metricsB.executionTimeMs,
      format: formatMs,
      lowerIsBetter: true,
    },
    {
      label: 'Comparisons',
      a: metricsA.comparisons,
      b: metricsB.comparisons,
      format: (v) => v.toLocaleString(),
      lowerIsBetter: true,
    },
    {
      label: 'Swaps',
      a: metricsA.swaps,
      b: metricsB.swaps,
      format: (v) => v.toLocaleString(),
      lowerIsBetter: true,
    },
  ];

  return (
    <section className="glass p-4 sm:p-5" aria-label="Comparison summary">
      <h2 className="mb-4 text-sm font-semibold uppercase tracking-wider text-slate-300">
        Summary
      </h2>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[420px] text-sm">
          <thead>
            <tr className="text-left text-slate-400">
              <th className="pb-3 pr-4 font-medium">Metric</th>
              <th className="pb-3 pr-4 font-medium">{infoA.name} (A)</th>
              <th className="pb-3 pr-4 font-medium">{infoB.name} (B)</th>
              <th className="pb-3 font-medium">Faster</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const aWins = row.lowerIsBetter ? row.a <= row.b : row.a >= row.b;
              return (
                <tr key={row.label} className="border-t border-white/10">
                  <td className="py-3 pr-4 text-slate-300">{row.label}</td>
                  <td className={`py-3 pr-4 font-mono ${aWins ? 'text-green-300' : 'text-slate-200'}`}>
                    {row.format(row.a)}
                  </td>
                  <td className={`py-3 pr-4 font-mono ${!aWins ? 'text-green-300' : 'text-slate-200'}`}>
                    {row.format(row.b)}
                  </td>
                  <td className="py-3 text-slate-300">{aWins ? 'A' : 'B'}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs text-slate-500">
        Times include animation-step generation overhead and are for relative
        comparison only — animation speed does not affect these figures.
      </p>
    </section>
  );
}
