import app from "./app";
import config from "./config";
import { pool } from "./config/db";
import { initDB } from "./config/initDb";




const startServer = async () => {
    try {
        //Check Database connection
        const time = await pool.query("SELECT NOW()");
        console.log("Database connected successfully on: ", time.rows[0].now);
        initDB();

        //Start server
        app.listen(config.port, () => {
            console.log(`The EventHive server is running on port ${config.port}`);
        });
    } catch (error) {
        console.error("Failed to start server:", error);
    }
}

startServer();