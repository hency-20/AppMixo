export const sendResponse = (res,statuscode, message, success, data=null) => {
    return res.status(statuscode).json({message,success, data})
}