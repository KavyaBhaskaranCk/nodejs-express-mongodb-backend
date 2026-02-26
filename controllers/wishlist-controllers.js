const { default: mongoose } = require("mongoose")
const wishlist = require("../models/wishlist")
const HttpStatusCode = require('../utils/status-code')

const addToWishlist = async (req,res) => {
    try {
        const {productId} = req.body
        const userId = req.params.userId
        if (!(mongoose.Types.ObjectId.isValid(userId)) ||
            !(mongoose.Types.ObjectId.isValid(productId))){
            return res.status(HttpStatusCode.BAD_REQUEST).json({
                message : "Invalid Id",
                status : HttpStatusCode.BAD_REQUEST
            })
        }
        const alreadyAdded = await wishlist.findOne({
            userId,
            productId
        })
        if(alreadyAdded){
            return res.status(HttpStatusCode.BAD_REQUEST).json({
                message : "product already added to wishlist",
                status : HttpStatusCode.BAD_REQUEST
            })
        }
        const addWishlist = await wishlist.create({
            userId,
            productId
        })
        if(addToWishlist){
            return res.status(HttpStatusCode.OK).json({
                message : "product added to wishlist",
                status : HttpStatusCode.OK
            })
        }
        else if(addToWishlist.status === true){
            return res.status(HttpStatusCode.BAD_REQUEST).json({
                message : "Product already added to wishlist",
                status : HttpStatusCode.BAD_REQUEST
            })
        }
        else{
            return res.status(HttpStatusCode.BAD_REQUEST).json({
                message : "something went wrong , please try again",
                status : HttpStatusCode.BAD_REQUEST
            })
        }
    } catch (error) {
        console.log(error)
        return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
            message: "server error",
            status : HttpStatusCode.INTERNAL_SERVER_ERROR
        })
    }
}

const getWishlist = async (req,res) => {
    try {
        const userId = req.params.userId
        if(!(mongoose.Types.ObjectId.isValid(userId))){
            return res.status(HttpStatusCode.BAD_REQUEST).json({
                message : "invalid userId",
                status : HttpStatusCode.BAD_REQUEST
        })
        }
        const getList = await wishlist.find({userId})
        .populate("productId")
        .sort({createdAt : -1})

        return res.status(HttpStatusCode.OK).json({
            message : "Wishlist fetched",
            getList,
            status : HttpStatusCode.OK
        })

    } catch (error) {
        console.log(error)
        return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
            message: "server error",
            status : HttpStatusCode.INTERNAL_SERVER_ERROR
        })
    }
}

const removeWishlist = async (req,res) => {
    try {
        const userId = req.params.userId
        const {productId} = req.body
        if (!(mongoose.Types.ObjectId.isValid(userId)) ||
            !(mongoose.Types.ObjectId.isValid(productId))){
            return res.status(HttpStatusCode.BAD_REQUEST).json({
                message : "Invalid Id",
                status : HttpStatusCode.BAD_REQUEST
            })
        }
        const removeList = await wishlist.findOneAndDelete({
            userId,
            productId
        })
        if(!removeList){
            return res.status(HttpStatusCode.NOT_FOUND).json({
                message : "product not found in wishlist",
                status : HttpStatusCode.NOT_FOUND
            })
        }
        return res.status(HttpStatusCode.OK).json({
            message : "product removed from wishlist",
            status : HttpStatusCode.OK
        })

    } catch (error) {
        console.log(error)
        return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
            message: "server error",
            status : HttpStatusCode.INTERNAL_SERVER_ERROR
        })
    }
}
module.exports = {addToWishlist,getWishlist,removeWishlist}