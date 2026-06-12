import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/StubPage";
export const Route = createFileRoute("/health")({
  component: () => <StubPage title="System Health" code="SH-08" blurb="Infrastructure diagnostics across ground stations and processing clusters." />,
});
