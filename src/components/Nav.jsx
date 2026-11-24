import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import { navLinks } from "../data/nav.js";
import "./Nav.css";

export default function Nav() {
  const [open, setOpen] = useState(false);
  const [dark, setDark] = useState(false);

  // Switch the bar to its dark style while it sits over a section marked data-nav-dark.
  useEffect(() => {
    let frame = 0;
    const check = () => {
      frame = 0;
      const y = 30;
      const over = [...document.querySelectorAll("[data-nav-dark]")].some((el) => {
        const r = el.getBoundingClientRect();
        return r.top <= y && r.bottom >= y;
      });
      setDark((d) => (d === over ? d : over));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(check);
    };
    check();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  // Lock page scroll and allow Escape while the mobile menu is open.
  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <>
      <header className={`nav ${open ? "is-open" : ""} ${dark && !open ? "is-dark" : ""}`}>
        <div className="nav-inner">
          <Link to="/" className="nav-brand" onClick={close}>
            <span className="nav-brand-name">Olga Tislina</span>
            <span className="nav-brand-sub">Piano Studio</span>
          </Link>

          <nav className="nav-links" aria-label="Main">
            {navLinks.map((l) => (
              <NavLink key={l.to} to={l.to} className={({ isActive }) => (isActive ? "active" : "")}>
                {l.label}
              </NavLink>
            ))}
            <Link to="/contact" className="btn btn-primary nav-cta">
              Book a first meeting
            </Link>
          </nav>

          <button
            className="nav-toggle"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((o) => !o)}
          >
            <span />
            <span />
          </button>
        </div>
      </header>

      {/* Outside <header>: its blur effect would otherwise trap this fixed panel inside the bar. */}
      <AnimatePresence>
        {open && (
          <motion.nav
            id="mobile-menu"
            className="nav-sheet"
            aria-label="Main"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <ul>
              {[{ to: "/", label: "Home" }, ...navLinks].map((l, i) => (
                <motion.li
                  key={l.to}
                  initial={{ opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.04 * i + 0.05, duration: 0.3 }}
                >
                  <Link to={l.to} onClick={close}>
                    {l.label}
                  </Link>
                </motion.li>
              ))}
            </ul>
            <Link to="/contact" className="btn btn-primary" onClick={close}>
              Book a first meeting
            </Link>
          </motion.nav>
        )}
      </AnimatePresence>
    </>
  );
}
