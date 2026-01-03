import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function FacultiesPage() {
  const [faculties, setFaculties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/faculties")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch faculties");
        return res.json();
      })
      .then((data) => {
        setFaculties(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading faculties...</p>;
  if (error) return <p style={{ color: "crimson" }}>Error: {error}</p>;

  if (!Array.isArray(faculties) || faculties.length === 0) {
    return (
      <div style={{ padding: 24 }}>
        <h1>Faculties</h1>
        <p>No faculties available.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>Faculties</h1>

      {faculties.map((faculty) => (
        <div
          key={faculty.id}
          style={{
            border: "1px solid var(--border)",
            background: "var(--surface)",
            borderRadius: 18,
            padding: 16,
            marginBottom: 16,
          }}
        >
          <h2 style={{ marginTop: 0, marginBottom: 8 }}>{faculty.name || "Unnamed Faculty"}</h2>
          <p style={{ marginBottom: 12, opacity: 0.85 }}>
            {faculty.description || "No description available."}
          </p>

          {faculty.slug && (
            <Link
              to={`/faculties/${faculty.slug}`}
              style={{
                color: "var(--accent2)",
                fontWeight: 700,
                textDecoration: "none",
              }}
            >
              View details →
            </Link>
          )}

          <hr style={{ marginTop: 16, opacity: 0.3 }} />
        </div>
      ))}
    </div>
  );
}
