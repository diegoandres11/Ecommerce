import { useState } from 'react'
import './App.css'
import ItemListContainer from "./components/ItemListContainer"
import NavBar from "./components/NavBar"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import Error404 from "./components/Error404.jsx"
import ItemDetailContainer from "./components/ItemDetailContainer.jsx"
import {Provider} from "./contexts/ItemsContexts.jsx"
import { CartProvider } from './contexts/CartContext.jsx'
import Login from "./components/Login.jsx"
import Register from "./components/Register.jsx"
import { AuthProvider } from "./contexts/AuthContext.jsx"
import { ToastContainer } from "react-toastify";
import 'react-toastify/dist/ReactToastify.css';




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <AuthProvider>
      <BrowserRouter>
      <CartProvider>
        <Provider>
        <NavBar/>
        <Routes>
          <Route path="/" element={<ItemListContainer/>} />
          <Route path="/login" element={<Login/>}/>
          <Route path="/register" element={<Register/>} />
          <Route path="/category/:id" element={<ItemListContainer/>} />
          <Route path="/item/:id" element={<ItemDetailContainer/>}/>
          <Route path="*" element={<Error404 />} />
        </Routes>
      </Provider>
      </CartProvider>
      </BrowserRouter>
      </AuthProvider>

      
      <ToastContainer 
        position="top-right" 
        autoClose={3000} 
        hideProgressBar={false} 
        newestOnTop={false} 
        closeOnClick 
        rtl={false} 
        pauseOnFocusLoss 
        draggable 
        pauseOnHover
      />
    </>
      
  )

  
}

export default App
