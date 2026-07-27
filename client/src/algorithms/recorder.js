// Shared recorder used by every sorting algorithm.
//
// Each algorithm mutates a working copy of the input array and calls
// `snapshot()` whenever something visually meaningful happens (a comparison,
// a swap, a pivot choice, a "this index is now sorted" event).
//
// The recorder stores a full snapshot of the array at every step together
// with the set of indices that should be highlighted and why. This makes the
// animation engine trivial: it just renders the snapshot at the current step
// index. Snapshots are cheap to create (arrays are small, max 150 elements)
// and make pause / resume / reset completely robust.
//
// Highlight roles map to the redesign colour scheme:
//   compare  -> blue   (accent #3B82F6)
//   swap     -> red    (#EF4444)
//   sorted   -> green  (#22C55E)
//   pivot    -> indigo (#6366F1)  — Quick Sort only, one bar at a time
// Default (no highlight) bars render gray.

export const HIGHLIGHT_ROLES = {
  COMPARE: 'compare',
  SWAP: 'swap',
  SORTED: 'sorted',
  PIVOT: 'pivot',
};

/**
 * Create a recorder for an input array.
 * @param {number[]} input
 */
export function createRecorder(input) {
  // The working array — algorithms mutate this in place.
  const working = input.slice();
  const steps = [];
  const sorted = new Set(); // indices that have reached their final position
  let comparisons = 0;
  let swaps = 0;

  /**
   * Push a snapshot of the current state.
   * @param {Object} extraHighlights - { [index]: role } for this step's transient highlights
   * @param {number} line - (reserved) line index, unused after redesign
   * @param {string} description - natural-language narration for the explanation panel
   * @param {Object} [meta] - optional visual context:
   *   - range: [from, to] — active subarray; bars outside are dimmed
   *   - markers: { [index]: 'wall' | 'split' } — pointer ticks / half divider
   *   - buckets: { active: number|null, counts: number[10] } — radix bucket strip
   */
  function snapshot(extraHighlights, line, description, meta = {}) {
    const highlights = {};
    // Sorted indices persist across steps (they stay green).
    sorted.forEach((i) => {
      highlights[i] = HIGHLIGHT_ROLES.SORTED;
    });
    if (extraHighlights) {
      Object.assign(highlights, extraHighlights);
    }
    steps.push({
      array: working.slice(),
      highlights,
      line,
      description,
      comparisons,
      swaps,
      meta,
    });
  }

  return {
    arr: working,

    snapshot,
    markSorted: (...indices) => indices.forEach((i) => sorted.add(i)),
    setAllSorted: () => {
      for (let i = 0; i < working.length; i++) sorted.add(i);
    },

    compare: () => {
      comparisons += 1;
      return comparisons;
    },
    swap: () => {
      swaps += 1;
      return swaps;
    },

    finish(description = 'Sorting complete. Array is fully sorted.') {
      this.setAllSorted();
      snapshot({}, -1, description);
    },

    getSteps: () => steps,
    getStats: () => ({ comparisons, swaps }),
  };
}

/**
 * Run an algorithm function and wrap its result with timing metadata.
 * @param {number[]} input
 * @param {(recorder) => void} algorithm
 */
export function runWithRecording(input, algorithm) {
  const recorder = createRecorder(input);
  const t0 = performance.now();
  algorithm(recorder);
  const t1 = performance.now();

  const { comparisons, swaps } = recorder.getStats();
  return {
    steps: recorder.getSteps(),
    comparisons,
    swaps,
    executionTimeMs: t1 - t0,
  };
}
