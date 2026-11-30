import { Link, NavLink, Outlet } from "react-router-dom";
import { clearDemoRole } from "../auth/demoSession";
import logo from "../assets/caritas university logo 1.png";
import { btnGhost } from "../components/ui";

const menus = {
  student: [
    { to: "/student", label: "Dashboard", end: true },
    { to: "/student/records", label: "My records" },
    { to: "/student/appointments", label: "My appointments" },
    { to: "/student/profile", label: "Profile" },
  ],
  staff: [
    { to: "/staff", label: "Dashboard", end: true },
    { to: "/staff/files", label: "Student files" },
    { to: "/staff/record-visit", label: "Record a visit" },
    { to: "/staff/queue", label: "Student queue" },
  ],
};

export default function DashboardLayout({
  area,
}: {
  area: "student" | "staff";
}) {
  return (
    <div className="min-h-screen bg-surface">
      <header className="flex items-center justify-between gap-3 border-b border-line bg-white px-4 py-3 sm:px-6">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2 sm:gap-3"
          aria-label="Back to home page"
        >
          <img src={logo} alt="" className="h-9 w-auto shrink-0 sm:h-10" />
          <span className="truncate font-serif text-sm font-semibold text-brand sm:text-base">
            {area === "staff" ? "Staff area" : "Student area"}
          </span>
        </Link>
        <Link
          to="/"
          className={`${btnGhost} shrink-0 px-3 sm:px-5`}
          onClick={clearDemoRole}
        >
          Sign out
        </Link>
      </header>
      <div className="mx-auto grid max-w-[1160px] gap-4 px-4 py-6 sm:gap-8 sm:px-6 sm:py-8 md:grid-cols-[200px_minmax(0,1fr)]">
        <nav
          aria-label="Dashboard"
          className="flex flex-row flex-wrap gap-1 md:flex-col"
        >
          {menus[area].map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.end}
              className={({ isActive }) =>
                `rounded-sm px-3 py-2 text-[0.95rem] ${isActive ? "bg-white font-semibold text-brand" : "hover:bg-white"}`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>
        <main id="main" className="min-w-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
