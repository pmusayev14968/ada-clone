import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export default function ProgramDetailPage() {
  const { id } = useParams();

  const [program, setProgram] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    setLoading(true);
    setError(null);

    fetch(`http://localhost:3001/programs/${id}`)
      .then((res) => {
        if (!res.ok) throw new Error("Program not found");
        return res.json();
      })
      .then((data) => {
        setProgram(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, [id]);

  if (loading) return <p>Loading program...</p>;
  if (error) return <p>Error: {error}</p>;
  if (!program) return <p>Program not found.</p>;

  return (
    <div>
      <p>
        <Link to="/programs">← Back to Programs</Link>
      </p>

      <h1>{program.title}</h1>
      <p style={{ opacity: 0.8 }}>{program.level}</p>

      <p>{program.description}</p>

      {program.highlights?.length > 0 && (
        <>
          <h3>Highlights</h3>
          <ul>
            {program.highlights.map((h, idx) => (
              <li key={idx}>{h}</li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
}
