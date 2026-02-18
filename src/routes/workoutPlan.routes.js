import { Router } from "express";
import { createCustomPlan, getAllPlans } from "../controllers/plan.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/get-all-plans").get(verifyJWT, getAllPlans);
router.route("/create-plan").post(verifyJWT, createCustomPlan);

export default router
