import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/manual-actions/restart/RestartControls')(
  {
    component: RouteComponent,
  },
)

function RouteComponent() {
  return <div>Hello "/manual-actions/restart/RestartControls"!</div>
}
