import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useAuthStore } from "@/stores/useAuthStore";
import type { JSX, ReactNode } from "react";
import AuthLayout from "@/layout/AuthLayout";
import LoginPage from "@/features/auth/components/LoginPage";
import HomePage from "@/features/home/components/HomePage";
import DashboardLayout from "@/layout/DashboardLayout";
import Whiteboard from "@/features/board/components/BoardComponents/Whiteboard";
import { RoomArea } from "@/features/board/components/RoomArea";

const ProtectedRoute = ({ children }: { children: ReactNode }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? <>{children}</> : <Navigate to="/login" />;
};

const PublicRoute = ({ children }: { children: JSX.Element }) => {
  const { isAuthenticated } = useAuthStore();
  return !isAuthenticated ? children : <Navigate to="/" />;
};

export const AppRouter = () => {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<AuthLayout />}>
          <Route
            path="/login"
            element={
              <PublicRoute>
                <LoginPage />
              </PublicRoute>
            }
          />

          <Route
            path="/register"
            element={
              <PublicRoute>
                <div>Register Page</div>
              </PublicRoute>
            }
          />
        </Route>
        <Route
          element={
            <ProtectedRoute>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<HomePage />} />
        </Route>
        <Route>
          <Route path="/room/:slug" element={<RoomArea />} />
        </Route>

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
};
