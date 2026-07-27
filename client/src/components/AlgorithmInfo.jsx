// Educational breakdown for the selected algorithm: description, how it
// works, advantages, disadvantages, complexities, stability and real-world
// applications. Data comes from ALGORITHM_INFO (see algorithms/info.js).
export default function AlgorithmInfo({ info }) {
  if (!info) return null;

  return (
    <section className="glass flex flex-col gap-4 p-4 sm:p-5" aria-label="About this algorithm">
      <header>
        <h2 className="text-lg font-bold text-white">{info.name}</h2>
        <p className="mt-0.5 text-sm text-slate-400">{info.tagline}</p>
      </header>

      <p className="text-sm leading-relaxed text-slate-300">{info.description}</p>

      {/* How it works. */}
      <Block title="How it Works">
        <p className="text-sm leading-relaxed text-slate-300">{info.howItWorks}</p>
      </Block>

      {/* Advantages / Disadvantages. */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Block title="Advantages" tone="good">
          <ul className="space-y-1.5">
            {info.advantages.map((a, i) => (
              <li key={i} className="flex gap-2 text-sm text-slate-300">
                <span className="mt-1 text-green-400" aria-hidden="true">+</span>
                <span>{a}</span>
              </li>
            ))}
          </ul>
        </Block>
        <Block title="Disadvantages" tone="bad">
          <ul className="space-y-1.5">
            {info.disadvantages.map((d, i) => (
              <li key={i} className="flex gap-2 text-sm text-slate-300">
                <span className="mt-1 text-rose-400" aria-hidden="true">−</span>
                <span>{d}</span>
              </li>
            ))}
          </ul>
        </Block>
      </div>

      {/* Complexity grid. */}
      <Block title="Complexity">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <ComplexityCell label="Best" value={info.timeComplexity.best} />
          <ComplexityCell label="Average" value={info.timeComplexity.average} />
          <ComplexityCell label="Worst" value={info.timeComplexity.worst} />
          <ComplexityCell label="Space" value={info.spaceComplexity} />
        </div>
      </Block>

      {/* Stability + applications. */}
      <div className="grid gap-4 sm:grid-cols-2">
        <Block title="Stability">
          <span
            className={`chip ${info.stable ? 'text-green-300' : 'text-rose-300'}`}
          >
            {info.stable ? 'Stable' : 'Unstable'}
          </span>
        </Block>
        <Block title="Real-world Applications">
          <ul className="space-y-1.5">
            {info.applications.map((app, i) => (
              <li key={i} className="flex gap-2 text-sm text-slate-300">
                <span className="mt-1 text-brand-cyan" aria-hidden="true">▸</span>
                <span>{app}</span>
              </li>
            ))}
          </ul>
        </Block>
      </div>
    </section>
  );
}

function Block({ title, children, tone }) {
  const toneClass =
    tone === 'good'
      ? 'border-green-500/20'
      : tone === 'bad'
        ? 'border-rose-500/20'
        : 'border-white/10';
  return (
    <div className={`rounded-xl border ${toneClass} bg-white/[0.02] p-3`}>
      <h3 className="mb-2 text-[11px] font-medium uppercase tracking-wider text-slate-400">
        {title}
      </h3>
      {children}
    </div>
  );
}

function ComplexityCell({ label, value }) {
  return (
    <div className="rounded-lg bg-ink-700/50 p-2.5 text-center">
      <div className="text-[10px] uppercase tracking-wider text-slate-400">{label}</div>
      <div className="font-mono text-sm font-semibold text-white">{value}</div>
    </div>
  );
}
