const mongoose = require("mongoose");
const Cart = require("../models/cart");
const HttpStatusCode = require("../utils/status-code");

const addToCart = async (req, res) => {
  try {
    const { userId, productId, quantity = 1, price } = req.body;
    if (!userId || !productId) {
      return res.status(HttpStatusCode.BAD_REQUEST).json({
        message: "user id and product id are required",
        status: HttpStatusCode.BAD_REQUEST,
      });
    }
    let cart = await Cart.findOne({ userId, isActive: true });

    if (!cart) {
      cart = await Cart.create({
        userId,
        items: [{ productId, quantity, price }],
        isActive: true,
      });
    } else {
      const existingItem = cart.items.find(
        (item) => item.productId.toString() === productId,
      );
      if (existingItem) {
        existingItem.quantity += quantity;
      } else {
        cart.items.push({ productId, quantity, price });
      }
      await cart.save();
    }
    return res.status(HttpStatusCode.OK).json({
      message: "item added to cart",
      cart,
      status: HttpStatusCode.OK,
    });
  } catch (error) {
    console.log(error);
    return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
      message: "server error",
      status: HttpStatusCode.INTERNAL_SERVER_ERROR,
    });
  }
};


const getCart = async (req, res) => {
  try {
    const { userId } = req.params;

    // Validate userId
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({
        success: false,
        message: "Invalid userId",
      });
    }

    // Find active cart and populate product details
    const cart = await Cart.findOne({
      userId: new mongoose.Types.ObjectId(userId),
      isActive: true,
    }).populate("items.productId");

    // If no cart found
    if (!cart) {
      return res.status(200).json({
        success: true,
        items: [],
        totalPrice: 0,
      });
    }

    let totalPrice = 0;

    // Format items for frontend
    const formattedItems = cart.items.map((item) => {
      const product = item.productId;

      const price = product?.price || 0;
      const quantity = item.quantity || 0;

      totalPrice += price * quantity;

      return {
        _id: item._id,
        productId: product?._id,
        name: product?.name,
        image: product?.image,
        description: product?.description,
        price: price,
        quantity: quantity,
      };
    });

    return res.status(200).json({
      success: true,
      items: formattedItems,
      totalPrice,
    });

  } catch (error) {
    console.log(error);
    return res.status(500).json({
      success: false,
      message: "Server error",
    });
  }
};


const updateCartItem = async (req, res) => {
  try {
    const { productId, userId } = req.params;
    const { quantity } = req.body || {};
    const cart = await Cart.findOne({ userId, isActive: true });
    if (!cart) {
      return res.status(HttpStatusCode.NOT_FOUND).json({
        message: "cart not found",
        status: HttpStatusCode.NOT_FOUND,
      });
    }
    const item = cart.items.find(
      (item) => item.productId.toString() === productId,
    );
    if (!item) {
      return res.status(HttpStatusCode.NOT_FOUND).json({
        message: "item is not found in cart",
        status: HttpStatusCode.NOT_FOUND,
      });
    }
    item.quantity = quantity;
    await cart.save();
    return res.status(HttpStatusCode.OK).json({
      message: "Cart updated",
      cart,
    });
  } catch (error) {
    console.log(error);
    return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
      message: "server error",
      status: HttpStatusCode.INTERNAL_SERVER_ERROR,
    });
  }
};

const removeFromCart = async (req, res) => {
  try {
    const { userId, productId } = req.params;

    const cart = await Cart.findOne({ userId, isActive: true });
    if (!cart) {
      return res.status(HttpStatusCode.NOT_FOUND).json({
        message: "cart not found",
        status: HttpStatusCode.NOT_FOUND,
      });
    }
    cart.items = cart.items.filter(
      (item) => item.productId.toString() !== productId,
    );

    await cart.save();

    return res.status(HttpStatusCode.OK).json({
      message: "item removed from cart",
      status: HttpStatusCode.OK,
      cart,
    });
  } catch (error) {
    console.log(error);
    return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
      message: "server error",
      status: HttpStatusCode.INTERNAL_SERVER_ERROR,
    });
  }
};

module.exports = { addToCart, getCart, updateCartItem, removeFromCart };
