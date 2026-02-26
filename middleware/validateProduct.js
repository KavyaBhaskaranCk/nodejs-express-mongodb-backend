const mongoose = require("mongoose")
const products = require("../models/products")
const HttpStatusCode = require("../utils/status-code")

const validateProduct = async (req,res,next)=>{
    try{
    const {name,description,price,category,stock,image} = req.body
    if(!name || !name.trim()){
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "name is required",
            status : HttpStatusCode.BAD_REQUEST
        })
    }
    if(name.length > 100){
         return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "name exceeds the maximum character",
            status : HttpStatusCode.BAD_REQUEST
            })
        }
    const existProduct = await products.findOne({name})
    if(existProduct){
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "product name already exists",
            status : HttpStatusCode.BAD_REQUEST
        })
    }
    if(!description || !description.trim()){
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "description is required",
            status : HttpStatusCode.BAD_REQUEST
        })
    }
    if(description.length < 20){
            return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "description is too short",
            status : HttpStatusCode.BAD_REQUEST
        })
    }
    if(price === undefined || price <=0 ){
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "price is required",
            status : HttpStatusCode.BAD_REQUEST
        })
    }
    if(!category || !category.trim()){
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "category is required",
            status : HttpStatusCode.BAD_REQUEST
        })
    }
    if(!image  || !image.trim()){
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "image is required",
            status : HttpStatusCode.BAD_REQUEST
        })
    }
    if(!stock){
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "stock is required",
            status : HttpStatusCode.BAD_REQUEST
        })
    }

    next()
}
catch(error){
    console.log(error)
    return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
        message : "server error",
        status : HttpStatusCode.INTERNAL_SERVER_ERROR
    })
}
}



module.exports = validateProduct