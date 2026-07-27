// Shared recorder used by every sorting algorithm.
//
// Each algorithm mutates a working copy of the input array and calls
// `snapshot()` whenever something visually meaningful happens (a comparison,
// a swap, a pivot choice, a merge write, a "this index is now sorted" event).
//
// The recorder stores a full snapshot of the array at every step together
// with the set of indices that should be highlighted and why. This makes the
// animation engine trivial: it just renders the snapshot at the current step
// index. Snapshots are cheap to create (arrays are small, max 150 elements)
// and make pause / resume / reset completely robust.
//
// Highlight roles map 1:1 to the colour scheme required by the spec:
//   comparing  -> yellow
//   swapping   -> red
//   sorted     -> green
//   pivot      -> purple  (Quick Sort)
//   merge      -> cyan    (Merge Sort)

export const HIGHLIGHT_ROLES = {
  COMPARING: 'comparing',
  SWAPPING: 'swapping',
  SORTED: 'sorted',
  PIVOT: 'pivot',
  MERGE: 'merge',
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
   * @param {number} line - pseudocode line to highlight (0-indexed, -1 for none)
   * @param {string} description - human readable description of this step
   */
  function snapshot(extraHighlights, line, description) {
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
    });
  }

  return {
    // Direct reference for the algorithm to mutate.
    arr: working,

    // Snapshot + state helpers.
    snapshot,
    markSorted: (...indices) => indices.forEach((i) => sorted.add(i)),
    setAllSorted: () => {
      for (let i = 0; i < working.length; i++) sorted.add(i);
    },

    // Counters.
    compare: () => {
      comparisons += 1;
      return comparisons;
    },
    swap: () => {
      swaps += 1;
      return swaps;
    },

    // Finalise: mark everything sorted and push a closing snapshot.
    finish(line, description = 'Array fully sorted.') {
      this.setAllSorted();
      snapshot({}, line, description);
    },

    // Accessors used by the algorithm wrappers.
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
