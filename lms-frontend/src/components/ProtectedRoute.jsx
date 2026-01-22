import { Navigate, Outlet } from "react-router-dom";

export default function ProtectedRoute({ allowedRoles }) {
  const token = localStorage.getItem("token");
  let role = localStorage.getItem("role");

  if (!token) return <Navigate to="/" replace />;

  if (role?.startsWith("ROLE_")) {
    role = role.replace("ROLE_", "");
  }

  if (allowedRoles && !allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
