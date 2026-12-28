import { Container } from 'react-bootstrap'
import { Outlet } from 'react-router-dom'
import Sidebar from './Sidebar'

export default function Layout() {
  return (
    <div className="d-lg-flex min-vh-100">
      <Sidebar />
      <Container fluid as="main" className="p-3 p-lg-4 min-w-0">
        <Outlet />
      </Container>
    </div>
  )
}
