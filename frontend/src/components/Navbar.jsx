import React from 'react'
import { useCart } from '../context/CartContext'
import { Link } from "react-router-dom"

const Navbar = () => {

    const { cart } = useCart()

    const totalItems = cart.reduce((acc, item) =>
        acc + item.quantity, 0)

    return (
        <div style={styles.nav}>
            <Link to="/">Ecom App</Link>

            <Link to="/cart" style={styles.cart}>
                🛒
                {totalItems > 0 && (
                    <span style={styles.badge}>{totalItems}</span>
                )}
            </Link>
        </div>
    )
}

const styles = {
    nav: {
        display: "flex",
        justifyContent: "space-between",
        padding: "10px",
        borderBottom: "1px solid #ccc",
    },
    cart: {
        position: "relative",
    },
    badge: {
        position: "absolute",
        top: "-10px",
        right: "-9px",
        background: "red",
        color: "white",
        borderRadius: "50%",
        padding: "2px 6px",
        fontSize: "11px",
    },
}

export default Navbar
