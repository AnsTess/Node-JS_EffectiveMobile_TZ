const db = require('../db')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');
//const { secret } = require('../config')

class UserController {
    //##____GetUsers___##//
    async getUsers(req, res) {
        try {
            const users = await db.query('SELECT user_id, full_name, birth_date, email, user_role, is_active FROM users')
            return res.json(users.rows)
        } catch (e) {
            console.log(e)
            return res.status(500).json({message: "error"})
        }
    }
    //##____GetUserById___##//
    async getUserById(req, res) {
        try {
            const id = req.params.id
            const users = await db.query('SELECT user_id, full_name, birth_date, email, user_role, is_active FROM users WHERE user_id = $1', [id])
            return res.json(users.rows)
        } catch (e) {
            console.log(e)
            return res.status(500).json({message: "error"})
        }
    }
    //##____BlockUser___##//
    async blockUser(req, res) {
        try {
            const id = req.params.id
            const users = await db.query('UPDATE users SET is_active = false WHERE user_id = $1 RETURNING user_id, email, user_role, is_active', [id])
            return res.json(users.rows)
        } catch (e) {
            console.log(e)
            return res.status(500).json({message: "error"})
        }
    }
}

module.exports = new UserController()