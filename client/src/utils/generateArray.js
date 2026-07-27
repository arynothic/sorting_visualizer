// Array generation + parsing helpers (pure, no React).

import {
  MIN_ARRAY_SIZE,
  MAX_ARRAY_SIZE,
  MIN_VALUE,
  MAX_VALUE,
} from './constants.js';

/**
 * Generate a shuffled array of `size` random integers in [MIN_VALUE, MAX_VALUE].
 * @param {number} size
 * @returns {number[]}
 */
export function generateRandomArray(size) {
  const n = Math.min(MAX_ARRAY_SIZE, Math.max(MIN_ARRAY_SIZE, Math.floor(size)));
  const arr = new Array(n);
  for (let i = 0; i < n; i += 1) {
    arr[i] = Math.floor(Math.random() * (MAX_VALUE - MIN_VALUE + 1)) + MIN_VALUE;
  }
  return arr;
}

/**
 * Parse a user-supplied custom array string.
 * Accepts comma, space, newline or semicolon separated numbers.
 * Returns { values, error }.
 */
export function parseCustomArray(raw) {
  if (typeof raw !== 'string' || raw.trim() === '') {
    return { values: null, error: 'Please enter some numbers.' };
  }
  const tokens = raw
    .split(/[\s,;]+/)
    .map((t) => t.trim())
    .filter(Boolean);

  if (tokens.length === 0) {
    return { values: null, error: 'No numbers found.' };
  }
  if (tokens.length < MIN_ARRAY_SIZE || tokens.length > MAX_ARRAY_SIZE) {
    return {
      values: null,
      error: `Array must contain between ${MIN_ARRAY_SIZE} and ${MAX_ARRAY_SIZE} numbers (got ${tokens.length}).`,
    };
  }

  const values = [];
  for (let i = 0; i < tokens.length; i += 1) {
    const n = Number(tokens[i]);
    if (!Number.isFinite(n)) {
      return { values: null, error: `"${tokens[i]}" is not a valid number.` };
    }
    const rounded = Math.round(n);
    if (rounded < MIN_VALUE || rounded > MAX_VALUE) {
      return {
        values: null,
        error: `${rounded} is out of range (${MIN_VALUE}-${MAX_VALUE}).`,
      };
    }
    values.push(rounded);
  }
  return { values, error: null };
}

/** Format milliseconds as a readable string for the stats panel. */
export function formatMs(ms) {
  if (ms == null) return '—';
  if (ms < 1) return `${ms.toFixed(2)} ms`;
  if (ms < 1000) return `${ms.toFixed(1)} ms`;
  return `${(ms / 1000).toFixed(2)} s`;
}
