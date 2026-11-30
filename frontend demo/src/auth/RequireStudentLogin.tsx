import { Navigate, useLocation } from "react-router-dom";
import { getDemoRole } from "./demoSession";

export default function RequireStudentLogin({
  children,
}: {
  children: React.ReactNode;
}) {
  const location = useLocation();

  const role = getDemoRole();

  if (role === "staff") {
    return <Navigate to="/staff" replace />;
  }

  if (role !== "student") {
    return (
      <Navigate
        to="/login"
        state={{ from: `${location.pathname}${location.search}` }}
        replace
      />
    );
  }

  return children;
}
