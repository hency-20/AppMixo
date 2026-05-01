import mongoose from "mongoose"

const roomSchema = mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    
}, { timestamps: true });

export const Room = mongoose.model("room", roomSchema);