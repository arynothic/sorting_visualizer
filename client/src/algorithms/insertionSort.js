import { HIGHLIGHT_ROLES } from './recorder.js';

// Insertion Sort — animated step generator.
//
// Builds the sorted array one element at a time. It takes the next "key"
// element and shifts every larger element one position to the right until
// the key finds its place, then inserts it there.
//
// Pseudocode line numbers (kept in sync with info.js):
//   0  function insertionSort(arr):
//   1    for i from 1 to n-1:
//   2      key = arr[i]
//   3      j = i - 1
//   4      while j >= 0 and arr[j] > key:
//   5        arr[j+1] = arr[j]
//   6        j = j - 1
//   7      arr[j+1] = key
//   8    return arr
export default function insertionSort(rec) {
  const arr = rec.arr;
  const n = arr.length;

  rec.snapshot({}, 0, 'Start Insertion Sort.');
  // The first element is trivially "sorted".
  rec.markSorted(0);

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    rec.snapshot({}, 1, `Outer loop: i = ${i}.`);
    rec.snapshot({ [i]: HIGHLIGHT_ROLES.PIVOT }, 2, `key = arr[${i}] = ${key}.`);
    rec.snapshot({ [i]: HIGHLIGHT_ROLES.PIVOT }, 3, `j = ${i - 1}.`);

    let j = i - 1;

    // Walk left, shifting larger elements one slot to the right.
    while (j >= 0 && arr[j] > key) {
      rec.compare();
      rec.snapshot(
        { [j]: HIGHLIGHT_ROLES.COMPARING, [j + 1]: HIGHLIGHT_ROLES.COMPARING },
        4,
        `arr[${j}] = ${arr[j]} > key = ${key}, shift it right.`,
      );
      rec.snapshot(
        { [j]: HIGHLIGHT_ROLES.SWAPPING, [j + 1]: HIGHLIGHT_ROLES.SWAPPING },
        5,
        `arr[${j + 1}] = arr[${j}] (= ${arr[j]}).`,
      );
      arr[j + 1] = arr[j];
      rec.swap();
      rec.snapshot({}, 6, `j = ${j - 1}.`);
      j -= 1;
    }

    if (j >= 0) {
      rec.compare();
      rec.snapshot(
        { [j]: HIGHLIGHT_ROLES.COMPARING, [j + 1]: HIGHLIGHT_ROLES.COMPARING },
        4,
        `arr[${j}] = ${arr[j]} <= key = ${key}, stop shifting.`,
      );
    }

    // Insert the key into its hole.
    arr[j + 1] = key;
    rec.snapshot({ [j + 1]: HIGHLIGHT_ROLES.SWAPPING }, 7, `Insert key = ${key} at index ${j + 1}.`);
    rec.markSorted(i);
  }

  rec.finish(8, 'Insertion Sort complete.');
}
