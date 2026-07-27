import { HIGHLIGHT_ROLES } from './recorder.js';

// Heap Sort — animated step generator.
//
// Builds a max-heap from the array, then repeatedly extracts the maximum
// (the root) by swapping it to the end and sifting the new root down. After
// each extraction the tail of the array is sorted.
export default function heapSort(rec) {
  const arr = rec.arr;
  const n = arr.length;

  rec.snapshot({}, -1, `Heap Sort: building a max-heap.`);

  // Sift arr[i] down within the heap [0..size-1].
  function siftDown(i, size) {
    while (true) {
      let largest = i;
      const l = 2 * i + 1;
      const r = 2 * i + 2;

      if (l < size) {
        rec.compare();
        rec.snapshot(
          { [l]: HIGHLIGHT_ROLES.COMPARE, [largest]: HIGHLIGHT_ROLES.PIVOT },
          -1,
          `Comparing left child ${arr[l]} with node ${arr[largest]}.`,
        );
        if (arr[l] > arr[largest]) largest = l;
      }
      if (r < size) {
        rec.compare();
        rec.snapshot(
          { [r]: HIGHLIGHT_ROLES.COMPARE, [largest]: HIGHLIGHT_ROLES.PIVOT },
          -1,
          `Comparing right child ${arr[r]} with node ${arr[largest]}.`,
        );
        if (arr[r] > arr[largest]) largest = r;
      }

      if (largest === i) break;

      rec.swap();
      rec.snapshot(
        { [i]: HIGHLIGHT_ROLES.SWAP, [largest]: HIGHLIGHT_ROLES.SWAP },
        -1,
        `Swapping ${arr[i]} with child ${arr[largest]} to restore the heap.`,
      );
      [arr[i], arr[largest]] = [arr[largest], arr[i]];
      i = largest;
    }
  }

  // Build max-heap (bottom-up).
  for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
    siftDown(i, n);
  }
  rec.snapshot({}, -1, `Max-heap built. Extracting the maximum repeatedly.`);

  // Extract the max to the end, shrink the heap, sift down.
  for (let end = n - 1; end > 0; end--) {
    rec.swap();
    rec.snapshot(
      { [0]: HIGHLIGHT_ROLES.SWAP, [end]: HIGHLIGHT_ROLES.SWAP },
      -1,
      `Moving max ${arr[0]} to sorted position ${end}.`,
    );
    [arr[0], arr[end]] = [arr[end], arr[0]];
    rec.markSorted(end);
    rec.snapshot(
      { [end]: HIGHLIGHT_ROLES.SORTED },
      -1,
      `Element ${arr[end]} is now in its final position.`,
    );
    siftDown(0, end);
  }

  rec.markSorted(0);
  rec.finish('Heap Sort complete.');
}
