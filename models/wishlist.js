const mongoose = require('mongoose')
const products = require('./products')

const wishlistSchema = new mongoose.Schema({
    userId : {
        type : mongoose.Types.ObjectId,
        ref : "users",
        required :[true,"user id is required"]
    },
    productId : {
        type : mongoose.Types.ObjectId,
        ref : "products",
        required : [true,"product id is required"]
    },
    isActive : {
        type : Boolean,
        default : true,
    }
},{timestamps : true})

module.exports = mongoose.model("wishlist",wishlistSchema)