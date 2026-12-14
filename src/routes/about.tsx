import { createFileRoute, Link } from "@tanstack/react-router";
import { Intro } from "@/components/matrix-site";
import { metadata } from "@/lib/site";
import { ArrowRight } from "lucide-react";
export const Route = createFileRoute("/about")({
  head: metadata(
    "About | Matrix Root",
    "Why Matrix Root builds its own startups and partners with other founders.",
    "/about",
  ),
  component: About,
});
function About() {
  return (
    <div className="wrap page">
      <Intro label="About Matrix Root" title="One company, two ways to build">
        Matrix Root develops its own software companies and works with founders to design, build and
        launch digital products.
      </Intro>
      <section className="row">
        <h2>A parent company</h2>
        <div>
          <p>
            We created Matrix Root as a home for startups we want to build and grow. The first is
            Via Hostel. Every decision about its scope, design and development is ours to make and
            learn from.
          </p>
          <Link className="btn outline" to="/via-hostel">
            Meet Via Hostel <ArrowRight />
          </Link>
        </div>
      </section>
      <section className="row">
        <h2>A product studio</h2>
        <div>
          <p>
            We also work alongside founders who want a hands-on software partner. You bring
            knowledge of your customers. We help you decide what to build, design how it works and
            write the code.
          </p>
          <Link className="btn outline" to="/services">
            Explore services <ArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}
