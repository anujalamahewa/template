import { Reveal } from "@/components/motion/motion";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: site.name,
  description: site.description,
  path: "/",
});

export default function Home() {
  return (
    <div className="container py-5 text-center">
      <Reveal>
        <h1>Hello, template</h1>
        <p className="text-body-secondary mb-0">{site.description}</p>
      </Reveal>
    </div>
  );
}
