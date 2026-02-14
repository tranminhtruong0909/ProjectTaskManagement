// src/router/routes.js

import LoginPage from "../pages/Auth/LoginPage";
import RegisterPage from "../pages/Auth/RegisterPage";
import AccountLocked from "../pages/Error/AccountLocked"; // import

import ProfilePage from "../pages/User/ProfilePage";
import Workspace from "../pages/Workspace/WorkspacesPage";
import BoardsPage from "../pages/Board/BoardsPage";


import AdminDashboardPage from "../pages/Admin/AdminDashboardPage";

/* ================= PUBLIC ROUTES (không cần login) ================= */
export const publicRoutes = [
  { path: "/login", element: LoginPage },
  { path: "/register", element: RegisterPage },
  { path: "/accountlocked", element: AccountLocked }, // ← Chỉ để đây, KHÔNG bọc gì cả
];

/* ================= PRIVATE ROUTES (cần login + active) ================= */
export const privateRoutes = [
  { path: "/profile", element: ProfilePage },
  { path: "/workspace", element: Workspace },
  { path: "/board/:id", element: BoardsPage },
];

/* ================= ADMIN ROUTES ================= */
export const adminRoutes = [
  { path: "/admin", element: AdminDashboardPage },
];