import { useEffect, useState } from "react";

export default function BachelorProgramsPage() {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("http://localhost:3001/programs?level=Bachelor")
      .then((r) => r.json())
      .then((d) => {
        setItems(d);
        setLoading(false);
      });
  }, []);

  if (loading) return <p>Loading bachelor programs...</p>;

  return (
    <div>
      <h1>Bachelor Programs</h1>
      {items.map((p) => (
        <div key={p.id}>
          <h3>{p.title}</h3>
          <p>{p.description}</p>
          <hr />
        </div>
      ))}
    </div>
  );
}
