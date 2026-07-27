import store from '../data/store.js';
import { validateCustomArray } from '../utils/validate.js';

// GET /api/custom-arrays — list saved custom arrays (newest first).
export function getCustomArrays(_req, res) {
  res.json(store.getCustomArrays());
}

// POST /api/custom-arrays — save a new custom array.
export function addCustomArray(req, res) {
  const { valid, error } = validateCustomArray(req.body);
  if (!valid) {
    return res.status(400).json({ error });
  }
  // Coerce to plain numbers and strip any accidental extra fields.
  const values = req.body.values.map((n) => Number(n));
  const record = store.addCustomArray({
    name: typeof req.body.name === 'string' ? req.body.name.trim() : undefined,
    values,
  });
  res.status(201).json(record);
}

// DELETE /api/custom-arrays/:id — remove a single saved array.
export function removeCustomArray(req, res) {
  const id = Number(req.params.id);
  if (!Number.isInteger(id)) {
    return res.status(400).json({ error: 'A numeric array id is required.' });
  }
  const removed = store.removeCustomArray(id);
  if (!removed) {
    return res.status(404).json({ error: `No custom array with id ${id}.` });
  }
  res.json({ success: true, removed });
}

// DELETE /api/custom-arrays — wipe all saved custom arrays.
export function clearCustomArrays(_req, res) {
  store.clearCustomArrays();
  res.json({ success: true, message: 'All custom arrays cleared.' });
}
