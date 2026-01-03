import { useParams, useNavigate } from "react-router-dom";
import ResourceForm from "../../components/admin/ResourceForm";

export default function ResourceCreate() {
  const { resource } = useParams();
  const navigate = useNavigate();

  const handleSuccess = () => {
    navigate(`/admin/${resource}`);
  };

  const handleCancel = () => {
    navigate(`/admin/${resource}`);
  };

  return <ResourceForm resource={resource} onSuccess={handleSuccess} onCancel={handleCancel} />;
}

