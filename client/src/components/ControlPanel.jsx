import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ALGORITHMS, MIN_ARRAY_SIZE, MAX_ARRAY_SIZE } from '../utils/constants.js';
import { parseCustomArray } from '../utils/generateArray.js';

// Configuration controls: algorithm selector, array-size & speed sliders,
// "Generate New Array", and a custom-array section that can apply, save and
// load arrays via the backend.
//
// `disabled` should be true while a sort is running/paused so configuration
// cannot change mid-animation.
export default function ControlPanel({
  algorithmKey,
  onAlgorithmChange,
  arraySize,
  onArraySizeChange,
  speed,
  onSpeedChange,
  onGenerateNewArray,
  onApplyCustomArray,
  customArrays = [],
  onSaveCustomArray,
  onLoadCustomArray,
  onRefreshCustomArrays,
  onDeleteCustomArray,
  disabled = false,
}) {
  const [customOpen, setCustomOpen] = useState(false);
  const [rawInput, setRawInput] = useState('');
  const [error, setError] = useState(null);
  const [selectedId, setSelectedId] = useState('');

  function handleApply() {
    const { values, error: parseError } = parseCustomArray(rawInput);
    if (parseError) {
      setError(parseError);
      return;
    }
    setError(null);
    onApplyCustomArray?.(values);
  }

  function handleSave() {
    const { values, error: parseError } = parseCustomArray(rawInput);
    if (parseError) {
      setError(parseError);
      return;
    }
    setError(null);
    const name = window.prompt('Name this array:', `Custom ${values.length}`) || `Custom ${values.length}`;
    onSaveCustomArray?.(name, values);
  }

  function handleLoadSelected() {
    const record = customArrays.find((a) => String(a.id) === String(selectedId));
    if (record) {
      onLoadCustomArray?.(record);
    }
  }

  return (
    <section className="glass flex flex-col gap-5 p-4 sm:p-5" aria-label="Controls">
      <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
        Controls
      </h2>

      {/* Algorithm selector. */}
      <div>
        <label htmlFor="algorithm-select" className="stat-label mb-1.5 block">
          Algorithm
        </label>
        <select
          id="algorithm-select"
          className="input-field"
          value={algorithmKey}
          onChange={(e) => onAlgorithmChange(e.target.value)}
          disabled={disabled}
        >
          {ALGORITHMS.map((a) => (
            <option key={a.key} value={a.key}>
              {a.name}
            </option>
          ))}
        </select>
      </div>

      {/* Array size slider. */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="size-slider" className="stat-label">Array Size</label>
          <span className="font-mono text-sm text-slate-200">{arraySize}</span>
        </div>
        <input
          id="size-slider"
          type="range"
          min={MIN_ARRAY_SIZE}
          max={MAX_ARRAY_SIZE}
          value={arraySize}
          onChange={(e) => onArraySizeChange(Number(e.target.value))}
          disabled={disabled}
          className="w-full"
        />
      </div>

      {/* Speed slider. */}
      <div>
        <div className="mb-1.5 flex items-center justify-between">
          <label htmlFor="speed-slider" className="stat-label">Animation Speed</label>
          <span className="font-mono text-sm text-slate-200">{speed}</span>
        </div>
        <input
          id="speed-slider"
          type="range"
          min={1}
          max={100}
          value={speed}
          onChange={(e) => onSpeedChange(Number(e.target.value))}
          className="w-full"
        />
      </div>

      {/* Generate new array. */}
      <button
        type="button"
        className="btn-gradient w-full"
        onClick={onGenerateNewArray}
        disabled={disabled}
      >
        <ShuffleIcon /> Generate New Array
      </button>

      {/* Custom array collapsible. */}
      <div className="rounded-xl border border-white/10 bg-white/[0.02]">
        <button
          type="button"
          className="flex w-full items-center justify-between px-3 py-2.5 text-sm font-semibold text-slate-200"
          onClick={() => setCustomOpen((v) => !v)}
          aria-expanded={customOpen}
        >
          Custom Array Input
          <ChevronIcon open={customOpen} />
        </button>

        <AnimatePresence initial={false}>
          {customOpen && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="overflow-hidden"
            >
              <div className="flex flex-col gap-3 px-3 pb-3">
                <textarea
                  className="input-field min-h-[80px] resize-y font-mono text-xs"
                  placeholder="e.g. 64, 34, 25, 12, 22, 11, 90 ... (10–150 numbers, 5–500 each)"
                  value={rawInput}
                  onChange={(e) => setRawInput(e.target.value)}
                  disabled={disabled}
                />

                {error && (
                  <p className="text-xs text-rose-400" role="alert">
                    {error}
                  </p>
                )}

                <div className="flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="btn-gradient flex-1"
                    onClick={handleApply}
                    disabled={disabled || !rawInput.trim()}
                  >
                    Apply
                  </button>
                  <button
                    type="button"
                    className="btn-ghost"
                    onClick={handleSave}
                    disabled={disabled || !rawInput.trim()}
                  >
                    Save
                  </button>
                </div>

                {/* Saved arrays. */}
                <div className="mt-1 border-t border-white/10 pt-3">
                  <div className="mb-2 flex items-center justify-between">
                    <span className="stat-label">Saved Arrays ({customArrays.length})</span>
                    <button
                      type="button"
                      className="text-xs text-brand-blue hover:underline"
                      onClick={onRefreshCustomArrays}
                    >
                      Refresh
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <select
                      className="input-field flex-1"
                      value={selectedId}
                      onChange={(e) => setSelectedId(e.target.value)}
                      disabled={customArrays.length === 0}
                    >
                      <option value="">— select —</option>
                      {customArrays.map((a) => (
                        <option key={a.id} value={a.id}>
                          {a.name} ({a.values.length})
                        </option>
                      ))}
                    </select>
                    <button
                      type="button"
                      className="btn-ghost"
                      onClick={handleLoadSelected}
                      disabled={!selectedId}
                    >
                      Load
                    </button>
                    <button
                      type="button"
                      className="btn-danger"
                      onClick={() => {
                        if (selectedId) onDeleteCustomArray?.(Number(selectedId));
                        setSelectedId('');
                      }}
                      disabled={!selectedId}
                    >
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}

function ShuffleIcon() {
  return (
    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16 3h5v5" />
      <path d="M4 20 21 3" />
      <path d="M21 16v5h-5" />
      <path d="M15 15l6 6" />
      <path d="M4 4l5 5" />
    </svg>
  );
}
function ChevronIcon({ open }) {
  return (
    <svg
      className={`h-4 w-4 transition-transform ${open ? 'rotate-180' : ''}`}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}
