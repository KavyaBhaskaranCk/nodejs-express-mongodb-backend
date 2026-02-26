const express = require('express')
const router = express.Router()
const {addToCart,getCart,updateCartItem,removeFromCart} = require('../controllers/cart-controller')

router.post("/add",addToCart)
router.get("/:userId",getCart)
router.put("/update/:userId/:productId",updateCartItem)
router.delete("/remove/:userId/:productId",removeFromCart)

module.exports = router