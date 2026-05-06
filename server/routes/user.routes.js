const Router = require('express')
const router = new Router
const controller = require('../controller/user.controller')
const {check} = require('express-validator')

const authMiddleware = require('../middleware/auth.middleware')
const roleMiddleware = require('../middleware/role.middleware')
const userMiddleware = require('../middleware/user.middleware')

router.get('/users', authMiddleware, roleMiddleware(['admin']), controller.getUsers)
router.get('/users/:id', authMiddleware, userMiddleware, controller.getUserById)
router.put('/users/:id/block', authMiddleware, userMiddleware, controller.blockUser)

module.exports = router