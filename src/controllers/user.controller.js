// To use form-data in Postman, must have to use multer. Otherwise use raw->JSON (name is not destructuring error).
import { asyncHandler } from "../utils/AsyncHandler.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { User } from "../models/user.models.js"; // This user can directly contact with DB bcz it's made through mongoose.
import jwt from "jsonwebtoken";

const generateAcessAndRefreshTokens = async (userId) => {
  try {
    const user = await User.findById(userId);
    const accessToken = await user.generateAccessToken(); // An error(jwt must be a string) encountered here(not using await and returning promise).
    const refreshToken = await user.generateRefreshToken(); // An error(jwt must be a string) encountered here(not using await and returning promise).
    user.refreshToken = refreshToken; 
    await user.save({ validateBeforeSave: false });
    return { accessToken, refreshToken }
  } catch (error) {
    throw new ApiError(
      500,
      "Something went wrong while generating refresh and access token"
    );
  }
};

const registerUser = asyncHandler(async (req, res) => {
  const { name, email, password } = req.body; // Data coming from a form or direct JSON comes in req.body
  console.log("Email :", email);
  console.log(req.body);
  if ([name, email, password].some((field) => field?.trim() === "")) {
    throw new ApiError(400, "All fields are required");
  }
  const existingUser = await User.findOne({ email }); // Returns the first user with email it finds in DB.
  if (existingUser) {
    throw new ApiError(409, "User with this email already exists.");
  }
  const user = await User.create({
    name,
    email,
    password,
  });
  const createdUser = await User.findById(user._id).select(
    "-password -refreshToken"
  );
  if (!createdUser) {
    throw new ApiError(500, "Something went wrong while registering the user");
  }
  return res
    .status(201)
    .json(new ApiResponse(200, createdUser, "User Registered Successfully!"));
});

const loginUser = asyncHandler(async (req, res) => {
  const { email, password } = req.body;
  if ([email, password].some((field) => field?.trim() === "")) {
    throw new ApiError(400, "All fields are required");
  }
  const user = await User.findOne({ email });
  if (!user) {
    throw new ApiError(404, "User with this email does'nt exists");
  }
  const isPasswordValid = await user.isPasswordCorrect(password); // An error is solved here. This method requires to await.
  if (!isPasswordValid) {
    throw new ApiError(404, "Incorrect credentials");
  }
  const { accessToken, refreshToken } = await generateAcessAndRefreshTokens(
    user._id
  );
  // console.log("Access Token: ", accessToken);
  const loggedInUser = await User.findById(user._id).select(
    "-password -refreshToken"
  ); // We are taking new DB instance of user bcz previous one was before we generate access and refresh token. It will not have access to these. So we take a new instance which has access to refresh and access tokens. We will send this user in response.
  const options = {
    httpOnly: true,
    secure: false,
  };
  return res
    .status(200)
    .cookie("accessToken", accessToken, options)
    .cookie("refreshToken", refreshToken, options)
    .json(
      // Its a good practice to send access and refresh token is response as below.
      new ApiResponse(
        200,
        { user: loggedInUser, accessToken, refreshToken },
        "User loggedIn successfully"
      )
    );
});

const logout = asyncHandler(async (req, res) => {
  await User.findByIdAndUpdate(
    req.user._id,
    {
    //   $set: { refreshToken: undefined },
         $unset: {refreshToken: 1},
    },
    {
      new: true,
    }
  );
  const options = {
    httpOnly: true,
    secure: false,
  };
  return res.status(200).clearCookie("accessToken", options).clearCookie("refreshToken", options).json(
    new ApiResponse(200, {}, "User logout successfully")
  )
});

const refreshAccessToken = asyncHandler( async (req, res) => {
  const incomingRefreshToken = req.cookies.refreshToken || req.body.refreshToken;
  if(!incomingRefreshToken){
    throw new ApiError(401, "Unauthorized request");
  }
  try {
    const decodedToken = jwt.verify(incomingRefreshToken, process.env.REFRESH_TOKEN_SECRET);
    const user = await User.findById(decodedToken?._id);
    if(!user){
      throw new ApiError(401, "Invalid Refresh Token")
    }
    if(incomingRefreshToken !== user?.refreshToken){
      throw new ApiError(401, "Refresh Token is expired or used")
    }
    const options = {
      httpOnly: true,
      secure: false,
    };
    const {accessToken, newRefreshToken} = await generateAcessAndRefreshTokens(user._id);
    return res.status(200).cookie("accessToken", accessToken, options).cookie("refreshToken", newRefreshToken, options).json(
      new ApiResponse(200, {accessToken, refreshToken: newRefreshToken}, "Access Token Refreshed")
    )
  } catch (error) {
    throw new ApiError(401, error?.message || "Invalid refresh token")
  }
});

const getCurrentUser = asyncHandler( async (req, res) => {
  return res.status(200).json(
    new ApiResponse(200, req.user, "Current user fetched successfully")
  )
});

const changePassword = asyncHandler( async (req, res) => {
  const {newPassword, oldPassword} = req.body;
  const user = await User.findById(req.user?._id);
  const correctPassword = user.isPasswordCorrect(oldPassword);
  if(!correctPassword){
    throw new ApiError(400, "Invalid old password")
  }
  user.password = newPassword;
  return res.status(200).json(
    new ApiResponse(200, {}, "Password changed successfully")
  )
});

export { registerUser, loginUser, logout, refreshAccessToken, getCurrentUser, changePassword };
