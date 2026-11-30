import Container from "../../components/Container";
import PageHead from "../../components/PageHead";

export default function About() {
  return (
    <>
      <PageHead
        title="About the clinic"
        intro="The Caritas University Medical Centre provides health care for the students of Caritas University."
      />
      <Container className="max-w-3xl space-y-5 py-12 leading-relaxed">
        <p>
          The clinic is at Amorji-Nike, Emene, Enugu. Students register once,
          and the clinic keeps a file for each student that records every visit.
        </p>
        <p>
          This website lets you register, request appointments and view your
          records. Doctors and nurses use it to manage the queue and update
          files.
        </p>
      </Container>
    </>
  );
}
