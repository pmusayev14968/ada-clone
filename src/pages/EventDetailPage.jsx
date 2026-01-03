import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

export default function EventDetailPage() {
  const { id } = useParams();
  const [event, setEvent] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch(`http://localhost:3001/events/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Event not found");
        return res.json();
      })
      .then((data) => {
        setEvent(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading event...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!event) return <p>No event data.</p>;

  return (
    <div>
      <Link to="/events" style={{ textDecoration: "none" }}>
        ← Back to Events
      </Link>

      <h1 style={{ marginTop: 14 }}>{event.title}</h1>

      <p style={{ opacity: 0.8 }}>
        {event.date ? event.date : ""}
        {event.location ? ` — ${event.location}` : ""}
      </p>

      {event.summary && <p style={{ marginTop: 12 }}>{event.summary}</p>}
    </div>
  );
}

