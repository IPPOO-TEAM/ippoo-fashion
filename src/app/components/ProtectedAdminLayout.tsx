import { AdminLayout } from "./AdminLayout";
import { RequireAdmin } from "../contexts/AuthContext";

export function ProtectedAdminLayout() {
  return (
    <RequireAdmin>
      <AdminLayout />
    </RequireAdmin>
  );
}
