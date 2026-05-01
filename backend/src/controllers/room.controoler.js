import { getRooms } from "../repositories/room.repository.js"
import { sendResponse } from "../utils/response.js";

export const fetchRooms = async (req, res) => {
    try {
        const data = await getRooms();
        console.log("in controoler", data);
        

        return sendResponse(res, 200, "rooms fetched successfully", true, data)
    } catch (error) {
        console.error(error);

        return sendResponse(res, 200, "faied to fetch rooms", false, "")

    }
}