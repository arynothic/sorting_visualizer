// Shared UI / domain constants for the visualizer.

import { ALGORITHM_INFO, ALGORITHM_KEYS } from '../algorithms/index.js';

// Bar colour for each highlight role (redesign colour scheme).
//   default -> gray
//   compare -> blue (accent)
//   swap    -> red
//   sorted  -> green
//   pivot   -> indigo (Quick Sort, one bar at a time)
export const ROLE_COLORS = {
  compare: '#3B82F6',
  swap: '#EF4444',
  sorted: '#22C55E',
  pivot: '#6366F1',
};

export const DEFAULT_COLOR = '#9CA3AF'; // gray

// Array generation bounds.
export const MIN_ARRAY_SIZE = 10;
export const MAX_ARRAY_SIZE = 150;
export const MIN_VALUE = 5;
export const MAX_VALUE = 500;

export const DEFAULT_ARRAY_SIZE = 40;
export const DEFAULT_SPEED = 60; // 1..100

// Speed slider (1..100) -> delay in ms between animation steps.
// Higher slider value = faster animation.
export function speedToDelay(speed) {
  const clamped = Math.min(100, Math.max(1, speed));
  return Math.max(6, Math.round((101 - clamped) * 5));
}

// Duration (seconds) of the per-bar transition. Stays just under the step
// delay so each frame settles before the next begins.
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
  { role: 'compare', label: 'Comparing', color: ROLE_COLORS.compare },
  { role: 'swap', label: 'Swapping', color: ROLE_COLORS.swap },
  { role: 'sorted', label: 'Sorted', color: ROLE_COLORS.sorted },
  { role: 'pivot', label: 'Pivot', color: ROLE_COLORS.pivot },
];
