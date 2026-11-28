import { NextFunction, Request, Response } from 'express';
import { authService } from './auth.service';
import { SingupInput } from './auth.validation';


const signUp = async (req: Request, res: Response, next: NextFunction) => {
    try {
        const result = await authService.signUp(req.body as SingupInput);

        return res.status(201).json({
            "success": true,
            "message": "User registered successfully",
            "data": result
        })
    } catch (error) {
        next(error)
    }

}

export const authController = {
    signUp
}