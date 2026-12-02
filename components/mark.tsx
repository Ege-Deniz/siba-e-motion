export function Mark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`mark${compact ? " is-compact" : ""}`}>
      <svg viewBox="0 0 32 32" aria-hidden="true" className="mark-bolt">
        <path d="M18.2 1.5 7.4 17.2h7.1l-1.6 13.3L24.8 13.6h-7.2L18.2 1.5Z" />
      </svg>
      <span className="mark-word">
        <span className="mark-name">SIBA</span>
        {!compact && <span className="mark-sub">E-Motion</span>}
      </span>
    </span>
  );
}
