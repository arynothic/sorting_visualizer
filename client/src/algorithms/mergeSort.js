import { HIGHLIGHT_ROLES } from './recorder.js';

// Merge Sort — animated step generator (recursive, top-down).
//
// Recursively splits the array in half, sorts each half, then merges the two
// sorted halves back together. The merge step is where values actually move.
//
// Pseudocode line numbers (kept in sync with info.js):
//   0  function mergeSort(arr, l, r):
//   1    if l < r:
//   2      m = floor((l + r) / 2)
//   3      mergeSort(arr, l, m)
//   4      mergeSort(arr, m+1, r)
//   5      merge(arr, l, m, r)
//   6
//   7  function merge(arr, l, m, r):
//   8    copy arr[l..m] to L, arr[m+1..r] to R
//   9    i = 0; j = 0; k = l
//   10   while i < len(L) and j < len(R):
//   11     if L[i] <= R[j]:
//   12       arr[k] = L[i]; i++
//   13     else:
//   14       arr[k] = R[j]; j++
//   15     k++
//   16   copy any remaining elements
export default function mergeSort(rec) {
  const arr = rec.arr;
  const n = arr.length;

  rec.snapshot({}, 0, 'Start Merge Sort.');

  function merge(l, m, r) {
    const left = arr.slice(l, m + 1);
    const right = arr.slice(m + 1, r + 1);

    rec.snapshot({ [l]: HIGHLIGHT_ROLES.MERGE, [r]: HIGHLIGHT_ROLES.MERGE }, 7, `Merge range [${l}..${r}].`);
    rec.snapshot({}, 8, `Copy left half (${left.length} el) and right half (${right.length} el).`);
    rec.snapshot({}, 9, `i = 0, j = 0, k = ${l}.`);

    let i = 0;
    let j = 0;
    let k = l;

    while (i < left.length && j < right.length) {
      rec.compare();
      rec.snapshot(
        { [k]: HIGHLIGHT_ROLES.COMPARING },
        10,
        `Compare L[${i}] = ${left[i]} and R[${j}] = ${right[j]}.`,
      );

      if (left[i] <= right[j]) {
        rec.snapshot({ [k]: HIGHLIGHT_ROLES.MERGE }, 11, `L[${i}] = ${left[i]} <= R[${j}] = ${right[j]}.`);
        rec.snapshot({ [k]: HIGHLIGHT_ROLES.MERGE }, 12, `arr[${k}] = ${left[i]}; i++.`);
        arr[k] = left[i];
        i += 1;
      } else {
        rec.snapshot({ [k]: HIGHLIGHT_ROLES.MERGE }, 13, `L[${i}] = ${left[i]} > R[${j}] = ${right[j]}.`);
        rec.snapshot({ [k]: HIGHLIGHT_ROLES.MERGE }, 14, `arr[${k}] = ${right[j]}; j++.`);
        arr[k] = right[j];
        rec.swap();
        j += 1;
      }
      rec.snapshot({ [k]: HIGHLIGHT_ROLES.MERGE }, 15, `k = ${k + 1}.`);
      k += 1;
    }

    // Copy any remaining elements (only one of these loops runs).
    while (i < left.length) {
      arr[k] = left[i];
      rec.snapshot({ [k]: HIGHLIGHT_ROLES.MERGE }, 16, `Copy remaining L[${i}] = ${left[i]} → arr[${k}].`);
      i += 1;
      k += 1;
    }
    while (j < right.length) {
      arr[k] = right[j];
      rec.snapshot({ [k]: HIGHLIGHT_ROLES.MERGE }, 16, `Copy remaining R[${j}] = ${right[j]} → arr[${k}].`);
      j += 1;
      k += 1;
    }
  }

  function mergeSortRec(l, r) {
    if (l < r) {
      const m = Math.floor((l + r) / 2);
      rec.snapshot({}, 1, `Range [${l}..${r}]: l < r.`);
      rec.snapshot({}, 2, `m = floor((${l} + ${r}) / 2) = ${m}.`);
      rec.snapshot({}, 3, `Recurse left: mergeSort(${l}, ${m}).`);
      mergeSortRec(l, m);
      rec.snapshot({}, 4, `Recurse right: mergeSort(${m + 1}, ${r}).`);
      mergeSortRec(m + 1, r);
      rec.snapshot({}, 5, `merge(${l}, ${m}, ${r}).`);
      merge(l, m, r);
    }
  }

  mergeSortRec(0, n - 1);
  rec.finish(5, 'Merge Sort complete.');
}
