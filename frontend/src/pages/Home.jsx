import React, { useEffect, useState } from 'react'
import ProductCard from "../components/ProductCard"
import API from '../services/api';
import { useNavigate } from 'react-router-dom';

const Home = () => {

  const navigate = useNavigate()

  const [products, setProducts] = useState([]);

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products")
      console.log(res.data)
      setProducts(res.data)
    } catch (error) {
      console.error("Error fetching products", error);
    }
  }

  useEffect(() => {
    fetchProducts()
  }, [])

  return (
    <div>

      <div style={styles.header}>
        <h2>Products</h2>
        <button onClick={() => navigate("/cart")}>
          Go to Cart
        </button>
      </div>

      <div style={styles.container}>
        {products.map((product) => (
          <ProductCard key={product._id} product={product} />
        ))}
      </div>
    </div>
  )
}

const styles = {
  header: {
    display: "flex",
    alignItems: "center",
    gap: "50px"

  },
  container: {
    display: "flex",
    gap: "20px",
    flexWrap: "wrap",
  },
};

export default Home
