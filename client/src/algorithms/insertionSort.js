import { HIGHLIGHT_ROLES } from './recorder.js';

// Insertion Sort — animated step generator.
//
// Builds the sorted array one element at a time. It takes the next "key"
// element and shifts every larger element one position to the right until
// the key finds its place, then inserts it there.
export default function insertionSort(rec) {
  const arr = rec.arr;
  const n = arr.length;

  rec.snapshot({ [0]: HIGHLIGHT_ROLES.SORTED }, -1, `Insertion Sort: first element is sorted.`);

  for (let i = 1; i < n; i++) {
    const key = arr[i];
    rec.snapshot(
      { [i]: HIGHLIGHT_ROLES.PIVOT },
      -1,
      `Select key = ${key} at index ${i}.`,
    );

    let j = i - 1;

    while (j >= 0 && arr[j] > key) {
      rec.compare();
      rec.snapshot(
        { [j]: HIGHLIGHT_ROLES.COMPARE, [j + 1]: HIGHLIGHT_ROLES.SWAP },
        -1,
        `Comparing ${arr[j]} with key ${key}: ${arr[j]} > ${key}, shifting right.`,
      );
      arr[j + 1] = arr[j];
      rec.swap();
      rec.snapshot(
        { [j]: HIGHLIGHT_ROLES.SWAP, [j + 1]: HIGHLIGHT_ROLES.SWAP },
        -1,
        `Shifted ${arr[j + 1]} one position right.`,
      );
      j -= 1;
    }

    if (j >= 0) {
      rec.compare();
      rec.snapshot(
        { [j]: HIGHLIGHT_ROLES.COMPARE, [j + 1]: HIGHLIGHT_ROLES.PIVOT },
        -1,
        `Comparing ${arr[j]} with key ${key}: ${arr[j]} <= ${key}, stop shifting.`,
      );
    }

    arr[j + 1] = key;
    rec.markSorted(i);
    rec.snapshot(
      { [j + 1]: HIGHLIGHT_ROLES.SORTED },
      -1,
      `Inserted key ${key} at index ${j + 1}.`,
    );
  }

  rec.finish('Insertion Sort complete.');
}
