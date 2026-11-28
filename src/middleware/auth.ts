import { NextFunction, Request, Response } from "express";
import { AppError } from "../utils/app-error";
import jwt, { JwtPayload } from "jsonwebtoken";
import config from "../config";


const auth = (...roles: string[]) => {
    return async (req: Request, res: Response, next: NextFunction) => {
        try {
            const authHeader = req.headers.authorization;

            if (!authHeader) {
                throw new AppError(401, "Unauthorized access!!");
            }

            const token = authHeader.startsWith("Bearer") ? authHeader.split(" ")[1] : authHeader
            if (!token) {
                throw new AppError(401, "Unauthorized access!!");
            }

            const decode = jwt.verify(token, config.jwt_secret) as JwtPayload;
            req.user = decode;


            if (roles.length && !roles.includes(decode.role)) {
                throw new AppError(403, "You are not authorized to access this resource.")
            }

            next();
        } catch (error) {
            next(error);
        }
    }
}

export default auth;