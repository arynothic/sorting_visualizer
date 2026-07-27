import { HIGHLIGHT_ROLES } from './recorder.js';

// Shell Sort — animated step generator (gap = n/2, n/4, ... 1).
//
// A generalisation of insertion sort that allows exchange of far-apart
// elements. For each gap it runs a gapped insertion sort; once the gap
// reaches 1 a final plain insertion sort finishes the job.
export default function shellSort(rec) {
  const arr = rec.arr;
  const n = arr.length;

  rec.snapshot({}, -1, `Shell Sort: starting with large gaps.`);

  for (let gap = Math.floor(n / 2); gap > 0; gap = Math.floor(gap / 2)) {
    rec.snapshot(
      {},
      -1,
      `Using gap = ${gap}: gapped insertion sort over ${gap} interleaved sequences.`,
    );

    for (let i = gap; i < n; i++) {
      const temp = arr[i];
      rec.snapshot(
        { [i]: HIGHLIGHT_ROLES.PIVOT },
        -1,
        `Select element ${temp} at index ${i} for gapped insertion.`,
      );

      let j = i;
      while (j >= gap && arr[j - gap] > temp) {
        rec.compare();
        rec.snapshot(
          { [j - gap]: HIGHLIGHT_ROLES.COMPARE, [j]: HIGHLIGHT_ROLES.PIVOT },
          -1,
          `Comparing ${arr[j - gap]} (gap away) with ${temp}: shifting right.`,
        );
        arr[j] = arr[j - gap];
        rec.swap();
        rec.snapshot(
          { [j - gap]: HIGHLIGHT_ROLES.SWAP, [j]: HIGHLIGHT_ROLES.SWAP },
          -1,
          `Shifted ${arr[j]} across gap ${gap}.`,
        );
        j -= gap;
      }

      if (j >= gap) {
        rec.compare();
        rec.snapshot(
          { [j - gap]: HIGHLIGHT_ROLES.COMPARE, [j]: HIGHLIGHT_ROLES.PIVOT },
          -1,
          `Comparing ${arr[j - gap]} with ${temp}: ${arr[j - gap]} <= ${temp}, stop.`,
        );
      }

      arr[j] = temp;
      rec.snapshot(
        { [j]: HIGHLIGHT_ROLES.SWAP },
        -1,
        `Placed ${temp} at index ${j}.`,
      );
    }
  }

  rec.finish('Shell Sort complete.');
}
