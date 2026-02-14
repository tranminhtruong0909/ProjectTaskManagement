// src/router/AppRouter.jsx
import { Routes, Route, Navigate } from "react-router-dom";
import { publicRoutes, privateRoutes, adminRoutes } from "./routes";

import PrivateRoute from "./PrivateRoute";
import AdminRoute from "./AdminRoute";
import PublicRoute from "./PublicRoute"; // nếu bạn dùng để chặn đã login khỏi login/register

function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/login" replace />} />

      {/* PUBLIC ROUTES - một số bọc PublicRoute, một số không */}
      {publicRoutes.map((route, index) => {
        const Page = route.element;

        // Chỉ bọc PublicRoute cho /login và /register (nếu đã login thì không vào được)
        if (route.path === "/login" || route.path === "/register") {
          return (
            <Route
              key={`public-${index}`}
              path={route.path}
              element={
                <PublicRoute>
                  <Page />
                </PublicRoute>
              }
            />
          );
        }

        // /accountlocked thì KHÔNG bọc gì cả → render trực tiếp
        return (
          <Route
            key={`public-${index}`}
            path={route.path}
            element={<Page />}
          />
        );
      })}

      {/* PRIVATE ROUTES - bọc PrivateRoute */}
      {privateRoutes.map((route, index) => {
        const Page = route.element;
        return (
          <Route
            key={`private-${index}`}
            path={route.path}
            element={
              <PrivateRoute>
                <Page />
              </PrivateRoute>
            }
          />
        );
      })}

      {/* ADMIN ROUTES */}
      {adminRoutes.map((route, index) => {
        const Page = route.element;
        return (
          <Route
            key={`admin-${index}`}
            path={route.path}
            element={
              <AdminRoute>
                <Page />
              </AdminRoute>
            }
          />
        );
      })}

      <Route path="*" element={<Navigate to="/login" replace />} />
    </Routes>
  );
}

export default AppRouter;