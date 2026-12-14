import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/axion")({
  beforeLoad: () => {
    throw redirect({ to: "/", statusCode: 301 });
  },
});
