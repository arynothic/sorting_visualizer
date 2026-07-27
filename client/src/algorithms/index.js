// Algorithm registry — maps an algorithm key to its step-generating function
// and exposes a single `runAlgorithm` entry point used by the UI.

import bubbleSort from './bubbleSort.js';
import selectionSort from './selectionSort.js';
import insertionSort from './insertionSort.js';
import mergeSort from './mergeSort.js';
import quickSort from './quickSort.js';
import heapSort from './heapSort.js';
import shellSort from './shellSort.js';
import radixSort from './radixSort.js';
import { runWithRecording } from './recorder.js';

export { ALGORITHM_INFO, ALGORITHM_KEYS, getAlgorithmInfo } from './info.js';

const REGISTRY = {
  bubble: bubbleSort,
  selection: selectionSort,
  insertion: insertionSort,
  merge: mergeSort,
  quick: quickSort,
  heap: heapSort,
  shell: shellSort,
  radix: radixSort,
};

/**
 * Run an algorithm over an array, producing animation steps + metrics.
 *
 * @param {string} key - algorithm key (bubble|selection|insertion|merge|quick|heap|shell|radix)
 * @param {number[]} input - array of positive numbers to sort
 * @returns {{ steps: object[], comparisons: number, swaps: number, executionTimeMs: number }}
 */
export function runAlgorithm(key, input) {
  const fn = REGISTRY[key];
  if (!fn) {
    throw new Error(`Unknown algorithm: "${key}"`);
  }
  return runWithRecording(input, fn);
}

export const ALGORITHM_FUNCTIONS = REGISTRY;
