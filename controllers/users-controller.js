const users = require('../models/user')
const HttpStatusCode = require('../utils/status-code')

const getAllUser = async (req,res) => {
    try {
        const allUser = await users.find()
        if(allUser.length == 0){
            return res.status(HttpStatusCode.NOT_FOUND).json({
                message : "users not found",
                status : HttpStatusCode.NOT_FOUND
            })
        }else{
            return res.status(HttpStatusCode.OK).json({
                data : allUser,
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

const getsingleUser = async (req,res) => {
    try {
        const id = req.params.id
        const singleUser = await users.findById(id)
        if(singleUser){
            return res.status(HttpStatusCode.OK).json({
                data : singleUser,
                status : HttpStatusCode.OK
            })
        }
        else{
            return res.status(HttpStatusCode.NOT_FOUND).json({
                message : "user not found",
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

const storeUser = async (req,res) => {
    try {
        const {name,email,phoneNumber,address,password} = req.body
        const addUser = await users.create({name,email,phoneNumber,address,password})
        if(addUser){
            return res.status(HttpStatusCode.CREATED).json({
                data : addUser,
                message : "user added successfully",
                status : HttpStatusCode.CREATED
            })
        }else{
            return res.status(HttpStatusCode.BAD_REQUEST).json({
                message : "user could not added, please try after sometimes",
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

const updateUser = async (req,res) => {
    try {
        const id = req.params.id
        const {name,email,phoneNumber,address,password,isActive} = req.body
        const findUser = await users.findById(id)
        if(findUser){
            const updtUser =  await users.findByIdAndUpdate(id,{name,email,phoneNumber,address,password,isActive},{new : true})
            if(updtUser){
                return res.status(HttpStatusCode.OK).json({
                    data : updtUser,
                    message : "user updated successfully",
                    status : HttpStatusCode.OK
                })
            }else{
                return res.status(HttpStatusCode.BAD_REQUEST).json({
                    message : "user could not updated, please try after sometimes",
                    status : HttpStatusCode.BAD_REQUEST
                })
            }
        }else{
            return res.status(HttpStatusCode.NOT_FOUND).json({
                message : "user not found",
                status : HttpStatusCode.NOT_FOUND
            })
        }
    } catch (error) {
        console.log("error")
        return res.status(HttpStatusCode.INTERNAL_SERVER_ERROR).json({
            message : "server error",
            satus : HttpStatusCode.INTERNAL_SERVER_ERROR
        })
    }
}

const deleteUser = async (req,res) => {
    try {
        const id = req.params.id
        const findUser = await users.findById(id)
        if(findUser){
            const dltUser = await users.findByIdAndDelete(id)
            if(dltUser){
            return res.status(HttpStatusCode.OK).json({
                message : "user deleted successfully",
                status : HttpStatusCode.OK
            })
            }else{
            return res.status(HttpStatusCode.BAD_REQUEST).json({
                message : "user could not be deleted,please try after sometimes",
                status : HttpStatusCode.BAD_REQUEST
            })
            }
        }else{
            return res.status(HttpStatusCode.NOT_FOUND).json({
                message : "user not found",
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

module.exports = {getAllUser,getsingleUser,storeUser,updateUser,deleteUser}