import { NextFunction, Request, Response, } from 'express';
import { AppError } from '../utils/app-error';
import { ZodError } from 'zod';

export const globalErrorHandler = (error: Error, req: Request, res: Response, next: NextFunction) => {
    if (error instanceof ZodError) {
        return res.status(400).json({
            success: false,
            message: "Validation failed",
            errors: error.issues.map(issue => ({
                field: issue.path.join("."),
                message: issue.message,
            }))
        })
    }

    if (error instanceof AppError) {
        return res.status(error.statusCode).json({
            success: false,
            message: error.message,
            ...(error.errors && { errors: error.errors })
        })
    }

    console.error(error);

    return res.status(500).json({
        success: false,
        message: "Internal server error",
    })

}