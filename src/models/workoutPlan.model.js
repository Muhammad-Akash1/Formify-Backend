import mongoose, { Schema } from "mongoose";

const exercises = new Schema({
  exerciseId: {
    type: Schema.Types.ObjectId,
    ref: "Exercise",
  },
  sets: {
    type: Number,
    required: true,
  },
  reps: {
    type: Number,
    required: true,
  },
});

const workoutPlanSchema = new Schema(
  {
    planName: {
      type: String,
      required: true,
    },
    user: {
      type: Schema.Types.ObjectId,
      ref: "User",
    },
    duration: {
      type: String,
      required: true,
    },
    planType: {
  type: String,
  enum: ["Custom", "Standard"],
  required: true,
},
    exercises: {
      type: [exercises],
    },
  },
  { timestamps: true }
);

export const WorkoutPlan = mongoose.model("WorkoutPlan", workoutPlanSchema);

// import mongoose, {Schema} from "mongoose";

// const workoutPlanSchema = new Schema({
//     planName: {
//         type: String,
//         required: true,
//     },
//     user: {
//         type: Schema.Types.ObjectId,
//         ref: "User",
//     },
//     duration: {
//         type: String,
//         required: true,
//     },
//     planType: {
//         enum: ["Custom", "Standard"],
//     }
// },{timestamps: true});

// export const WorkoutPlan = mongoose.model("WorkoutPlan", workoutPlanSchema);
