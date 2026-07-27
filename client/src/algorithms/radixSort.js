import { HIGHLIGHT_ROLES } from './recorder.js';

// Radix Sort (LSD) — animated step generator.
//
// Non-comparison sort: distributes elements into buckets by each digit
// (least-significant first), then collects them back. After processing every
// digit the array is sorted. The comparison counter stays 0 by design — the
// explanation narrates bucket/digit passes instead.
//
// Visual context: steps carry meta.buckets = { active, counts } so the UI
// shows the 10 digit buckets filling up during distribution and draining
// during collection.
export default function radixSort(rec) {
  const arr = rec.arr;
  const n = arr.length;

  const maxVal = arr.reduce((a, b) => Math.max(a, b), 0);
  const maxDigits = maxVal === 0 ? 1 : Math.floor(Math.log10(maxVal)) + 1;

  rec.snapshot(
    {},
    -1,
    `Radix Sort: largest value is ${maxVal} → processing ${maxDigits} digit(s).`,
  );

  for (let d = 0; d < maxDigits; d++) {
    const divisor = 10 ** d;
    const buckets = Array.from({ length: 10 }, () => []);
    const counts = new Array(10).fill(0);

    rec.snapshot(
      {},
      -1,
      `Digit place ${divisor}: distributing elements into 10 buckets.`,
      { buckets: { active: null, counts: counts.slice() } },
    );

    for (let i = 0; i < n; i++) {
      const digit = Math.floor(arr[i] / divisor) % 10;
      buckets[digit].push({ value: arr[i], origin: i });
      counts[digit] += 1;
      rec.snapshot(
        { [i]: HIGHLIGHT_ROLES.COMPARE },
        -1,
        `Element ${arr[i]} → bucket ${digit} (digit value ${digit}).`,
        { buckets: { active: digit, counts: counts.slice() } },
      );
    }

    // Collect buckets back into the array (counts drain live).
    let k = 0;
    for (let digit = 0; digit < 10; digit++) {
      for (const { value } of buckets[digit]) {
        arr[k] = value;
        counts[digit] -= 1;
        rec.swap();
        rec.snapshot(
          { [k]: HIGHLIGHT_ROLES.SWAP },
          -1,
          `Collecting ${value} from bucket ${digit} into index ${k}.`,
          { buckets: { active: digit, counts: counts.slice() } },
        );
        k += 1;
      }
    }

    // No buckets meta — strip hides between passes.
    rec.snapshot(
      {},
      -1,
      `Digit place ${divisor} complete. Array is now sorted up to that digit.`,
    );
  }

  rec.finish('Radix Sort complete.');
}
