// This file is made to standardize the Api response i.e., these things are always send with Api response in our project. (We are defining the format our response)
// Nodejs has Error class so we extended it. But ApiResponse don't have a clas in Nodejs so we will make our own class.
class ApiResponse {
    constructor(statusCode,data,message = "Success") {
        this.statusCode = statusCode;
        this.data = data;
        this.message = message;
        this.success = statusCode < 400; // Read about API status codes. A basic understanding of these status codes is necessary for backend dev.
    }
} 

export {ApiResponse}