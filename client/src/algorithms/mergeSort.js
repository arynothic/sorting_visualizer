import { HIGHLIGHT_ROLES } from './recorder.js';

// Merge Sort — animated step generator (recursive, top-down).
//
// Recursively splits the array in half, sorts each half, then merges the two
// sorted halves back together. The merge step is where values actually move.
// Uses compare (blue) for active write position and sorted (green) once a
// range finishes — staying minimal per the redesign (no cyan merge role).
//
// Visual context: every split/merge step carries meta.range = [l, r] so bars
// outside the active subarray are dimmed, and a 'split' marker on index m
// draws the hairline separating the left and right halves.
export default function mergeSort(rec) {
  const arr = rec.arr;
  const n = arr.length;

  rec.snapshot({}, -1, `Merge Sort: dividing and merging ${n} elements.`);

  function merge(l, m, r) {
    const left = arr.slice(l, m + 1);
    const right = arr.slice(m + 1, r + 1);
    const ctx = { range: [l, r], markers: { [m]: 'split' } };

    rec.snapshot(
      { [l]: HIGHLIGHT_ROLES.COMPARE, [r]: HIGHLIGHT_ROLES.COMPARE },
      -1,
      `Merging left and right halves over [${l}..${r}].`,
      ctx,
    );

    let i = 0;
    let j = 0;
    let k = l;

    while (i < left.length && j < right.length) {
      rec.compare();
      rec.snapshot(
        { [k]: HIGHLIGHT_ROLES.COMPARE },
        -1,
        `Comparing left ${left[i]} and right ${right[j]}.`,
        ctx,
      );

      if (left[i] <= right[j]) {
        arr[k] = left[i];
        rec.snapshot({ [k]: HIGHLIGHT_ROLES.SWAP }, -1, `Placing ${left[i]} from the left half.`, ctx);
        i += 1;
      } else {
        arr[k] = right[j];
        rec.swap();
        rec.snapshot({ [k]: HIGHLIGHT_ROLES.SWAP }, -1, `Placing ${right[j]} from the right half.`, ctx);
        j += 1;
      }
      k += 1;
    }

    while (i < left.length) {
      arr[k] = left[i];
      rec.snapshot({ [k]: HIGHLIGHT_ROLES.SWAP }, -1, `Copying remaining ${left[i]} from the left half.`, ctx);
      i += 1;
      k += 1;
    }
    while (j < right.length) {
      arr[k] = right[j];
      rec.snapshot({ [k]: HIGHLIGHT_ROLES.SWAP }, -1, `Copying remaining ${right[j]} from the right half.`, ctx);
      j += 1;
      k += 1;
    }
  }

  function mergeSortRec(l, r) {
    if (l < r) {
      const m = Math.floor((l + r) / 2);
      rec.snapshot(
        { [l]: HIGHLIGHT_ROLES.COMPARE, [m]: HIGHLIGHT_ROLES.COMPARE, [r]: HIGHLIGHT_ROLES.COMPARE },
        -1,
        `Splitting [${l}..${r}] at midpoint ${m}.`,
        { range: [l, r], markers: { [m]: 'split' } },
      );
      mergeSortRec(l, m);
      mergeSortRec(m + 1, r);
      merge(l, m, r);
    }
  }

  mergeSortRec(0, n - 1);
  rec.finish('Merge Sort complete.');
}
