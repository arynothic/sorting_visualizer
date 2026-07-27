import { useCallback, useEffect, useRef, useState } from 'react';
import ControlPanel from '../components/ControlPanel.jsx';
import Visualizer from '../components/Visualizer.jsx';
import PlaybackControls from '../components/PlaybackControls.jsx';
import StatisticsPanel from '../components/StatisticsPanel.jsx';
import EducationalSection from '../components/EducationalSection.jsx';
import ColorLegend from '../components/ColorLegend.jsx';
import { useSortAnimation } from '../hooks/useSortAnimation.js';
import { generateRandomArray } from '../utils/generateArray.js';
import { DEFAULT_ARRAY_SIZE, DEFAULT_SPEED } from '../utils/constants.js';
import { getAlgorithmInfo } from '../algorithms/index.js';
import { getCustomArrays, addHistory, addCustomArray, removeCustomArray } from '../services/api.js';

// Main visualizer page.
export default function Home() {
  // --- Configuration state ----------------------------------------------
  const [algorithmKey, setAlgorithmKey] = useState('bubble');
  const [arraySize, setArraySize] = useState(DEFAULT_ARRAY_SIZE);
  // `array` is always the ORIGINAL (unsorted) input. The hook never mutates
  // it — algorithms work on a sliced copy — so changing the algorithm always
  // re-runs on the same unsorted data.
  const [array, setArray] = useState(() => generateRandomArray(DEFAULT_ARRAY_SIZE));
  const [customArrays, setCustomArrays] = useState([]);

  const hook = useSortAnimation(DEFAULT_SPEED);
  const info = getAlgorithmInfo(algorithmKey);

  // --- (Re)generate steps whenever the array or algorithm changes --------
  // Controls are disabled while running, so this only fires when idle/done.
  useEffect(() => {
    hook.load(algorithmKey, array);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [algorithmKey, array]);

  // --- Load saved custom arrays on mount --------------------------------
  const refreshCustomArrays = useCallback(async () => {
    try {
      setCustomArrays(await getCustomArrays());
    } catch (err) {
      // Backend may be down — fail silently, the app still works offline.
      console.warn('Could not load custom arrays:', err?.message);
    }
  }, []);

  useEffect(() => {
    refreshCustomArrays();
  }, [refreshCustomArrays]);

  // --- Record completed runs to the backend history ---------------------
  const prevStatusRef = useRef(hook.status);
  useEffect(() => {
    const prev = prevStatusRef.current;
    prevStatusRef.current = hook.status;
    if (prev !== 'done' && hook.status === 'done') {
      addHistory({
        algorithm: info?.name,
        arraySize: array.length,
        comparisons: hook.metrics.comparisons,
        swaps: hook.metrics.swaps,
        executionTimeMs: hook.metrics.executionTimeMs,
      }).catch((err) => console.warn('Could not save history:', err?.message));
    }
  }, [hook.status, hook.metrics, info, array]);

  // --- Control handlers --------------------------------------------------
  const handleGenerateNewArray = useCallback(() => {
    hook.reset();
    setArray(generateRandomArray(arraySize));
  }, [arraySize, hook]);

  const handleArraySizeChange = useCallback(
    (n) => {
      setArraySize(n);
      hook.reset();
      setArray(generateRandomArray(n));
    },
    [hook],
  );

  const handleApplyCustomArray = useCallback(
    (values) => {
      hook.reset();
      setArraySize(values.length);
      setArray(values);
    },
    [hook],
  );

  const handleSaveCustomArray = useCallback(
    async (name, values) => {
      try {
        await addCustomArray({ name, values });
        await refreshCustomArrays();
      } catch (err) {
        console.warn('Could not save custom array:', err?.message);
        window.alert('Could not save the array. Is the backend running?');
      }
    },
    [refreshCustomArrays],
  );

  const handleDeleteCustomArray = useCallback(
    async (id) => {
      try {
        await removeCustomArray(id);
        await refreshCustomArrays();
      } catch (err) {
        console.warn('Could not delete custom array:', err?.message);
      }
    },
    [refreshCustomArrays],
  );

  const configDisabled = hook.isRunning || hook.isPaused;

  return (
    <div className="space-y-6 py-6">
      {/* Hero */}
      <div className="flex flex-col gap-1">
        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Sorting Algorithm Visualizer
        </h1>
        <p className="text-sm text-slate-400">
          Watch Bubble, Insertion, Merge and Quick Sort run step-by-step. Compare
          algorithms, tweak the speed, and learn how each one works.
        </p>
      </div>

      {/* Main grid: controls + stats | visualizer + playback */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="space-y-6 lg:col-span-1">
          <ControlPanel
            algorithmKey={algorithmKey}
            onAlgorithmChange={setAlgorithmKey}
            arraySize={arraySize}
            onArraySizeChange={handleArraySizeChange}
            speed={hook.speed}
            onSpeedChange={hook.setSpeed}
            onGenerateNewArray={handleGenerateNewArray}
            onApplyCustomArray={handleApplyCustomArray}
            customArrays={customArrays}
            onSaveCustomArray={handleSaveCustomArray}
            onLoadCustomArray={handleApplyCustomArray}
            onRefreshCustomArrays={refreshCustomArrays}
            onDeleteCustomArray={handleDeleteCustomArray}
            disabled={configDisabled}
          />

          <StatisticsPanel
            comparisons={hook.liveComparisons}
            swaps={hook.liveSwaps}
            currentStepIndex={hook.currentStepIndex}
            totalSteps={hook.totalSteps}
            executionTimeMs={hook.metrics.executionTimeMs}
            arraySize={array.length}
            info={info}
          />
        </div>

        <div className="space-y-6 lg:col-span-2">
          <Visualizer step={hook.currentStep} speed={hook.speed} />
          <PlaybackControls
            status={hook.status}
            progress={hook.progress}
            currentStepIndex={hook.currentStepIndex}
            totalSteps={hook.totalSteps}
            onStart={hook.start}
            onPause={hook.pause}
            onResume={hook.resume}
            onReset={hook.reset}
          />
          <div className="glass px-4 py-3">
            <ColorLegend />
          </div>
        </div>
      </div>

      {/* Educational section */}
      <EducationalSection info={info} currentLine={hook.currentStep?.line ?? -1} />
    </div>
  );
}
