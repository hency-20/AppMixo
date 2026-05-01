import { sendResponse } from "../utils/response.js";


export const validate = (schema) => {
    return function validateSchema(req, res, next) {
        const { error } = schema.validate(req.body);
        if (error) {
            sendResponse(res,500,error.details[0].message,false)
        }
        next();
    }
}