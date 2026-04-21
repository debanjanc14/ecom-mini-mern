import API from "../services/api";
import { createContext, useContext, useEffect, useState } from "react";


const CartContext = createContext()


export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([])

    const fetchCart = async () => {
        const res = await API.get("/cart")
        setCart(res.data)
    }

    const addToCart = async (productId) => {
        await API.post("/cart", { productId })
        fetchCart()
    }

    const updateQuantity = async (id, quantity) => {
        await API.put(`/cart/${id}`, { quantity })
        fetchCart()
    }

    const removeFromCart = async (id) => {
        await API.delete(`/cart/${id}`)
        fetchCart()
    }
    useEffect(() => {
        fetchCart()
    }, [])

    return (
        <CartContext.Provider
            value={{ cart, addToCart, updateQuantity, removeFromCart }}
        >
            {children}
        </CartContext.Provider>
    )

}

export const useCart = () => useContext(CartContext)