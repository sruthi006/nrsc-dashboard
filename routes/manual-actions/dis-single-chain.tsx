import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/manual-actions/dis-single-chain')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/manual-actions/dis-single-chain"!</div>
}
