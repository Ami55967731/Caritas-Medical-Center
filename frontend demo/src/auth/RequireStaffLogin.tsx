import { Navigate, useLocation } from "react-router-dom";
import { getDemoRole } from "./demoSession";

export default function RequireStaffLogin({
  children,
}: {
  children: React.ReactNode;
}) {
  const location = useLocation();
  const role = getDemoRole();

  if (role === "staff") return children;
  if (role === "student") return <Navigate to="/student" replace />;

  return (
    <Navigate
      to="/login"
      state={{ from: `${location.pathname}${location.search}` }}
      replace
    />
  );
}
