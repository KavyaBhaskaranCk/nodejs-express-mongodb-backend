const HttpStatusCode = require('../utils/status-code')
const users = require('../models/user')

const validateUser = async (req,res,next)=>{
    const {name,email,phoneNumber,address,password} = req.body
    if(!name){
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "name is required",
            status : HttpStatusCode.BAD_REQUEST
        })
    }
    if(name.length > 100){
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "name exceeds the maximum character"
        })
    }
    if(!email){
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "email is required",
            status : HttpStatusCode.BAD_REQUEST
        })
    }
    if(!phoneNumber){
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "phone number is required",
            status : HttpStatusCode.BAD_REQUEST
        })
    }
     if (!/^[6-9]\d{9}$/.test(phoneNumber)) {
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "inavlid phone number",
            status : HttpStatusCode.BAD_REQUEST
        })
    }
    if(!address){
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "address is required",
            status : HttpStatusCode.BAD_REQUEST
        })
    }
    if(address.length < 30){
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "address is too short",
            status : HttpStatusCode.BAD_REQUEST
        })
    }
    if(!password || password.length < 6){
        return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "password must have at least 6 characters",
            status : HttpStatusCode.BAD_REQUEST
        })
    }
        const existemail = await users.findOne({email : email})
        if(existemail){
            return res.status(HttpStatusCode.BAD_REQUEST).json({
                message : "email already exist, please try with another mail id",
                status : HttpStatusCode.BAD_REQUEST
            })
        }
next()
}

module.exports = validateUser
