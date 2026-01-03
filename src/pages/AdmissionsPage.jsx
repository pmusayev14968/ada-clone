import { useEffect, useState } from "react";

export default function AdmissionsPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  useEffect(() => {
    let ignore = false;

    async function load() {
      try {
        setLoading(true);
        setErr("");

        const res = await fetch("http://localhost:3001/admissions");
        if (!res.ok) throw new Error("Admissions API error: " + res.status);

        const json = await res.json();
        if (!ignore) setData(json);
      } catch (e) {
        if (!ignore) setErr(e.message || "Unknown error");
      } finally {
        if (!ignore) setLoading(false);
      }
    }

    load();
    return () => {
      ignore = true;
    };
  }, []);

  if (loading) return <h1 style={{ padding: 24 }}>Loading admissions…</h1>;
  if (err) return <h1 style={{ padding: 24 }}>Error: {err}</h1>;

  if (!Array.isArray(data) || data.length === 0) {
    return (
      <div style={{ padding: 24 }}>
        <h1 style={{ fontSize: 48, marginBottom: 18 }}>Admissions</h1>
        <p>No admissions information available.</p>
      </div>
    );
  }

  return (
    <div style={{ padding: 24 }}>
      <h1 style={{ fontSize: 48, marginBottom: 18 }}>Admissions</h1>

      {data.map((item) => (
        <div key={item.id} style={{ marginBottom: 24 }}>
          <h2 style={{ fontSize: 22, marginBottom: 6 }}>
            {item.title} ({item.level})
          </h2>

          <div style={{ opacity: 0.9, marginBottom: 10 }}>
            Deadline: {item.deadline}
          </div>

          {item.requirements && Array.isArray(item.requirements) && item.requirements.length > 0 && (
            <div style={{ marginBottom: 10 }}>
              <h3 style={{ fontSize: 16, marginBottom: 6 }}>Requirements</h3>
              <ul>
                {item.requirements.map((r, idx) => (
                  <li key={idx}>{r}</li>
                ))}
              </ul>
            </div>
          )}

          {item.steps && Array.isArray(item.steps) && item.steps.length > 0 && (
            <div style={{ marginBottom: 10 }}>
              <h3 style={{ fontSize: 16, marginBottom: 6 }}>Steps</h3>
              <ol>
                {item.steps.map((s, idx) => (
                  <li key={idx}>{s}</li>
                ))}
              </ol>
            </div>
          )}

          {item.contacts && (
            <div style={{ opacity: 0.9 }}>
              <strong>Contact:</strong> {item.contacts.email || "N/A"} ·{" "}
              {item.contacts.phone || "N/A"}
            </div>
          )}

          <hr style={{ marginTop: 18, opacity: 0.3 }} />
        </div>
      ))}
    </div>
  );
}
