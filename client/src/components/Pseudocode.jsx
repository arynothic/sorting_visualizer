import { motion } from 'framer-motion';

// Pseudocode panel with live line highlighting.
//
// `currentLine` is the 0-indexed line number recorded by the algorithm for
// the current step (-1 means "no line"). The matching line is highlighted
// and smoothly transitions as the animation advances.
export default function Pseudocode({ pseudocode = [], currentLine = -1 }) {
  return (
    <section className="glass flex flex-col p-4 sm:p-5" aria-label="Pseudocode">
      <header className="mb-3 flex items-center justify-between">
        <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-300">
          Pseudocode
        </h2>
        <span className="chip">Live trace</span>
      </header>

      <pre className="overflow-x-auto rounded-xl bg-ink-900/70 p-3 font-mono text-xs leading-relaxed">
        <code>
          {pseudocode.map((line, idx) => {
            const isActive = idx === currentLine;
            const isEmpty = line.trim() === '';
            return (
              <motion.div
                key={idx}
                initial={false}
                animate={{
                  backgroundColor: isActive ? 'rgba(59,130,246,0.18)' : 'rgba(0,0,0,0)',
                  color: isActive ? '#facc15' : '#cbd5e1',
                }}
                transition={{ duration: 0.15 }}
                className="flex rounded-md px-2"
              >
                <span className="mr-3 inline-block w-6 select-none text-right text-slate-600">
                  {idx + 1}
                </span>
                <span className={isEmpty ? 'select-none' : ''}>
                  {isEmpty ? '\u00A0' : line}
                </span>
              </motion.div>
            );
          })}
        </code>
      </pre>

      <p className="mt-2 text-[11px] text-slate-500">
        The highlighted line tracks the operation currently being performed.
      </p>
    </section>
  );
}
