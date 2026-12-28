import { useState } from 'react'
import { Button, Nav, Offcanvas } from 'react-bootstrap'
import { NavLink } from 'react-router-dom'
import { BarChart, Calendar, Check2, FileText, Gear, House, Inbox, List, Phone, Shop, Stars } from 'react-bootstrap-icons'

const links = [
  ['/', 'Dashboard', House],
  ['/calendar', 'Calendar', Calendar],
  ['/tasks', 'Tasks', Check2],
  ['/grades', 'Grades', BarChart],
  ['/inbox', 'Inbox', Inbox],
  ['/cards', 'Cards', Phone],
  ['/store', 'Store', Shop],
  ['/assistant', 'AI Assistant · Premium', Stars],
  ['/ocr', 'OCR · Premium', FileText],
]

export default function Sidebar() {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)
  const item = ([to, label, Icon]) => (
    <Nav.Link key={to} as={NavLink} to={to} end={to === '/'} onClick={close}
      className="d-flex align-items-center gap-2 px-2">
      <Icon aria-hidden="true" className="flex-shrink-0" /> {label}
    </Nav.Link>
  )

  return (
    <aside className="sidebar flex-shrink-0">
      <div className="d-flex d-lg-none align-items-center justify-content-between p-3">
        <span className="brand">✦ LUMEN</span>
        <Button variant="outline-secondary" aria-label="Open menu" onClick={() => setOpen(true)}>
          <List />
        </Button>
      </div>
      <Offcanvas show={open} onHide={close} responsive="lg" aria-label="Main menu">
        <Offcanvas.Header closeButton>
          <Offcanvas.Title className="brand">✦ LUMEN</Offcanvas.Title>
        </Offcanvas.Header>
        <Offcanvas.Body className="d-flex flex-column flex-grow-1 p-lg-2">
          <div className="brand d-none d-lg-block px-2 py-2">✦ LUMEN</div>
          <Nav className="flex-column gap-1">{links.map(item)}</Nav>
          <Nav className="flex-column mt-auto">{item(['/settings', 'Settings', Gear])}</Nav>
        </Offcanvas.Body>
      </Offcanvas>
    </aside>
  )
}
