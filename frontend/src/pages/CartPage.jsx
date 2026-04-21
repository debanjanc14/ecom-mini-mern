import { useCart } from "../context/CartContext"
import CartItem from "../components/CartItem"
import { useNavigate } from "react-router-dom"

const CartPage = () => {

  const navigate = useNavigate()

  const { cart } = useCart()

  const total = cart.reduce((acc, item) =>
    acc + item.productId.price * item.quantity, 0
  )
  return (
    <div>
      <div style={styles.header}>
        <h2>Cart</h2>
        <button onClick={() => navigate("/")}>
          Go to Products
        </button>
      </div>
      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        cart.map((item) => (
          <CartItem key={item._id} item={item} />
        ))
      )}
      <h3>Total: {total}</h3>
    </div>
  )
}

const styles = {
  header: {
    display: "flex",
    alignItems: "center",
    gap: "50px"

  }
}

export default CartPage
