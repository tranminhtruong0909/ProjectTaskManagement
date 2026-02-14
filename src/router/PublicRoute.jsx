// src/router/PublicRoute.jsx
import { useSelector } from "react-redux";
import { Navigate } from "react-router-dom";

const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useSelector((state) => state.auth); // sửa từ state.user → state.auth

  if (isAuthenticated) {
    // Nếu đã login, chuyển hướng phù hợp theo role
    const role = localStorage.getItem("role") || "User"; // fallback nếu chưa có
    return <Navigate to={role === "Admin" ? "/admin" : "/workspace"} replace />;
  }

  return children;
};

export default PublicRoute;