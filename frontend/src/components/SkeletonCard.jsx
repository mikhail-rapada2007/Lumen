import { Card, Placeholder } from 'react-bootstrap'

export default function SkeletonCard() {
  return (
    <Card className="h-100" aria-hidden="true">
      <Card.Body>
        <Placeholder as={Card.Title} animation="glow"><Placeholder xs={7} /></Placeholder>
        <Placeholder as={Card.Text} animation="glow">
          <Placeholder xs={10} /> <Placeholder xs={5} />
        </Placeholder>
      </Card.Body>
    </Card>
  )
}
