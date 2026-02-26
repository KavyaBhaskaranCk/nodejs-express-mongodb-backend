const mongoose = require('mongoose')

const cartSchema = new mongoose.Schema({
    userId:{
        type :mongoose.Types.ObjectId,
        ref:"users",
        required: [true,"userId is required"]
    },
    items : [{
        productId:{
            type:mongoose.Types.ObjectId,
            ref:"products",
            required:[true,"productId is required"]
        },
        quantity:{
            type : Number,
            default : 1,
            min : 1
        },
        price : {
            type : String,
            required :[true, "price is required"]
        }
    }],
    isActive : {
        type : Boolean,
        default : true
    }

},{timestamps :true})

module.exports = mongoose.model("carts",cartSchema)

