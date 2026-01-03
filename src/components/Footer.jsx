import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer style={{ padding: 16, borderTop: "1px solid var(--border)", opacity: 0.8 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
        <small>© {new Date().getFullYear()} ADA Clone — built with React + json-server</small>
        <Link
          to="/admin"
          style={{
            fontSize: 12,
            opacity: 0.6,
            textDecoration: "none",
            color: "var(--muted)",
            transition: "opacity 150ms ease",
          }}
          onMouseEnter={(e) => (e.target.style.opacity = 0.9)}
          onMouseLeave={(e) => (e.target.style.opacity = 0.6)}
        >
          Admin
        </Link>
      </div>
    </footer>
  );
}
