import { Link } from "react-router-dom";
import Container from "../../components/Container";
import { btnPrimary } from "../../components/ui";

// Day 0 = Sunday
const HOURS: Record<number, [number, number]> = {
  1: [8, 17],
  2: [8, 17],
  3: [8, 17],
  4: [8, 17],
  5: [8, 17],
  6: [9, 13],
};

function useIsOpen() {
  const now = new Date();
  const h = HOURS[now.getDay()];
  const hour = now.getHours() + now.getMinutes() / 60;
  return !!h && hour >= h[0] && hour < h[1];
}

const services = [
  {
    name: "Student registration",
    desc: "Create your clinic file and keep your personal and emergency contact details up to date.",
    to: "/register",
    cta: "Register",
  },
  {
    name: "Medical records",
    desc: "View your visit history, prescriptions and test results after signing in.",
    to: "/student/records",
    cta: "View records",
  },
  {
    name: "Doctor appointments",
    desc: "Request a time with a doctor and track whether it has been confirmed.",
    to: "/student/appointments",
    cta: "Book now",
  },
  {
    name: "Health support",
    desc: "Guidance on common conditions, counselling referrals and what to do in an emergency.",
    to: "/services",
    cta: "Get support",
  },
];

const steps = [
  {
    name: "Register",
    text: "Fill in your student details and medical background. Use your university email address.",
  },
  {
    name: "Sign in",
    text: "Use your student login to open your clinic dashboard.",
  },
  {
    name: "Request an appointment",
    text: "Choose a date and reason for your visit. The clinic confirms it on your dashboard.",
  },
];

export default function Home() {
  const open = useIsOpen();
  return (
    <>
      <section
        className="border-b border-line bg-cover bg-center text-white"
        style={{
          backgroundImage:
            "linear-gradient(90deg, rgba(10, 14, 20, 0.88) 0%, rgba(10, 14, 20, 0.68) 58%, rgba(10, 14, 20, 0.42) 100%), url('/university-clinic-background.jpeg')",
          backgroundPosition: "center 55%",
        }}
        aria-labelledby="hero-title"
      >
        <Container className="grid items-start gap-9 py-12 md:grid-cols-[1.25fr_1fr] md:gap-14 md:py-[72px]">
          <div>
            <h1
              id="hero-title"
              className="max-w-[16ch] font-serif text-[clamp(2.1rem,4.2vw,3.3rem)] font-bold leading-[1.12] tracking-tight"
            >
              Student health care, on campus and on record.
            </h1>
            <p className="mt-5 max-w-[52ch] text-[1.12rem] text-white/90">
              Register with the clinic, book a doctor, and view your medical
              records in one place. Walk-ins are also seen during opening hours.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to="/register" className={btnPrimary}>
                Register as a student
              </Link>
              <Link
                to="/student/appointments"
                className="inline-block cursor-pointer rounded-sm border-[1.5px] border-white px-5 py-2.5 text-sm font-semibold text-white hover:bg-white/10"
              >
                Book an appointment
              </Link>
            </div>
          </div>

          <aside
            className="border border-line border-t-4 border-t-brand bg-white p-7 text-ink"
            aria-labelledby="visit-title"
          >
            <h2 id="visit-title" className="mb-4 font-serif text-xl font-bold">
              Visiting the clinic
            </h2>
            <p className="mb-4 flex items-center gap-2.5 border-b border-line pb-4 font-semibold">
              <span
                className={`h-2.5 w-2.5 rounded-full ${open ? "bg-[#1d7a46]" : "bg-[#a33]"}`}
                aria-hidden="true"
              />
              {open
                ? "Open now"
                : "Closed now. For emergencies, call the clinic line."}
            </p>
            <dl className="grid grid-cols-[auto_1fr] gap-x-5 gap-y-3 text-[0.95rem]">
              <dt className="text-muted">Mon to Fri</dt>
              <dd className="font-medium">8:00 am to 5:00 pm</dd>
              <dt className="text-muted">Saturday</dt>
              <dd className="font-medium">9:00 am to 1:00 pm</dd>
              <dt className="text-muted">Sunday</dt>
              <dd className="font-medium">Emergencies only</dd>
              <dt className="text-muted">Location</dt>
              <dd className="font-medium">Amorji-Nike, Emene, Enugu</dd>
              <dt className="text-muted">Phone</dt>
              <dd className="font-medium">
                <a href="tel:+2348160000000">+234 (0) 816 000 0000</a>
              </dd>
            </dl>
          </aside>
        </Container>
      </section>

      <section className="py-[72px]" aria-labelledby="services-title">
        <Container>
          <h2
            id="services-title"
            className="mb-2 font-serif text-3xl font-bold"
          >
            Clinic services
          </h2>
          <p className="mb-8 max-w-[58ch] text-muted">
            What you can do online, and what the clinic provides in person.
          </p>
          <ul className="border-t border-ink">
            {services.map((s) => (
              <li key={s.name} className="border-b border-line">
                <Link
                  to={s.to}
                  className="grid items-baseline gap-1.5 px-1 py-5 hover:bg-surface md:grid-cols-[260px_1fr_auto] md:gap-6"
                >
                  <span className="font-serif text-xl font-semibold">
                    {s.name}
                  </span>
                  <span className="text-muted">{s.desc}</span>
                  <span className="text-[0.92rem] font-semibold text-brand underline underline-offset-4">
                    {s.cta}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <section
        className="border-y border-line bg-surface py-[72px]"
        aria-labelledby="steps-title"
      >
        <Container>
          <h2 id="steps-title" className="mb-2 font-serif text-3xl font-bold">
            How to get started
          </h2>
          <p className="mb-8 text-muted">
            New to the clinic? You only need to do this once.
          </p>
          <ol className="grid gap-7 md:grid-cols-3 md:gap-10">
            {steps.map((s, i) => (
              <li key={s.name} className="border-t-2 border-brand pt-4">
                <span className="mb-1 block text-sm text-muted">
                  Step {i + 1}
                </span>
                <h3 className="mb-1.5 font-serif text-lg font-semibold">
                  {s.name}
                </h3>
                <p className="text-[0.95rem] text-muted">{s.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>
    </>
  );
}
