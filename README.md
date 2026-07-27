# Sorting Algorithm Visualizer

An interactive, full-stack **Sorting Algorithm Visualizer** built with **React +
Vite** on the frontend and **Express** on the backend. Watch Bubble, Insertion,
Merge and Quick Sort run step-by-step with smooth, adjustable animations, read
an educational breakdown of each algorithm, and race two algorithms
side-by-side in comparison mode.

> **No database.** All backend data lives in server memory (JavaScript arrays)
> and resets when the server restarts — exactly as specified.

---

## ✨ Features

- **Four animated algorithms** — Bubble, Insertion, Merge, Quick Sort — with
  step-by-step comparisons, swaps, recursive splits and merges.
- **Full playback controls** — Start, Pause, Resume, Reset, plus a live
  progress bar and step counter.
- **Adjustable visualization** — array-size slider (10–150) and animation-speed
  slider (1–100).
- **Custom arrays** — type your own numbers, apply them, and save/load them via
  the backend.
- **Real-time statistics** — comparisons, swaps, current step, execution time,
  array size, selected algorithm, and best/average/worst-case + space
  complexity.
- **Educational section** — description, how-it-works, advantages,
  disadvantages, complexities, stability, real-world applications, **and live
  pseudocode with the currently executing line highlighted**.
- **Comparison mode** — run two algorithms on the identical array side-by-side
  and view a summary of execution time, comparisons and swaps.
- **History** — every completed run is logged to the backend and viewable on a
  dedicated page.
- **Polished UI** — dark theme, glassmorphism cards, gradient buttons, Framer
  Motion transitions, fully responsive and accessible.

---

## 🎨 Colour Scheme

| Colour  | Meaning              |
| ------- | -------------------- |
| Blue    | Default bar          |
| Yellow  | Comparing            |
| Red     | Swapping             |
| Green   | Sorted               |
| Purple  | Quick Sort pivot     |
| Cyan    | Merge operation      |

---

## 🧰 Tech Stack

**Frontend**

- React 18 (Vite)
- Tailwind CSS
- React Router
- Framer Motion
- Axios

**Backend**

- Node.js + Express
- `cors`
- In-memory storage (plain JavaScript arrays — no MongoDB, no database)

---

## 📁 Folder Structure

```
sorting-visualizer/
├── package.json            # root convenience scripts
├── README.md
│
├── client/                 # React + Vite frontend
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   ├── postcss.config.js
│   ├── package.json
│   └── src/
│       ├── algorithms/     # bubbleSort, insertionSort, mergeSort, quickSort,
│       │                   # recorder (step engine), info (education/pseudocode)
│       ├── components/      # Visualizer, Bar, ControlPanel, PlaybackControls,
│       │                   # StatisticsPanel, EducationalSection, Pseudocode,
│       │                   # AlgorithmInfo, ColorLegend, Navbar
│       ├── pages/          # Home, Compare, History
│       ├── hooks/          # useSortAnimation (pause/resume/reset engine)
│       ├── services/       # api.js (axios client)
│       ├── utils/          # constants, generateArray
│       ├── assets/         # logo.svg
│       └── App.jsx
│
└── server/                 # Express backend (in-memory storage)
    ├── server.js
    ├── package.json
    ├── routes/             # history.js, customArrays.js
    ├── controllers/        # historyController, customArraysController
    ├── data/               # store.js (in-memory arrays)
    └── utils/              # validate.js
```

---

## 🚀 Setup & Running

### Prerequisites

- **Node.js 18+** (Node 20+ recommended)
- **npm**

### 1. Install dependencies

From the project root:

```bash
npm run install:all
```

Or manually:

```bash
cd server  && npm install
cd ../client && npm install
```

> If your environment has `NODE_ENV=production` set, npm may skip dev
> dependencies (Vite, Tailwind…). Install the client with
> `npm install --include=dev` if `vite` is missing.

### 2. Start the backend

```bash
cd server
npm run dev      # node --watch server.js  (auto-restarts on changes)
# or: npm start
```

The API runs on **http://localhost:5000**.

### 2. Start the frontend (in a second terminal)

```bash
cd client
npm run dev
```

The app runs on **http://localhost:5173** and proxies `/api` to the backend.

> **Tip:** from the project root, `npm run dev` starts both at once on
> Unix-like systems.

Open **http://localhost:5173** and start sorting.

---

## 🎮 Usage

1. Pick an **algorithm** from the selector.
2. Adjust **array size** (10–150) and **animation speed**.
3. Click **Generate New Array**, or enter a **Custom Array** and Apply.
4. Press **Start**. Use **Pause / Resume / Reset** as needed.
5. Watch the bars change colour and the **pseudocode** line track each step.
6. Read the **statistics** and **educational** panels.
7. Visit **Compare** to race two algorithms on the same array.
8. Visit **History** to review past runs (stored in server memory).

---

## 🔌 REST API

All endpoints are under `/api`. No authentication. Data is in-memory and clears
on server restart.

### Sort history

| Method   | Endpoint        | Description                  |
| -------- | --------------- | ---------------------------- |
| `GET`    | `/api/history`  | List past runs (newest first)|
| `POST`   | `/api/history`  | Record a completed run       |
| `DELETE` | `/api/history`  | Clear all history            |

**POST `/api/history` body**

```json
{
  "algorithm": "Quick Sort",
  "arraySize": 50,
  "comparisons": 226,
  "swaps": 107,
  "executionTimeMs": 1.27
}
```

### Custom arrays

| Method   | Endpoint                | Description                  |
| -------- | ----------------------- | ---------------------------- |
| `GET`    | `/api/custom-arrays`    | List saved arrays            |
| `POST`   | `/api/custom-arrays`    | Save a new array             |
| `DELETE` | `/api/custom-arrays`    | Clear all saved arrays       |
| `DELETE` | `/api/custom-arrays/:id`| Delete one saved array       |

**POST `/api/custom-arrays` body**

```json
{ "name": "demo", "values": [50, 20, 80, 10, 40, 60, 30, 90, 100, 5] }
```

Validation: `values` must contain 10–150 numbers, each between 5 and 500.

### Health check

`GET /api/health` → `{ "status": "ok", ... }`

---

## 🧠 Algorithm Complexities

| Algorithm      | Best        | Average     | Worst       | Space    | Stable |
| -------------- | ----------- | ----------- | ----------- | -------- | ------ |
| Bubble Sort    | O(n)        | O(n²)       | O(n²)       | O(1)     | ✅     |
| Insertion Sort | O(n)        | O(n²)       | O(n²)       | O(1)     | ✅     |
| Merge Sort     | O(n log n)  | O(n log n)  | O(n log n)  | O(n)     | ✅     |
| Quick Sort     | O(n log n)  | O(n log n)  | O(n²)       | O(log n) | ❌     |

---

## 🏗️ How the Animation Works

1. Each algorithm is implemented as a **step generator**. As it sorts a copy of
   the array it pushes a **snapshot** per meaningful operation (compare, swap,
   pivot pick, merge write, "now sorted") containing the full array state, the
   set of highlighted indices + their roles, and the pseudocode line to
   highlight.
2. The `useSortAnimation` hook plays these snapshots back by index using an
   `async` loop with `await sleep(delay)`, where `delay` is derived from the
   speed slider. This makes **pause / resume / reset** trivial and robust.
3. A **run token** cancels any in-flight loop when a new run starts or the array
   changes, so two loops can never race. Pause uses a "resume promise" that
   `resume()` resolves.
4. Framer Motion animates each bar's height and colour; because most bars are
   unchanged between steps, only the few that change actually animate — keeping
   150-bar visualizations smooth.

**Execution time** measures the algorithm's actual compute cost (step
generation), independent of animation speed, so it stays meaningful for
comparisons.

---

## ♿ Accessibility

- Semantic HTML, labelled controls, and `:focus-visible` outlines.
- `aria-live` region announces the current step description.
- Progress bar exposed via `role="progressbar"`.
- Keyboard-operable sliders, buttons and selects.

---

## 📝 Notes

- The backend stores data in memory only; restarting `node server.js` clears
  history and saved arrays.
- The frontend degrades gracefully if the backend is unreachable — sorting and
  visualization work fully offline; only history/custom-array sync is affected.
- No external database, no authentication, no unnecessary dependencies.

---

## 📄 License

MIT
# sorting_visualizer
