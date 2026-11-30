import Container from "../../components/Container";
import PageHead from "../../components/PageHead";

export default function Contact() {
  return (
    <>
      <PageHead
        title="Contact"
        intro="Reach the clinic by phone or email, or visit during opening hours."
      />
      <Container className="grid gap-10 py-12 md:grid-cols-2">
        <section>
          <h2 className="mb-3 font-serif text-xl font-semibold">
            Get in touch
          </h2>
          <address className="leading-8 not-italic">
            Caritas University Medical Centre
            <br />
            Amorji-Nike, Emene, Enugu
            <br />
            P.M.B. 01784 Enugu, Enugu State, Nigeria
            <br />
            <a
              className="text-brand underline"
              href="mailto:medicalcentre@caritasuni.edu.ng"
            >
              medicalcentre@caritasuni.edu.ng
            </a>
            <br />
            <a className="text-brand underline" href="tel:+2348160000000">
              +234 (0) 816 000 0000
            </a>
          </address>
        </section>
        <section>
          <h2 className="mb-3 font-serif text-xl font-semibold">
            Opening hours
          </h2>
          <dl className="grid grid-cols-[auto_1fr] gap-x-6 gap-y-2">
            <dt className="text-muted">Mon to Fri</dt>
            <dd>8:00 am to 5:00 pm</dd>
            <dt className="text-muted">Saturday</dt>
            <dd>9:00 am to 1:00 pm</dd>
            <dt className="text-muted">Sunday</dt>
            <dd>Emergencies only</dd>
          </dl>
        </section>
      </Container>
    </>
  );
}
