import { Link } from "react-router-dom";
import medicalLogo from "../assets/logo-medical-center.png";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="bg-brand-dark text-[#f3e9eb]">
      <Container className="grid gap-8 py-12 md:grid-cols-[1.4fr_1fr_1.2fr] md:gap-12">
        <div>
          <div className="flex items-center gap-3.5">
            {/* White backing keeps the black logo visible on the dark footer */}
            <span className="flex rounded-sm bg-white px-2.5 py-2">
              <img
                src={medicalLogo}
                alt="Caritas University Medical Centre"
                className="h-[60px] w-auto"
              />
            </span>
            <h2 className="font-serif text-[1.05rem] text-white">
              Caritas University Medical Centre
            </h2>
          </div>
          <p className="mt-2 max-w-[34ch] text-[0.92rem] text-[#e2cdd1]">
            Health services for the students of Caritas University.
          </p>
        </div>
        <nav aria-label="Footer">
          <h2 className="mb-3 font-serif text-[1.05rem] text-white">
            Quick links
          </h2>
          <ul className="space-y-1.5">
            <li>
              <Link className="hover:underline" to="/about">
                About the clinic
              </Link>
            </li>
            <li>
              <Link className="hover:underline" to="/services">
                Services
              </Link>
            </li>
            <li>
              <Link className="hover:underline" to="/student/appointments">
                Appointments
              </Link>
            </li>
            <li>
              <Link className="hover:underline" to="/contact">
                Contact
              </Link>
            </li>
          </ul>
        </nav>
        <div>
          <h2 className="mb-3 font-serif text-[1.05rem] text-white">
            Contact us
          </h2>
          <address className="leading-8 not-italic">
            Amorji-Nike, Emene, Enugu
            <br />
            <a
              className="hover:underline"
              href="mailto:medicalcentre@caritasuni.edu.ng"
            >
              medicalcentre@caritasuni.edu.ng
            </a>
            <br />
            <a className="hover:underline" href="tel:+2348160000000">
              +234 (0) 816 000 0000
            </a>
          </address>
        </div>
      </Container>
      <div className="border-t border-white/20 py-4 text-[0.85rem] text-[#e2cdd1]">
        <Container>
          &copy; {new Date().getFullYear()} Caritas University Medical Centre.
          All rights reserved.
        </Container>
      </div>
    </footer>
  );
}
