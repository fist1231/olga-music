import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="container page-head" style={{ paddingBottom: "var(--s16)" }}>
      <h1>This page isn’t here.</h1>
      <p>The link may be from the old website. Everything about lessons, tuition, and the studio is on these pages:</p>
      <div style={{ display: "flex", gap: "var(--s3)", flexWrap: "wrap", marginTop: "var(--s4)" }}>
        <Link to="/" className="btn btn-primary">
          Go to the home page
        </Link>
        <Link to="/lessons" className="text-link" style={{ alignSelf: "center" }}>
          Lessons &amp; tuition
        </Link>
      </div>
    </div>
  );
}
