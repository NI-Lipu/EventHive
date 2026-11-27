import bcrypt from 'bcrypt';
import { authRepository } from "./auth.repository";
import { AppError } from "../../utils/app-error";
import { IUser } from './auth.interface';


const signUp = async (payload: IUser) => {
    const isUserExist = await authRepository.finduserByeEmail(payload.email);
    if (isUserExist) {
        throw new AppError(409, "Email already registered.")
    }

    const hashPassword = await bcrypt.hash(payload.password, 10);
    const result = await authRepository.signUp(payload, hashPassword);
    return result
}

export const authService = {
    signUp
}