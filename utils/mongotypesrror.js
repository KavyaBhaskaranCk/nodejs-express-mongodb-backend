const mongoose = require('mongoose')
const HttpStatusCode = require('../utils/status-code')

const validateId = async (req,res,next) => {
    try {
        const id = req.params.id
        if(!mongoose.Types.ObjectId.isValid(id)){
          return res.status(HttpStatusCode.BAD_REQUEST).json({
            message : "invalid id",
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
    next()
}

module.exports = validateId