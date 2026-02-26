const express = require('express')
const router = express.Router()


const {addToWishlist,getWishlist,removeWishlist} = require('../controllers/wishlist-controllers')

router.post("/add/:userId",addToWishlist)
router.get("/get/:userId",getWishlist)
router.put("/remove/:userId",removeWishlist)

module.exports = router