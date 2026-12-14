import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { BedDouble, Wallet, MessagesSquare, ArrowLeft } from "lucide-react";
import { OpenVia } from "@/components/venture";
import { metadata } from "@/lib/site";
export const Route = createFileRoute("/via-hostel")({
  head: metadata(
    "Via Hostel | Hostel management software",
    "Manage rooms, track payments and coordinate maintenance with Via Hostel, a Matrix Root venture.",
    "/via-hostel",
  ),
  component: Product,
});
const roles = [
  {
    role: "Owners",
    title: "See what’s happening across properties.",
    items: [
      "Check which rooms have space before confirming a booking.",
      "Review rent payments and expenses by property.",
      "Assign staff responsibilities and manage access.",
    ],
  },
  {
    role: "Staff",
    title: "Keep daily operations moving.",
    items: [
      "Check room assignments for arriving residents.",
      "Follow up on complaints and maintenance requests.",
      "Share notices and update the food menu.",
    ],
  },
  {
    role: "Residents",
    title: "Stay in touch with your hostel.",
    items: [
      "Check notices from the hostel team.",
      "View the food menu before heading to the dining hall.",
      "Report a problem with your room.",
    ],
  },
] as const;
function Product() {
  const [index, select] = useState(0);
  const current = roles[index] ?? roles[0];
  return (
    <div className="product">
      <div className="wrap">
        <div className="product-bar">
          <Link to="/ventures" className="more">
            <ArrowLeft size={18} /> Matrix Root ventures
          </Link>
          <OpenVia />
        </div>
        <section className="product-hero">
          <div>
            <img src="/via-hostel/via-hostel.svg" width="215" alt="Via Hostel" />
            <h1>One place to run your hostel.</h1>
            <p>
              From the first booking to the next rent payment, Via Hostel connects owners, staff and
              residents.
            </p>
            <OpenVia />
          </div>
          <div className="product-board">
            <img width="64" src="/via-hostel/app-tile.svg" alt="" />
            <h2>Inside Via Hostel</h2>
            {(
              [
                [BedDouble, "Rooms", "Bookings and availability"],
                [Wallet, "Finances", "Payments and expenses"],
                [MessagesSquare, "Daily operations", "Notices and complaints"],
              ] as const
            ).map(([Icon, title, description]) => (
              <div key={title}>
                <Icon />
                <div>
                  <strong>{title}</strong>
                  <span>{description}</span>
                </div>
              </div>
            ))}
          </div>
        </section>
        <section className="row tour">
          <div>
            <h2>Find your role</h2>
            <div className="roles">
              {roles.map(({ role }, i) => (
                <button key={role} aria-pressed={index === i} onClick={() => select(i)}>
                  {role}
                </button>
              ))}
            </div>
          </div>
          <div aria-live="polite">
            <h3>{current.title}</h3>
            <ul>
              {current.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
