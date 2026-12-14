import { createFileRoute } from "@tanstack/react-router";
import { metadata } from "@/lib/site";
import { Home } from "@/components/studio-landing";
export const Route = createFileRoute("/")({
  head: metadata(
    "Matrix Root | Startup Product Studio",
    "Matrix Root builds software with founders and develops startups of its own, starting with Via Hostel.",
    "/",
  ),
  component: Home,
});
