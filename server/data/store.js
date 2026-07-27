// In-memory data store for the Sorting Visualizer.
//
// The application intentionally does NOT use a database. All state lives in
// JavaScript arrays held in module scope. The data is reset whenever the
// server process restarts — which is the desired behaviour for this project.
//
// These arrays are mutated in place by the controller layer via the helper
// methods exposed below so that every part of the app always reads the
// latest state.

const store = {
  // Past sort runs: { id, algorithm, arraySize, comparisons, swaps, executionTimeMs, createdAt }
  history: [],
  // User-saved custom arrays: { id, name, values, createdAt }
  customArrays: [],

  // Internal id counters (kept simple and monotonic).
  _historyId: 1,
  _customId: 1,

  // --- History ----------------------------------------------------------
  getHistory() {
    return this.history;
  },

  addHistory(entry) {
    const record = {
      id: this._historyId++,
      algorithm: entry.algorithm,
      arraySize: entry.arraySize,
      comparisons: entry.comparisons,
      swaps: entry.swaps,
      executionTimeMs: entry.executionTimeMs,
      createdAt: new Date().toISOString(),
    };
    // Newest first so the UI does not have to sort.
    this.history.unshift(record);
    // Keep the in-memory log bounded so it cannot grow without limit.
    if (this.history.length > 100) this.history.length = 100;
    return record;
  },

  clearHistory() {
    this.history = [];
  },

  // --- Custom arrays ----------------------------------------------------
  getCustomArrays() {
    return this.customArrays;
  },

  addCustomArray({ name, values }) {
    const record = {
      id: this._customId++,
      name: name || `Array ${this._customId - 1}`,
      values,
      createdAt: new Date().toISOString(),
    };
    this.customArrays.unshift(record);
    if (this.customArrays.length > 50) this.customArrays.length = 50;
    return record;
  },

  removeCustomArray(id) {
    const idx = this.customArrays.findIndex((a) => a.id === id);
    if (idx === -1) return null;
    const [removed] = this.customArrays.splice(idx, 1);
    return removed;
  },

  clearCustomArrays() {
    this.customArrays = [];
  },
};

export default store;
