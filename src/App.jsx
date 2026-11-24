import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "motion/react";
import Nav from "./components/Nav.jsx";
import Footer from "./components/Footer.jsx";
import AppRoutes from "./AppRoutes.jsx";
import { notFoundTitle, titles } from "./data/nav.js";

export default function App() {
  const location = useLocation();

  // Start each page at the top and set the browser tab title.
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
    document.title = titles[location.pathname] || notFoundTitle;
  }, [location.pathname]);

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <AnimatePresence mode="wait" initial={false}>
        <motion.main
          id="main"
          key={location.pathname}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
        >
          <AppRoutes location={location} />
        </motion.main>
      </AnimatePresence>
      <Footer />
    </>
  );
}
