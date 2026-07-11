import { useState, useContext } from "react"; 
import { Container, Form, Button, Card } from "react-bootstrap";
import { useNavigate, Link } from "react-router-dom";
import { AuthContext } from "../contexts/AuthContext";
import { toast } from "react-toastify";

export default function Login() {

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState(null);

    const { setUser } = useContext(AuthContext); // 🔥 IMPORTANTE
    const navigate = useNavigate();

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null);

        try {
            const response = await fetch("http://127.0.0.1:8000/login/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({
                    username,
                    password
                })
            });

            const data = await response.json();

            console.log("LOGIN RESPONSE:", data); // 🔍 DEBUG

            if (response.ok) {
                // ⚠️ Ajusta según lo que devuelve tu backend
                const userData = data.user || data;

                // ✅ Guardar en localStorage
                sessionStorage.setItem("user", JSON.stringify(userData));

                // ✅ Guardar en contexto
                setUser(userData);

                toast.success("Inicio de sesión exitoso");

                navigate("/");
            } else {
                setError(data.error || "Usuario o contraseña incorrectos");
            }

        } catch (error) {
            console.error(error);
            setError("Error al iniciar sesión");
        }
    };

    return (
        <Container className="d-flex justify-content-center align-items-center mt-5">

            <Card style={{ width: "400px", padding: "20px" }}>
                
                <h3 className="text-center mb-4">Iniciar Sesión</h3>

                {error && <p style={{ color: "red" }}>{error}</p>}

                <Form onSubmit={handleSubmit}>

                    <Form.Group className="mb-3">
                        <Form.Label>Usuario</Form.Label>
                        <Form.Control
                            type="text"
                            placeholder="Ingrese su usuario"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                    </Form.Group>

                    <Form.Group className="mb-3">
                        <Form.Label>Contraseña</Form.Label>
                        <Form.Control
                            type="password"
                            placeholder="Ingrese su contraseña"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                        />
                    </Form.Group>

                    <Button variant="primary" type="submit" className="w-100">
                        Iniciar sesión
                    </Button>

                    <div className="text-center mt-3">
                        <span>¿No tienes cuenta? </span>
                        <Link to="/register">Registrarse</Link>
                    </div>

                </Form>

            </Card>

        </Container>
    );
}