import store from '../data/store.js';
import { validateHistoryEntry } from '../utils/validate.js';

// GET /api/history — list past sort runs (newest first).
export function getHistory(_req, res) {
  res.json(store.getHistory());
}

// POST /api/history — record a completed sort run.
export function addHistory(req, res) {
  const { valid, error } = validateHistoryEntry(req.body);
  if (!valid) {
    return res.status(400).json({ error });
  }
  const record = store.addHistory(req.body);
  res.status(201).json(record);
}

// DELETE /api/history — wipe all history.
export function clearHistory(_req, res) {
  store.clearHistory();
  res.json({ success: true, message: 'History cleared.' });
}
