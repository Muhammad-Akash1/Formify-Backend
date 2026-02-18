import mongoose, { mongo } from "mongoose";
import {DB_NAME} from "../constants.js";

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect("mongodb://localhost:27017/formify"); // DB name will be used here. It's just connected locally for now.
        console.log("\nMongoDB connected !! DB Host :", connectionInstance.connection.host);
    } catch (error) {
        console.log("MongoDB connection failed", error);
        process.exit(1);
    }
}

export default connectDB