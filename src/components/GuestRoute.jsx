import { Navigate } from "react-router";
import { useAuth } from "../context/AuthContext";

function GuestRoute({ children }) {

  const { user } = useAuth();

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
}

export default GuestRoute;