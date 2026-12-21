import { Navigate } from "react-router-dom";
import PropTypes from "prop-types";
import { useAuthStore } from "./stores/authStore";

/** Requires a logged-in user; with `adminOnly`, also requires an admin. */
export function PrivateRoute({ children, adminOnly = false }) {
  const user = useAuthStore((s) => s.user);
  const isLoading = useAuthStore((s) => s.isLoading);

  if (isLoading) {
    return <div style={{ textAlign: "center", marginTop: "50px" }}>טוען...</div>;
  }

  if (!user) {
    return <Navigate to="/" />;
  }

  if (adminOnly && !user.isAdmin) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <>{children}</>;
}

PrivateRoute.propTypes = {
  children: PropTypes.node.isRequired,
  adminOnly: PropTypes.bool,
};
