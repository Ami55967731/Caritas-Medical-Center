import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../assets/caritas university logo 1.png";
import Container from "./Container";
import { btnPrimary } from "./ui";

const links = [
  { to: "/", label: "Home", end: true },
  { to: "/about", label: "About the clinic" },
  { to: "/services", label: "Services" },
  { to: "/student/appointments", label: "Appointments" },
  { to: "/contact", label: "Contact" },
];

const linkClass = ({ isActive }: { isActive: boolean }) =>
  `px-3 py-2 text-[0.94rem] ${isActive ? "font-semibold text-brand shadow-[inset_0_-2px_0_0_var(--color-brand)]" : "hover:text-brand"}`;

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="relative border-b border-line bg-white">
      <Container className="flex min-h-[76px] items-center justify-between gap-2 sm:min-h-[84px] sm:gap-6">
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2 sm:gap-3.5"
          aria-label="Caritas University Medical Centre, home"
        >
          <img
            src={logo}
            alt="Caritas University"
            className="h-10 w-auto shrink-0 sm:h-14"
          />
          <span className="flex min-w-0 max-w-[145px] flex-col border-l border-line pl-2 leading-tight sm:max-w-none sm:pl-3.5">
            <strong className="font-serif text-sm text-brand sm:text-[1.05rem]">
              Caritas University Medical Centre
            </strong>
            <span className="hidden text-[0.8rem] text-muted lg:block">
              Amorji-Nike, Emene, Enugu
            </span>
          </span>
        </Link>

        <button
          className="shrink-0 rounded-sm border border-line px-3.5 py-2 lg:hidden"
          aria-expanded={open}
          aria-controls="site-nav"
          onClick={() => setOpen(!open)}
        >
          Menu
        </button>

        <nav
          id="site-nav"
          aria-label="Main"
          className={`${open ? "flex" : "hidden"} absolute inset-x-0 top-full z-10 flex-col items-stretch gap-1 border-b border-line bg-white px-4 pb-5 pt-3 sm:px-6 lg:static lg:flex lg:flex-row lg:items-center lg:border-0 lg:p-0`}
          onClick={() => setOpen(false)}
        >
          {links.map((l) => (
            <NavLink key={l.to} to={l.to} end={l.end} className={linkClass}>
              {l.label}
            </NavLink>
          ))}
          <Link to="/login" className={btnPrimary}>
            Sign in
          </Link>
        </nav>
      </Container>
    </header>
  );
}
