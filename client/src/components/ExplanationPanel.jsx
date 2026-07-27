import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { MessageSquareText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx';

const MAX_LINES = 3;

// Live natural-language narration of the current step. Keeps the last few
// descriptions (newest on top) and fades between them. `resetKey` clears the
// log when a new array / algorithm is loaded.
export default function ExplanationPanel({ description, resetKey }) {
  const [log, setLog] = useState([]); // [{ id, text }], newest first
  const idRef = useRef(0);

  // Clear the narration when a new run is loaded.
  useEffect(() => {
    setLog([]);
  }, [resetKey]);

  // Prepend new descriptions, keeping the most recent few.
  useEffect(() => {
    if (!description) return;
    setLog((prev) => {
      if (prev[0]?.text === description) return prev;
      idRef.current += 1;
      return [{ id: idRef.current, text: description }, ...prev].slice(0, MAX_LINES);
    });
  }, [description]);

  return (
    <Card>
      <CardHeader className="flex-row items-center gap-2 space-y-0">
        <MessageSquareText className="h-4 w-4 text-primary" />
        <CardTitle>What&apos;s happening</CardTitle>
      </CardHeader>
      <CardContent>
        <div aria-live="polite" className="flex min-h-16 flex-col gap-1">
          {log.length === 0 ? (
            <p className="text-sm text-muted-foreground">
              Press Start to watch the algorithm think out loud.
            </p>
          ) : (
            <AnimatePresence initial={false}>
              {log.map((entry, i) => (
                <motion.p
                  key={entry.id}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: i === 0 ? 1 : 0.5, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.2, ease: 'easeOut' }}
                  className={`text-sm leading-relaxed ${
                    i === 0 ? 'text-foreground' : 'text-muted-foreground'
                  }`}
                >
                  {entry.text}
                </motion.p>
              ))}
            </AnimatePresence>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
