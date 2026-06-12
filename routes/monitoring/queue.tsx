import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/monitoring/queue')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/monitoring/queue"!</div>
}
