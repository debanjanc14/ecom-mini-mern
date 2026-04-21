import express from "express"

import { 
    addToCart, 
    getCart, 
    updateQuantity, 
    removeFromCart
} from "../controllers/cartController.js"


const router = express.Router()


router.post("/", addToCart);
router.get("/", getCart);
router.put("/:id", updateQuantity);
router.delete("/:id", removeFromCart);

export default router;
