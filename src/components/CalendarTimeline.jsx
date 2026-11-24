import { calendar, formatDate } from "../data/studio.js";
import "./CalendarTimeline.css";

const dayNumber = (iso) => {
  const [y, m, d] = iso.split("-").map(Number);
  return Date.UTC(y, m - 1, d) / 86400000;
};

// The school year as a bar from the first to the last day, with the breaks marked on it.
export default function CalendarTimeline({ data = calendar }) {
  const start = dayNumber(data.firstDay);
  const span = dayNumber(data.lastDay) - start;
  const pct = (iso) => ((dayNumber(iso) - start) / span) * 100;
  const months = ["Sep", "Oct", "Nov", "Dec", "Jan", "Feb", "Mar", "Apr", "May", "Jun"];

  return (
    <div className="cal">
      <div className="cal-ends">
        <p>
          <span className="cal-label">First day of classes</span>
          <span className="cal-date">{formatDate(data.firstDay)}</span>
        </p>
        <p className="cal-end-right">
          <span className="cal-label">Last day of classes</span>
          <span className="cal-date">{formatDate(data.lastDay)}</span>
        </p>
      </div>

      <div className="cal-bar" aria-hidden="true">
        {data.breaks.map((b) => (
          <span
            key={b.name}
            className="cal-break"
            style={{ left: `${pct(b.start)}%`, width: `${Math.max(pct(b.end) - pct(b.start), 1.2)}%` }}
          />
        ))}
      </div>
      <div className="cal-months" aria-hidden="true">
        {months.map((m) => (
          <span key={m}>{m}</span>
        ))}
      </div>

      <h3 className="cal-breaks-title">No regular lessons during these breaks</h3>
      <ul className="cal-breaks">
        {data.breaks.map((b) => (
          <li key={b.name}>
            <span className="cal-break-dot" aria-hidden="true" />
            <strong>{b.name}</strong>
            <span>
              {formatDate(b.start, { year: false })} – {formatDate(b.end, { year: false })}
            </span>
          </li>
        ))}
      </ul>
      <p className="cal-summer">{data.summer}</p>
    </div>
  );
}
