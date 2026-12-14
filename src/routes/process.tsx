import { createFileRoute } from "@tanstack/react-router";
import { metadata } from "@/lib/site";
import { Intro } from "@/components/matrix-site";
export const Route = createFileRoute("/process")({
  head: metadata(
    "How we work | Matrix Root",
    "How we turn a founder’s idea into a prototype, a tested product and a launch plan.",
    "/process",
  ),
  component: Process,
});
const phases = [
  [
    "Define the problem",
    "Show us how your customers solve the problem today. We’ll choose one audience, sketch their workflow and agree on what would make the first release useful.",
  ],
  [
    "Test a prototype",
    "We’ll turn that workflow into a clickable design. You can put it in front of prospective users and watch where they hesitate before we commit to code.",
  ],
  [
    "Build together",
    "We’ll agree on milestones and share working versions for you to try. Each review is a chance to check the original goal and revise the backlog.",
  ],
  [
    "Launch and learn",
    "We’ll test the core tasks, deploy the release and walk you through the code and operating notes. Together we’ll review feedback and prioritise fixes.",
  ],
];
function Process() {
  return (
    <div className="wrap page">
      <Intro label="How we work" title="A founder’s guide to working with us">
        You make the product decisions. We help you weigh the trade-offs and turn those decisions
        into software.
      </Intro>
      {phases.map(([title, text], i) => (
        <section key={title} className="row">
          <h2>
            <em>0{i + 1}</em> {title}
          </h2>
          <p>{text}</p>
        </section>
      ))}
      <section className="row">
        <h2>Common questions</h2>
        <div>
          {[
            [
              "Do I need a technical co-founder?",
              "No. Bring a description of the problem and who faces it. We’ll explain the technical choices and what each means for your first release.",
            ],
            [
              "Can we start with just design?",
              "Yes. We can focus on a product brief or a prototype that you take to your own development team.",
            ],
            [
              "How much will a project cost?",
              "Cost and timing depend on the workflows, platforms and integrations involved. Share your goals, budget range and any deadlines so we can propose a scope.",
            ],
            [
              "Will Matrix Root own my startup?",
              "Via Hostel is our own venture. For independent projects, we discuss ownership, handover and any ongoing involvement with you before work begins.",
            ],
          ].map(([q, a]) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
