import mongoose from "mongoose";

const exerciseSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },

    targetSets: {
      type: Number,
      required: true,
    },

    targetReps: {
      type: Number,
      required: true,
    },

    completedSets: {
      type: Number,
      default: 0,
    },

    completedReps: {
      type: Number,
      default: 0,
    },

    restTime: {
      type: Number,
      default: 0,
    },
  },
  {
    _id: false,
  }
);

const workoutHistorySchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,

      ref: "User",

      required: true,
    },

    planId: {
      type: String,
    },

    planName: {
      type: String,
      required: true,
    },

    exercises: [exerciseSchema],

    duration: {
      type: Number,
      required: true,
    },

    totalReps: {
      type: Number,
      required: true,
    },

    completionRate: {
      type: Number,
      required: true,
    },

    caloriesBurned: {
      type: Number,
      required: true,
    },

    completedAt: {
      type: Date,
      default: Date.now,
    },
  },
  {
    timestamps: true,
  }
);

const WorkoutHistory = mongoose.model("WorkoutHistory", workoutHistorySchema);

export default WorkoutHistory;
