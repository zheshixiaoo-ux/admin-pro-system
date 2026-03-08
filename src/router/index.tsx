import type { ReactNode } from "react";
import { createBrowserRouter, Navigate } from "react-router-dom";
import { useAuth } from "@/store/useAuth";

import AppLayout from "@/layouts/AppLayout";

import Login from "@/pages/login";
import Dashboard from "@/pages/dashboard";
import Statistics from "@/pages/statistics";
import Users from "@/pages/users";
import Roles from "@/pages/roles";
import Logs from "@/pages/logs";
import Files from "@/pages/files";
import Settings from "@/pages/settings";

import Page403 from "@/pages/exception/403";
import Page404 from "@/pages/exception/404";
import Page500 from "@/pages/exception/500";

function RequireAuth({ children }: { children: ReactNode }) {
  const token = useAuth.getState().token;
  return token ? <>{children}</> : <Navigate to="/login" replace />;
}

function RequireMenu({
  menuKey,
  children,
}: {
  menuKey: string;
  children: ReactNode;
}) {
  const menus = useAuth.getState().menus;
  return menus.includes(menuKey) ? <>{children}</> : <Navigate to="/403" replace />;
}

export const router = createBrowserRouter([
  { path: "/login", element: <Login /> },

  { path: "/403", element: <Page403 /> },
  { path: "/500", element: <Page500 /> },

  {
    path: "/",
    element: (
      <RequireAuth>
        <AppLayout />
      </RequireAuth>
    ),
    children: [
      { index: true, element: <Navigate to="/dashboard" replace /> },

      {
        path: "dashboard",
        element: (
          <RequireMenu menuKey="dashboard">
            <Dashboard />
          </RequireMenu>
        ),
      },

      {
        path: "statistics",
        element: (
          <RequireMenu menuKey="statistics">
            <Statistics />
          </RequireMenu>
        ),
      },

      {
        path: "users",
        element: (
          <RequireMenu menuKey="users">
            <Users />
          </RequireMenu>
        ),
      },

      {
        path: "roles",
        element: (
          <RequireMenu menuKey="roles">
            <Roles />
          </RequireMenu>
        ),
      },

      {
        path: "logs",
        element: (
          <RequireMenu menuKey="logs">
            <Logs />
          </RequireMenu>
        ),
      },

      {
        path: "files",
        element: (
          <RequireMenu menuKey="files">
            <Files />
          </RequireMenu>
        ),
      },

      {
        path: "settings",
        element: (
          <RequireMenu menuKey="settings">
            <Settings />
          </RequireMenu>
        ),
      },

      { path: "*", element: <Page404 /> },
    ],
  },
]);