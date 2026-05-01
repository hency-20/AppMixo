import mongoose from "mongoose"

const bookingSchema = mongoose.Schema({
    roomId: {
        type: mongoose.Schema.Types.ObjectId,
        required: true,
        ref: "room"
    },
    userEmail: {
        type: String,
        required: true
    },
    startTime: {
        type: Date,
        required: true
    },
    endTime: {
        type: Date,
        required: true
    }
}, { timestamps: true });

export const Booking = mongoose.model("booking", bookingSchema);