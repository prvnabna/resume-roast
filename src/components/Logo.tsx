import { Link } from "react-router-dom";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <Link to="/" className="logo" aria-label="Ghosted home" style={{ display: "flex", gap: "0.5rem", alignItems: "center", textDecoration: "none" }}>
      <span
        className="logo-mark"
        style={{
          background: "#8B5CF6",
          color: "white",
          borderRadius: "10px",
          display: "inline-flex",
          padding: compact ? "6px" : "8px",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: "0 4px 10px rgba(139,92,246,0.2)"
        }}
      >
        {/* Cute Ghost Face Logo Mark */}
        <svg width={compact ? 16 : 22} height={compact ? 16 : 22} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
          <path
            d="M12 2C7.58 2 4 5.58 4 10V20C4 21.1 4.9 22 6 22C7.1 22 8 21.1 8 20C8 21.1 8.9 22 10 22C11.1 22 12 21.1 12 20C12 21.1 12.9 22 14 22C15.1 22 16 21.1 16 20C16 21.1 16.9 22 18 22C19.1 22 20 21.1 20 20V10C20 5.58 16.42 2 12 2ZM9 11C8.45 11 8 10.55 8 10C8 9.45 8.45 9 9 9C9.55 9 10 9.45 10 10C10 10.55 9.55 11 9 11ZM15 11C14.45 11 14 10.55 14 10C14 9.45 14.45 9 15 9C15.55 9 16 9.45 16 10C16 10.55 15.55 11 15 11Z"
            fill="currentColor"
          />
        </svg>
      </span>
      {!compact && (
        <span className="logo-copy" style={{ display: "flex", flexDirection: "column" }}>
          <strong
            style={{
              fontSize: "1.3rem",
              fontWeight: 900,
              fontFamily: "'Orbitron', sans-serif",
              color: "#1F2937",
              letterSpacing: "0.05em"
            }}
          >
            Ghosted
          </strong>
          <small style={{ fontSize: "0.72rem", color: "#6B7280", fontWeight: 600, fontFamily: "'Poppins', sans-serif" }}>
            Find out why recruiters ghost you.
          </small>
        </span>
      )}
    </Link>
  );
}


