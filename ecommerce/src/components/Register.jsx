import { useState } from "react";
import { Container, Form, Button, Card } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";

export default function Register() {

    const [username, setUsername] = useState("")
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState(null)
    const [success, setSuccess] = useState(null)

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()

        try {

            const response = await fetch("http://127.0.0.1:8000/register/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username: username,
                    email: email,
                    password: password
                })
            })

            const data = await response.json()

            if(response.ok){
                setSuccess("Usuario registrado correctamente")
                setError(null)

                setTimeout(()=>{
                    navigate("/login")
                },1500)

            }else{
                setError(data.error || "Error al registrar usuario")
                setSuccess(null)
            }

        } catch (error) {
            console.error(error)
            setError("Error de conexión con el servidor")
        }
    }

    return (
        <Container className="d-flex justify-content-center align-items-center mt-5">

            <Card style={{width:"400px", padding:"20px"}}>

                <h3 className="text-center mb-4">Crear Cuenta</h3>

                {error && <p style={{color:"red"}}>{error}</p>}
                {success && <p style={{color:"green"}}>{success}</p>}

                <Form onSubmit={handleSubmit}>

                    <Form.Group className="mb-3">
                        <Form.Label>Usuario</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Ingrese un usuario"
                            value={username}
                            onChange={(e)=>setUsername(e.target.value)}
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Email</Form.Label>
                        <Form.Control
                            type="email"
                            placeholder="Ingrese su email"
                            value={email}
                            onChange={(e)=>setEmail(e.target.value)}
                            required
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Contraseña</Form.Label>
                        <Form.Control
                            type="password"
                            placeholder="Ingrese una contraseña"
                            value={password}
                            onChange={(e)=>setPassword(e.target.value)}
                            required
                        />
                    </Form.Group>

                    <Button variant="success" type="submit" className="w-100 mb-3">
                        Registrarse
                    </Button>

                    <p className="text-center">
                        ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
                    </p>

                </Form>

            </Card>

        </Container>
    )
}