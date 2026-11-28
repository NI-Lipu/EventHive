import { Router } from "express";
import { authController } from "./auth.controller";
import { validationHandler } from "../../middleware/validationHandler";
import { authValidation } from "./auth.validation";

const router = Router();

router.post("/signup", validationHandler(authValidation.signupValidationSchema), authController.signUp)
router.post("/login", validationHandler(authValidation.loginValidationSchema), authController.login);

export const authRoute = router