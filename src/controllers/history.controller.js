// import WorkoutHistory from "../models/WorkoutHistory.js";
import WorkoutHistory from "../models/workouthistory.js";

const saveWorkoutHistory = async (req, res) => {
  try {
    // console.log(req.user._id);
    // console.log(req.body);
    const {
      planId,
      planName,
      exercises,
      duration,
      totalReps,
      completionRate,
      caloriesBurned,
    } = req.body;

    const history = await WorkoutHistory.create({
      user: req.user._id,

      planId,

      planName,

      exercises,

      duration,

      totalReps,

      completionRate,

      caloriesBurned,
    });
    console.log("Here I am");
    // console.log(history);

    return res.status(200).json({
      success: true,
      message: "History Saved Successfully",
      history,
    });

    // return res
    //     .status(200)
    //     .json(new ApiResponse(200, combinedWorkoutFeed, "Standard and custom plans successfully compiled and fetched"));
    // });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const getWorkoutHistory = async (req, res) => {
  try {
    const history = await WorkoutHistory.find({
      user: req.user._id,
    }).sort({
      createdAt: -1,
    });

    res.status(200).json({
      success: true,
      history,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const deleteWorkoutHistory = async (req, res) => {
  try {
    await WorkoutHistory.findByIdAndDelete(req.params.id);

    return res.status(200).json({
      success: true,
      message: "Deleted Successfully",
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

export { getWorkoutHistory, saveWorkoutHistory, deleteWorkoutHistory };
