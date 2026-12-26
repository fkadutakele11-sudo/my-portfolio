import { useEffect, useState } from "react";
import { Navigate } from "react-router-dom";
import api from "../services/api";

export default function ProtectedRoute({ children }) {
  const [status, setStatus] = useState("checking");

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) {
      setStatus("invalid");
      return;
    }

    api
      .get("/auth/me")
      .then(() => setStatus("valid"))
      .catch(() => {
        localStorage.removeItem("token");
        localStorage.removeItem("admin");
        setStatus("invalid");
      });
  }, []);

  if (status === "checking") {
    return (
      <div className="flex items-center justify-center py-24">
        <div className="w-10 h-10 border-4 border-cyan-400 border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  }

  if (status === "invalid") {
    return <Navigate to="/admin/login" replace />;
  }

  return children;
}