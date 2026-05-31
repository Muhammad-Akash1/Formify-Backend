import mongoose, { Schema } from "mongoose";

const exercises = new Schema({
  id: {
    type: String,
    required: true,
  },
  name: {
    type: String,
    required: true,
  },
  sets: {
    type: Number,
    required: true,
  },
  reps: {
    type: Number,
    required: true,
  },
  rest: {
    type: Number,
  }
});

const workoutPlanSchema = new Schema(
  {
    planName: {
      type: String,
      required: true,
    },
    description: {
      type: String,
    },
    difficulty: {
      type: String,
    },
    calories: {
      type: Number,
    },
    targetAreas: [],
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    duration: {
      type: Number,
      required: true,
    },
    exercises: [
      exercises
    ],
  },
  { timestamps: true }
);

export const WorkoutPlan = mongoose.model("WorkoutPlan", workoutPlanSchema);