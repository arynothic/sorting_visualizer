import { HIGHLIGHT_ROLES } from './recorder.js';

// Bubble Sort — animated step generator.
//
// Repeatedly steps through the list, compares adjacent pairs and swaps them
// if they are in the wrong order. After each full pass the largest remaining
// element "bubbles" to its final position at the end.
//
// Pseudocode line numbers (kept in sync with info.js):
//   0  function bubbleSort(arr):
//   1    n = length(arr)
//   2    for i from 0 to n-2:
//   3      for j from 0 to n-i-2:
//   4        if arr[j] > arr[j+1]:
//   5          swap(arr[j], arr[j+1])
//   6    return arr
export default function bubbleSort(rec) {
  const arr = rec.arr;
  const n = arr.length;

  rec.snapshot({}, 0, 'Start Bubble Sort.');
  rec.snapshot({}, 1, `n = ${n}`);

  for (let i = 0; i < n - 1; i++) {
    rec.snapshot({}, 2, `Outer loop: pass ${i + 1} (last ${i} element(s) already sorted).`);
    let swappedThisPass = false;

    for (let j = 0; j < n - 1 - i; j++) {
      // Compare adjacent pair.
      rec.compare();
      rec.snapshot(
        { [j]: HIGHLIGHT_ROLES.COMPARING, [j + 1]: HIGHLIGHT_ROLES.COMPARING },
        4,
        `Compare arr[${j}] = ${arr[j]} and arr[${j + 1}] = ${arr[j + 1]}.`,
      );

      if (arr[j] > arr[j + 1]) {
        // Swap needed.
        rec.swap();
        rec.snapshot(
          { [j]: HIGHLIGHT_ROLES.SWAPPING, [j + 1]: HIGHLIGHT_ROLES.SWAPPING },
          5,
          `${arr[j]} > ${arr[j + 1]} → swap them.`,
        );
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swappedThisPass = true;
        rec.snapshot(
          { [j]: HIGHLIGHT_ROLES.SWAPPING, [j + 1]: HIGHLIGHT_ROLES.SWAPPING },
          5,
          `Swapped. Array updated.`,
        );
      }
    }

    // The element at n-1-i is now in its final position.
    rec.markSorted(n - 1 - i);

    // Optimisation: if no swaps occurred the array is already sorted.
    if (!swappedThisPass) {
      rec.finish(6, 'No swaps in this pass — array is already sorted.');
      return;
    }
  }

  rec.finish(6, 'Bubble Sort complete.');
}
