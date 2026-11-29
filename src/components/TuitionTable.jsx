import { useId } from "react";
import { formatMoney, tuition } from "../data/studio.js";
import "./TuitionTable.css";

// Monthly tuition by lesson length (all lessons are in the studio).
export default function TuitionTable({ rates = tuition.rates }) {
  const captionId = useId();

  return (
    <div className="tt">
      <table className="tt-table" aria-describedby={captionId}>
        <caption id={captionId} className="visually-hidden">
          Monthly tuition
        </caption>
        <thead>
          <tr>
            <th scope="col">Weekly lesson</th>
            <th scope="col">Monthly tuition</th>
          </tr>
        </thead>
        <tbody>
          {rates.map((r) => (
            <tr key={r.minutes}>
              <th scope="row">
                <span className="tt-minutes">{r.minutes}</span> minutes
              </th>
              <td>
                <span className="tt-price" data-testid={`price-${r.minutes}`}>
                  {formatMoney(r.studio)}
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
