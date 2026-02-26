const express = require('express')
const router = express.Router()

const {placeOrder,getOrders,cancellOrder}= require('../controllers/order-controller')

router.post("/:userId",placeOrder)
router.get("/:userId",getOrders)
router.put("/cancel/:userId/:orderId",cancellOrder)

module.exports = router