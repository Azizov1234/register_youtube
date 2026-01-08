import { config } from "dotenv";
import { Connection, Pool } from "pg";
config()

const pool= new Pool({
    user:process.env.DB_USER,
    host:process.env.DB_HOST,
    port:process.env.DB_PORT,
    database:process.env.DB_DATABASE,
    password:process.env.DB_PASSWORD,
})

async function db_connection() {
    try {
        await pool.connect()
        console.log("✔️ Database succesfully connected");
        
    } catch (error) {
        console.log("✖️ Database is not connected : ",error.message);
        console.log(error);
        
        
    }
    
}
db_connection()
export default pool