import Container from "./Container";

export default function PageHead({
  title,
  intro,
}: {
  title: string;
  intro?: string;
}) {
  return (
    <section className="border-b border-line bg-surface py-11">
      <Container>
        <h1 className="font-serif text-4xl font-bold">{title}</h1>
        {intro && <p className="mt-2 max-w-[60ch] text-muted">{intro}</p>}
      </Container>
    </section>
  );
}
