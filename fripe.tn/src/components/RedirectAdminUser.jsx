// components/RedirectAdminUser.jsx
import { Navigate } from "react-router-dom";
import { useAuthStore } from "../store/authStore";

const RedirectAdminUser = ({ children }) => {
  const { user } = useAuthStore();

  if (user?.role === "admin") {
    return <Navigate to="/admin" replace />;
  }

  return children;
};

export default RedirectAdminUser;
