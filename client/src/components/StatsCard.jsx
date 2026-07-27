import { motion } from 'framer-motion';
import { Badge } from './ui/badge.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import { formatMs } from '../utils/generateArray.js';

const STATUS_LABEL = {
  idle: { label: 'Idle', variant: 'secondary' },
  running: { label: 'Sorting', variant: 'default' },
  paused: { label: 'Paused', variant: 'outline' },
  done: { label: 'Done', variant: 'success' },
};

function Stat({ label, value, mono = true }) {
  return (
    <div className="flex items-center justify-between gap-2">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span
        className={`text-sm font-medium tabular-nums ${mono ? 'font-mono' : ''}`}
      >
        {value}
      </span>
    </div>
  );
}

// Live run statistics: comparisons, swaps, algorithm, execution time,
// array size, status — plus progress % and a live elapsed timer.
export default function StatsCard({
  comparisons,
  swaps,
  algorithmName,
  executionTimeMs,
  arraySize,
  status,
  progress,
  elapsedMs,
}) {
  const statusInfo = STATUS_LABEL[status] || STATUS_LABEL.idle;
  const pct = Math.round(progress * 100);

  return (
    <Card className="h-full">
      <CardHeader className="flex-row items-center justify-between space-y-0">
        <CardTitle>Statistics</CardTitle>
        <Badge variant={statusInfo.variant}>{statusInfo.label}</Badge>
      </CardHeader>
      <CardContent className="flex flex-col gap-3">
        <Stat label="Algorithm" value={algorithmName} mono={false} />
        <Stat label="Comparisons" value={comparisons.toLocaleString()} />
        <Stat label="Swaps" value={swaps.toLocaleString()} />
        <Stat label="Execution time" value={formatMs(executionTimeMs)} />
        <Stat label="Array size" value={arraySize} />
        <Stat label="Elapsed" value={formatMs(elapsedMs)} />

        {/* Progress */}
        <div className="mt-1 flex flex-col gap-1.5">
          <div className="flex items-center justify-between">
            <span className="text-xs text-muted-foreground">Progress</span>
            <span className="font-mono text-xs tabular-nums">{pct}%</span>
          </div>
          <div
            className="h-1.5 w-full overflow-hidden rounded-full bg-muted"
            role="progressbar"
            aria-valuenow={pct}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label="Sorting progress"
          >
            <motion.div
              className="h-full rounded-full bg-primary"
              initial={false}
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.15, ease: 'easeOut' }}
            />
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
