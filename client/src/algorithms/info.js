// Educational metadata + C++ source for every supported algorithm.
//
// Single source of truth for the AlgorithmInfo panel (description, how it
// works, advantages, disadvantages, complexities, stability) and the
// CppViewer (the `cppSource` string).

export const ALGORITHM_INFO = {
  bubble: {
    key: 'bubble',
    name: 'Bubble Sort',
    tagline: 'Adjacent swaps bubble the largest value to the end each pass.',
    description:
      'Bubble Sort repeatedly walks through the list, compares adjacent pairs and swaps them if they are in the wrong order. Each pass "bubbles" the next-largest element to its final position at the end.',
    howItWorks:
      'Compare arr[j] with arr[j+1]; if the left is larger, swap. Move right and repeat to the end of the unsorted region — that places the largest remaining element at the boundary. Repeat, ignoring the sorted tail. If a full pass makes no swaps, the array is already sorted and we stop early.',
    advantages: [
      'Very simple to understand and implement.',
      'Stable — equal elements keep their relative order.',
      'In-place — O(1) extra memory.',
      'Detects an already-sorted array in one pass (best case O(n)).',
    ],
    disadvantages: [
      'Impractically slow for large datasets (O(n²) average/worst).',
      'Performs many swaps compared to insertion / selection sorts.',
    ],
    timeComplexity: { best: 'O(n)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: true,
    cppSource: `// Bubble Sort — C++
void bubbleSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        bool swapped = false;
        for (int j = 0; j < n - 1 - i; j++) {
            if (arr[j] > arr[j + 1]) {
                std::swap(arr[j], arr[j + 1]);
                swapped = true;
            }
        }
        // Optimisation: stop if no swaps occurred this pass.
        if (!swapped) break;
    }
}`,
  },

  selection: {
    key: 'selection',
    name: 'Selection Sort',
    tagline: 'Repeatedly selects the minimum and swaps it to the front.',
    description:
      'Selection Sort divides the array into a sorted prefix and an unsorted suffix. It scans the suffix to find the minimum, then swaps it with the first unsorted element, growing the sorted region by one.',
    howItWorks:
      'For each position i from the left, find the index of the minimum in arr[i..n-1]. Swap arr[i] with that minimum. Now arr[i] is in its final position. Move to i+1 and repeat.',
    advantages: [
      'Simple and easy to implement.',
      'In-place — O(1) extra memory.',
      'Performs at most n-1 swaps — useful when writes are expensive.',
    ],
    disadvantages: [
      'Always O(n²) comparisons, even on sorted data (no best-case speedup).',
      'Not stable in its typical swap-based form.',
    ],
    timeComplexity: { best: 'O(n²)', average: 'O(n²)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: false,
    cppSource: `// Selection Sort — C++
void selectionSort(int arr[], int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIdx = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIdx]) {
                minIdx = j;
            }
        }
        if (minIdx != i) {
            std::swap(arr[i], arr[minIdx]);
        }
    }
}`,
  },

  insertion: {
    key: 'insertion',
    name: 'Insertion Sort',
    tagline: 'Builds the sorted region one element at a time by inserting keys.',
    description:
      'Insertion Sort builds the final sorted array one item at a time. It takes each element (the "key") and inserts it into its correct place within the already-sorted portion to its left by shifting larger elements right.',
    howItWorks:
      'Treat the first element as sorted. For every subsequent element, store it as `key` and scan leftwards. While the scanned element is greater than the key, copy it one slot to the right. When the scan stops, drop the key into the gap.',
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
    cppSource: `// Insertion Sort — C++
void insertionSort(int arr[], int n) {
    for (int i = 1; i < n; i++) {
        int key = arr[i];
        int j = i - 1;
        while (j >= 0 && arr[j] > key) {
            arr[j + 1] = arr[j];   // shift right
            j--;
        }
        arr[j + 1] = key;
    }
}`,
  },

  merge: {
    key: 'merge',
    name: 'Merge Sort',
    tagline: 'Divide-and-conquer: split, sort halves, merge them back.',
    description:
      'Merge Sort is a divide-and-conquer algorithm. It recursively splits the array into halves until each sub-array has a single element, then merges those sub-arrays back together in sorted order.',
    howItWorks:
      'Split the range in half and recursively sort each half. To merge two sorted halves, walk both with two pointers; at each step take the smaller front element and write it back into the original array, advancing that pointer. Once one half is exhausted, copy the remainder of the other.',
    advantages: [
      'Guaranteed O(n log n) in all cases — predictable performance.',
      'Stable sort — equal elements keep their order.',
      'Ideal for linked lists and external (on-disk) sorting.',
    ],
    disadvantages: [
      'Requires O(n) extra memory for the temporary halves.',
      'Slower in practice than quicksort for in-memory arrays due to copies.',
    ],
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(n)',
    stable: true,
    cppSource: `// Merge Sort — C++
void merge(int arr[], int l, int m, int r) {
    int n1 = m - l + 1;
    int n2 = r - m;
    int* L = new int[n1];
    int* R = new int[n2];
    for (int i = 0; i < n1; i++) L[i] = arr[l + i];
    for (int j = 0; j < n2; j++) R[j] = arr[m + 1 + j];

    int i = 0, j = 0, k = l;
    while (i < n1 && j < n2) {
        arr[k++] = (L[i] <= R[j]) ? L[i++] : R[j++];
    }
    while (i < n1) arr[k++] = L[i++];
    while (j < n2) arr[k++] = R[j++];

    delete[] L;
    delete[] R;
}

void mergeSort(int arr[], int l, int r) {
    if (l < r) {
        int m = l + (r - l) / 2;
        mergeSort(arr, l, m);
        mergeSort(arr, m + 1, r);
        merge(arr, l, m, r);
    }
}`,
  },

  quick: {
    key: 'quick',
    name: 'Quick Sort',
    tagline: 'Partition around a pivot, then recurse on each side.',
    description:
      'Quick Sort selects a pivot element and partitions the array so smaller elements come before it and larger ones after. The pivot lands in its final position, then the algorithm recurses on the two partitions.',
    howItWorks:
      'This implementation uses the Lomuto scheme with the last element as pivot. A "wall" pointer i marks the end of the smaller-than-pivot region. Scan with j from low to high-1; whenever arr[j] <= pivot, advance i and swap arr[i] with arr[j]. Finally swap the pivot into position i+1 — its sorted spot — and recurse on each side.',
    advantages: [
      'Typically the fastest general-purpose in-memory sort.',
      'In-place — O(log n) stack space on average.',
      'Excellent cache locality during partitioning.',
    ],
    disadvantages: [
      'Unstable — equal elements may be reordered.',
      'Worst case O(n²) on already-sorted / bad-pivot data.',
      'Recursion depth can be large on pathological inputs.',
    ],
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n²)' },
    spaceComplexity: 'O(log n)',
    stable: false,
    cppSource: `// Quick Sort — C++ (Lomuto partition)
int partition(int arr[], int low, int high) {
    int pivot = arr[high];
    int i = low - 1;
    for (int j = low; j < high; j++) {
        if (arr[j] <= pivot) {
            i++;
            std::swap(arr[i], arr[j]);
        }
    }
    std::swap(arr[i + 1], arr[high]);
    return i + 1;
}

void quickSort(int arr[], int low, int high) {
    if (low < high) {
        int p = partition(arr, low, high);
        quickSort(arr, low, p - 1);
        quickSort(arr, p + 1, high);
    }
}`,
  },

  heap: {
    key: 'heap',
    name: 'Heap Sort',
    tagline: 'Build a max-heap, then repeatedly extract the maximum.',
    description:
      'Heap Sort turns the array into a binary max-heap, then repeatedly swaps the root (the maximum) to the end and re-heapifies the reduced heap. The sorted region grows from the right.',
    howItWorks:
      'First build a max-heap bottom-up by sifting each internal node down. Then repeatedly swap arr[0] with arr[end], shrink the heap by one (the tail element is now sorted), and sift the new root down to restore the heap property.',
    advantages: [
      'Guaranteed O(n log n) worst case — no pathological input.',
      'In-place — O(1) extra memory.',
      'No quadratic worst case unlike quicksort.',
    ],
    disadvantages: [
      'Not stable.',
      'Poor cache locality (jumps across the array during sift-down).',
      'Slower in practice than quicksort on average due to constant factors.',
    ],
    timeComplexity: { best: 'O(n log n)', average: 'O(n log n)', worst: 'O(n log n)' },
    spaceComplexity: 'O(1)',
    stable: false,
    cppSource: `// Heap Sort — C++
void siftDown(int arr[], int i, int n) {
    while (true) {
        int largest = i;
        int l = 2 * i + 1;
        int r = 2 * i + 2;
        if (l < n && arr[l] > arr[largest]) largest = l;
        if (r < n && arr[r] > arr[largest]) largest = r;
        if (largest == i) break;
        std::swap(arr[i], arr[largest]);
        i = largest;
    }
}

void heapSort(int arr[], int n) {
    // Build max-heap.
    for (int i = n / 2 - 1; i >= 0; i--) siftDown(arr, i, n);
    // Extract the max to the end, shrink, re-heapify.
    for (int end = n - 1; end > 0; end--) {
        std::swap(arr[0], arr[end]);
        siftDown(arr, 0, end);
    }
}`,
  },

  shell: {
    key: 'shell',
    name: 'Shell Sort',
    tagline: 'Gapped insertion sort with shrinking gap.',
    description:
      'Shell Sort is a generalisation of insertion sort that exchanges elements far apart. It starts with a large gap and reduces it, running a gapped insertion sort at each step; a final gap-1 pass finishes the job.',
    howItWorks:
      'For each gap (starting at n/2 and halving each pass), perform an insertion sort on the interleaved subsequences spaced `gap` apart. Early passes move elements long distances cheaply; by the time the gap is 1 the array is nearly sorted, so insertion sort runs near-linear.',
    advantages: [
      'Much faster than plain insertion sort on large arrays.',
      'In-place — O(1) extra memory.',
      'Simple to code; no recursion.',
    ],
    disadvantages: [
      'Worst-case complexity depends on the gap sequence (can be ~O(n²) for simple halving).',
      'Not stable.',
      'Harder to analyse precisely than the other sorts.',
    ],
    timeComplexity: { best: 'O(n log n)', average: 'O(n^1.25)', worst: 'O(n²)' },
    spaceComplexity: 'O(1)',
    stable: false,
    cppSource: `// Shell Sort — C++ (gap = n/2, n/4, ... 1)
void shellSort(int arr[], int n) {
    for (int gap = n / 2; gap > 0; gap /= 2) {
        for (int i = gap; i < n; i++) {
            int temp = arr[i];
            int j = i;
            while (j >= gap && arr[j - gap] > temp) {
                arr[j] = arr[j - gap];
                j -= gap;
            }
            arr[j] = temp;
        }
    }
}`,
  },

  radix: {
    key: 'radix',
    name: 'Radix Sort',
    tagline: 'Non-comparison sort by digits (LSD).',
    description:
      'Radix Sort is a non-comparison sort. It distributes elements into buckets by each digit, starting from the least significant. After processing every digit the array is sorted. Works on non-negative integers.',
    howItWorks:
      'Find the maximum value to know the number of digits. For each digit place (ones, tens, hundreds…), distribute elements into 10 buckets keyed by that digit, then collect them back in order. Each pass is a stable counting sort on one digit.',
    advantages: [
      'Linear-ish time O(d·(n+k)) where d = digits, k = base — beats O(n log n) for suitable inputs.',
      'Stable.',
      'Excellent when keys are fixed-width integers.',
    ],
    disadvantages: [
      'Only works directly on integers (or data with a digit representation).',
      'Requires O(n + k) extra memory for buckets.',
      'Not in-place; constant factors can be high.',
    ],
    timeComplexity: { best: 'O(n·d)', average: 'O(n·d)', worst: 'O(n·d)' },
    spaceComplexity: 'O(n + k)',
    stable: true,
    cppSource: `// Radix Sort (LSD) — C++
// Counting sort on a single digit place (exp = 1, 10, 100, ...).
void countSort(int arr[], int n, int exp) {
    int* output = new int[n];
    int count[10] = {0};

    for (int i = 0; i < n; i++) {
        int digit = (arr[i] / exp) % 10;
        count[digit]++;
    }
    for (int i = 1; i < 10; i++) count[i] += count[i - 1];
    for (int i = n - 1; i >= 0; i--) {           // stable: iterate backwards
        int digit = (arr[i] / exp) % 10;
        output[--count[digit]] = arr[i];
    }
    for (int i = 0; i < n; i++) arr[i] = output[i];

    delete[] output;
}

void radixSort(int arr[], int n) {
    int maxVal = *std::max_element(arr, arr + n);
    for (int exp = 1; maxVal / exp > 0; exp *= 10) {
        countSort(arr, n, exp);
    }
}`,
  },
};

// Ordered list of keys for selectors / iteration.
export const ALGORITHM_KEYS = [
  'bubble',
  'selection',
  'insertion',
  'merge',
  'quick',
  'heap',
  'shell',
  'radix',
];

export function getAlgorithmInfo(key) {
  return ALGORITHM_INFO[key] || null;
}
