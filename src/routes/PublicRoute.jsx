import { Navigate } from "react-router";
import { isAuthenticated } from "../utils/auth";

export default function PublicRoute({ children }) {
  if (isAuthenticated()) {
    return <Navigate to="/" replace />;
  }
  return children;
}
