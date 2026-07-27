import { useCallback, useEffect, useRef, useState } from 'react';

// Tracks elapsed wall-clock time while sorting.
//
// Pass `isRunning` (true only while actively sorting). The timer accumulates
// while running and freezes on pause/done. Call `reset()` when a new array is
// generated or the run is reset. Uses requestAnimationFrame for smooth ~60fps
// updates without heavy re-renders (state only updates each frame).
//
// Returns { elapsedMs, reset }.
export function useElapsedTimer(isRunning) {
  const [elapsedMs, setElapsedMs] = useState(0);
  const startRef = useRef(0);          // timestamp the current run segment began
  const accumulatedRef = useRef(0);    // time accumulated across prior segments
  const rafRef = useRef(null);

  // Start/stop the rAF loop based on `isRunning`.
  useEffect(() => {
    if (isRunning) {
      startRef.current = performance.now();
      const tick = () => {
        const now = performance.now();
        setElapsedMs(accumulatedRef.current + (now - startRef.current));
        rafRef.current = requestAnimationFrame(tick);
      };
      rafRef.current = requestAnimationFrame(tick);
    } else {
      // Freeze: fold the running segment into the accumulated total.
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    }

    return () => {
      if (rafRef.current != null) {
        cancelAnimationFrame(rafRef.current);
        rafRef.current = null;
      }
    };
  }, [isRunning]);

  // When `isRunning` flips false, fold the latest segment into accumulated so
  // a later resume continues from the right baseline.
  useEffect(() => {
    if (!isRunning && startRef.current > 0) {
      accumulatedRef.current += performance.now() - startRef.current;
      startRef.current = 0;
    }
  }, [isRunning]);

  const reset = useCallback(() => {
    accumulatedRef.current = 0;
    startRef.current = isRunning ? performance.now() : 0;
    setElapsedMs(0);
  }, [isRunning]);

  return { elapsedMs, reset };
}
