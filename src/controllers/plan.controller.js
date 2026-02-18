import { WorkoutPlan } from "../models/workoutPlan.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/AsyncHandler.js";

// Inserting standard workout plans into the system.
const ADMIN_USER_ID = "asn1234ac";
const standardPlans = [
  {
    planName: "Beginner Full Body",
    // user: ADMIN_USER_ID,
    duration: "4 Weeks",
    planType: "Standard",
    exercises: [
      {
        exerciseId: "64fa1111aaaa1111aaaa1111",
        sets: 3,
        reps: 12,
      },
      {
        exerciseId: "64fa2222bbbb2222bbbb2222",
        sets: 3,
        reps: 10,
      },
    ],
  },
  {
    planName: "Intermediate Push Pull Legs",
    // user: ADMIN_USER_ID,
    duration: "6 Weeks",
    planType: "Standard",
    exercises: [
      {
        exerciseId: "64fa3333cccc3333cccc3333",
        sets: 4,
        reps: 8,
      },
    ],
  },
];


// Add verifyJWT middleware
const getAllPlans = asyncHandler( async (req, res) => {
    // verify if user is loggedin.
    const user = req.user?._id;
    if(!user) {
        throw new ApiError(401, "Unauthorized request(user not found)")
    }

    // =====================================
    // await WorkoutPlan.insertOne(standardPlans[0]);
    // await WorkoutPlan.insertMany(standardPlans[0], standardPlans[1]); // These plans should be inserted on another place is project. Otherwise they will be inserted again and again.
    
    
    // get all plans from DB
    const plans = await WorkoutPlan.find();
    if(!plans){
        throw new ApiError(500, "Something went wrong")
    }
    console.log(plans);
    // send all the plans
    return res.status(200).json(
        new ApiResponse(201, plans, "All plans are fetched")
    )
});

const createCustomPlan = asyncHandler( async (req, res) => {
    // Check loggedIn or not.
    const user = req.user?._id;
    if(!user) {
        throw new ApiError(401, "Unauthorized request(user not found)")
    }
    // Get plan details.
    const {planName, duration, exercises} = req.body;
    // Insert details into the DB.
    const plan = await WorkoutPlan.insertOne({
        planName,
        user: user._id,
        duration,
        planType: "Custom",  
        exercises
    })
    if(!plan){
        throw new ApiError(500, "Something went wrong while creating the plan")
    }
    // Return res.
    return res.status(200).json(
        new ApiResponse(201, plan, "Custom Plan created")
    )
});

export { getAllPlans, createCustomPlan }