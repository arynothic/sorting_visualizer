// Shared UI / domain constants for the visualizer.

import { ALGORITHM_INFO, ALGORITHM_KEYS } from '../algorithms/index.js';

// Bar colour for each highlight role (spec colour scheme).
export const ROLE_COLORS = {
  comparing: '#facc15', // yellow
  swapping: '#ef4444', // red
  sorted: '#22c55e', // green
  pivot: '#a855f7', // purple
  merge: '#06b6d4', // cyan
};

export const DEFAULT_COLOR = '#3b82f6'; // blue

// Array generation bounds (kept in sync with the backend validator).
export const MIN_ARRAY_SIZE = 10;
export const MAX_ARRAY_SIZE = 150;
export const MIN_VALUE = 5;
export const MAX_VALUE = 500;

export const DEFAULT_ARRAY_SIZE = 40;
export const DEFAULT_SPEED = 60; // 1..100

// Speed slider (1..100) -> delay in ms between animation steps.
// Higher slider value = faster animation. We clamp so very fast speeds
// remain renderable and very slow speeds don't drag forever.
export function speedToDelay(speed) {
  const clamped = Math.min(100, Math.max(1, speed));
  // 1 -> 500ms, 100 -> ~8ms
  return Math.max(6, Math.round((101 - clamped) * 5));
}

// Duration (seconds) of the per-bar CSS/animation transition. Must stay
// just under the step delay so each frame settles before the next begins.
export function speedToTransitionDuration(speed) {
  const delay = speedToDelay(speed);
  return Math.min(0.28, (delay / 1000) * 0.9);
}

// Convenience list for selectors.
export const ALGORITHMS = ALGORITHM_KEYS.map((key) => ({
  key,
  name: ALGORITHM_INFO[key].name,
}));

export const COLOR_LEGEND = [
  { role: 'default', label: 'Default', color: DEFAULT_COLOR },
  { role: 'comparing', label: 'Comparing', color: ROLE_COLORS.comparing },
  { role: 'swapping', label: 'Swapping', color: ROLE_COLORS.swapping },
  { role: 'sorted', label: 'Sorted', color: ROLE_COLORS.sorted },
  { role: 'pivot', label: 'Quick Sort Pivot', color: ROLE_COLORS.pivot },
  { role: 'merge', label: 'Merge Operation', color: ROLE_COLORS.merge },
];
