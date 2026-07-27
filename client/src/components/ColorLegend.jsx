import { COLOR_LEGEND } from '../utils/constants.js';

// Small colour-key legend shown beside the visualizer.
export default function ColorLegend() {
  return (
    <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
      {COLOR_LEGEND.map((item) => (
        <div key={item.role} className="flex items-center gap-2">
          <span
            className="inline-block h-3 w-3 rounded-sm"
            style={{ backgroundColor: item.color }}
            aria-hidden="true"
          />
          <span className="text-xs text-slate-300">{item.label}</span>
        </div>
      ))}
    </div>
  );
}
