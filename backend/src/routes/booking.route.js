import express from "express";
import { bookRoom, fetchBookings } from "../controllers/booking.controller.js";
import { validate } from "../middleware.js/validate.js";
import { bookingSchema } from "../schema/booking.schema.js";


const router = express.Router();

router.post("/booking",validate(bookingSchema), bookRoom);
router.get("/booking", fetchBookings);


export default router;