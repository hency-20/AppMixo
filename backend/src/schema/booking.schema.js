import Joi from "joi";

export const bookingSchema = Joi.object({
    roomId: Joi.string().required("Room id is required"),
    userEmail: Joi.string().email().required("email is required"),
    sTime: Joi.string().required("Start time is required"),
    eTime: Joi.string().required("End time is required")
})