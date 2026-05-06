const Router = require('express')
const router = new Router
const controller = require('../controller/auth.controller')
const {check} = require('express-validator')

router.post('/reg',
    [
        check('full_name', "name can not be empty").notEmpty(),
        check('birth_date', "birth date can not be empty").notEmpty(),
        check('email', "email invalid").isEmail(),
        check('password', "name can not be empty").notEmpty()
    ], controller.registration)
router.post('/log', controller.login)

module.exports = router
