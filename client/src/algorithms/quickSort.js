import { HIGHLIGHT_ROLES } from './recorder.js';

// Quick Sort — animated step generator (Lomuto partition, last element pivot).
//
// Picks a pivot, partitions the array so that smaller elements come before it
// and larger elements after it, then recurses into each side. Once a pivot is
// placed by the partition step it is in its final sorted position.
//
// Pseudocode line numbers (kept in sync with info.js):
//   0  function quickSort(arr, low, high):
//   1    if low < high:
//   2      p = partition(arr, low, high)
//   3      quickSort(arr, low, p-1)
//   4      quickSort(arr, p+1, high)
//   5
//   6  function partition(arr, low, high):
//   7    pivot = arr[high]
//   8    i = low - 1
//   9    for j from low to high-1:
//   10     if arr[j] <= pivot:
//   11       i++
//   12       swap(arr[i], arr[j])
//   13   swap(arr[i+1], arr[high])
//   14   return i+1
export default function quickSort(rec) {
  const arr = rec.arr;

  rec.snapshot({}, 0, 'Start Quick Sort.');

  function partition(low, high) {
    const pivot = arr[high];
    rec.snapshot({ [high]: HIGHLIGHT_ROLES.PIVOT }, 7, `Choose pivot = arr[${high}] = ${pivot}.`);
    let i = low - 1;
    rec.snapshot({}, 8, `i = ${i}.`);

    for (let j = low; j < high; j += 1) {
      rec.compare();
      rec.snapshot(
        { [j]: HIGHLIGHT_ROLES.COMPARING, [high]: HIGHLIGHT_ROLES.PIVOT },
        10,
        `Compare arr[${j}] = ${arr[j]} with pivot ${pivot}.`,
      );

      if (arr[j] <= pivot) {
        i += 1;
        rec.snapshot({}, 11, `arr[${j}] <= pivot → i = ${i}.`);
        if (i !== j) {
          rec.swap();
          rec.snapshot(
            { [i]: HIGHLIGHT_ROLES.SWAPPING, [j]: HIGHLIGHT_ROLES.SWAPPING, [high]: HIGHLIGHT_ROLES.PIVOT },
            12,
            `Swap arr[${i}] = ${arr[i]} and arr[${j}] = ${arr[j]}.`,
          );
          [arr[i], arr[j]] = [arr[j], arr[i]];
          rec.snapshot(
            { [i]: HIGHLIGHT_ROLES.SWAPPING, [j]: HIGHLIGHT_ROLES.SWAPPING, [high]: HIGHLIGHT_ROLES.PIVOT },
            12,
            `Swapped.`,
          );
        }
      }
    }

    // Place the pivot in its final position.
    rec.swap();
    rec.snapshot(
      { [i + 1]: HIGHLIGHT_ROLES.SWAPPING, [high]: HIGHLIGHT_ROLES.PIVOT },
      13,
      `Place pivot: swap arr[${i + 1}] and arr[${high}].`,
    );
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    const pivotIndex = i + 1;
    rec.markSorted(pivotIndex);
    rec.snapshot({ [pivotIndex]: HIGHLIGHT_ROLES.SORTED }, 14, `Pivot now at index ${pivotIndex} (final).`);
    return pivotIndex;
  }

  function quickSortRec(low, high) {
    if (low < high) {
      rec.snapshot({}, 1, `Range [${low}..${high}]: low < high.`);
      rec.snapshot({}, 2, `p = partition(${low}, ${high}).`);
      const p = partition(low, high);
      rec.snapshot({}, 3, `Recurse left: quickSort(${low}, ${p - 1}).`);
      quickSortRec(low, p - 1);
      rec.snapshot({}, 4, `Recurse right: quickSort(${p + 1}, ${high}).`);
      quickSortRec(p + 1, high);
    } else if (low === high) {
      // A single-element range is already in its final position.
      rec.markSorted(low);
      rec.snapshot({ [low]: HIGHLIGHT_ROLES.SORTED }, 1, `Single element at ${low} is sorted.`);
    }
  }

  quickSortRec(0, arr.length - 1);
  rec.finish(4, 'Quick Sort complete.');
}
