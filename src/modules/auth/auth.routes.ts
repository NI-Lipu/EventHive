import { Router } from "express";
import { authController } from "./auth.controller";
import { validationHandler } from "../../middleware/validationHandler";
import { authValidation } from "./auth.validation";

const router = Router();

router.post("/signup", validationHandler(authValidation.signupValidationSchema), authController.signUp)

export const authRoute = router