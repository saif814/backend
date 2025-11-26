process.on("uncaughtException", err => {
    console.error("UNCAUGHT ERROR:", err);
});

process.on("unhandledRejection", err => {
    console.error("UNHANDLED PROMISE ERROR:", err);
});

import dotenv from "dotenv";
import connectDB from "./config/database.js";
import app from "./app.js";

dotenv.config({
    path: "./.env"
});

const startServer = async () => {
    try {
        await connectDB();

        app.on("error", (error) => {
            console.error(`Error: ${error.message}`);
            process.exit(1);
        });

        app.listen(process.env.PORT || 8000, () => {
            console.log(`Server is running on port ${process.env.PORT || 8000}`);
        });
    } catch (error) {
        console.error(`Error: ${error.message}`);
    }
};

startServer();
