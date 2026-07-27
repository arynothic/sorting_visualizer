import Pseudocode from './Pseudocode.jsx';
import AlgorithmInfo from './AlgorithmInfo.jsx';

// Layout wrapper that pairs the live pseudocode trace with the full
// educational breakdown for the selected algorithm.
export default function EducationalSection({ info, currentLine }) {
  if (!info) return null;
  return (
    <section className="grid gap-4 lg:grid-cols-5" aria-label="Educational section">
      <div className="lg:col-span-2">
        <Pseudocode pseudocode={info.pseudocode} currentLine={currentLine} />
      </div>
      <div className="lg:col-span-3">
        <AlgorithmInfo info={info} />
      </div>
    </section>
  );
}
