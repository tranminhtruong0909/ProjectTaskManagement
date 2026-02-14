// src/router/AdminRoute.jsx
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const AdminRoute = ({ children }) => {
  const { currentUser } = useSelector((state) => state.user);
  const storedRole = localStorage.getItem("role");

  const role = currentUser?.role?.name || storedRole;

  if (!role) {
    return <Navigate to="/login" replace />;
  }

  if (role !== "Admin") {
    return <Navigate to="/profile" replace />;
  }

  return children;
};

export default AdminRoute;
