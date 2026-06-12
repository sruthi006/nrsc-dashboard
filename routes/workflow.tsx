import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/StubPage";
export const Route = createFileRoute("/workflow")({
  component: () => <StubPage title="Workflow Monitor" code="WM-02" blurb="Live pipeline orchestration across all active satellite passes." />,
});
