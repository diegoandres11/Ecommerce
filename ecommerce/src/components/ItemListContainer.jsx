import { useState, useEffect } from "react"
import { Link, useParams } from "react-router-dom"
import { Container, Row, Col, Card, Button } from "react-bootstrap"
import './itemListContainer.css'

export default function ItemListContainer() {
  const { id } = useParams()   
  const [items, setItems] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchItems = async () => {
      try {
        setLoading(true)

        const url = id
          ? `http://127.0.0.1:8000/api/items/?talla=${id.toUpperCase()}`
          : "http://127.0.0.1:8000/api/items/"

        const res = await fetch(url)
        const data = await res.json()
        setItems(data)

      } catch (error) {
        console.error("Error al obtener items:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchItems()
  }, [id]) 

  if (loading) {
    return (
      <Container className="text-center">
        <img src="https://i.gifer.com/ZKZg.gif" alt="loading" />
      </Container>
    )
  }

  return (
    <Container id="contenedor">
      <h1 style={{ color: '#4b33a8' }}>
        {id ? `Productos talla ${id}` : "Productos"}
      </h1>

      <Row>
        {items.map((product) => (
          <Col md={4} key={product.id} className="mb-4">
            <Card id="card">
              <Card.Img
                variant="top"
                src={product.image}
                height="200"
              />
              <Card.Body className="card-body-custom">
                <Card.Text>{product.description}</Card.Text>

                <Link to={`/item/${product.id}`}>
                  <Button
                    variant="primary"
                    className="boton-card"
                  >
                    Ver más
                  </Button>
                </Link>
              </Card.Body>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  )
}