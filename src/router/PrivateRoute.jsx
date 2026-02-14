// src/router/PrivateRoute.jsx
import { Navigate, useLocation } from "react-router-dom";

const PrivateRoute = ({ children }) => {
  const token = localStorage.getItem("token");
  const userStr = localStorage.getItem("user");
  const user = userStr ? JSON.parse(userStr) : null;
  const isActive = user?.isActive === true;
  const location = useLocation();

  // Chưa đăng nhập → về login
  if (!token || !user) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  // Bị khóa → về trang khóa (bất kỳ trang private nào cũng bị chặn)
  if (!isActive) {
    return <Navigate to="/accountlocked" replace state={{ from: location }} />;
  }

  // OK → cho vào
  return children;
};

export default PrivateRoute;