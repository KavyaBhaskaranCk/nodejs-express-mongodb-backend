const products = require('../models/products')
const HttpStatusCode = require('../utils/status-code')

const getAllProducts = async (req,res) => {
    try {
        const allProducts = await products.find()
        if(allProducts.length == 0){
            return res.status(HttpStatusCode.NOT_FOUND).json({
                message : "product not found",
                status : HttpStatusCode.NOT_FOUND
            })
        }
        else{
            return res.status(HttpStatusCode.OK).json({
                data : allProducts,
                status : HttpStatusCode.OK
            })
        }
        
    } catch (error) {
        console.log(error)
        return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
            message : "server error", 
            status : HttpStatusCode.INTERNAL_SERVER_ERROR
        })
    }
}

const getSingleProduct = async (req,res) => {
    try {
        const id = req.params.id
        const singleProduct = await products.findById(id)
        if(singleProduct){
            return res.status(HttpStatusCode.OK).json({
                data : singleProduct,
                status : HttpStatusCode.OK
            })
        }else{
            return res.status(HttpStatusCode.NOT_FOUND).json({
                message : "product not found",
                status : HttpStatusCode.NOT_FOUND
            })
        }
    } catch (error) {
        console.log(error)
        return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
            message : "server error",
            status : HttpStatusCode.INTERNAL_SERVER_ERROR
        })
    }
}

const storeProducts = async (req,res) => {
    try {
        const {name,description,price,category,stock,image} = req.body
        const addProduct = await products.create({name,description,price,category,stock,image})
        if(addProduct){
            return res.status(HttpStatusCode.CREATED).json({
                data : addProduct,
                message : "product added successfully",
                status : HttpStatusCode.CREATED
            })
        }else{
            return res.status(HttpStatusCode.BAD_REQUEST).json({
                message : "product not added",
                status : HttpStatusCode.BAD_REQUEST
            })
        }
    } catch (error) {
        console.log(error)
        return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
            message : "server error",
            status : HttpStatusCode.INTERNAL_SERVER_ERROR
        })
    }
}

const updateProducts = async (req,res) => {
    try {
        const id = req.params.id
        const {name,description,price,category,stock,image,isActive} = req.body
        const findProduct = await products.findById(id)
        if(findProduct){
            const updateProduct = await products.findByIdAndUpdate(id,{name,description,price,category,stock,image,isActive},{new : true})
            if(updateProduct){
                return res.status(HttpStatusCode.OK).json({
                    data : updateProduct,
                    message : "product updated successfully",
                    status : HttpStatusCode.OK
                })
            }else{
                return res.status(HttpStatusCode.BAD_REQUEST).json({
                    message : "product not updated, please try again later",
                    status : HttpStatusCode.BAD_REQUEST
                })
            }
        }
        else{
                return res.status(HttpStatusCode.NOT_FOUND).json({
                    message : "product not found",
                    status : HttpStatusCode.NOT_FOUND
                })
            }
    } catch (error) {
        console.log(error)
        return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
            message : "server error",
            status : HttpStatusCode.INTERNAL_SERVER_ERROR
        })
    }
    
}

const deleteProduct = async (req,res) => {
    try {
        const id = req.params.id
        const findProduct = await products.findById(id)
        if(findProduct){
            const deleteProduct = await products.findByIdAndDelete(id)
            if(deleteProduct){
                return res.status(HttpStatusCode.OK).json({
                    message : "product deleted successfully",
                    status : HttpStatusCode.OK
                })
            }else{
                return res.status(HttpStatusCode.BAD_REQUEST).json({
                    message : "product not deleted",
                    status : HttpStatusCode.BAD_REQUEST
                })
            }
        }
        else{
            return res.status(HttpStatusCode.NOT_FOUND).json({
                message : "product not found",
                status : HttpStatusCode.NOT_FOUND
        })
        }
    } catch (error) {
        console.log(error)
        return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
            message : "server error",
            status : HttpStatusCode.INTERNAL_SERVER_ERROR
        })
    }
}

module.exports = {getAllProducts,getSingleProduct,storeProducts,updateProducts,deleteProduct} 