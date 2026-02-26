const mongoose = require('mongoose')

const orderSchema = new mongoose.Schema({
    userId : {
        type : mongoose.Types.ObjectId,
        ref:"user",
        required : true
    },
    items : [
        {
            productId : {
                type : mongoose.Schema.ObjectId,
                ref:"products",
                required : true
            },
            quantity : {
                type : Number,
                required : true
            },
            price : {
                type : Number,
                require :true
            },
        }
    ],
    totalAmount:{
        type : Number,
        required :true
    },
    status : {
        type : String,
        default:"placed"
    }
},{timestamps :true})

module.exports = mongoose.model("orders",orderSchema)