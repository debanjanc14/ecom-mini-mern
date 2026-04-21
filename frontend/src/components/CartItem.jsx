import { useCart } from '../context/CartContext'

const CartItem = ({ item }) => {

    console.log("Cart Item:", item);

    const { updateQuantity, removeFromCart } = useCart()

    const handleIncrease = () => {
        updateQuantity(item._id, item.quantity + 1)
    }
    const handleDecrease = () => {
        if (item.quantity > 1) {
            updateQuantity(item._id, item.quantity - 1)
        }
    }

    return (
        <div style={styles.card}>
            
            <img src={item.productId.image} alt={item.productId.name} style={styles.image} />

            <div>
                <h4>{item.productId.name}</h4>
                <p>₹ {item.productId.price}</p>

                <div style={styles.controls}>
                    <button onClick={handleDecrease}>-</button>
                    <span>{item.quantity}</span>
                    <button onClick={handleIncrease}>+</button>
                </div>

                <button onClick={() => removeFromCart(item._id)}>
                    Remove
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
