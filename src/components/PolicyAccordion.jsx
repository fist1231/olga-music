import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { policies } from "../data/studio.js";
import "./PolicyAccordion.css";

// Studio policies as expandable sections. Real buttons with aria-expanded, so they work by keyboard.
export default function PolicyAccordion({ items = policies }) {
  const [openId, setOpenId] = useState(items[0]?.id);

  return (
    <div className="acc">
      {items.map((p) => {
        const open = openId === p.id;
        return (
          <div className={`acc-item ${open ? "is-open" : ""}`} key={p.id}>
            <h3 className="acc-heading">
              <button
                type="button"
                className="acc-trigger"
                aria-expanded={open}
                aria-controls={`policy-${p.id}`}
                id={`policy-${p.id}-btn`}
                onClick={() => setOpenId(open ? null : p.id)}
              >
                <span>{p.title}</span>
                <span className="acc-icon" aria-hidden="true" />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  id={`policy-${p.id}`}
                  role="region"
                  aria-labelledby={`policy-${p.id}-btn`}
                  className="acc-panel"
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.25 }}
                >
                  <ul>
                    {p.points.map((pt) => (
                      <li key={pt}>{pt}</li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}
