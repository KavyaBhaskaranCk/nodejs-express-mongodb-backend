const mongoose = require('mongoose')

const productSchema = new mongoose.Schema({
    name : {
        type : String,
        required : [true,"name is required"],
        trim : true,
        maxlength : [100,"maximum character length is 100"]
    },
    description : {
        type : String,
        required : [true,"product description is required"],
        trim : true,
        maxlength : [500,"maximum character length is 500"]
    },
    price : {
        type : String,
        required : [true,"price is required"],
        min : [0,"price cannot be negative"]
    },
    category : {
        type : String,
        required : [true,"category is required"]
    },
    stock : {
        type : Number,
        required : [true,"stock is required"],
        min : [0,"price cannot be negative"]
    },
    image : {
        type : String,
    },
    isActive : {
        type : Boolean,
        default : true
    }
},{timestamps : true})

module.exports = mongoose.model("products",productSchema)