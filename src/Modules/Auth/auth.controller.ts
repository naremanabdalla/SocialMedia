import { validation } from "../../Middleware/validation.middleware.js";
import authService from "./auth.service.js";
import { Router } from "express";
import * as validators from "./auth.validation.js"

const router=Router();

router.post("/signup",validation(validators.signUpSchema),authService.signup)
export default router;



