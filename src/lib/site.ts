export const navigation = [
  ["/", "Home"],
  ["/services", "Services"],
  ["/ventures", "Ventures"],
  ["/process", "Process"],
  ["/about", "About"],
] as const;
export const viaUrl = "https://zuno-inky.vercel.app/";
export const email = "matrixroottechnologies@gmail.com";
export const phone = "+91 81213 58586";
export function metadata(title: string, description: string, path: string) {
  const url = "https://matrixroot.tech" + path;
  return () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:url", content: url },
      { property: "og:image", content: "https://matrixroot.tech/brand/social.png" },
    ],
    links: [{ rel: "canonical", href: url }],
  });
}
export const services = [
  {
    slug: "strategy",
    name: "Product strategy",
    summary: "Choose a problem worth solving and decide what belongs in your first release.",
    detail:
      "Bring your customer interviews, a sketch or just a hunch. Together we’ll identify the riskiest assumption, plan a small test and write a product brief with a clear scope.",
    output: "A product brief, a validation plan and a prioritised feature list.",
  },
  {
    slug: "design",
    name: "UI/UX design",
    summary: "Turn your idea into a clickable prototype you can put in users’ hands.",
    detail:
      "We map the steps a user takes to finish one important task. Then we design the screens, test the flow with you and refine the confusing parts before development.",
    output: "User flows, an interactive prototype and reusable interface components.",
  },
  {
    slug: "development",
    name: "Software development",
    summary: "Build and launch a working web or mobile product, then improve it with feedback.",
    detail:
      "We build the core experience in small releases you can try along the way. We connect the interface to a backend, test the main workflows and help you deploy.",
    output: "A working first release, source code and a guide to running your product.",
  },
];
