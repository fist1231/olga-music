// Five thin lines, like a music staff, used as a section divider.
export default function Staff({ className = "" }) {
  return (
    <div className={`staff ${className}`} aria-hidden="true">
      <span />
      <span />
      <span />
      <span />
      <span />
    </div>
  );
}
