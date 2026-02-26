const express = require('express')
const router = express.Router()

const {register,login} = require('../controllers/auth-controller')
const validateUser = require('../middleware/validateUser')

router.post("/register",validateUser,register)
router.post("/login",login)

module.exports = router