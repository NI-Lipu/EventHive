import bcrypt from 'bcrypt';
import { authRepository } from "./auth.repository";
import { AppError } from "../../utils/app-error";
import { SingupInput } from './auth.validation';


const signUp = async (payload: SingupInput) => {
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