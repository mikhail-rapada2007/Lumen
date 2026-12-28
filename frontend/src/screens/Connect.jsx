import { useState } from 'react'
import { Alert, Button, Col, Form } from 'react-bootstrap'

export default function Connect() {
  const [done, setDone] = useState(false)
  return (
    <Col md={8} lg={6}>
      <h1 className="h3">Connect your LMS</h1>
      <Form onSubmit={(e) => { e.preventDefault(); setDone(true) }}>
        <Form.Group className="mb-3" controlId="lms">
          <Form.Label>LMS</Form.Label>
          <Form.Select>
            <option value="lms_a">Dummy LMS A</option>
            <option value="lms_b">Dummy LMS B</option>
          </Form.Select>
        </Form.Group>
        <Form.Group className="mb-3" controlId="token">
          <Form.Label>Access token</Form.Label>
          <Form.Control type="password" required />
        </Form.Group>
        <Button type="submit">Connect</Button>
      </Form>
      {done && <Alert variant="info" className="mt-3">Mock only: nothing was sent.</Alert>}
    </Col>
  )
}
