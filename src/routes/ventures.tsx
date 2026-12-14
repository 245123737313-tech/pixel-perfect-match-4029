import { createFileRoute, Link } from "@tanstack/react-router";
import { Intro } from "@/components/matrix-site";
import { Venture } from "@/components/venture";
import { metadata } from "@/lib/site";
export const Route = createFileRoute("/ventures")({
  head: metadata(
    "Ventures | Matrix Root",
    "Explore Via Hostel, Matrix Root’s hostel management platform for owners, staff and residents.",
    "/ventures",
  ),
  component: Ventures,
});
function Ventures() {
  return (
    <div className="wrap page ventures">
      <Intro label="Ventures" title="Companies we build">
        Matrix Root is the parent company behind Via Hostel. We take responsibility for the product
        from the first design through launch and ongoing development.
      </Intro>
      <Venture />
      <section className="row">
        <h2>Building a startup?</h2>
        <div>
          <p>
            We also collaborate with independent founders. Bring us the workflow your customers
            struggle with and we’ll help you decide what to build first.
          </p>
          <Link className="btn outline" to="/process">
            How we work
          </Link>
        </div>
      </section>
    </div>
  );
}
