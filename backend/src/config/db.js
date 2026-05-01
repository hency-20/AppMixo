import mongoose from "mongoose";

export const connectDB = async () => {
    const URL = process.env.MONGO_URI;    
    try {
        await mongoose.connect(URL);
        console.log("mongodb connected successfully");
        
    } catch (error) {
        console.error(error);
        process.exit(1)
        
    }
}