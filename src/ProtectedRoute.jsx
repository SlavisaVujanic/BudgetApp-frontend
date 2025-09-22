import { Navigate } from "react-router-dom";
import ForbiddenPage from "./pages/ForbiddenPage";
import {jwtDecode} from "jwt-decode";

function ProtectedRoute({ children, allowedRoles }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/session-expired" replace />;
  }

   try {
    const decoded = jwtDecode(token);
    const userRole = decoded.role;

    if (!userRole || (allowedRoles && !allowedRoles.includes(userRole))) {
      return <ForbiddenPage />;
    }

    return children;
  } catch (e) {
    return <Navigate to="/session-expired" replace />;
  }
}

export default ProtectedRoute;
