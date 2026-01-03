import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

export default function HomePage() {
  const [news, setNews] = useState([]);
  const [events, setEvents] = useState([]);

  useEffect(() => {
    fetch("http://localhost:3001/news")
      .then((r) => r.json())
      .then((d) => setNews(d.slice(0, 3)))
      .catch(() => setNews([]));

    fetch("http://localhost:3001/events")
      .then((r) => r.json())
      .then((d) => setEvents(d.slice(0, 3)))
      .catch(() => setEvents([]));
  }, []);

  return (
    <div className="container main">
      {/* HERO */}
      <section className="glass hero">
        <div className="heroContent">
          <div className="heroTopRow">
            <div className="pill">
              <span className="pillDot" />
              Admissions Open • Explore Programs • Events
            </div>

            <Link className="btn btnGhost" to="/about">
              Learn about ADA →
            </Link>
          </div>

          <div className="spacer" />

          <h1 className="h1">ADA University</h1>
          <p className="p">
            Welcome to the ADA Clone — a modern, responsive React website powered by json-server.
            Browse programs, read news, and track upcoming events with clean UI and fast navigation.
          </p>

          <div className="heroActions">
            <Link className="btn btnPrimary" to="/admissions">
              Apply Now
            </Link>
            <Link className="btn" to="/programs">
              Explore Programs
            </Link>
            <Link className="btn" to="/events">
              View Events
            </Link>
          </div>

          {/* STATS */}
          <div className="stats">
            <div className="statCard">
              <div className="statNum">20+ Programs</div>
              <div className="statLabel">Bachelor & Master options</div>
            </div>
            <div className="statCard">
              <div className="statNum">News & Updates</div>
              <div className="statLabel">Latest campus announcements</div>
            </div>
            <div className="statCard">
              <div className="statNum">Events Calendar</div>
              <div className="statLabel">Talks, workshops, admissions</div>
            </div>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <div className="sectionHead">
        <h2 className="h2">Latest News</h2>
        <Link to="/news">View all →</Link>
      </div>

      <section className="grid">
        {news.map((item) => (
          <div className="card" key={item.id}>
            <div className="cardMeta">{item.date || "—"}</div>
            <h3 className="cardTitle">{item.title}</h3>
            <p className="cardText">{item.summary || item.description || "Read more about this update."}</p>
            <div className="spacer" />
            <Link to={`/news/${item.id}`}>Read more →</Link>
          </div>
        ))}
        {news.length === 0 && (
          <div className="card">
            <h3 className="cardTitle">No news yet</h3>
            <p className="cardText">Add items to db.json → /news to show them here.</p>
          </div>
        )}
      </section>

      {/* EVENTS */}
      <div className="sectionHead">
        <h2 className="h2">Upcoming Events</h2>
        <Link to="/events">View all →</Link>
      </div>

      <section className="grid">
        {events.map((item) => (
          <div className="card" key={item.id}>
            <div className="cardMeta">
              {item.date || "—"} • {item.location || "ADA"}
            </div>
            <h3 className="cardTitle">{item.title}</h3>
            <p className="cardText">{item.summary || "Details and agenda available inside."}</p>
            <div className="spacer" />
            <Link to={`/events/${item.id}`}>View details →</Link>
          </div>
        ))}
        {events.length === 0 && (
          <div className="card">
            <h3 className="cardTitle">No events yet</h3>
            <p className="cardText">Add items to db.json → /events to show them here.</p>
          </div>
        )}
      </section>
    </div>
  );
}
