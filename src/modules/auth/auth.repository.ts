import { pool } from "../../config/db";
import { SingupInput } from "./auth.validation";


const finduserByeEmail = async (email: string) => {
    const result = await pool.query(`
        SELECT id,email FROM users
        WHERE email=$1
        `, [email]);
    return result.rows[0];
}

const signUp = async (payload: SingupInput, hashPassword: string) => {
    const { name, email, role } = payload

    const result = await pool.query(`
            INSERT INTO users(name, email, password, role)
            VALUES($1, $2, $3, $4)
            RETURNING id, name, email, role, created_at, updated_at
            `, [name, email, hashPassword, role]);

    return result.rows[0];
}


export const authRepository = {
    finduserByeEmail,
    signUp
}
