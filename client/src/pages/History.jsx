import { useCallback, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { getHistory, clearHistory } from '../services/api.js';
import { formatMs } from '../utils/generateArray.js';

// History page — lists past sort runs recorded by the backend and allows
// clearing them. Gracefully handles the backend being unreachable.
export default function History() {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [clearing, setClearing] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      setRecords(await getHistory());
    } catch (err) {
      setError(err?.message || 'Could not reach the server.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const handleClear = useCallback(async () => {
    if (!window.confirm('Clear all history? This cannot be undone.')) return;
    setClearing(true);
    try {
      await clearHistory();
      setRecords([]);
    } catch (err) {
      setError(err?.message || 'Could not clear history.');
    } finally {
      setClearing(false);
    }
  }, []);

  const total = records.length;

  return (
    <div className="space-y-6 py-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white sm:text-3xl">Run History</h1>
          <p className="text-sm text-slate-400">
            Recent sorts are stored in server memory ({total} record{total === 1 ? '' : 's'}).
          </p>
        </div>
        <div className="flex gap-2">
          <button type="button" className="btn-ghost" onClick={load} disabled={loading}>
            Refresh
          </button>
          <button
            type="button"
            className="btn-danger"
            onClick={handleClear}
            disabled={clearing || total === 0}
          >
            Clear All
          </button>
        </div>
      </div>

      {error && (
        <div className="glass border-rose-500/30 p-4 text-sm text-rose-300" role="alert">
          Could not load history: {error}. Make sure the backend is running on port 5000.
        </div>
      )}

      {loading ? (
        <div className="glass p-10 text-center text-slate-400">Loading history…</div>
      ) : total === 0 ? (
        <div className="glass p-10 text-center text-slate-400">
          No runs yet. Head to the <a className="text-brand-blue hover:underline" href="/">Visualizer</a>{' '}
          and sort an array to populate this list.
        </div>
      ) : (
        <div className="glass overflow-x-auto p-4 sm:p-5">
          <table className="w-full min-w-[640px] text-sm">
            <thead>
              <tr className="text-left text-slate-400">
                <th className="pb-3 pr-4 font-medium">#</th>
                <th className="pb-3 pr-4 font-medium">Algorithm</th>
                <th className="pb-3 pr-4 font-medium">Array Size</th>
                <th className="pb-3 pr-4 font-medium">Comparisons</th>
                <th className="pb-3 pr-4 font-medium">Swaps</th>
                <th className="pb-3 pr-4 font-medium">Execution Time</th>
                <th className="pb-3 font-medium">When</th>
              </tr>
            </thead>
            <tbody>
              <AnimatePresence initial={false}>
                {records.map((r, i) => (
                  <motion.tr
                    key={r.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="border-t border-white/10"
                  >
                    <td className="py-3 pr-4 text-slate-500">{records.length - i}</td>
                    <td className="py-3 pr-4 font-medium text-white">{r.algorithm}</td>
                    <td className="py-3 pr-4 font-mono text-slate-300">{r.arraySize}</td>
                    <td className="py-3 pr-4 font-mono text-slate-300">{r.comparisons.toLocaleString()}</td>
                    <td className="py-3 pr-4 font-mono text-slate-300">{r.swaps.toLocaleString()}</td>
                    <td className="py-3 pr-4 font-mono text-slate-300">{formatMs(r.executionTimeMs)}</td>
                    <td className="py-3 text-slate-400">
                      {new Date(r.createdAt).toLocaleString()}
                    </td>
                  </motion.tr>
                ))}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
