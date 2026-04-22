import API from "../services/api";
import toast from "react-hot-toast";
import { createContext, useContext, useEffect, useState } from "react";


const CartContext = createContext()


export const CartProvider = ({ children }) => {
    const [cart, setCart] = useState([])

    const fetchCart = async () => {
        const res = await API.get("/cart")
        setCart(res.data)
    }

    const addToCart = async (productId) => {
        try {
            await API.post("/cart", { productId })
            fetchCart()
            toast.success("Item added to the Cart")
        } catch (error) {
            toast.error("Failed to add Item")
        }
    }

    const updateQuantity = async (id, quantity) => {
        await API.put(`/cart/${id}`, { quantity })
        fetchCart()
    }

    const removeFromCart = async (id) => {
        try {
            await API.delete(`/cart/${id}`)
            fetchCart()
            toast.success("Item removed")
        } catch (error) {
            toast.error("Failed to remove item")
        }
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