import { Exercise } from "../models/exercise.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/AsyncHandler.js";

// Inserting exercises into the system.
const exercises = [
    {
        exerciseName: "Push-up",
    },
    {
        exerciseName: "Squat",
    },
    {
        exerciseName: "Jumping-Jacks",
    }
];

