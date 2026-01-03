import { useEffect, useMemo, useState } from "react";
import Card from "../components/Card";

export default function ProgramsPage() {
  const [programs, setPrograms] = useState([]);
  const [filter, setFilter] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch("http://localhost:3001/programs")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch programs");
        return res.json();
      })
      .then((data) => {
        setPrograms(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  const visible = useMemo(() => {
    if (filter === "all") return programs;
    return programs.filter(
      (p) => (p.level || "").toLowerCase() === filter
    );
  }, [programs, filter]);

  if (loading) return <p>Loading programs...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Programs</h1>

      <div className="uiGrid">
        {visible.map((item) => (
          <Card
            key={item.id}
            title={item.title}
            meta={item.school}
            description={item.description}
            badge={item.level}
            to={`/programs/${item.id}`}
          />
        ))}
      </div>
    </div>
  );
}
