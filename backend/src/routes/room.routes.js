import express from "express";
import { fetchRooms } from "../controllers/room.controoler.js";



const router = express.Router();

router.get("/rooms", fetchRooms);



export default router;