import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function AboutPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setErr("");
        const res = await fetch("http://localhost:3001/about_pages");
        if (!res.ok) {
          throw new Error(`Failed to fetch about pages: ${res.status} ${res.statusText}`);
        }
        const data = await res.json();
        if (!ignore) {
          setItems(Array.isArray(data) ? data : []);
        }
      } catch (e) {
        if (!ignore) {
          // Check if it's a network error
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
  }, []);

  if (loading) return <p style={{ padding: 24 }}>Loading...</p>;
  if (err) {
    return (
      <div style={{ padding: 24 }}>
        <h1>About ADA</h1>
        <p style={{ color: "crimson" }}>Error: {err}</p>
        <button
          className="btn"
          onClick={() => window.location.reload()}
          style={{ marginTop: 12 }}
        >
          Retry
        </button>
        <p style={{ marginTop: 12, fontSize: 14, opacity: 0.7 }}>
          Make sure json-server is running: <code>npx json-server --watch backend/db.json --port 3001</code>
        </p>
      </div>
    );
  }

  if (!Array.isArray(items) || items.length === 0) {
    return (
      <div style={{ padding: 24 }}>
        <h1>About ADA</h1>
        <p>No about pages available.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <h1>About ADA</h1>
      <p>Select a section:</p>

      <div style={{ marginTop: 16 }}>
        {items.map((p) => (
          <div key={p.id} style={{ marginBottom: 12 }}>
            <Link to={`/about/${p.id}`}>{p.title || "Untitled"}</Link>
          </div>
        ))}
      </div>
    </div>
  );
}
