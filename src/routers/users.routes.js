import { Router } from "express";
import validation from "../middleware/validation.js";
import userController from "../controller/user.controller.js";
const router= Router()
router.post("/api/register",validation,userController.register)
    .post("/api/login",validation,userController.login)
export default router