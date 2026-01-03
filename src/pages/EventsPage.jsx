import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function EventsPage() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/events")
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed to fetch events");
        }
        return res.json();
      })
      .then((data) => {
        setEvents(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading events...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Events</h1>

      {events.map((item) => (
        <div key={item.id} style={{ marginBottom: "20px" }}>
          <h3><Link to={`/events/${item.id}`} style={{ textDecoration: "none" }}>
    {item.title}
  </Link></h3>
          <small>{item.date} — {item.location}</small>
          <p>{item.summary}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}

export default EventsPage;
