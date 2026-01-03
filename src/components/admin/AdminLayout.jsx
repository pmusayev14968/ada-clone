import { Link, useLocation } from "react-router-dom";

const RESOURCES = [
  { key: "programs", label: "Programs", endpoint: "programs", icon: "📚" },
  { key: "faculties", label: "Faculties", endpoint: "faculties", icon: "🏫" },
  { key: "news", label: "News", endpoint: "news", icon: "📰" },
  { key: "events", label: "Events", endpoint: "events", icon: "📅" },
  { key: "admissions", label: "Admissions", endpoint: "admissions", icon: "🎓" },
];

export default function AdminLayout({ children }) {
  const location = useLocation();
  const isActive = (path) => location.pathname.startsWith(path);

  return (
    <div style={{ display: "flex", minHeight: "calc(100vh - 200px)", gap: 20 }}>
      {/* Sidebar */}
      <aside
        style={{
          width: 240,
          minWidth: 240,
          padding: "20px 0",
          borderRight: "1px solid var(--border)",
        }}
      >
        <div style={{ padding: "0 20px 20px" }}>
          <Link
            to="/admin"
            style={{
              textDecoration: "none",
              color: "var(--text)",
              display: "block",
              marginBottom: 8,
            }}
          >
            <h2 style={{ margin: 0, fontSize: 20, fontWeight: 800 }}>
              Admin Panel
            </h2>
          </Link>
          <Link
            to="/"
            style={{
              fontSize: 13,
              opacity: 0.7,
              textDecoration: "none",
              color: "var(--muted)",
            }}
          >
            ← Back to Site
          </Link>
        </div>

        <nav style={{ display: "flex", flexDirection: "column", gap: 4, marginTop: 20 }}>
          <Link
            to="/admin"
            style={{
              textDecoration: "none",
              padding: "12px 20px",
              margin: "0 10px",
              borderRadius: 12,
              background: isActive("/admin") && !location.pathname.includes("/admin/") && location.pathname !== "/admin"
                ? "linear-gradient(180deg, var(--accent), var(--accent2))"
                : isActive("/admin") && location.pathname === "/admin"
                ? "linear-gradient(180deg, var(--accent), var(--accent2))"
                : "transparent",
              color: isActive("/admin") && location.pathname === "/admin" ? "#fff" : "var(--text)",
              fontWeight: isActive("/admin") && location.pathname === "/admin" ? 700 : 500,
              transition: "all 150ms ease",
            }}
            onMouseEnter={(e) => {
              if (!isActive("/admin") || location.pathname !== "/admin") {
                e.currentTarget.style.background = "var(--surface)";
              }
            }}
            onMouseLeave={(e) => {
              if (!isActive("/admin") || location.pathname !== "/admin") {
                e.currentTarget.style.background = "transparent";
              }
            }}
          >
            📊 Dashboard
          </Link>

          {RESOURCES.map((resource) => {
            const resourcePath = `/admin/${resource.endpoint}`;
            const active = isActive(resourcePath);
            return (
              <Link
                key={resource.key}
                to={resourcePath}
                style={{
                  textDecoration: "none",
                  padding: "12px 20px",
                  margin: "0 10px",
                  borderRadius: 12,
                  background: active
                    ? "linear-gradient(180deg, var(--accent), var(--accent2))"
                    : "transparent",
                  color: active ? "#fff" : "var(--text)",
                  fontWeight: active ? 700 : 500,
                  transition: "all 150ms ease",
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = "var(--surface)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    e.currentTarget.style.background = "transparent";
                  }
                }}
              >
                {resource.icon} {resource.label}
              </Link>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main style={{ flex: 1, padding: "20px 0", minWidth: 0 }}>{children}</main>
    </div>
  );
}
