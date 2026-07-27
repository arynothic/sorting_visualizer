import { useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, X } from 'lucide-react';

const AUTO_DISMISS_MS = 4000;

// "Sorting complete" notification — slides in bottom-right, auto-dismisses.
export default function CompletionToast({ visible, algorithmName, onDismiss }) {
  useEffect(() => {
    if (!visible) return undefined;
    const t = setTimeout(onDismiss, AUTO_DISMISS_MS);
    return () => clearTimeout(t);
  }, [visible, onDismiss]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          role="status"
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 12, scale: 0.95 }}
          transition={{ duration: 0.25, ease: 'easeOut' }}
          className="fixed bottom-5 right-5 z-50 flex items-center gap-3 rounded-xl border border-border bg-card px-4 py-3 shadow-lg"
        >
          <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          <div className="flex flex-col">
            <span className="text-sm font-medium">Sorting complete</span>
            <span className="text-xs text-muted-foreground">
              {algorithmName} finished — array is fully sorted.
            </span>
          </div>
          <button
            onClick={onDismiss}
            aria-label="Dismiss notification"
            className="ml-2 rounded-md p-1 text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
