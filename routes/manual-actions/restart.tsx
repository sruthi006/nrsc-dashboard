import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/manual-actions/restart')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/manual-actions/restart/restart"!</div>
}
