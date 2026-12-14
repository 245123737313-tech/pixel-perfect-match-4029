import { createFileRoute, redirect } from "@tanstack/react-router";
export const Route = createFileRoute("/incubator")({
  beforeLoad: () => {
    throw redirect({ to: "/ventures", statusCode: 301 });
  },
});
