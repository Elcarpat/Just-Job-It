import { Navigate, useLocation } from "react-router-dom";
import { isAuthenticated, getUser } from "../utils/auth";

type Role = "candidate" | "recruiter" | "admin";

type Props = {
  children: React.ReactNode;
  redirectTo?: string;
  roles?: Role[];
};

export default function ProtectedRoute({
  children,
  redirectTo = "/login",
  roles,
}: Props) {
  const location = useLocation();

  if (!isAuthenticated()) {
    return (
      <Navigate to={redirectTo} replace state={{ from: location.pathname }} />
    );
  }

  const user = getUser();
  const userRole = user?.role;

  if (userRole === "admin" && location.pathname.startsWith("/profile")) {
    return <Navigate to="/admin" replace />;
  }

  if (roles && roles.length > 0 && (!userRole || !roles.includes(userRole))) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
}
