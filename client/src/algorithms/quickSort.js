import { HIGHLIGHT_ROLES } from './recorder.js';

// Quick Sort — animated step generator (Lomuto partition, last element pivot).
//
// Picks a pivot, partitions the array so that smaller elements come before it
// and larger elements after it, then recurses into each side. Once a pivot is
// placed by the partition step it is in its final sorted position.
//
// Visual context: partition steps carry meta.range = [low, high] so bars
// outside the active partition are dimmed, and a 'wall' marker tracks index
// i — the boundary of the "<= pivot" region.
export default function quickSort(rec) {
  const arr = rec.arr;

  rec.snapshot({}, -1, `Quick Sort: partitioning around pivots.`);

  function partition(low, high) {
    const pivot = arr[high];
    // Wall marker only makes sense once i points inside the partition.
    const ctx = (i) => ({
      range: [low, high],
      markers: i >= low ? { [i]: 'wall' } : {},
    });

    rec.snapshot(
      { [high]: HIGHLIGHT_ROLES.PIVOT },
      -1,
      `Partition selected: pivot = ${pivot} at index ${high}.`,
      ctx(low - 1),
    );
    let i = low - 1;

    for (let j = low; j < high; j += 1) {
      rec.compare();
      rec.snapshot(
        { [j]: HIGHLIGHT_ROLES.COMPARE, [high]: HIGHLIGHT_ROLES.PIVOT },
        -1,
        `Comparing element ${arr[j]} with pivot ${pivot}.`,
        ctx(i),
      );

      if (arr[j] <= pivot) {
        i += 1;
        if (i !== j) {
          rec.swap();
          rec.snapshot(
            { [i]: HIGHLIGHT_ROLES.SWAP, [j]: HIGHLIGHT_ROLES.SWAP, [high]: HIGHLIGHT_ROLES.PIVOT },
            -1,
            `Swapping ${arr[i]} and ${arr[j]} (both <= pivot).`,
            ctx(i),
          );
          [arr[i], arr[j]] = [arr[j], arr[i]];
          rec.snapshot(
            { [i]: HIGHLIGHT_ROLES.SWAP, [j]: HIGHLIGHT_ROLES.SWAP, [high]: HIGHLIGHT_ROLES.PIVOT },
            -1,
            `Swapped ${arr[i]} and ${arr[j]}.`,
            ctx(i),
          );
        }
      }
    }

    rec.swap();
    rec.snapshot(
      { [i + 1]: HIGHLIGHT_ROLES.SWAP, [high]: HIGHLIGHT_ROLES.PIVOT },
      -1,
      `Placing pivot ${pivot} at its sorted index ${i + 1}.`,
      ctx(i),
    );
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    const pivotIndex = i + 1;
    rec.markSorted(pivotIndex);
    // No range on this step — reveal the whole array with the new sorted bar.
    rec.snapshot(
      { [pivotIndex]: HIGHLIGHT_ROLES.SORTED },
      -1,
      `Pivot ${pivot} is now in its final position.`,
    );
    return pivotIndex;
  }

  function quickSortRec(low, high) {
    if (low < high) {
      const p = partition(low, high);
      quickSortRec(low, p - 1);
      quickSortRec(p + 1, high);
    } else if (low === high) {
      rec.markSorted(low);
      rec.snapshot({ [low]: HIGHLIGHT_ROLES.SORTED }, -1, `Single element ${arr[low]} is already sorted.`);
    }
  }

  quickSortRec(0, arr.length - 1);
  rec.finish('Quick Sort complete.');
}
