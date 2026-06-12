import { createFileRoute } from "@tanstack/react-router";
import { StubPage } from "@/components/StubPage";
export const Route = createFileRoute("/analytics")({
  component: () => <StubPage title="Satellite Analytics" code="SA-07" blurb="Mission performance gauges and satellite health wheels." />,
});
