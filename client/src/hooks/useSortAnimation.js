import { useCallback, useEffect, useRef, useState } from 'react';
import { runAlgorithm } from '../algorithms/index.js';
import { speedToDelay } from '../utils/constants.js';

// Animation engine for a single sort run.
//
// Design:
//   - Steps are generated up-front by the algorithm (snapshots). The hook
//     just plays them back by index, which makes pause / resume / reset
//     trivial and robust.
//   - The playback loop is an async function guarded by a "run token". Every
//     start / load / reset bumps the token; an in-flight loop notices its
//     token is stale and bails out — so we never have two loops running.
//   - Pause is implemented with a "resume promise": while paused the loop
//     awaits a promise that is resolved by resume().
//
// The hook is self-contained: pass nothing, then call load() / start() /
// pause() / resume() / reset(). status reports idle | running | paused | done.

const STATUS = {
  IDLE: 'idle',
  RUNNING: 'running',
  PAUSED: 'paused',
  DONE: 'done',
};

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function useSortAnimation(initialSpeed = 60) {
  // --- Render state ------------------------------------------------------
  const [steps, setSteps] = useState([]);
  const [currentStepIndex, setCurrentStepIndex] = useState(0);
  const [status, setStatus] = useState(STATUS.IDLE);
  const [metrics, setMetrics] = useState({ comparisons: 0, swaps: 0, executionTimeMs: 0 });
  const [speed, setSpeedState] = useState(initialSpeed);

  // --- Mutable refs (read inside the async loop without re-creating it) ---
  const stepsRef = useRef([]);
  const indexRef = useRef(0);
  const statusRef = useRef(STATUS.IDLE);
  const pausedRef = useRef(false);
  const runTokenRef = useRef(0);
  const delayRef = useRef(speedToDelay(initialSpeed));
  const resumeResolverRef = useRef(null);

  const setStatusBoth = useCallback((value) => {
    statusRef.current = value;
    setStatus(value);
  }, []);

  // Keep delayRef in sync when speed changes (applies live to the running loop).
  const setSpeed = useCallback((value) => {
    setSpeedState(value);
    delayRef.current = speedToDelay(value);
  }, []);

  // --- Core playback loop ------------------------------------------------
  const playLoop = useCallback(async (token) => {
    const total = stepsRef.current.length;
    while (indexRef.current < total) {
      // Cancelled by a newer load / start / reset?
      if (token !== runTokenRef.current) return;

      // Pause gate — block here until resume() is called.
      while (pausedRef.current) {
        if (token !== runTokenRef.current) return;
        await new Promise((resolve) => {
          resumeResolverRef.current = resolve;
        });
        if (token !== runTokenRef.current) return;
      }
      if (token !== runTokenRef.current) return;

      // Render the current step, then wait, then advance.
      setCurrentStepIndex(indexRef.current);
      await sleep(delayRef.current);
      if (token !== runTokenRef.current) return;
      indexRef.current += 1;
    }

    // Finished naturally.
    if (token === runTokenRef.current) {
      setCurrentStepIndex(Math.max(0, stepsRef.current.length - 1));
      setStatusBoth(STATUS.DONE);
    }
  }, [setStatusBoth]);

  // --- Public actions ----------------------------------------------------

  // Compute steps for (key, array) and park at step 0 (idle). Cancels any
  // running animation. Safe to call on every array / algorithm change.
  const load = useCallback(
    (key, array) => {
      runTokenRef.current += 1; // invalidate any running loop
      pausedRef.current = false;
      if (resumeResolverRef.current) {
        const r = resumeResolverRef.current;
        resumeResolverRef.current = null;
        r();
      }

      const result = runAlgorithm(key, array);
      stepsRef.current = result.steps;
      const m = {
        comparisons: result.comparisons,
        swaps: result.swaps,
        executionTimeMs: result.executionTimeMs,
      };
      indexRef.current = 0;

      setSteps(result.steps);
      setMetrics(m);
      setCurrentStepIndex(0);
      setStatusBoth(STATUS.IDLE);
    },
    [setStatusBoth],
  );

  // Begin playback from step 0.
  const start = useCallback(() => {
    if (!stepsRef.current.length) return;
    runTokenRef.current += 1;
    pausedRef.current = false;
    indexRef.current = 0;
    const token = runTokenRef.current;
    setCurrentStepIndex(0);
    setStatusBoth(STATUS.RUNNING);
    playLoop(token);
  }, [playLoop, setStatusBoth]);

  const pause = useCallback(() => {
    if (statusRef.current !== STATUS.RUNNING) return;
    pausedRef.current = true;
    setStatusBoth(STATUS.PAUSED);
  }, [setStatusBoth]);

  const resume = useCallback(() => {
    if (statusRef.current !== STATUS.PAUSED) return;
    pausedRef.current = false;
    setStatusBoth(STATUS.RUNNING);
    if (resumeResolverRef.current) {
      const r = resumeResolverRef.current;
      resumeResolverRef.current = null;
      r();
    }
  }, [setStatusBoth]);

  const reset = useCallback(() => {
    runTokenRef.current += 1;
    pausedRef.current = false;
    if (resumeResolverRef.current) {
      const r = resumeResolverRef.current;
      resumeResolverRef.current = null;
      r();
    }
    indexRef.current = 0;
    setCurrentStepIndex(0);
    setStatusBoth(STATUS.IDLE);
  }, [setStatusBoth]);

  // --- Derived values ----------------------------------------------------
  const currentStep = steps[currentStepIndex] || null;
  const totalSteps = steps.length;
  const liveComparisons = currentStep ? currentStep.comparisons : 0;
  const liveSwaps = currentStep ? currentStep.swaps : 0;
  const progress = totalSteps > 0 ? (currentStepIndex + 1) / totalSteps : 0;

  // Cleanup on unmount: cancel any running loop.
  useEffect(() => {
    return () => {
      runTokenRef.current += 1;
      pausedRef.current = false;
      if (resumeResolverRef.current) {
        const r = resumeResolverRef.current;
        resumeResolverRef.current = null;
        r();
      }
    };
  }, []);

  return {
    // state
    status,
    steps,
    totalSteps,
    currentStepIndex,
    currentStep,
    metrics,
    speed,
    // live (per current step) stats
    liveComparisons,
    liveSwaps,
    progress,
    // booleans
    isIdle: status === STATUS.IDLE,
    isRunning: status === STATUS.RUNNING,
    isPaused: status === STATUS.PAUSED,
    isDone: status === STATUS.DONE,
    // actions
    load,
    start,
    pause,
    resume,
    reset,
    setSpeed,
  };
}
