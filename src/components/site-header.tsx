import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { useState } from "react";
import { navigation } from "@/lib/site";
export function Brand({ reverse = false }: { reverse?: boolean }) {
  return (
    <Link className="brand" to="/">
      <img src={reverse ? "/brand/reverse.svg" : "/brand/mark.svg"} width="49" height="28" alt="" />
      Matrix Root
    </Link>
  );
}
export function SiteHeader() {
  const [open, setOpen] = useState(false);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <div
        className="wrap top"
        onClick={(e) => {
          if ((e.target as Element).closest("a")) setOpen(false);
        }}
      >
        <Brand />
        <nav id="main-nav" aria-label="Main" className={open ? "opened" : ""}>
          {navigation.map(([to, label]) => (
            <Link key={to} to={to} activeOptions={{ exact: to === "/" }}>
              {label}
            </Link>
          ))}
        </nav>
        <Link to="/contact" className="btn dark">
          Let’s talk <ArrowUpRight />
        </Link>
        <button
          className="toggle"
          aria-controls="main-nav"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
