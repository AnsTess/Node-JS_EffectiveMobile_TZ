require('dotenv').config();
const express = require('express')
const cors = require('cors')
const authRouter = require('./routes/auth.routes')
const userRouter = require('./routes/user.routes')

const db = require('./db')
const bcrypt = require('bcrypt')

const PORT = process.env.PORT || 8080

const app = express()

async function createAdmin(){

    const checkAdmin = await db.query(`SELECT * FROM users WHERE user_role = 'admin'`)
    if(checkAdmin.rowCount == 0){
        const hash = await bcrypt.hash(process.env.DEFAULT_ADMIN_PASSWORD || 'admin', 10)

        await db.query(
          `INSERT INTO users (full_name, birth_date, email, password_hash, user_role)
           VALUES ($1, $2, $3, $4, 'admin')`,
          ['Default Admin', '01.01.2001', 'admin', hash]
        );
    }
}

createAdmin()

app.use(
  cors({
    origin: process.env.CLIENT_URL || "http://localhost:5173",
    credentials: true,
  })
);
app.use(express.json())
app.use(authRouter)
app.use(userRouter)

app.listen(PORT, () => console.log(`server started on port: ${PORT}`))