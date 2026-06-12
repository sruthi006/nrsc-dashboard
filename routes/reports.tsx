import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/StubPage";
export const Route = createFileRoute("/reports")({
  component: () => <StubPage title="Reports" code="RP-10" blurb="Compiled mission reports and post-recovery debriefs ready for export." />,
});
