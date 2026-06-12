import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/StubPage";
export const Route = createFileRoute("/admin")({
  component: () => <StubPage title="Admin Control Center" code="AC-09" blurb="Operator credentials, role assignments and secure command authorization." />,
});
