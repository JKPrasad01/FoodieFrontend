
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import Navbar from "../Navbar/Navbar";

export default function ProtectedRoutes({ children, role }) {
  const { user, loading } = useAuth();
  if (loading) return <p>Loading...</p>;
  // not logged in
  if (!user) return <Navigate to="/login" />;

  // role restricted
  if (role && !user.roles.some((r) => r.role === role)) {
    return <Navigate to="/unauthorized" />;
  }

  return (
    <>
      <Navbar />
      {children}
    </>
  );
}
