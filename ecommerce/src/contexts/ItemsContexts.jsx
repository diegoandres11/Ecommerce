import { createContext, useState } from "react";
import { useCart } from "../contexts/CartContext";

export const ItemsContext= createContext()




export const Provider=({children})=>{
    const [items, setItems]=useState(JSON.parse(sessionStorage.getItem("carrito")) || [])

    const reset=()=>{
        setItems([])
    } 

    const addItem=(item)=>{
        const alreadyExits=items.some((i)=> i.id===item.id)
        if(alreadyExits){
            const transform = items.map((i)=>{
                if(i.id===item.id){
                    return{...i,quantity: i.quantity + item.quantity}
                }else{
                    return i
                }
            })
            setItems(transform)
        }else{
            addToCart(item.quantity)
            setItems((prev)=>[...prev,item])
        }
        sessionStorage.setItem("carrito",JSON.stringify(items))
    }

    const removeItem = (id) => {
        setItems(prevItems => prevItems.filter(item => item.id !== id));
    }
    return <ItemsContext.Provider value={{ addItem, items , reset, removeItem}}>{children}</ItemsContext.Provider>
}