import { useContext, useState, useEffect } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { Container } from "react-bootstrap"
import Card from "react-bootstrap/Card"
import Button from "react-bootstrap/Button"
import { ItemsContext } from "../contexts/ItemsContexts"
import { AuthContext } from "../contexts/AuthContext"
import { toast } from "react-toastify"

export default function ItemDetailContainer() {
	const { user } = useContext(AuthContext)
	const { addItem } = useContext(ItemsContext)

	const [item, setItem] = useState(null)
	const [loading, setLoading] = useState(true)

	const { id } = useParams()
	const navigate = useNavigate()

	// 🛒 Comprar camiseta
	const comprarCamiseta = async (item) => {
		try {
			const res = await fetch(`http://localhost:8000/comprar/${item.id}/`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Token ${user.token}` // o Bearer
	},
			})

			const data = await res.json()

			if (res.ok) {
				toast.success(`¡Felicidades! Compraste la camiseta de ${item.description}`)

				// Esperar para mostrar el toast
				setTimeout(() => navigate("/"), 1000)
			} else {
				toast.error(data.error || "Error en la compra")
			}
		} catch (error) {
			console.error(error)
			toast.error("Error del servidor")
		}
	}

	// 🛍️ Manejar compra
	const handleBuy = () => {
		if (!user) {
			toast.info("Debes iniciar sesión para comprar")
			navigate("/login")
			return
		}

		comprarCamiseta(item)
	}

	// ➕ Agregar al carrito (si lo usas)
	const onAdd = (count) => {
		setItem((prev) => ({
			...prev,
			stock: prev.stock - count,
		}))

		addItem({ ...item, quantity: count })
	}

	// 📦 Obtener producto
	useEffect(() => {
		const fetchItem = async () => {
			setLoading(true)
			try {
				const res = await fetch(`http://127.0.0.1:8000/api/items/${id}/`)
				const data = await res.json()
				setItem(data)
			} catch (error) {
				console.error("Error al obtener el item:", error)
			} finally {
				setLoading(false)
			}
		}

		fetchItem()
	}, [id])

	// ⏳ Loading
	if (loading) {
		return (
			<Container>
				<img src="https://i.gifer.com/ZKZg.gif" alt="loading" />
			</Container>
		)
	}

	// ⚠️ Seguridad extra
	if (!item) {
		return <Container>No se encontró el producto</Container>
	}

	return (
		<Container id="contenedor" className="mt-4" style={{ paddingBottom: "190px" }}>
			<h1>Producto</h1>

			<Card
				style={{
					display: "flex",
					flexDirection: "row",
					backgroundColor: "#4b33a8",
					border: "none",
				}}
				className="text-white"
			>
				<img src={item.image} height={270} width={400} alt={item.description} />

				<div
					style={{
						display: "flex",
						flexDirection: "column",
						marginLeft: "20%",
						alignItems: "center",
					}}
				>
					<Card.Text>{item.description}</Card.Text>

					<Card.Text>Precio: ${item.price}</Card.Text>

					<Button variant="light" className="mt-3" onClick={handleBuy}>
						Comprar
					</Button>
				</div>
			</Card>
		</Container>
	)
}