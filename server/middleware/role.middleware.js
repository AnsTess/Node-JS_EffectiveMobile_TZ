const jwt = require('jsonwebtoken')
const {secret} = require('../config')


module.exports = function (roles) {
    return function (req, res, next) {
        try{
            const token = req.headers.authorization.split(' ')[1]
                    const {user_role: userRole} = jwt.verify(token, secret)
                    if (!roles.includes(userRole)) {
                        return res.status(403).json({ message: "forbidden" })
                    }
                    next()
        } catch (e) {
            console.log(e)
            return res.status(500).json({message: "server error"})
        }
    }
}