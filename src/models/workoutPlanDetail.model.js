// This collection seems to be not usefull sofar. It can be removed.
import mongoose, {Schema} from "mongoose";

const workoutPlanDetailSchema = new Schema({
    planID: {
        type: Schema.Types.ObjectId,
        ref: "WorkoutPlan",
    },
    exerciseID: {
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
    }
},{timestamps: true});

export const WorkoutPlanDetail = mongoose.model("WorkoutPlanDetail", workoutPlanDetailSchema);