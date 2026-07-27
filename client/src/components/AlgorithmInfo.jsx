import { useState } from 'react';
import { Check, ChevronDown, X } from 'lucide-react';
import { Badge } from './ui/badge.jsx';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from './ui/collapsible.jsx';
import { getAlgorithmInfo } from '../algorithms/index.js';
import { cn } from '../lib/utils.js';

// Collapsible panel with the selected algorithm's complexity profile,
// stability and a brief description.
export default function AlgorithmInfo({ algorithmKey }) {
  const [open, setOpen] = useState(true);
  const info = getAlgorithmInfo(algorithmKey);
  if (!info) return null;

  const rows = [
    ['Best', info.timeComplexity.best],
    ['Average', info.timeComplexity.average],
    ['Worst', info.timeComplexity.worst],
    ['Space', info.spaceComplexity],
  ];

  return (
    <Card className="h-full">
      <Collapsible open={open} onOpenChange={setOpen}>
        <CardHeader className="flex-row items-center justify-between space-y-0">
          <div className="flex items-center gap-2">
            <CardTitle>{info.name}</CardTitle>
            <Badge variant={info.stable ? 'success' : 'muted'}>
              {info.stable ? (
                <Check className="h-3 w-3" />
              ) : (
                <X className="h-3 w-3" />
              )}
              {info.stable ? 'Stable' : 'Unstable'}
            </Badge>
          </div>
          <CollapsibleTrigger
            aria-label={open ? 'Collapse algorithm details' : 'Expand algorithm details'}
            className="rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <ChevronDown
              className={cn('h-4 w-4 transition-transform duration-200', open && 'rotate-180')}
            />
          </CollapsibleTrigger>
        </CardHeader>

        <CollapsibleContent className="overflow-hidden data-[state=closed]:animate-collapsible-up data-[state=open]:animate-collapsible-down">
          <CardContent className="flex flex-col gap-4">
            <p className="text-sm leading-relaxed text-muted-foreground">
              {info.description}
            </p>

            <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
              {rows.map(([label, value]) => (
                <div
                  key={label}
                  className="rounded-lg border border-border bg-background px-3 py-2"
                >
                  <div className="text-[10px] uppercase tracking-wide text-muted-foreground">
                    {label}
                  </div>
                  <div className="mt-0.5 font-mono text-xs font-medium tabular-nums">
                    {value}
                  </div>
                </div>
              ))}
            </div>

            <p className="text-xs leading-relaxed text-muted-foreground">
              <span className="font-medium text-foreground">How it works: </span>
              {info.howItWorks}
            </p>
          </CardContent>
        </CollapsibleContent>
      </Collapsible>
    </Card>
  );
}
