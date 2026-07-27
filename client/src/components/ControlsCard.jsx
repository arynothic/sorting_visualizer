import { Loader2, Pause, Play, RotateCcw, Shuffle } from 'lucide-react';
import SoundToggle from './SoundToggle.jsx';
import { Button } from './ui/button.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from './ui/select.jsx';
import { Slider } from './ui/slider.jsx';
import {
  ALGORITHMS,
  MAX_ARRAY_SIZE,
  MIN_ARRAY_SIZE,
} from '../utils/constants.js';

// Controls: algorithm select, array size + speed sliders, generate array,
// start / pause / resume / reset, and the sound toggle.
export default function ControlsCard({
  algorithmKey,
  onAlgorithmChange,
  arraySize,
  onSizeChange,
  speed,
  onSpeedChange,
  onGenerate,
  generating,
  isIdle,
  isRunning,
  isPaused,
  isDone,
  onStart,
  onPause,
  onResume,
  onReset,
  muted,
  onToggleMuted,
}) {
  const sorting = isRunning || isPaused;

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>Controls</CardTitle>
        <SoundToggle muted={muted} onToggle={onToggleMuted} />
      </CardHeader>
      <CardContent className="flex flex-col gap-5">
        {/* Algorithm */}
        <div className="flex flex-col gap-2">
          <label
            htmlFor="algorithm-select"
            className="text-xs font-medium text-muted-foreground"
          >
            Algorithm
          </label>
          <Select
            value={algorithmKey}
            onValueChange={onAlgorithmChange}
            disabled={sorting}
          >
            <SelectTrigger id="algorithm-select" aria-label="Algorithm">
              <SelectValue placeholder="Choose an algorithm" />
            </SelectTrigger>
            <SelectContent>
              {ALGORITHMS.map((algo) => (
                <SelectItem key={algo.key} value={algo.key}>
                  {algo.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        {/* Array size */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="size-slider"
              className="text-xs font-medium text-muted-foreground"
            >
              Array size
            </label>
            <span className="font-mono text-xs tabular-nums text-foreground">
              {arraySize}
            </span>
          </div>
          <Slider
            id="size-slider"
            min={MIN_ARRAY_SIZE}
            max={MAX_ARRAY_SIZE}
            step={1}
            value={[arraySize]}
            onValueChange={([v]) => onSizeChange(v, { commit: false })}
            onValueCommit={([v]) => onSizeChange(v, { commit: true })}
            disabled={sorting}
            aria-label="Array size"
          />
        </div>

        {/* Speed */}
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <label
              htmlFor="speed-slider"
              className="text-xs font-medium text-muted-foreground"
            >
              Speed
            </label>
            <span className="font-mono text-xs tabular-nums text-foreground">
              {speed}
            </span>
          </div>
          <Slider
            id="speed-slider"
            min={1}
            max={100}
            step={1}
            value={[speed]}
            onValueChange={([v]) => onSpeedChange(v)}
            aria-label="Animation speed"
          />
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center gap-2 pt-1">
          <Button
            variant="outline"
            onClick={onGenerate}
            disabled={sorting || generating}
          >
            {generating ? (
              <Loader2 className="animate-spin" />
            ) : (
              <Shuffle />
            )}
            Generate
          </Button>

          {isRunning ? (
            <Button onClick={onPause}>
              <Pause /> Pause
            </Button>
          ) : isPaused ? (
            <Button onClick={onResume}>
              <Play /> Resume
            </Button>
          ) : (
            <Button onClick={onStart} disabled={sorting || generating}>
              <Play /> {isDone ? 'Replay' : 'Start'}
            </Button>
          )}

          <Button
            variant="ghost"
            onClick={onReset}
            disabled={(isIdle && !isDone) || generating}
          >
            <RotateCcw /> Reset
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
