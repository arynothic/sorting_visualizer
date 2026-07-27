# Sortium — Sorting Algorithm Visualizer

**Sortium** is a premium, single-page **Sorting Algorithm Visualizer** built
with **React + Vite**. Watch 8 sorting algorithms run step-by-step with smooth,
adjustable animations, follow a live natural-language explanation of every
move, and study each algorithm's C++ implementation — all in a clean
Light/Dark UI inspired by Linear and Vercel.

> **No backend.** Pure client-side SPA — everything runs in the browser.

---

## ✨ Features

- **Eight animated algorithms** — Bubble, Selection, Insertion, Merge, Quick,
  Heap, Shell and Radix Sort — with step-by-step comparisons, swaps, pivots
  and digit-bucket passes.
- **Live explanation panel** — the algorithm narrates what it's doing in plain
  English ("Swapping because 15 > 12"), newest steps on top.
- **Full playback controls** — Start, Pause, Resume, Reset, plus a live
  progress bar and elapsed-time timer.
- **Adjustable visualization** — array-size slider (10–150) and
  animation-speed slider (1–100) that applies live while sorting.
- **Real-time statistics** — comparisons, swaps, execution time, array size,
  status and progress %.
- **Educational panels** — collapsible complexity/stability breakdown and the
  **C++ implementation** with a copy-to-clipboard button.
- **Completion wave** — a green sweep rolls left-to-right when sorting
  finishes, followed by a toast notification.
- **Sound effects** — soft Web Audio blips on swaps and a completion arpeggio.
  **Muted by default**; toggle in the Controls card.
- **Light & Dark themes** — animated sun/moon toggle, persists across reloads,
  respects your OS preference on first visit.
- **Polished UI** — shadcn/ui components, Framer Motion transitions, fully
  responsive and accessible.

---

## 🎨 Colour Scheme

| Colour  | Meaning          |
| ------- | ---------------- |
| Gray    | Default bar      |
| Blue    | Comparing        |
| Red     | Swapping         |
| Green   | Sorted           |
| Indigo  | Quick Sort pivot |

---

## 🧰 Tech Stack

- **React 18** (Vite)
- **Tailwind CSS** + CSS-variable design tokens
- **shadcn/ui** (Radix primitives, JS flavour)
- **Framer Motion**
- **Lucide** icons
- **Web Audio API** (no audio files)

---

## 📁 Folder Structure

```
sortium/
├── package.json            # root metadata
├── README.md
│
└── client/                 # React + Vite frontend (the whole app)
    ├── index.html
    ├── vite.config.js
    ├── tailwind.config.js
    ├── components.json     # shadcn config
    ├── package.json
    └── src/
        ├── algorithms/     # 8 algorithm step generators + recorder engine
        │                   # + info.js (metadata & C++ sources)
        ├── components/     # Navbar, Visualizer, Bar, ControlsCard, StatsCard,
        │                   # AlgorithmInfo, CppViewer, ExplanationPanel,
        │                   # CompletionToast, ThemeToggle, SoundToggle
        ├── components/ui/  # shadcn primitives (Button, Card, Select, Slider, …)
        ├── context/        # ThemeProvider (light/dark)
        ├── hooks/          # useSortAnimation, useElapsedTimer, useSound
        ├── lib/            # cn() helper
        ├── utils/          # constants, generateArray
        └── App.jsx         # single-page layout
```

> **Note:** a legacy `server/` folder (old Express backend) still exists on
> disk but is unused — Sortium is fully client-side.

---

## 🚀 Setup & Running

### Prerequisites

- **Node.js 18+** (Node 20+ recommended)
- **npm**

### Install & start

```bash
cd client
npm install
npm run dev
```

Open **http://localhost:5173** and start sorting.

### Production build

```bash
cd client
npm run build     # outputs to client/dist
npm run preview   # serve the production build locally
```

---

## 🎮 Usage

1. Pick an **algorithm** from the selector.
2. Adjust **array size** (10–150) and **speed** (1–100).
3. Click **Generate** for a fresh random array.
4. Press **Start**. Use **Pause / Resume / Reset** as needed.
5. Watch the bars change colour and follow the **explanation panel**.
6. Check the **statistics** card for live comparisons, swaps and progress.
7. Expand the **algorithm panel** for complexities, and copy the **C++ code**.
8. Toggle 🌙 for light/dark and 🔊 for sound effects.

---

## 🧠 Algorithm Complexities

| Algorithm      | Best        | Average     | Worst       | Space    | Stable |
| -------------- | ----------- | ----------- | ----------- | -------- | ------ |
| Bubble Sort    | O(n)        | O(n²)       | O(n²)       | O(1)     | ✅     |
| Selection Sort | O(n²)       | O(n²)       | O(n²)       | O(1)     | ❌     |
| Insertion Sort | O(n)        | O(n²)       | O(n²)       | O(1)     | ✅     |
| Merge Sort     | O(n log n)  | O(n log n)  | O(n log n)  | O(n)     | ✅     |
| Quick Sort     | O(n log n)  | O(n log n)  | O(n²)       | O(log n) | ❌     |
| Heap Sort      | O(n log n)  | O(n log n)  | O(n log n)  | O(1)     | ❌     |
| Shell Sort     | O(n log n)  | O(n^1.25)   | O(n²)       | O(1)     | ❌     |
| Radix Sort     | O(n·d)      | O(n·d)      | O(n·d)      | O(n + k) | ✅     |

> Radix Sort is non-comparison-based — its comparisons counter stays 0 by
> design; the explanation panel narrates digit/bucket passes instead.

---

## 🏗️ How the Animation Works

1. Each algorithm is implemented as a **step generator**. As it sorts a copy
   of the array it pushes a **snapshot** per meaningful operation (compare,
   swap, pivot pick, "now sorted") containing the full array state, the set of
   highlighted indices + their roles, live counters, and a natural-language
   description.
2. The `useSortAnimation` hook plays these snapshots back by index using an
   `async` loop with `await sleep(delay)`, where `delay` is derived from the
   speed slider. This makes **pause / resume / reset** trivial and robust.
3. A **run token** cancels any in-flight loop when a new run starts or the
   array changes, so two loops can never race. Pause uses a "resume promise"
   that `resume()` resolves.
4. Framer Motion animates each bar's height and colour; because most bars are
   unchanged between steps (and `Bar` is memoised), only the few that change
   actually animate — keeping 150-bar visualizations smooth.
5. When the run finishes, each bar sweeps to green with a staggered delay
   (`index × 18ms`), producing the left-to-right **completion wave**.

**Execution time** measures the algorithm's actual compute cost (step
generation), independent of animation speed. The **elapsed** timer measures
wall-clock viewing time and freezes on pause.

---

## ♿ Accessibility

- Semantic HTML, labelled controls, and `:focus-visible` outlines.
- Explanation panel uses `aria-live="polite"` to announce each step.
- Progress bar exposed via `role="progressbar"`.
- Keyboard-operable sliders, select, switches and buttons (Radix primitives).

---

## 📝 Notes

- Theme choice persists in `localStorage` (`sv-theme`); falls back to your OS
  preference on first visit.
- Sound mute state persists in `localStorage` (`sv-muted`) and is **muted by
  default**.
- No backend, no database, no authentication, no unnecessary dependencies.

---

## 📄 License

MIT
