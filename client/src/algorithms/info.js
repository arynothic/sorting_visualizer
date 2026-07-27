// Educational metadata for every supported algorithm.
//
// This is the single source of truth for the "Educational Section" of the UI
// (description, how it works, advantages, disadvantages, complexities,
// stability, applications) and for the pseudocode panel with line
// highlighting. The pseudocode line numbers here MUST stay in sync with the
// `rec.snapshot(..., lineNumber, ...)` calls inside each algorithm file.

export const ALGORITHM_INFO = {
  bubble: {
    key: 'bubble',
    name: 'Bubble Sort',
    tagline: 'Adjacent swaps bubble the largest value to the end each pass.',
    pseudocode: [
      'function bubbleSort(arr):',
      '  n = length(arr)',
      '  for i from 0 to n-2:',
      '    for j from 0 to n-i-2:',
      '      if arr[j] > arr[j+1]:',
      '        swap(arr[j], arr[j+1])',
      '  return arr',
    ],
    description:
      'Bubble Sort is the simplest comparison-based sorting algorithm. It repeatedly walks through the list, compares each pair of adjacent items and swaps them if they are in the wrong order. With each pass the next-largest element "bubbles up" to its correct position at the end, shrinking the unsorted region from the right.',
    howItWorks:
      'Starting from the left, compare arr[j] with arr[j+1]. If the left is larger, swap them. Move one step right and repeat until the end of the unsorted region. That completes one pass and places the largest remaining element at the boundary. Repeat passes, each time ignoring the already-sorted tail. An optimisation tracks whether any swap happened: if a pass makes no swaps, the array is already sorted and the algorithm stops early.',
    advantages: [
      'Very simple to understand and implement.',
      'Stable — equal elements keep their relative order.',
      'In-place — requires O(1) extra memory.',
      'Can detect an already-sorted array in one pass (best case O(n)).',
    ],
    disadvantages: [
      'Impractically slow for large datasets (O(n²) average/worst).',
      'Performs many swaps compared to insertion / selection sorts.',
    ],
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: true,
    applications: [
      'Teaching sorting fundamentals and swap mechanics.',
      'Detecting whether a small, nearly-sorted list is already ordered.',
      'Simple cases where code clarity matters more than performance.',
    ],
  },

  insertion: {
    key: 'insertion',
    name: 'Insertion Sort',
    tagline: 'Builds the sorted region one element at a time by inserting keys.',
    pseudocode: [
      'function insertionSort(arr):',
      '  for i from 1 to n-1:',
      '    key = arr[i]',
      '    j = i - 1',
      '    while j >= 0 and arr[j] > key:',
      '      arr[j+1] = arr[j]',
      '      j = j - 1',
      '    arr[j+1] = key',
      '  return arr',
    ],
    description:
      'Insertion Sort builds the final sorted array one item at a time. It takes each element (the "key") and inserts it into its correct place within the already-sorted portion to its left by shifting larger elements one position to the right.',
    howItWorks:
      'Treat the first element as sorted. For every subsequent element, store it as `key` and scan leftwards. While the scanned element is greater than the key, copy it one slot to the right (creating a gap). When the scan stops, drop the key into the gap. This grows the sorted region by one on every iteration.',
    advantages: [
      'Excellent on small or nearly-sorted data (best case O(n)).',
      'Stable and in-place — O(1) extra memory.',
      'Online — can sort a list as elements arrive.',
      'More efficient than bubble/selection sort in practice.',
    ],
    disadvantages: [
      'Still quadratic on average and worst cases — unsuitable for large random data.',
      'Many shifts when elements are far from their final position.',
    ],
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: true,
    applications: [
      'Sorting small sub-arrays inside hybrid algorithms (e.g. TimSort, introsort).',
      'Maintaining a sorted list as new items are streamed in.',
      'Nearly-sorted datasets where it approaches linear time.',
    ],
  },

  merge: {
    key: 'merge',
    name: 'Merge Sort',
    tagline: 'Divide-and-conquer: split, sort halves, merge them back.',
    pseudocode: [
      'function mergeSort(arr, l, r):',
      '  if l < r:',
      '    m = floor((l + r) / 2)',
      '    mergeSort(arr, l, m)',
      '    mergeSort(arr, m+1, r)',
      '    merge(arr, l, m, r)',
      '',
      'function merge(arr, l, m, r):',
      '  copy arr[l..m] to L, arr[m+1..r] to R',
      '  i = 0; j = 0; k = l',
      '  while i < len(L) and j < len(R):',
      '    if L[i] <= R[j]:',
      '      arr[k] = L[i]; i++',
      '    else:',
      '      arr[k] = R[j]; j++',
      '    k++',
      '  copy any remaining elements',
    ],
    description:
      'Merge Sort is a divide-and-conquer algorithm. It recursively splits the array into halves until each sub-array has a single element, then merges those sub-arrays back together in sorted order to produce the final sorted array.',
    howItWorks:
      'Split the range in half and recursively sort each half. To merge two sorted halves, walk both with two pointers; at each step take the smaller front element and write it back into the original array, advancing that pointer. Once one half is exhausted, copy whatever remains from the other half. Merging is linear, and the recursion tree has log(n) levels, giving O(n log n).',
    advantages: [
      'Guaranteed O(n log n) in all cases — predictable performance.',
      'Stable sort — equal elements keep their order.',
      'Ideal for linked lists and external (on-disk) sorting.',
      'Parallelises naturally across the independent halves.',
    ],
    disadvantages: [
      'Requires O(n) extra memory for the temporary halves.',
      'Slightly more complex to implement than the simple quadratic sorts.',
      'Slower in practice than quicksort for in-memory arrays due to copies.',
    ],
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(n)',
    stable: true,
    applications: [
      'External sorting of data larger than memory.',
      'Sorting linked lists with O(1) extra space.',
      'Stable sorting in standard libraries (e.g. Python, Java objects).',
      'Counting inversions in an array.',
    ],
  },

  quick: {
    key: 'quick',
    name: 'Quick Sort',
    tagline: 'Partition around a pivot, then recurse on each side.',
    pseudocode: [
      'function quickSort(arr, low, high):',
      '  if low < high:',
      '    p = partition(arr, low, high)',
      '    quickSort(arr, low, p-1)',
      '    quickSort(arr, p+1, high)',
      '',
      'function partition(arr, low, high):',
      '  pivot = arr[high]',
      '  i = low - 1',
      '  for j from low to high-1:',
      '    if arr[j] <= pivot:',
      '      i++',
      '      swap(arr[i], arr[j])',
      '  swap(arr[i+1], arr[high])',
      '  return i+1',
    ],
    description:
      'Quick Sort is a divide-and-conquer algorithm. It selects a pivot element and partitions the array so that all elements smaller than the pivot come before it and all larger elements come after it. The pivot is then in its final position, and the algorithm recurses on the two partitions.',
    howItWorks:
      'This implementation uses the Lomuto scheme with the last element as pivot. A "wall" pointer `i` marks the end of the smaller-than-pivot region. Scan with `j` from low to high-1; whenever arr[j] <= pivot, advance `i` and swap arr[i] with arr[j] (growing the small region by one). Finally, swap the pivot into position i+1. The pivot is now placed correctly; recurse on the left and right sub-ranges.',
    advantages: [
      'Typically the fastest general-purpose in-memory sort.',
      'In-place — O(log n) stack space on average.',
      'Excellent cache locality during partitioning.',
    ],
    disadvantages: [
      'Unstable — equal elements may be reordered.',
      'Worst case O(n²) on already-sorted / bad-pivot data (mitigated with random or median-of-three pivots).',
      'Recursion depth can be large on pathological inputs.',
    ],
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
    spaceComplexity: 'O(log n)',
    stable: false,
    applications: [
      'Default in-memory sort in many C / C++ standard libraries (introsort).',
      'Sorting large arrays where average speed matters most.',
      'Order statistics (e.g. quickselect for the k-th smallest element).',
    ],
  },
};

// Ordered list of keys for selectors / iteration.
export const ALGORITHM_KEYS = ['bubble', 'insertion', 'merge', 'quick'];

export function getAlgorithmInfo(key) {
  return ALGORITHM_INFO[key] || null;
}
