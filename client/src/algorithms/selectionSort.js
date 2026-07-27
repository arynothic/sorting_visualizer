import { HIGHLIGHT_ROLES } from './recorder.js';

// Selection Sort — animated step generator.
//
// Repeatedly finds the minimum element in the unsorted region and swaps it
// to the front, growing the sorted region from the left by one each pass.
export default function selectionSort(rec) {
  const arr = rec.arr;
  const n = arr.length;

  rec.snapshot({}, -1, `Selection Sort: finding the minimum each pass.`);

  for (let i = 0; i < n - 1; i++) {
    let minIdx = i;
    rec.snapshot(
      { [i]: HIGHLIGHT_ROLES.PIVOT },
      -1,
      `Assume minimum is ${arr[i]} at index ${i}.`,
    );

    for (let j = i + 1; j < n; j++) {
      rec.compare();
      rec.snapshot(
        { [j]: HIGHLIGHT_ROLES.COMPARE, [minIdx]: HIGHLIGHT_ROLES.PIVOT },
        -1,
        `Comparing ${arr[j]} with current minimum ${arr[minIdx]}.`,
      );

      if (arr[j] < arr[minIdx]) {
        minIdx = j;
        rec.snapshot(
          { [minIdx]: HIGHLIGHT_ROLES.PIVOT },
          -1,
          `New minimum found: ${arr[minIdx]} at index ${minIdx}.`,
        );
      }
    }

    if (minIdx !== i) {
      rec.swap();
      rec.snapshot(
        { [i]: HIGHLIGHT_ROLES.SWAP, [minIdx]: HIGHLIGHT_ROLES.SWAP },
        -1,
        `Swapping ${arr[i]} and ${arr[minIdx]} (moving minimum to front).`,
      );
      [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
      rec.snapshot(
        { [i]: HIGHLIGHT_ROLES.SWAP, [minIdx]: HIGHLIGHT_ROLES.SWAP },
        -1,
        `Swapped. ${arr[i]} is now at index ${i}.`,
      );
    }

    rec.markSorted(i);
    rec.snapshot(
      { [i]: HIGHLIGHT_ROLES.SORTED },
      -1,
      `Element ${arr[i]} is now in its final position.`,
    );
  }

  rec.markSorted(n - 1);
  rec.finish('Selection Sort complete.');
}
