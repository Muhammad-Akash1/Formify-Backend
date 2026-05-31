import { Router } from "express";
import { registerUser, loginUser, logout, refreshAccessToken, getCurrentUser, changePassword, forgotPassword, resetPassword } from "../controllers/user.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/register").post(registerUser);
router.route("/login").post(loginUser);
router.route("/logout").post(verifyJWT, logout); // Secured Route(Only availabe if loggedIn)
router.route("/refresh-token").post(refreshAccessToken); // Secured Route
router.route("/get-current-user").get(verifyJWT, getCurrentUser);
router.route("/change-password").post(verifyJWT, changePassword);
router.route("/forgot-password").post(forgotPassword);
router.route("/reset-password").post(resetPassword);

export default router
