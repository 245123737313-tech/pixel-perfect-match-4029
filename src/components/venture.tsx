import { Link } from "@tanstack/react-router";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { viaUrl } from "@/lib/site";
export function OpenVia() {
  return (
    <a className="btn via-button" href={viaUrl} target="_blank" rel="noopener noreferrer">
      Open Via Hostel <ArrowUpRight />
    </a>
  );
}
export function Venture() {
  return (
    <section className="feature">
      <div>
        <span className="label">Live venture</span>
        <h2>Via Hostel</h2>
        <p>
          Our first company builds software for hostel owners, staff and residents. Via Hostel
          brings room assignments, payments and everyday requests into one place.
        </p>
        <div className="actions">
          <OpenVia />
          <Link className="more" to="/via-hostel">
            Product tour <ArrowRight size={18} />
          </Link>
        </div>
      </div>
      <a
        href={viaUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="via"
        aria-label="Open Via Hostel in a new tab"
      >
        <img width="434" height="94" src="/via-hostel/via-hostel-inverse.svg" alt="Via Hostel" />
        <ArrowUpRight />
      </a>
    </section>
  );
}
