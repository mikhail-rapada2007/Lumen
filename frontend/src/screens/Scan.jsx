import { Form } from 'react-bootstrap'
import { useState } from 'react'

export default function Scan() {
  const [file, setFile] = useState(null)
  return (
    <>
      <h1 className="h3">Scan a document</h1>
      <Form.Group controlId="scan" className="col-12 col-md-8 col-lg-6">
        <Form.Label>Choose an image or PDF</Form.Label>
        <Form.Control type="file" accept="image/*,.pdf" onChange={(e) => setFile(e.target.files[0])} />
      </Form.Group>
      {file && <p className="mt-3">Selected: {file.name}</p>}
    </>
  )
}
