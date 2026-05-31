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
  const { name, email, password, confirmPassword } = req.body; // Data coming from a form or direct JSON comes in req.body
  // console.log(req.body);
  if ([name, email, password, confirmPassword].some((field) => field?.trim() === "")) {
    throw new ApiError(401, "All fields are required");
  }
  if(name.length < 3 || name.length >= 30){
    throw new ApiError(402, "Name should contain more than 2 characters.");
  }
  if(password.length < 8 || password.length > 20){
    throw new ApiError(402, "Password should contain more than 7 characters.");
  }
  if(password !== confirmPassword){
    throw new ApiError(402, "Password not matches with confirm password.");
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
    .json(new ApiResponse(200, createdUser, "Account created Successfully!"));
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
  // console.log("Logout func");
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

const forgotPassword = asyncHandler(async (req, res) => {
  const { email } = req.body;

  if (!email || email.trim() === "") {
    throw new ApiError(400, "Please provide your account email address.");
  }

  const user = await User.findOne({ email: email.toLowerCase() });

  if (!user) {
    throw new ApiError(404, "User with this email does not exist.");
  }

  // Set expiration limit window to 15 minutes from now
  user.forgotPasswordExpiry = Date.now() + 15 * 60 * 1000; 
  await user.save({ validateBeforeSave: false });

  // Return the user ID back safely as our operational identifier token
  return res
    .status(200)
    .json(
      new ApiResponse(
        200, 
        { token: user._id }, 
        "Account verified successfully! Proceeding to reset form parameters."
      )
    );
});

const resetPassword = asyncHandler(async (req, res) => {
  const { token, newPassword } = req.body; // 'token' here maps directly to user._id sent from frontend

  if (!token) {
    throw new ApiError(400, "Security identification parameter is missing.");
  }

  if (!newPassword) {
    throw new ApiError(400, "New password parameters are required.");
  }

  if (newPassword.length < 8 || newPassword.length > 20) {
    throw new ApiError(400, "Password should contain between 8 and 20 characters.");
  }

  // Query by database _id and check if current clock time is less than the expiration parameter
  const user = await User.findOne({
    _id: token,
    forgotPasswordExpiry: { $gt: Date.now() } 
  });

  if (!user) {
    throw new ApiError(400, "The reset request session has expired or is invalid. Please try again.");
  }

  // Update password parameter (triggers your pre-save bcrypt hash action automatically)
  user.password = newPassword;

  // Clear tracking timestamp parameter
  user.forgotPasswordExpiry = undefined;

  await user.save();

  return res
    .status(200)
    .json(
      new ApiResponse(200, {}, "Your account credentials have been successfully updated.")
    );
});

export { registerUser, loginUser, logout, refreshAccessToken, getCurrentUser, changePassword, forgotPassword, resetPassword };
