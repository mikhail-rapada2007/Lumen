import { useState } from 'react'
import { Badge, Button, Col, Form, InputGroup, Row } from 'react-bootstrap'

export default function Assistant() {
  const [messages, setMessages] = useState([])
  const [text, setText] = useState('')
  const send = (e) => {
    e.preventDefault()
    if (!text.trim()) return
    setMessages([...messages, text])
    setText('')
  }
  return (
    <Row className="justify-content-center">
      <Col lg={8}>
        <h1 className="h3">Assistant <Badge bg="warning" text="dark">Premium</Badge></h1>
        <div className="border rounded p-3 mb-3 overflow-auto" style={{ height: '50vh' }}>
          {messages.length === 0 && <p className="text-muted">Ask for help with a task.</p>}
          {messages.map((m, i) => <p key={i} className="text-end text-break">{m}</p>)}
        </div>
        <Form onSubmit={send}>
          <InputGroup>
            <Form.Control aria-label="Message" value={text} onChange={(e) => setText(e.target.value)} />
            <Button type="submit">Send</Button>
          </InputGroup>
        </Form>
      </Col>
    </Row>
  )
}
