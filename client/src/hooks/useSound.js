import { useCallback, useEffect, useRef, useState } from 'react';

// Sound effects via the Web Audio API — no audio files needed.
//
// - `muted` persists to localStorage and is MUTED BY DEFAULT (first visit).
// - `clickSwap()` plays a short soft sine blip on each swap step. It is
//   throttled to ~30 clicks/sec so high swap rates don't overload audio.
// - `completion()` plays a gentle two-note arpeggio when sorting finishes.
//
// The AudioContext is created lazily on the first sound (browsers require a
// user gesture before audio can start — the first click satisfies that).

const STORAGE_KEY = 'sv-muted';
const MIN_CLICK_INTERVAL_MS = 33; // ~30 clicks/sec max

function getInitialMuted() {
  if (typeof window === 'undefined') return true;
  const stored = localStorage.getItem(STORAGE_KEY);
  if (stored === 'true') return true;
  if (stored === 'false') return false;
  return true; // muted by default
}

export function useSound() {
  const [muted, setMuted] = useState(getInitialMuted);
  const ctxRef = useRef(null);
  const lastClickRef = useRef(0);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, String(muted));
  }, [muted]);

  // Lazily create / resume the shared AudioContext.
  const getContext = useCallback(() => {
    if (typeof window === 'undefined') return null;
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return null;
    if (!ctxRef.current) ctxRef.current = new AudioCtx();
    if (ctxRef.current.state === 'suspended') ctxRef.current.resume();
    return ctxRef.current;
  }, []);

  // Play a single soft sine tone with a quick exponential fade-out.
  const playTone = useCallback(
    (frequency, durationMs, { gain = 0.05, when = 0 } = {}) => {
      const ctx = getContext();
      if (!ctx) return;
      const t0 = ctx.currentTime + when;
      const osc = ctx.createOscillator();
      const amp = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(frequency, t0);
      amp.gain.setValueAtTime(gain, t0);
      amp.gain.exponentialRampToValueAtTime(0.0001, t0 + durationMs / 1000);
      osc.connect(amp).connect(ctx.destination);
      osc.start(t0);
      osc.stop(t0 + durationMs / 1000);
    },
    [getContext],
  );

  // Short soft blip for a swap step (throttled).
  const clickSwap = useCallback(() => {
    if (muted) return;
    const now = performance.now();
    if (now - lastClickRef.current < MIN_CLICK_INTERVAL_MS) return;
    lastClickRef.current = now;
    playTone(520, 60, { gain: 0.035 });
  }, [muted, playTone]);

  // Gentle two-note arpeggio when sorting completes.
  const completion = useCallback(() => {
    if (muted) return;
    playTone(523.25, 220, { gain: 0.05 }); // C5
    playTone(783.99, 320, { gain: 0.05, when: 0.14 }); // G5
  }, [muted, playTone]);

  const toggleMuted = useCallback(() => setMuted((m) => !m), []);

  return { muted, setMuted, toggleMuted, clickSwap, completion };
}
