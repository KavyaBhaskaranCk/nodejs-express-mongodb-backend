const express = require('express')
router = express.Router()

const {getAllUser,getsingleUser,storeUser,updateUser,deleteUser} = require('../controllers/users-controller')
const validateUser = require('../middleware/validateUser')
const validateId = require('../utils/mongotypesrror')

router.get("/get",getAllUser)
router.get("/get/:id",validateId,getsingleUser)
router.post("/add",validateUser,storeUser)
router.put("/update/:id",validateId,validateUser,updateUser)
router.delete("/delete/:id",validateId,deleteUser)

module.exports = router
    