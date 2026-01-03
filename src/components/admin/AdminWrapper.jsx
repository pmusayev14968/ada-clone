import { Outlet } from "react-router-dom";
import AdminLayout from "./AdminLayout";

export default function AdminWrapper() {
  return (
    <AdminLayout>
      <Outlet />
    </AdminLayout>
  );
}

