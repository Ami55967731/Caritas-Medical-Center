import { Link } from "react-router-dom";
import Container from "../../components/Container";
import PageHead from "../../components/PageHead";

const services = [
  {
    name: "Student registration",
    text: "Create your clinic file. Bring your medical fee receipt.",
    to: "/register",
    cta: "Register",
  },
  {
    name: "Medical records",
    text: "View your visit history after signing in.",
    to: "/student/records",
    cta: "View records",
  },
  {
    name: "Doctor appointments",
    text: "Request a time with a doctor and see whether it is confirmed.",
    to: "/student/appointments",
    cta: "Book now",
  },
  {
    name: "Health support",
    text: "Walk in during opening hours. In an emergency, call the clinic line.",
    to: "/contact",
    cta: "Contact us",
  },
];

export default function Services() {
  return (
    <>
      <PageHead
        title="Services"
        intro="What the clinic offers students, online and in person."
      />
      <Container className="py-12">
        <ul className="border-t border-ink">
          {services.map((s) => (
            <li
              key={s.name}
              className="grid items-baseline gap-1.5 border-b border-line px-1 py-5 md:grid-cols-[260px_1fr_auto] md:gap-6"
            >
              <h2 className="font-serif text-xl font-semibold">{s.name}</h2>
              <p className="text-muted">{s.text}</p>
              <Link
                to={s.to}
                className="text-[0.92rem] font-semibold text-brand underline underline-offset-4"
              >
                {s.cta}
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </>
  );
}
