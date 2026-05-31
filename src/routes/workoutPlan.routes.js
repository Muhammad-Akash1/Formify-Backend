import { Router } from "express";
import { createCustomPlan, deleteCustomPlan, getAllPlans, updateCustomPlan } from "../controllers/plan.controller.js";
import { verifyJWT } from "../middlewares/auth.middleware.js";

const router = Router();

router.route("/get-all-plans").get(verifyJWT, getAllPlans);
router.route("/create-plan").post(verifyJWT, createCustomPlan);
router.route("/delete-plan/:id").delete(deleteCustomPlan);
router.route("/update-plan/:id").put(verifyJWT, updateCustomPlan);

export default router
