const db = require('./db')
const bcrypt = require('bcrypt')

class CreateAdmin{
async createAdmin(){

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
}

module.exports = new CreateAdmin()
