const db = require('../db')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken');
const { validationResult } = require('express-validator')
const { secret } = require('../config')

const generateAccessToken = (user_id, user_role) => {
    const payload = {
        user_id,
        user_role
    }

    return jwt.sign(payload, secret, {expiresIn: "30m"})
}

class AuthController {
    //##____REGISTRATION___##//
    async registration(req, res) {
        try {
            const errors = validationResult(req)
            if (!errors.isEmpty()){
                return res.status(400).json({message: "registration error:", errors})
            }

            const {full_name, birth_date, email, password, user_role} = req.body
            const canditate = await db.query(`SELECT * FROM users WHERE email = $1`, [email])
        
            if (canditate.rowCount != 0){
               return res.status(400).send("email already used")
            }

            const hashedPassword = await bcrypt.hash(password, 10)

            const newUser = await db.query(
                `INSERT INTO users (full_name, birth_date, email, password_hash, user_role) VALUES ($1, $2, $3, $4, $5) RETURNING user_id, email, user_role`,
                [full_name, birth_date, email, hashedPassword, "user"]
            )
            res.json(newUser.rows[0])
        } catch (e) {
            console.log(e)
            res.status(500).json({message: "registration error"})
        }
    }
    //##____LOGIN___##//
    async login(req, res){
        try{
            const {email, password} = req.body
            const canditate = await db.query(`SELECT * FROM users WHERE email = $1 AND is_active = true`, [email])

            if (canditate.rowCount === 0){
               return res.status(400).json({message: "wrong email or password"})
            }

            const user = canditate.rows[0]

            const checkPassword = await bcrypt.compare(password, user.password_hash)
            if (!checkPassword) {
                return res.status(400).json({message: "wrong email or password"})
            }

            const token = generateAccessToken(user.user_id, user.user_role)
            return res.json({token})

        } catch (e) {
            console.log(e)
            res.status(500).json({message: "login error"})
        }
            
    }
}

module.exports = new AuthController()