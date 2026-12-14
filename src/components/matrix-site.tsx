import { Link, useLocation } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { SiteHeader, Brand } from "./site-header";
import { navigation, email, viaUrl, phone } from "@/lib/site";
export function SiteShell({ children }: { children: ReactNode }) {
  const path = useLocation({ select: (l) => l.pathname });
  return (
    <>
      <a href="#content" className="skip">
        Skip to content
      </a>
      <SiteHeader />
      <main id="content">{children}</main>
      <footer>
        <div className="wrap">
          {path !== "/contact" && path !== "/via-hostel" && (
            <div className="invite">
              <h2>What are you building?</h2>
              <Collaborate />
            </div>
          )}
          <div className="directory">
            <div>
              <Brand reverse />
              <p>Product studio and parent company for software startups.</p>
            </div>
            <div>
              <strong>Company</strong>
              {navigation.slice(1).map(([to, label]) => (
                <Link key={to} to={to}>
                  {label}
                </Link>
              ))}
            </div>
            <div>
              <strong>Resources</strong>
              <Link to="/journal">Founder journal</Link>
              <Link to="/brand">Brand assets</Link>
              <Link to="/via-hostel">Via Hostel overview</Link>
              <a href={viaUrl} target="_blank" rel="noopener noreferrer">
                Open Via Hostel ↗
              </a>
            </div>
            <div>
              <strong>Get in touch</strong>
              <Link to="/contact">Discuss a project</Link>
              <a href="tel:+918121358586">{phone}</a>
              <a href={"mailto:" + email}>Email us</a>
            </div>
          </div>
          <div className="foot fine">
            <span>© {new Date().getFullYear()} Matrix Root</span>
            <a href={"mailto:" + email}>{email}</a>
          </div>
        </div>
      </footer>
    </>
  );
}
export function Collaborate() {
  return (
    <Link className="btn orange" to="/contact">
      Build with us <ArrowUpRight />
    </Link>
  );
}
export function Intro({
  label,
  title,
  children,
}: {
  label: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="intro">
      <span className="label">{label}</span>
      <h1>
        {title}
        <em>.</em>
      </h1>
      <p>{children}</p>
    </div>
  );
}
export function ServiceIcon({ index }: { index: number }) {
  return (
    <svg
      width="56"
      height="56"
      viewBox="0 0 56 56"
      stroke="currentColor"
      strokeLinejoin="round"
      strokeWidth="1.65"
      fill="#fff"
      aria-hidden="true"
    >
      {index === 0 ? (
        <>
          <path d="M3 34 28 20 53 34 28 48Z" />
          <path fill="#ff932e" d="M3 26 28 12 53 26 28 40Z" />
          <path d="M3 18 28 4 53 18 28 32Z" />
          <path d="M20 18 28 14 36 18 28 22Z" fill="#ff932e" />
        </>
      ) : index === 1 ? (
        <>
          <path fill="#ff8921" d="M6 9H43V39H6Z" />
          <path d="M12 15H50V45H12Z M12 23H50 M16 19h2m2 0h2m2 0h2" />
          <path d="M30 30l16 8-7 2-3 8Z" fill="#ff8921" />
        </>
      ) : (
        <>
          <path d="M6 16 28 4 50 16 28 28Z" />
          <path d="M6 16V40L28 52V28Z" fill="#ff9124" />
          <path d="M28 52 50 40V16L28 28Z M17 10 39 22V33 M17 22V33L39 45" />
        </>
      )}
    </svg>
  );
}
