import { createFileRoute, Outlet } from '@tanstack/react-router'
import { Layout } from '../../components/profile/layout'

export const Route = createFileRoute('/profile')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <Layout>
        <Outlet /> 
    </Layout>
  )
}
