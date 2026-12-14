import { createFileRoute } from "@tanstack/react-router";
import { Intro } from "@/components/matrix-site";
import { metadata } from "@/lib/site";
export const Route = createFileRoute("/journal")({
  head: metadata(
    "Founder journal | Matrix Root",
    "A practical guide to scoping your first software product.",
    "/journal",
  ),
  component: Journal,
});
function Journal() {
  return (
    <article className="wrap page">
      <Intro title="What belongs in your first release?" label="Founder journal">
        A useful first release answers one question about your customers. Try this exercise before
        you write a feature list.
      </Intro>
      {[
        [
          "Name one user",
          "Imagine you’re building a booking tool. “Small businesses” covers too many workflows. Start with a specific person, like a music teacher scheduling private lessons.",
        ],
        [
          "Follow one task",
          "Write down the shortest path from a student asking for a lesson to a confirmed time on the teacher’s calendar. That’s the first flow to prototype.",
        ],
        [
          "Set a test",
          "Ask a teacher to share the booking link with three students. Can they agree on a time without a follow-up message? Watch where they get stuck before adding payments or reminders.",
        ],
      ].map(([title, text]) => (
        <section key={title} className="row">
          <h2>{title}</h2>
          <p>{text}</p>
        </section>
      ))}
    </article>
  );
}
