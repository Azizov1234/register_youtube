
import pool from "../database/config.js"
import bcrypt from "bcrypt"
import Jwt from "jsonwebtoken"
class UserService{
    async register(payload){
        const {username,email,password}=payload
        let existUser= await pool.query("select * from users where username=$1 or email=$2",[username,email])
        if(existUser.rows.length) {
            return {
                status:409,
                message:"This user already existed you should do login"
            }
        }
       let passHash=await bcrypt.hash(password,10)
        let newUser=await pool.query("insert into users(username,email,password) values($1,$2,$3) RETURNING *",[username,email,passHash])
        let id= newUser.rows[0].id

        return {
            status:201,
            success:true,
            message:"User registered",
            accesToken:Jwt.sign({id,username},"shaftoli")
        }
    }
    async login(payload){
        const{username,password}=payload

        let existUser= await pool.query("select * from users where username=$1",[username])
       

        if(!existUser.rowCount){
            return{
                status:404,
                message:"Not found,You made mistake username or passowrd"
            }
        }
        if(! await bcrypt.compare(password,existUser.rows[0].password)){
            return{
                status:404,
                message:"Not found,You made mistake username or passowrd"
            }
        }
        return{
            status:200,
            message:"😊 You now passed login",
            accesToken:Jwt.sign({
                id:existUser.rows[0].id,
                username:existUser.rows[0].username
            },
            "shaftoli"
        )
        }
       

    }
}
export default new UserService