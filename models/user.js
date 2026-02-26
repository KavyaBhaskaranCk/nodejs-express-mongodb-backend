const mongoose = require('mongoose')

const userSchema = new mongoose.Schema({
    name : {
        type : String,
        require : [true,"name is required"],
        trim : true,
        maxlength : [50,"maximum character length is 50"]
    },
    email : {
        type : String,
        required : [true,"email is required"],
        unique : true,
    },
    phoneNumber : {
        type : String,
        require : [true,"number is required"],
        min : [10,"minimum character length is 10"],

    },
    address : {
        type : String,
        require : [true,"address is required"],
        trim : true,
        maxlength : [150,"maximum character length is 50"]
    },
    password : {
        type : String,
        required : [true,"password is required"],
        minlength :[6,"maximum character length is 6"]
    },
    isActive : {
        type : Boolean,
        default : true
    } 
},{timestamps : true})

module.exports = mongoose.model("users",userSchema)