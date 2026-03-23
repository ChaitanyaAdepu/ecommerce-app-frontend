import { Navigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const PublicRoute = ({ children }) => {
  const { user } = useAuth();

  // if logged in → redirect
  if (user) {
    return <Navigate to="/home" replace />;
  }

  // if NOT logged in → allow access
  return children;
};

export default PublicRoute;