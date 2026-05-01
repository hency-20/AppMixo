import express from "express";
import dotenv from "dotenv";
dotenv.config()
import { connectDB } from "./config/db.js";
const app = express();
const PORT = process.env.PORT;
import authRoutes from "./routes/auth.route.js"
import { createRooms } from "./repositories/room.repository.js";
import bookingRoutes from "./routes/booking.route.js";
import roomsRoutes from "./routes/room.routes.js";
import cors from "cors"

const startServer = async() => {
   
    await connectDB();
   //  await createRooms();
    app.listen(PORT, () => {
        console.log(`Server is running on port: ${PORT}`);
    })
}
app.use(cors())
app.use(express.json());
app.use("/", authRoutes);
app.use("/", bookingRoutes);
app.use("/", roomsRoutes)
startServer();