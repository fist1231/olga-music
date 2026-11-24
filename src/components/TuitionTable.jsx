import { useId, useState } from "react";
import { LayoutGroup, motion } from "motion/react";
import { formatMoney, tuition } from "../data/studio.js";
import "./TuitionTable.css";

const PLACES = [
  { id: "studio", label: "In the studio" },
  { id: "home", label: "At your home" },
];

// Monthly tuition by lesson length, with a toggle between studio and in-home rates.
export default function TuitionTable({ rates = tuition.rates, initialPlace = "studio" }) {
  const [place, setPlace] = useState(initialPlace);
  const captionId = useId();
  const current = PLACES.find((p) => p.id === place);

  return (
    <div className="tt">
      <LayoutGroup id="tuition-toggle">
        <div className="tt-toggle" role="group" aria-label="Lesson location">
          {PLACES.map((p) => (
            <button
              key={p.id}
              type="button"
              aria-pressed={place === p.id}
              className={place === p.id ? "is-active" : ""}
              onClick={() => setPlace(p.id)}
            >
              {place === p.id && (
                <motion.span
                  layoutId="tt-pill"
                  className="tt-pill"
                  transition={{ type: "spring", stiffness: 420, damping: 36 }}
                />
              )}
              <span className="tt-toggle-label">{p.label}</span>
            </button>
          ))}
        </div>
      </LayoutGroup>

      <table className="tt-table" aria-describedby={captionId}>
        <caption id={captionId} className="visually-hidden">
          Monthly tuition, {current.label.toLowerCase()}
        </caption>
        <thead>
          <tr>
            <th scope="col">Weekly lesson</th>
            <th scope="col">Monthly tuition</th>
          </tr>
        </thead>
        <tbody aria-live="polite">
          {rates.map((r) => (
            <tr key={r.minutes}>
              <th scope="row">
                <span className="tt-minutes">{r.minutes}</span> minutes
              </th>
              <td>
                <span className="tt-price" data-testid={`price-${r.minutes}`}>
                  {formatMoney(r[place])}
                </span>
                <span className="tt-per"> / month</span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
