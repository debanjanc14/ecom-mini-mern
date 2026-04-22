import { useState } from 'react';
import { useCart } from '../context/CartContext'
import Spinner from './Spinner';

const CartItem = ({ item }) => {

    console.log("Cart Item:", item);

    const { updateQuantity, removeFromCart } = useCart()
    const [loading, setLoading] = useState(false)


    const handleIncrease = async () => {
        setLoading(true)
        await updateQuantity(item._id, item.quantity + 1)
        setLoading(false)

    }
    const handleDecrease = async () => {
        if (item.quantity > 1) {
            setLoading(true);
            await updateQuantity(item._id, item.quantity - 1)
            setLoading(false)

        }
    }

    const handleRemove = async () => {
        setLoading(true);
        await removeFromCart(item._id);
        setLoading(false);
    };

    return (
        <div style={styles.card}>

            <img src={item.productId.image} alt={item.productId.name} style={styles.image} />

            <div>
                <h4>{item.productId.name}</h4>
                <p>₹ {item.productId.price}</p>

                <div style={styles.controls}>
                    <button onClick={handleDecrease} disabled={loading}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={handleIncrease} disabled={loading}>+</button>
                </div>

                <button onClick={handleRemove} disabled={loading}>
                    {loading ? <Spinner /> : "Remove"}
                </button>
            </div>
        </div>
    )
}

const styles = {
    card: {
        display: "flex",
        gap: "15px",
        border: "1px solid #ccc",
        padding: "10px",
        marginBottom: "10px",
        alignItems: "center",
    },
    image: {
        width: "100px",
        height: "100px",
        objectFit: "cover",
    },
    controls: {
        display: "flex",
        gap: "10px",
        alignItems: "center",
        margin: "10px 0",
    },
};


export default CartItem
