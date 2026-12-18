import dns from "node:dns";
import mongoose from "mongoose";

export const connectDb = async function connectDb() {
    const mongoUri =
        process.env.MONGODB_URI ??
        process.env.MONGO_URI ??
        process.env.MONGO_CONNECTION_STRING;

    if (!mongoUri) {
        throw new Error(
            "MongoDB URI is missing. Set MONGODB_URI in the backend .env file.",
        );
    }

    try {
        dns.setServers(["1.1.1.1", "8.8.8.8"]);
        await mongoose.connect(mongoUri);
        console.log("Connected to the MongoDB server");
    } catch (error) {
        console.error("Error while connecting the MongoDB server", error);
        throw error;
    }
};

