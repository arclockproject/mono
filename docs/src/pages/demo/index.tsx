import DemoCards from "@site/src/components/DemoCards";
import Heading from "@theme/Heading";
import Layout from "@theme/Layout";

export default function DemoIndex() {
  return (
    <Layout
      title="Demos"
      description="Full pages built from ArcLock Project components and libraries."
    >
      <main className="container margin-vert--xl">
        <Heading as="h1">Demos</Heading>
        <p className="margin-bottom--lg">
          Full pages built from the components and libraries. Each demo has a
          Source view with its code. Click a tag to open that part's guide.
        </p>
        <DemoCards />
      </main>
    </Layout>
  );
}
