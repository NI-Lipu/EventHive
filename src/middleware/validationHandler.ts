import { NextFunction, Request, Response } from "express";
import { z } from "zod";


export const validationHandler = (schema: z.ZodType) => {
    return (req: Request, res: Response, next: NextFunction) => {
        const result = schema.safeParse(req.body);

        if (!result.success) {
            return next(result.error);
        }
        req.body = result.data;
        next();
    }

}