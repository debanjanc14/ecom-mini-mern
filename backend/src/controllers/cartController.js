import Cart from "../models/Cart.js";


export const addToCart = async(req, res) => {
    const { productId } = req.body

    const existing = await Cart.findOne({ productId })

    if(existing) {
        existing.quantity += 1
        await existing.save()
        return res.json(existing)
    }

    const cartItem = await Cart.create({ productId })
    res.json(cartItem)
}

export const getCart = async(req, res) => {
    const cart = await Cart.find().populate("productId")
    res.json(cart)
}


export const updateQuantity = async( req, res) => {
    const { id } = req.params
    const { quantity } = req.body

    const item = await Cart.findByIdAndUpdate(
        id, { quantity }, { new: true }
    )
    res.json(item)
}

export const removeFromCart = async(req, res) => {
    const { id } = req.params

    await Cart.findByIdAndDelete(id)
    res.json({ message: "Item removed" })
}