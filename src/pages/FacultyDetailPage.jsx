import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";

export default function FacultyDetailPage() {
  const { slug } = useParams();
  const [faculty, setFaculty] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setError(null);
        const res = await fetch(`http://localhost:3001/faculties?slug=${slug}`);
        if (!res.ok) throw new Error("Failed to fetch faculty");
        const data = await res.json();
        if (!ignore) {
          if (Array.isArray(data) && data.length > 0) {
            setFaculty(data[0]);
          } else {
            setError("Faculty not found");
          }
        }
      } catch (err) {
        if (!ignore) setError(err.message);
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [slug]);

  if (loading) return <p style={{ padding: 24 }}>Loading...</p>;
  if (error) return <p style={{ padding: 24, color: "crimson" }}>Error: {error}</p>;
  if (!faculty) return <p style={{ padding: 24 }}>Faculty not found.</p>;

  return (
    <div style={{ padding: 24 }}>
      <h1>{faculty.name || "Unnamed Faculty"}</h1>
      <p style={{ opacity: 0.85 }}>{faculty.description || "No description available."}</p>
    </div>
  );
}
