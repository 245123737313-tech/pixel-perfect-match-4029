import { createFileRoute } from "@tanstack/react-router";
import { metadata, email, phone } from "@/lib/site";
import { ArrowUpRight, Mail, Phone } from "lucide-react";
export const Route = createFileRoute("/contact")({
  head: metadata(
    "Contact | Matrix Root",
    "Talk to Matrix Root about your startup idea by WhatsApp, email or phone.",
    "/contact",
  ),
  component: Contact,
});
function Contact() {
  return (
    <section className="wrap page contact">
      <div>
        <span className="label">Open to collaborations</span>
        <h1>
          Let’s talk<em>.</em>
        </h1>
        <p>
          Tell us who you’re building for and where you could use a hand. A rough idea is welcome.
        </p>
        <a href={"mailto:" + email}>
          <Mail />
          {email}
        </a>
        <a href="tel:+918121358586">
          <Phone />
          {phone}
        </a>
      </div>
      <form
        onSubmit={(e) => {
          e.preventDefault();
          const data = new FormData(e.currentTarget);
          const message =
            "Hi Matrix Root, I’m " +
            data.get("name") +
            ". I’d like to discuss " +
            data.get("topic") +
            ".\n\n" +
            data.get("idea");
          window.location.href = "https://wa.me/918121358586?text=" + encodeURIComponent(message);
        }}
      >
        <label>
          Your name
          <input
            required
            name="name"
            autoComplete="name"
            maxLength={90}
            placeholder="Full name"
            pattern=".*\S.*"
          />
        </label>
        <label>
          What would you like to discuss?
          <select name="topic">
            <option>building a new product</option>
            <option>product strategy</option>
            <option>UI/UX design</option>
            <option>software development</option>
            <option>Via Hostel</option>
            <option>another collaboration</option>
          </select>
        </label>
        <label>
          Tell us about your idea
          <textarea
            name="idea"
            required
            maxLength={1200}
            rows={5}
            placeholder="What are you working on?"
          />
        </label>
        <button className="btn orange">
          Continue to WhatsApp <ArrowUpRight />
        </button>
        <small>You can review your message in WhatsApp before sending.</small>
      </form>
    </section>
  );
}
