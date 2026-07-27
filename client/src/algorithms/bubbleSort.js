import { HIGHLIGHT_ROLES } from './recorder.js';

// Bubble Sort — animated step generator.
//
// Repeatedly steps through the list, compares adjacent pairs and swaps them
// if they are in the wrong order. After each full pass the largest remaining
// element "bubbles" to its final position at the end.
export default function bubbleSort(rec) {
  const arr = rec.arr;
  const n = arr.length;

  rec.snapshot({}, -1, `Bubble Sort: scanning ${n} elements.`);

  for (let i = 0; i < n - 1; i++) {
    let swappedThisPass = false;

    for (let j = 0; j < n - 1 - i; j++) {
      rec.compare();
      rec.snapshot(
        { [j]: HIGHLIGHT_ROLES.COMPARE, [j + 1]: HIGHLIGHT_ROLES.COMPARE },
        -1,
        `Comparing element ${arr[j]} and ${arr[j + 1]}.`,
      );

      if (arr[j] > arr[j + 1]) {
        rec.swap();
        rec.snapshot(
          { [j]: HIGHLIGHT_ROLES.SWAP, [j + 1]: HIGHLIGHT_ROLES.SWAP },
          -1,
          `Swapping because ${arr[j]} > ${arr[j + 1]}.`,
        );
        [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        swappedThisPass = true;
        rec.snapshot(
          { [j]: HIGHLIGHT_ROLES.SWAP, [j + 1]: HIGHLIGHT_ROLES.SWAP },
          -1,
          `Swapped ${arr[j]} and ${arr[j + 1]}.`,
        );
      }
    }

    rec.markSorted(n - 1 - i);
    rec.snapshot(
      { [n - 1 - i]: HIGHLIGHT_ROLES.SORTED },
      -1,
      `Element ${arr[n - 1 - i]} is now in its final position.`,
    );

    if (!swappedThisPass) {
      rec.finish('No swaps this pass — array is already sorted.');
      return;
    }
  }

  rec.finish('Bubble Sort complete.');
}
