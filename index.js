const express = require('express')
const cors = require('cors')
const dotenv = require("dotenv").config();
const connectDB = require('./database/db')
const productRouter = require('./routes/product-router')
const userRouter = require('./routes/user-router')
const authRouter = require('./routes/auth-router')
const cartRouter = require('./routes/cart-router')
const orderRouter = require('./routes/order.router')
const wishlistRouter = require('./routes/wishlist-router')

const app = express()
const PORT = process.env.PORT || 5000;

// Database Connection
connectDB()

// Middleware
app.use(express.json())
app.use(cors({
  origin: "*", // React app
  credentials: true
}))


app.use("/api/products",productRouter)
app.use("/api/users",userRouter)
app.use("/api/auth",authRouter)
app.use("/api/cart",cartRouter)
app.use("/api/order",orderRouter)
app.use("/api/wishlist",wishlistRouter)

app.get('/api',(req,res)=>{
    return res.status(200).json({message : "Welcome to E-Cart", status : 200})
})

app.listen(PORT,()=>{
    console.log(`Server running port no :http://localhost:${PORT}`)
})