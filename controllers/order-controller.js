const mongoose = require('mongoose')
const Order = require("../models/order")
const Cart = require('../models/cart')
const HttpStatusCode = require('../utils/status-code')


const placeOrder = async (req,res) => {
    try {
        const {userId} = req.params
        const cart = await Cart.findOne({
            userId:new mongoose.Types.ObjectId(userId), isActive :true
        })
        if(!cart || cart.items.length === 0){
            return res.status(HttpStatusCode.NOT_FOUND).json({
                message : "cart is empty",
                status : HttpStatusCode.NOT_FOUND
            })
        }
        let totalAmount = 0
        cart.items.forEach(item=>{
            totalAmount += item.price * item.quantity
        })

        const order = await Order.create({userId:new mongoose.Types.ObjectId(userId),
            items : cart.items,
            totalAmount
        })
        cart.isActive = false
        await cart.save()
        return res.status(HttpStatusCode.CREATED).json({
            message: "order placed successfully",
            status : HttpStatusCode.CREATED
        })
    } catch (error) {
        console.log(error)
        return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
            message : "server error",
            status : HttpStatusCode.INTERNAL_SERVER_ERROR
        })
    }
}

const getOrders = async (req, res) => {
  try {
    const { userId } = req.params

    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(HttpStatusCode.BAD_REQUEST).json({
        message: "Invalid user",
        status: HttpStatusCode.BAD_REQUEST
      })
    }

    const orders = await Order.find({
      userId: new mongoose.Types.ObjectId(userId),
      status: { $ne: "CANCELLED" }
    })

    return res.status(HttpStatusCode.OK).json({ orders })

  } catch (error) {
    console.log(error)
    return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
      message: "Server error",
      status: HttpStatusCode.INTERNAL_SERVER_ERROR
    })
  }
}

const cancellOrder = async (req, res) => {
  try {
    const { userId, orderId } = req.params

    console.log("userId:", userId, "orderId:", orderId)

    if (!mongoose.Types.ObjectId.isValid(userId) || !mongoose.Types.ObjectId.isValid(orderId)) {
      return res.status(HttpStatusCode.BAD_REQUEST).json({ message: "Invalid userId or orderId" })
    }

    const order = await Order.findOne({
      _id: new mongoose.Types.ObjectId(orderId),
      userId: new mongoose.Types.ObjectId(userId)
    })

    if (!order) {
      return res.status(HttpStatusCode.NOT_FOUND).json({
        message: "order not found",
        status: HttpStatusCode.NOT_FOUND
      })
    }

    if (order.status === "cancelled") {
      return res.status(HttpStatusCode.BAD_REQUEST).json({
        message: "order already cancelled",
        status: HttpStatusCode.BAD_REQUEST
      })
    }

    order.status = "cancelled"
    await order.save()

    return res.status(HttpStatusCode.OK).json({
      message: "Order cancelled successfully",
      status: HttpStatusCode.OK,
      order
    })
  } catch (error) {
    console.log(error)
    return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
      message: "server error",
      status: HttpStatusCode.INTERNAL_SERVER_ERROR
    })
  }
}

module.exports = {placeOrder,getOrders,cancellOrder}