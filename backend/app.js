import express from "express"
import cors from "cors"
import productRoutes from "./src/routes/productRoutes.js"
import cartRoutes from "./src/routes/cartRoutes.js"


const app = express()

app.use(cors())
app.use(express.json())


app.use("/api/products", productRoutes)
app.use("/api/cart", cartRoutes)

export default app