import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

const ProtectedAdminRoute = ({ children }) => {
  const { user } = useAuthStore();

  // Logged in but not admin
  if (user?.role !== "admin") {
    return <Navigate to="/" replace />;
  }
  if (user?.role == "admin") {
  }

  return children;
};

export default ProtectedAdminRoute;
