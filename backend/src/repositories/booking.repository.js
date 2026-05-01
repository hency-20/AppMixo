import mongoose from "mongoose";
import { Booking } from "../models/booking.model.js";

export const createBooking = async (data) => {
    const { roomId, userEmail, sTime, eTime } = data;
    console.log(new Date(sTime), "here");

    const exist = await Booking.find(
        {
            roomId: new mongoose.Types.ObjectId(roomId),
            $and: [
                { startTime: { $lte: new Date(eTime) } },
                { endTime: { $gte: new Date(sTime) } }
            ]
        });

    console.log(exist, "here");


    if (exist.length > 0) {
        throw new Error(`Room is unavailable from ${sTime} to ${eTime}`)
    }

    const res = await Booking.create({ roomId, userEmail, startTime: sTime, endTime: eTime });

    return res;
}

export const getBookings = async () => {
 
    const res = await Booking.find({})

    return res
}