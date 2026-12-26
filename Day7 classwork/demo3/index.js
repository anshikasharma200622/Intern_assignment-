const mysql = require('mysql2/promise')
const dotenv = require('dotenv')
dotenv.config() 

async function displayAllUsers() {
    try {
db = await mysql.createConnection({
    host: process.env.DB_HOST,
    port: Number(process.env.DB_PORT) || 3307,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_APPDB,
    ssl: false,
    allowPublicKeyRetrieval: true
});

            const [rows, cols] = await db.execute("SELECT * FROM users")
            console.log(rows) 
        console.log("---------------------------------------")
        console.log(cols)
         await db.end()
    } catch(err) {
        console.log("ERROR:", err.message)
    }
}

console.log("main begins!")
displayAllUsers()
console.log("main goodbye!")
