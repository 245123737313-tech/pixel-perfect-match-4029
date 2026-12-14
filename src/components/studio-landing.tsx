import { Venture } from "./venture";
import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { Collaborate, ServiceIcon } from "@/components/matrix-site";
import { services } from "@/lib/site";
export function Home() {
  return (
    <div className="wrap">
      <section className="hero">
        <div className="pitch">
          <span className="label">Open to collaborations</span>
          <h1>
            We build
            <br />
            software with
            <br />
            <em>founders.</em>
          </h1>
          <p>
            Matrix Root is a product studio and parent company. We build our own startups and
            partner with founders to bring their ideas to life.
          </p>
          <div className="actions">
            <Collaborate />
            <Link className="btn outline" to="/ventures">
              Our ventures <ArrowRight />
            </Link>
          </div>
        </div>
        <div className="art" aria-hidden="true">
          <div className="grid-paper" />
          <i />
          <i />
          <i />
          <i />
          <img src="/brand/stack.png" width="640" height="660" fetchPriority="high" alt="" />
        </div>
      </section>
      <section className="offer" aria-label="Services">
        {services.map((s, i) => (
          <Link key={s.slug} to="/services" hash={s.slug}>
            <ServiceIcon index={i} />
            <ArrowUpRight className="jump" />
            <h3>{s.name}</h3>
            <p>{s.summary}</p>
          </Link>
        ))}
      </section>
      <Venture />
      <section className="row company-story">
        <div>
          <span className="label">Working together</span>
          <h2>From first sketch to working software.</h2>
        </div>
        <div>
          <p>
            Have a product in mind? Start with a single customer task. We’ll help you test a
            prototype, build a first release and plan what comes next.
          </p>
          <Link to="/process" className="btn outline">
            How we work <ArrowRight />
          </Link>
        </div>
      </section>
    </div>
  );
}
