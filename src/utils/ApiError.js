// This file is made to standardize the Api error i.e., these things are always send with Api error in our project. (We are defining the format our error) 
class ApiError extends Error{
    constructor(statusCode, message = "Something wrong", errors = [], stack = ""){
        super(message);
        this.statusCode = statusCode;
        this.data = null; // Search on this.data field in nodejs docs.
        this.message = message;
        this.success = false; // It's false bcz success code will not go as we are handling API error not API response.
        this.errors = errors;

        // We can avoid below code if it's not understanding. No issue to remove it.
        if (stack) {
            this.stack = stack;
        } else {
            Error.captureStackTrace(this, this.constructor); // It's written as it is.
        }
    }
}

export {ApiError}