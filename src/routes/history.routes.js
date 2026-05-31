import { Router } from "express";

import {
  saveWorkoutHistory,
  getWorkoutHistory,
  deleteWorkoutHistory
} from "../controllers/history.controller.js";

import {verifyJWT} from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/save-history").post(verifyJWT, saveWorkoutHistory);

router.route("/get-history").get(verifyJWT, getWorkoutHistory);
router.route("/delete-history/:id").delete(verifyJWT, deleteWorkoutHistory);

export default router;
