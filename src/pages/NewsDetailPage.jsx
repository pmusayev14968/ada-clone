import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function NewsDetailPage() {
  const { id } = useParams();
  const [news, setNews] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3001/news/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("News not found");
        return res.json();
      })
      .then((data) => {
        setNews(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading news...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!news) return <p>No news data.</p>;

  return (
    <div>
      <Link to="/news" style={{ textDecoration: "none" }}>
        ← Back to News
      </Link>

      <h1 style={{ marginTop: 14 }}>{news.title}</h1>
      {news.date && <p style={{ opacity: 0.8 }}>{news.date}</p>}
      {news.summary && <p style={{ marginTop: 12 }}>{news.summary}</p>}
    </div>
  );
}
