import mongoose, {Schema} from "mongoose";

const assignedPlan = new Schema({
    workoutPlanId: {
        type: Schema.Types.ObjectId,
        ref: "WorkoutPlan",
    },
    nameOfPlan:{
        type: Schema.Types.planName,
        ref: "WorkoutPlan",
    },
    userID: {
        type: Schema.Types.ObjectId,
        ref: "User",
    },
    dueDate: {
        type: Date,
        required: true,
    },
    status: {
        enum: ["Active", "Inactive"],
        required: true,    
    }
},{timestamps: true});

export const AssignedPlan = mongoose.model("AssignedPlan", assignedPlan);