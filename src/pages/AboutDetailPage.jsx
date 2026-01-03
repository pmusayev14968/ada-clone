import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function AboutDetailPage() {
  const { id } = useParams();
  const [page, setPage] = useState(null);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setErr("");
        const res = await fetch(`http://localhost:3001/about_pages/${id}`);
        if (!res.ok) {
          if (res.status === 404) {
            throw new Error("Page not found");
          }
          throw new Error(`Failed to fetch about detail: ${res.status} ${res.statusText}`);
        }
        const data = await res.json();
        if (!ignore) {
          setPage(data);
        }
      } catch (e) {
        if (!ignore) {
          if (e.message.includes("Failed to fetch") || e.message.includes("NetworkError")) {
            setErr("Cannot connect to server. Make sure json-server is running on http://localhost:3001");
          } else {
            setErr(e.message || "Unknown error");
          }
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, [id]);

  if (loading) return <p style={{ padding: 24 }}>Loading...</p>;
  if (err) return <p style={{ padding: 24, color: "crimson" }}>Error: {err}</p>;
  if (!page) {
    return (
      <div style={{ padding: 24 }}>
        <Link to="/about">← Back to About</Link>
        <p style={{ marginTop: 12, color: "crimson" }}>Page not found.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <Link to="/about" style={{ textDecoration: "none", color: "var(--accent2)" }}>
        ← Back to About
      </Link>
      <h1 style={{ marginTop: 12 }}>{page.title || "Untitled"}</h1>
      <p style={{ marginTop: 12, opacity: 0.85 }}>{page.content || "No content available."}</p>
    </div>
  );
}
