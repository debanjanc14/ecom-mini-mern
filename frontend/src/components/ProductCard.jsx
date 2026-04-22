import { useState } from "react"
import { useCart } from "../context/CartContext"
import Spinner from "./Spinner"


const ProductCard = ({ product }) => {

    const { addToCart } = useCart()
    const [loading, setLoading] = useState(false)


    const handleAdd = async () => {
        setLoading(true)
        await addToCart(product._id)
        setLoading(false);
    }

    return (
        <>
            <div style={styles.card}>
                <img src={product.image} alt={product.name} style={styles.image} />
                <h3>{product.name}</h3>
                <p>₹ {product.price}</p>
                <button onClick={handleAdd} disabled={loading}>
                    {loading ? <Spinner /> : "Add to Cart"}
                </button>
            </div>
        </>
    )

}

const styles = {
    card: {
        border: "1px solid #ccc",
        padding: "10px",
        width: "200px",
        textAlign: "center",
    },
    image: {
        width: "100%",
        height: "150px",
        objectFit: "cover",
    },
};

export default ProductCard