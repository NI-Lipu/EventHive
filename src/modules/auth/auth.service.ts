import { pool } from "../../config/db";
import bcrypt from 'bcrypt';
import { authRepository } from "./auth.repository";


const signUp = async (payload: any) => {
    const isUserExist = await authRepository.finduserByeEmail(payload.email);
    if (isUserExist) {
        throw new Error("Email already registered.")
    }

    const hashPassword = await bcrypt.hash(payload.password, 10);
    const result = await authRepository.signUp(payload, hashPassword);
    return result
}

export const authService = {
    signUp
}