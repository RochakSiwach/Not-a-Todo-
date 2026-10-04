import React, { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import Loading from "../Loading";

const ProtectedRoute = () => {
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const [login, setLogin] = useState(true)

useEffect(() => {
  const controller = new AbortController();

  async function handlingProtectedRoute() {
    try {
      const response = await fetch("http://localhost:3000/api/auth/me", {
        signal: controller.signal,
        credentials: "include",
      });

      if (!response.ok) {
        throw new Error(`HTTP response ${response.status}`);
      }

      await response.json();
      setIsAuthenticated(true);
    } catch (error) {
      if (error.name === "AbortError") return; 
      console.log("Authentication Error:", error.message);
      setIsAuthenticated(false);
    }
    setLoading(false); 
  }

  handlingProtectedRoute();

  return () => controller.abort();
}, []);
  if (loading) {
    return <Loading />;
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  return(
    <div>

      <Outlet />;
    </div>
  ) 
};

export default ProtectedRoute;