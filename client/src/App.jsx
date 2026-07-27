import { useCallback, useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Navbar from './components/Navbar.jsx';
import Visualizer from './components/Visualizer.jsx';
import ControlsCard from './components/ControlsCard.jsx';
import StatsCard from './components/StatsCard.jsx';
import ExplanationPanel from './components/ExplanationPanel.jsx';
import AlgorithmInfo from './components/AlgorithmInfo.jsx';
import CppViewer from './components/CppViewer.jsx';
import CompletionToast from './components/CompletionToast.jsx';
import { useSortAnimation } from './hooks/useSortAnimation.js';
import { useElapsedTimer } from './hooks/useElapsedTimer.js';
import { useSound } from './hooks/useSound.js';
import { ALGORITHM_INFO } from './algorithms/index.js';
import { HIGHLIGHT_ROLES } from './algorithms/recorder.js';
import { generateRandomArray } from './utils/generateArray.js';
import { DEFAULT_ARRAY_SIZE, DEFAULT_SPEED } from './utils/constants.js';

export default function App() {
  // --- Inputs -------------------------------------------------------------
  const [algorithmKey, setAlgorithmKey] = useState('bubble');
  const [arraySize, setArraySize] = useState(DEFAULT_ARRAY_SIZE);
  const [array, setArray] = useState(() => generateRandomArray(DEFAULT_ARRAY_SIZE));
  const [generating, setGenerating] = useState(false);
  const [toastVisible, setToastVisible] = useState(false);

  // --- Engine -------------------------------------------------------------
  const anim = useSortAnimation(DEFAULT_SPEED);
  const {
    status,
    currentStep,
    metrics,
    speed,
    liveComparisons,
    liveSwaps,
    progress,
    isIdle,
    isRunning,
    isPaused,
    isDone,
    load,
    start,
    pause,
    resume,
    reset,
    setSpeed,
  } = anim;

  const timer = useElapsedTimer(isRunning);
  const sound = useSound();

  // Bump this whenever a fresh run is loaded — clears the explanation log.
  const [resetKey, setResetKey] = useState(0);

  // (Re)load the engine whenever the array or algorithm changes.
  useEffect(() => {
    load(algorithmKey, array);
    setResetKey((k) => k + 1);
    setToastVisible(false);
    timer.reset();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [algorithmKey, array]);

  // --- Sound effects --------------------------------------------------------
  // Soft blip on each swap step (throttled inside the hook).
  useEffect(() => {
    if (!isRunning || !currentStep) return;
    const hasSwap = Object.values(currentStep.highlights).some(
      (role) => role === HIGHLIGHT_ROLES.SWAP,
    );
    if (hasSwap) sound.clickSwap();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentStep, isRunning]);

  // Completion chime + toast when the run finishes.
  useEffect(() => {
    if (isDone) {
      sound.completion();
      setToastVisible(true);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isDone]);

  // --- Handlers -------------------------------------------------------------
  const handleGenerate = useCallback(() => {
    setGenerating(true);
    // Brief delay so the spinner is perceptible; generation itself is instant.
    setTimeout(() => {
      setArray(generateRandomArray(arraySize));
      setGenerating(false);
    }, 250);
  }, [arraySize]);

  const handleSizeChange = useCallback(
    (value, { commit }) => {
      setArraySize(value);
      // Regenerate only when the slider is released (not on every drag tick).
      if (commit) setArray(generateRandomArray(value));
    },
    [],
  );

  // Plain functions (not useCallback) so they always see the latest timer.
  const handleStart = () => {
    setToastVisible(false);
    timer.reset();
    start();
  };

  const handleReset = () => {
    reset();
    timer.reset();
    setToastVisible(false);
    setResetKey((k) => k + 1);
  };

  return (
    <div className="flex min-h-full flex-col">
      <Navbar />

      <motion.main
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35, ease: 'easeOut' }}
        className="mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-8 sm:px-6"
      >
        <Visualizer step={currentStep} isDone={isDone} speed={speed} />

        <div className="grid gap-6 md:grid-cols-2">
          <ControlsCard
            algorithmKey={algorithmKey}
            onAlgorithmChange={setAlgorithmKey}
            arraySize={arraySize}
            onSizeChange={handleSizeChange}
            speed={speed}
            onSpeedChange={setSpeed}
            onGenerate={handleGenerate}
            generating={generating}
            isIdle={isIdle}
            isRunning={isRunning}
            isPaused={isPaused}
            isDone={isDone}
            onStart={handleStart}
            onPause={pause}
            onResume={resume}
            onReset={handleReset}
            muted={sound.muted}
            onToggleMuted={sound.toggleMuted}
          />
          <StatsCard
            comparisons={liveComparisons}
            swaps={liveSwaps}
            algorithmName={ALGORITHM_INFO[algorithmKey].name}
            executionTimeMs={metrics.executionTimeMs}
            arraySize={array.length}
            status={status}
            progress={progress}
            elapsedMs={timer.elapsedMs}
          />
        </div>

        <ExplanationPanel
          description={currentStep?.description}
          resetKey={resetKey}
        />

        <div className="grid items-start gap-6 lg:grid-cols-2">
          <AlgorithmInfo algorithmKey={algorithmKey} />
          <CppViewer algorithmKey={algorithmKey} />
        </div>
      </motion.main>

      <footer className="mt-auto border-t border-border py-6 text-center text-xs text-muted-foreground">
        Sortium · Built with React, Tailwind &amp; Framer Motion
      </footer>

      <CompletionToast
        visible={toastVisible}
        algorithmName={ALGORITHM_INFO[algorithmKey].name}
        onDismiss={() => setToastVisible(false)}
      />
    </div>
  );
}
