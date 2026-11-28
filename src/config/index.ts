import dotenv from "dotenv";
import path from "node:path";
import type {StringValue} from "ms";

dotenv.config({
    path: path.join(process.cwd(), ".env")
})

const config = {
    connection_string: process.env.DATABASE_URL as string,
    jwt_secret: process.env.JWT_SECRET as string,
    jwt_expires_in: (process.env.JWT_EXPIRES_IN || "7d") as StringValue,
    port: process.env.PORT,
}

export default config