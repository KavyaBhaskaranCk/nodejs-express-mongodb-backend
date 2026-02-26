const express = require('express')
router = express.Router()

const {getAllProducts,getSingleProduct,storeProducts,updateProducts,deleteProduct} = require('../controllers/products-controller')
const validateProduct = require('../middleware/validateProduct')
const validateId = require('../utils/mongotypesrror')

router.get("/get",getAllProducts)
router.get("/get/:id",validateId,getSingleProduct)
router.post("/add",validateProduct,storeProducts)
router.put("/update/:id",validateId,updateProducts)
router.delete("/delete/:id",validateId,deleteProduct)

module.exports = router