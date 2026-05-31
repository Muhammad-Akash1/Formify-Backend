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

// {
//       id: 'beginner-full-body',
//       name: 'Beginner Full Body',
//       description: 'Perfect for those starting their fitness journey. Build foundational strength with basic bodyweight exercises.',
//       difficulty: 'beginner',
//       duration: 20,
//       calories: 150,
//       targetAreas: ['Full Body', 'Core', 'Cardio'],
//       exercises: [
//         { name: 'Push-ups', sets: 3, reps: 10, rest: 60 },
//         { name: 'Squats', sets: 3, reps: 15, rest: 60 },
//         { name: 'Plank', sets: 3, reps: 30, rest: 60 },
//         { name: 'Jumping Jacks', sets: 2, reps: 20, rest: 45 }
//       ],
//       benefits: [
//         'Build foundational strength',
//         'Improve cardiovascular endurance',
//         'Enhance core stability',
//         'Perfect for beginners with no equipment needed'
//       ]
//     },

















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









// import mongoose, { Schema } from "mongoose";

// const exercises = new Schema({
//   exerciseId: {
//     type: Schema.Types.ObjectId,
//     ref: "Exercise",
//   },
//   sets: {
//     type: Number,
//     required: true,
//   },
//   reps: {
//     type: Number,
//     required: true,
//   },
// });

// const workoutPlanSchema = new Schema(
//   {
//     planName: {
//       type: String,
//       required: true,
//     },
//     user: {
//       type: Schema.Types.ObjectId,
//       ref: "User",
//     },
//     duration: {
//       type: String,
//       required: true,
//     },
//     planType: {
//   type: String,
//   enum: ["Custom", "Standard"],
//   required: true,
// },
//     exercises: {
//       type: [exercises],
//     },
//   },
//   { timestamps: true }
// );

// export const WorkoutPlan = mongoose.model("WorkoutPlan", workoutPlanSchema);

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
