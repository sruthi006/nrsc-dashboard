import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/manual-actions/igs-dump-utility')({
  component: RouteComponent,
})

function RouteComponent() {
  return <div>Hello "/manual-actions/igs-dump-utility"!</div>
}
