import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

const RESOURCES = [
  { key: "programs", label: "Programs", endpoint: "programs", icon: "📚", color: "#7c5cff" },
  { key: "faculties", label: "Faculties", endpoint: "faculties", icon: "🏫", color: "#35b7ff" },
  { key: "news", label: "News", endpoint: "news", icon: "📰", color: "#ff6b6b" },
  { key: "events", label: "Events", endpoint: "events", icon: "📅", color: "#51cf66" },
  { key: "admissions", label: "Admissions", endpoint: "admissions", icon: "🎓", color: "#ffd43b" },
];

export default function AdminDashboard() {
  const [counts, setCounts] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCounts = async () => {
      try {
        setLoading(true);
        setError(null);
        const countsData = {};

        for (const resource of RESOURCES) {
          try {
            const data = await api.getAll(resource.endpoint);
            countsData[resource.endpoint] = Array.isArray(data) ? data.length : 0;
          } catch (err) {
            countsData[resource.endpoint] = 0;
          }
        }

        setCounts(countsData);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCounts();
  }, []);

  if (loading) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <p>Loading dashboard...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 40 }}>
        <p style={{ color: "crimson" }}>Error: {error}</p>
        <button
          className="btn"
          onClick={() => window.location.reload()}
          style={{ marginTop: 12 }}
        >
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <h1 style={{ marginBottom: 8, fontSize: 32 }}>Admin Dashboard</h1>
      <p style={{ marginBottom: 32, opacity: 0.7 }}>
        Manage content for your ADA University website
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: 16,
        }}
      >
        {RESOURCES.map((resource) => {
          const count = counts[resource.endpoint] || 0;
          return (
            <Link
              key={resource.key}
              to={`/admin/${resource.endpoint}`}
              style={{
                textDecoration: "none",
                color: "inherit",
                display: "block",
              }}
            >
              <div
                style={{
                  border: "1px solid var(--border)",
                  borderRadius: 18,
                  background: "var(--surface)",
                  padding: 24,
                  transition: "transform 150ms ease, border-color 150ms ease",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-2px)";
                  e.currentTarget.style.borderColor = "var(--accent)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.borderColor = "var(--border)";
                }}
              >
                <div
                  style={{
                    fontSize: 32,
                    marginBottom: 12,
                  }}
                >
                  {resource.icon}
                </div>
                <h3 style={{ margin: "0 0 8px 0", fontSize: 18, fontWeight: 700 }}>
                  {resource.label}
                </h3>
                <p style={{ margin: 0, fontSize: 24, fontWeight: 800, opacity: 0.8 }}>
                  {count}
                </p>
                <p style={{ margin: "4px 0 0 0", fontSize: 12, opacity: 0.6 }}>
                  {count === 1 ? "item" : "items"}
                </p>
              </div>
            </Link>
          );
        })}
      </div>
    </div>
  );
}

