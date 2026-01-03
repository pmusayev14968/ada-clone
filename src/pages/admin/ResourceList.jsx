import { useEffect, useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import api from "../../services/api";
import ResourceTable from "../../components/admin/ResourceTable";

const RESOURCE_LABELS = {
  programs: "Programs",
  faculties: "Faculties",
  news: "News",
  events: "Events",
  admissions: "Admissions",
};

export default function ResourceList() {
  const { resource } = useParams();
  const navigate = useNavigate();
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchItems();
  }, [resource]);

  const fetchItems = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getAll(resource);
      setItems(Array.isArray(data) ? data : []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm(`Are you sure you want to delete this item?`)) {
      return;
    }

    try {
      await api.delete(resource, id);
      fetchItems();
    } catch (err) {
      alert(`Error: ${err.message}`);
    }
  };

  if (loading) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <p>Loading {RESOURCE_LABELS[resource] || resource}...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 40 }}>
        <p style={{ color: "crimson" }}>Error: {error}</p>
        <button className="btn" onClick={fetchItems} style={{ marginTop: 10 }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: 24,
          flexWrap: "wrap",
          gap: 16,
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: 28 }}>
            {RESOURCE_LABELS[resource] || resource}
          </h1>
          <p style={{ margin: "4px 0 0 0", opacity: 0.7, fontSize: 14 }}>
            {items.length} {items.length === 1 ? "item" : "items"}
          </p>
        </div>
        <Link
          to={`/admin/${resource}/new`}
          className="btn btnPrimary"
          style={{ textDecoration: "none" }}
        >
          + Create New
        </Link>
      </div>

      <ResourceTable
        items={items}
        resource={resource}
        onDelete={handleDelete}
      />
    </div>
  );
}

