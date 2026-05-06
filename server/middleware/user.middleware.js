const jwt = require('jsonwebtoken')
const {secret} = require('../config')


module.exports = function (req, res, next) {
    try{
        const token = req.headers.authorization.split(' ')[1]
                const {user_role: userRole, user_id: userId} = jwt.verify(token, secret)
                if (userRole != "admin" && userId != req.params.id) {
                    return res.status(403).json({ message: "forbidden" })
                }
                next()
    } catch (e) {
        console.log(e)
        return res.status(500).json({message: "server error"})
    }
}