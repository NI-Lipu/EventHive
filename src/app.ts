import express, { Request, Response } from "express";
import { authRoute } from "./modules/auth/auth.routes";
import cors from "cors";
import { globalErrorHandler } from "./middleware/globalErrorHandler";

const app = express();

app.use(cors({ origin: "http://localhost:3000" }));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get('/', (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: "This is root route",
        author: "Niamul Islam Lipu",
    });
});

app.use('/api/v1/auth', authRoute)


app.use(globalErrorHandler);

export default app