import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import api from "../../services/api";
import ResourceForm from "../../components/admin/ResourceForm";

export default function ResourceEdit() {
  const { resource, id } = useParams();
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchItem();
  }, [resource, id]);

  const fetchItem = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await api.getOne(resource, id);
      setItem(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleSuccess = () => {
    navigate(`/admin/${resource}`);
  };

  const handleCancel = () => {
    navigate(`/admin/${resource}`);
  };

  if (loading) {
    return (
      <div style={{ padding: 40, textAlign: "center" }}>
        <p>Loading...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ padding: 40 }}>
        <p style={{ color: "crimson" }}>Error: {error}</p>
        <button className="btn" onClick={handleCancel} style={{ marginTop: 10 }}>
          Go Back
        </button>
      </div>
    );
  }

  if (!item) {
    return (
      <div style={{ padding: 40 }}>
        <p>Item not found.</p>
        <button className="btn" onClick={handleCancel} style={{ marginTop: 10 }}>
          Go Back
        </button>
      </div>
    );
  }

  return (
    <ResourceForm
      resource={resource}
      item={item}
      onSuccess={handleSuccess}
      onCancel={handleCancel}
    />
  );
}

