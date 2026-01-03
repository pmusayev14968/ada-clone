import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";

export default function NewsPage() {
  const [news, setNews] = useState([]);
  const [query, setQuery] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("http://localhost:3001/news");
        if (!res.ok) throw new Error("Failed to fetch news");

        const data = await res.json();
        if (!ignore) setNews(data);
      } catch (e) {
        if (!ignore) setError(e.message || "Unknown error");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, []);

  const filteredNews = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return news;
    return news.filter((n) => {
      const title = (n.title || "").toLowerCase();
      const summary = (n.summary || "").toLowerCase();
      return title.includes(q) || summary.includes(q);
    });
  }, [news, query]);

  if (loading) return <p>Loading news...</p>;
  if (error) return <p style={{ color: "crimson" }}>Error: {error}</p>;

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ marginBottom: 10 }}>News</h1>

      {/* SEARCH */}
      <input
        type="text"
        placeholder="Search news..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{
          padding: "10px 12px",
          width: "100%",
          maxWidth: 520,
          margin: "12px 0 22px",
          borderRadius: 10,
          border: "1px solid rgba(255,255,255,0.2)",
          outline: "none",
        }}
      />

      {filteredNews.length === 0 ? (
        <p>No news found.</p>
      ) : (
        filteredNews.map((item) => (
          <div key={item.id} style={{ marginBottom: 22 }}>
            <h3 style={{ marginBottom: 6 }}>
              <Link
                to={`/news/${item.id}`}
                style={{ textDecoration: "none" }}
              >
                {item.title}
              </Link>
            </h3>

            {item.date && (
              <div style={{ opacity: 0.8, marginBottom: 8 }}>{item.date}</div>
            )}

            {item.summary && <p style={{ marginTop: 0 }}>{item.summary}</p>}

            <hr style={{ opacity: 0.25 }} />
          </div>
        ))
      )}
    </div>
  );
}



