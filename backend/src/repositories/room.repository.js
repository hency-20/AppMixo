import { Room } from "../models/room.model.js"

export const createRooms = async () => {
    await Room.insertMany([{name: "Blue"}, {name: "Red"}, {name: "Yellow"}]);
    console.log("created");
    
}

export const getRooms = async () => {
    const res = await Room.find();
    console.log(res, "here");
    
    return res
}