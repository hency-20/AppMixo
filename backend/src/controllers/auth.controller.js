import { loginRepo, signupRepo } from "../repositories/auth.repository.js";
import { sendResponse } from "../utils/response.js";

export const signup = async (req, res) => {
    try {
        const data = req.body;

        const signupRes = await signupRepo(data)

        return sendResponse(res, 201, "Signup done successfully", true, signupRes)
    } catch (error) {

        console.error(error);
        return sendResponse(res, 500,"failed to signup", false, "")
        
    }
}

export const login = async (req, res) => {
    try {
        const data = req.body;

        const loginRes = await loginRepo(data)
        
        return sendResponse(res, 201, "login done successfully", true, loginRes)


    } catch (error) {
        console.error(error);
        return sendResponse(res, 500,"failed to login", false, "")
    }
}