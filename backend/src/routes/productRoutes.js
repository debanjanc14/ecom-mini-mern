import express from "express"

import { getProducts } from "../controllers/productController.js"
import Product from "../models/Product.js";

const router = express.Router()


router.get("/", getProducts)

router.post("/", async (req, res) => {
  const product = await Product.create(req.body);
  res.json(product);
});

export default router