import validation from "../validations/validation.js"

export default (req,res,next)=>{
    if(req.methods=="POST" && req.url=="/api/register"){
        let {error}=validation.registerSchema.validate(req.body)
        
        
        if(error){
            return res.status(400).json({
               status:400,
               message:error.details[0].message 
            })
        }
    }
    if(req.methods=="POST" && req.url=="/api/login"){
        let {error}=validation.loginSchema.validate(req.body)
        
        
        if(error){
            return res.status(400).json({
               status:400,
               message:error.details[0].message 
            })
        }
    }

    return next()
}