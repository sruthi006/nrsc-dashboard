import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/StubPage";
export const Route = createFileRoute("/failed-jobs")({
  component: () => <StubPage title="Failed Jobs" code="FJ-03" blurb="Complete tactical log of failed workflow executions across all stations." />,
});
