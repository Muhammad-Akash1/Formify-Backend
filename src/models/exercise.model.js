import mongoose, {Schema} from "mongoose";

const exerciseSchema = new Schema({
    exerciseName: {
        type: String,
    }
});

export const Exercise = mongoose.model("Exercise", exerciseSchema);