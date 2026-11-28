import bcrypt from 'bcrypt';
import { authRepository } from "./auth.repository";
import { AppError } from "../../utils/app-error";
import { loginInput, SingupInput } from './auth.validation';
import jwt from "jsonwebtoken"
import config from '../../config';


const signUp = async (payload: SingupInput) => {
    const isUserExist = await authRepository.finduserByeEmail(payload.email);
    if (isUserExist) {
        throw new AppError(409, "Email already registered.")
    }

    const hashPassword = await bcrypt.hash(payload.password, 10);
    const result = await authRepository.signUp(payload, hashPassword);
    return result
}

const login = async (payload: loginInput) => {
    const result = await authRepository.login(payload as loginInput);

    if (result.rowCount === 0) {
        throw new AppError(401, "Invalid email or password.")
    }
    const { id, name, email, password: hashPassword, role } = result.rows[0];

    const isMatchedPassword = await bcrypt.compare(payload.password, hashPassword);
    if (!isMatchedPassword) {
        throw new AppError(401, "Invalid email or password.")
    }

    const token = jwt.sign({ id: id, role: role }, config.jwt_secret as string, { expiresIn: config.jwt_expires_in });

    return {
        token: token,
        user: {
            id: id,
            name: name,
            email: email,
            role: role
        }
    }
}

export const authService = {
    signUp,
    login
}