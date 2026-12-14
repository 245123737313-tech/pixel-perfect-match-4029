import { createFileRoute } from "@tanstack/react-router";
import { Intro, ServiceIcon } from "@/components/matrix-site";
import { metadata, services } from "@/lib/site";
export const Route = createFileRoute("/services")({
  head: metadata(
    "Services | Matrix Root",
    "Explore product strategy, UI/UX design and software development for early-stage founders.",
    "/services",
  ),
  component: Services,
});
function Services() {
  return (
    <div className="wrap page">
      <Intro title="From idea to first release" label="Services">
        Start with the part you need help with. We can work on a single prototype or stay with you
        through launch.
      </Intro>
      {services.map((s, i) => (
        <section id={s.slug} key={s.slug} className="row">
          <div>
            <ServiceIcon index={i} />
            <h2>{s.name}</h2>
          </div>
          <div>
            <p>{s.detail}</p>
            <h3>What you’ll get</h3>
            <p>{s.output}</p>
          </div>
        </section>
      ))}
    </div>
  );
}
