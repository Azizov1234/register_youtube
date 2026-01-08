import userService from "../services/user.service.js"

class UserController{
    async register(req,res){
        let data= await userService.register(req.body)
        res.status(data.status).json(data)
        
    }
    async login(req, res)  {
    try {
        const result = await userService.login(req.body);
        return res.status(result.status).json(result);
    } catch (err) {
        console.log("ERROR 👉", err);
        return res.status(500).json({ message: "Server error" });
    }
};


}
export default new UserController