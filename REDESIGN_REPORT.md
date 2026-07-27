# Sortium — Redesign Implementation Report

**Date:** 2026-07-28
**Plan:** `~/.commandcode/plans/sorting-visualizer-redesign.md`
**Status:** ✅ Complete (all 7 phases implemented & verified)

---

## 1. Overview

The frontend was rebuilt as **Sortium** — a clean, minimal, single-page app
inspired by Linear / Vercel / shadcn. The backend, Compare page, and History
page were dropped. The recorder-based step engine was kept and extended from
4 to **8 algorithms**. Added: light/dark theming, sound effects, a completion
wave, a live natural-language explanation panel, and C++ implementations.

**Stack:** React 18 · Vite · TailwindCSS · Framer Motion · shadcn/ui (Radix,
JS flavor) · Lucide icons. No backend — pure SPA.

---

## 2. Phase Summary

| Phase | Scope | Status |
|-------|-------|--------|
| 1 | Deps & cleanup (drop axios/react-router, delete pages/services) | ✅ |
| 2 | Design system (tokens, shadcn primitives, ThemeProvider) | ✅ |
| 3 | Algorithm engine (roles, descriptions, 4 new algorithms, info.js) | ✅ |
| 4 | Hooks (`useSound`, `useElapsedTimer`; engine kept as-is) | ✅ |
| 5 | 11 UI components | ✅ |
| 6 | `App.jsx` single-page assembly | ✅ |
| 7 | Polish & verification (vite config, build, correctness tests) | ✅ |

---

## 3. Architecture

- **Sorting engine (unchanged design):** each algorithm is a step generator
  pushing snapshots `{ array, highlights, line, description, comparisons,
  swaps }` into a recorder. `useSortAnimation` plays snapshots back by index
  with an async loop guarded by a run-token + resume-promise → robust
  pause/resume/reset. Algorithms work on a sliced copy; input never mutates.
- **Theming:** CSS variables in `src/index.css` (`:root` light / `.dark`).
  `ThemeProvider` toggles `.dark` on `<html>`, persists to `localStorage`
  key `sv-theme`, falls back to `prefers-color-scheme` on first visit.
- **Sound:** Web Audio API (no audio files), `localStorage` key `sv-muted`,
  **muted by default**. Swap blip throttled to ~30/sec; two-note completion
  arpeggio.

### Bar color scheme

| Role    | Color  | Hex       |
|---------|--------|-----------|
| Default | Gray   | `#9CA3AF` |
| Compare | Blue   | `#3B82F6` |
| Swap    | Red    | `#EF4444` |
| Sorted  | Green  | `#22C55E` |
| Pivot   | Indigo | `#6366F1` |

Pivot (indigo) was added beyond the spec's 4 colors — Quick Sort partitions
are pedagogically important; shown one bar at a time. Merge Sort reuses
compare/swap/sorted (old cyan "merge" role dropped).

---

## 4. File Inventory

### Created (this session)
```
client/src/hooks/useSound.js            # Web Audio blips + arpeggio
client/src/components/Navbar.jsx        # brand · GitHub link · theme toggle
client/src/components/ThemeToggle.jsx   # animated sun/moon cross-fade
client/src/components/SoundToggle.jsx   # mute/unmute switch
client/src/components/Bar.jsx           # memoised animated bar
client/src/components/Visualizer.jsx    # hero chart + completion wave (18ms stagger)
client/src/components/ControlsCard.jsx  # algo select, size/speed sliders, actions
client/src/components/StatsCard.jsx     # 6 live stats + progress + elapsed timer
client/src/components/AlgorithmInfo.jsx # collapsible complexity/stability panel
client/src/components/CppViewer.jsx     # C++ <pre> + copy button (no highlighter dep)
client/src/components/ExplanationPanel.jsx # last 3 narrations, aria-live="polite"
client/src/components/CompletionToast.jsx  # auto-dismiss 4s
```

### Rewritten
```
client/src/App.jsx          # single page: Navbar → Visualizer →
                            #   grid(Controls+Stats) → ExplanationPanel →
                            #   grid(AlgorithmInfo+CppViewer)
client/vite.config.js       # dead /api proxy removed
client/index.html           # Sortium title + meta
client/tailwind.config.js   # collapsible keyframes added
```

### Deleted (phase 1)
`src/pages/`, `src/services/`, old `src/components/*`, `src/assets/logo.svg`

### Untouched (still valid)
`recorder.js` engine design, `useSortAnimation.js`, `useElapsedTimer.js`,
`generateArray.js`, all 8 algorithm files, `info.js`, `ThemeProvider.jsx`,
`components/ui/*`

### Left on disk intentionally
`server/` — unused, per plan ("delete or ignore"). Chose ignore.

---

## 5. Verification Results

### Build
```
npm run build  →  ✓ passes (dist js ≈ 434 kB / 142 kB gzip)
```

### Algorithm correctness (sizes 10 / 50 / 150)
Test: `/tmp/opencode/test-algos.mjs` — checks sorted output, permutation
preservation, input immutability, description on every step, valid roles,
monotonic counters, radix = 0 comparisons.

| Algorithm  | Size 10 (steps/comp/swap) | Size 50 | Size 150 |
|------------|---------------------------|---------|----------|
| Bubble     | 98 / 44 / 22              | 2480 / 1210 / 612 | 23180 / 11165 / 5934 |
| Selection  | 100 / 45 / 9              | 1567 / 1225 / 46  | 12362 / 11175 / 146  |
| Insertion  | 79 / 33 / 26              | 1518 / 733 / 685  | 11173 / 5510 / 5363  |
| Merge      | 75 / 21 / 12              | 608 / 222 / 100   | 2290 / 896 / 429     |
| Quick      | 56 / 24 / 10              | 577 / 271 / 127   | 2449 / 1261 / 518    |
| Heap       | 77 / 38 / 27              | 710 / 416 / 242   | 2808 / 1703 / 953    |
| Shell      | 90 / 31 / 10              | 912 / 338 / 161   | 3826 / 1417 / 592    |
| Radix      | 68 / 0 / 30               | 308 / 0 / 150     | 908 / 0 / 450        |

**ALL TESTS PASSED** (24/24 runs). Radix: 0 comparisons by design
(non-comparison sort); explanation panel narrates digit/bucket passes.

---

## 6. Branding — "Sortium"

Applied 2026-07-28: Navbar brand, `<title>` ("Sortium — Sorting Algorithm
Visualizer"), meta description, footer, `client/package.json` and root
`package.json` (name → `sortium`, version 2.0.0).

✅ `README.md` rewritten 2026-07-28 for Sortium (8 algorithms, SPA, theming,
sound, explanation panel, updated setup/usage/structure).

---

## 7. Remaining Manual Checks (need a browser)

- [ ] Theme toggle persists across reload; respects system pref on first visit
- [ ] Sound audible when unmuted (swap blips + completion arpeggio)
- [ ] Completion wave + toast fire on finish
- [ ] Responsive pass at 375px / 768px / 1280px (no overflow, controls stack)
- [ ] Keyboard-operable sliders/select/buttons

Run: `cd client && npm run dev` → http://localhost:5173

---

## 7b. Follow-up: structural visualization for Merge / Quick / Radix (2026-07-28)

User feedback: bubble/selection/insertion visualized well, but merge, quick
and radix hid their structure in a plain bar chart. Fixes implemented:

- **Recorder** — `snapshot()` accepts optional `meta`:
  `range: [from,to]`, `markers: { [index]: 'wall'|'split' }`,
  `buckets: { active, counts[10] }`.
- **A. Range dimming (Merge + Quick)** — bars outside the active subarray
  render at 22% opacity; sorted bars stay bright so progress remains visible.
- **B. Bucket strip (Radix)** — new `BucketStrip` component: 10 digit cells
  under the chart, active bucket highlights, counts tick up during
  distribution and drain during collection; hidden between passes.
- **C. Pointer markers** — Quick Sort: caret under the wall pointer `i`
  (≤ pivot boundary); Merge Sort: hairline at midpoint separating halves.
- Files touched: `recorder.js`, `mergeSort.js`, `quickSort.js`,
  `radixSort.js`, `Visualizer.jsx`, `Bar.jsx`, + new `BucketStrip.jsx`.
- Verified: correctness test extended with meta invariants (range bounds,
  marker kinds/bounds, bucket count sums ≤ n, structural metadata present for
  merge/quick/radix) — ALL TESTS PASSED; `npm run build` passes.

## 8. Key Decisions

- Recorder-based snapshot engine kept (proven correct at 150 bars with
  pause/resume/reset) — only role enum + description wording changed.
- No syntax highlighter library — C++ in styled `<pre>` + copy button.
- Size slider regenerates on commit (slider release), not per drag tick.
- Speed slider applies live to the running loop (`delayRef`).
- Theme persistence key `sv-theme`; sound persistence key `sv-muted`.
