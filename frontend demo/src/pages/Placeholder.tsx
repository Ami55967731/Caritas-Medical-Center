import PageHead from "../components/PageHead";

export default function Placeholder({ title }: { title: string }) {
  return <PageHead title={title} intro="This page could not be found." />;
}
