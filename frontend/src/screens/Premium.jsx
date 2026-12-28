import { Button, Card, Col, Row } from 'react-bootstrap'

const plans = [
  { name: 'Free', features: ['Task list', 'Priority suggestions', 'Card packs'] },
  { name: 'Premium', features: ['Everything in Free', 'AI assistant'] },
]

export default function Premium() {
  return (
    <>
      <h1 className="h3 mb-3">Plans</h1>
      <Row xs={1} md={2} className="g-3">
        {plans.map((p) => (
          <Col key={p.name}>
            <Card body className="h-100">
              <h2 className="h5">{p.name}</h2>
              <ul>{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
              {p.name === 'Premium' && <Button disabled>Payment coming soon</Button>}
            </Card>
          </Col>
        ))}
      </Row>
    </>
  )
}
