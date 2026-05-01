import { createBooking, getBookings } from "../repositories/booking.repository.js";
import { sendResponse } from "../utils/response.js";

export const bookRoom = async (req, res) => {
    try {
        const data = req.body;
        

        const bookingRes = await createBooking(data)

        return sendResponse(res, 201, "Booking created successfully", true, bookingRes)
    } catch (error) {
        console.error(error);
        return sendResponse(res, 500, error.message, false, "")
    }
}

export const fetchBookings = async (req, res) => {
    try {
        
        const bookingsData = await getBookings();
        

        return sendResponse(res, 200, "Booking fetched successfully", true, bookingsData);
    } catch (error) {
         console.error(error);
        return sendResponse(res, 500, error.message, false, "")
    }
}