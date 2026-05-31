import { WorkoutPlan } from "../models/workoutPlan.model.js";
import { ApiError } from "../utils/ApiError.js";
import { ApiResponse } from "../utils/ApiResponse.js";
import { asyncHandler } from "../utils/AsyncHandler.js";

// Inserting standard workout plans into the system.
const ADMIN_USER_ID = "asn1234ac";
const standardPlans = [
  {
    id: "beginner-full-body",
    name: "Beginner Full Body",
    description:
      "Perfect for those starting their fitness journey. Build foundational strength with basic bodyweight exercises.",
    difficulty: "beginner",
    duration: 20,
    calories: 150,
    targetAreas: ["Full Body", "Core", "Cardio"],
    exercises: [
      { name: "Push-ups", sets: 3, reps: 10, rest: 60 },
      { name: "Squats", sets: 3, reps: 15, rest: 60 },
      { name: "Plank", sets: 3, reps: 30, rest: 60 },
      { name: "Jumping Jacks", sets: 2, reps: 20, rest: 45 },
    ],
    benefits: [
      "Build foundational strength",
      "Improve cardiovascular endurance",
      "Enhance core stability",
      "Perfect for beginners with no equipment needed",
    ],
  },
  {
    id: "intermediate-strength",
    name: "Intermediate Strength Builder",
    description:
      "Take your strength to the next level with increased intensity and volume. Designed for those with basic fitness experience.",
    difficulty: "intermediate",
    duration: 30,
    calories: 250,
    targetAreas: ["Upper Body", "Lower Body", "Core"],
    exercises: [
      { name: "Push-ups", sets: 4, reps: 15, rest: 45 },
      { name: "Squats", sets: 4, reps: 20, rest: 45 },
      { name: "Plank", sets: 4, reps: 45, rest: 45 },
      { name: "Jumping Jacks", sets: 3, reps: 30, rest: 30 },
      { name: "Push-ups", sets: 3, reps: 12, rest: 45 },
    ],
    benefits: [
      "Increase muscular strength and endurance",
      "Improve body composition",
      "Boost metabolism",
      "Enhanced athletic performance",
    ],
  },
  {
    id: "advanced-hiit",
    name: "Advanced HIIT Challenge",
    description:
      "High-intensity interval training for experienced athletes. Push your limits with maximum effort exercises.",
    difficulty: "advanced",
    duration: 25,
    calories: 350,
    targetAreas: ["Full Body", "Cardio", "Power"],
    exercises: [
      { name: "Push-ups", sets: 5, reps: 20, rest: 30 },
      { name: "Squats", sets: 5, reps: 25, rest: 30 },
      { name: "Jumping Jacks", sets: 5, reps: 40, rest: 20 },
      { name: "Plank", sets: 4, reps: 60, rest: 30 },
      { name: "Push-ups", sets: 4, reps: 15, rest: 30 },
    ],
    benefits: [
      "Maximum calorie burn in minimal time",
      "Improve cardiovascular fitness rapidly",
      "Build explosive power and speed",
      "Enhance mental toughness",
    ],
  },
  {
    id: "core-focus",
    name: "Core Strength Focus",
    description:
      "Strengthen your core with targeted exercises. Essential for overall fitness and injury prevention.",
    difficulty: "intermediate",
    duration: 20,
    calories: 180,
    targetAreas: ["Core", "Abs", "Stability"],
    exercises: [
      { name: "Plank", sets: 4, reps: 60, rest: 45 },
      { name: "Push-ups", sets: 3, reps: 12, rest: 45 },
      { name: "Plank", sets: 3, reps: 45, rest: 45 },
      { name: "Squats", sets: 3, reps: 15, rest: 60 },
    ],
    benefits: [
      "Develop strong, stable core muscles",
      "Improve posture and balance",
      "Reduce lower back pain",
      "Enhance overall athletic performance",
    ],
  },
  {
    id: "cardio-blast",
    name: "Cardio Blast",
    description:
      "Get your heart pumping with this cardio-focused workout. Perfect for burning calories and improving endurance.",
    difficulty: "intermediate",
    duration: 25,
    calories: 280,
    targetAreas: ["Cardio", "Full Body", "Endurance"],
    exercises: [
      { name: "Jumping Jacks", sets: 5, reps: 30, rest: 30 },
      { name: "Squats", sets: 4, reps: 20, rest: 30 },
      { name: "Jumping Jacks", sets: 4, reps: 25, rest: 30 },
      { name: "Push-ups", sets: 3, reps: 15, rest: 45 },
    ],
    benefits: [
      "Improve cardiovascular health",
      "Burn maximum calories",
      "Increase stamina and endurance",
      "Boost energy levels throughout the day",
    ],
  },
  {
    id: "upper-body-power",
    name: "Upper Body Power",
    description:
      "Build upper body strength and muscle definition. Focus on chest, shoulders, and triceps.",
    difficulty: "intermediate",
    duration: 25,
    calories: 200,
    targetAreas: ["Chest", "Shoulders", "Arms"],
    exercises: [
      { name: "Push-ups", sets: 5, reps: 15, rest: 45 },
      { name: "Push-ups", sets: 4, reps: 12, rest: 45 },
      { name: "Plank", sets: 3, reps: 45, rest: 60 },
      { name: "Push-ups", sets: 3, reps: 10, rest: 60 },
    ],
    benefits: [
      "Build chest and shoulder strength",
      "Improve upper body muscle definition",
      "Enhance pushing power",
      "Strengthen core stability",
    ],
  },
  {
    id: "lower-body-blast",
    name: "Lower Body Blast",
    description:
      "Sculpt strong, powerful legs with this lower body focused workout. Build strength from the ground up.",
    difficulty: "intermediate",
    duration: 25,
    calories: 220,
    targetAreas: ["Legs", "Glutes", "Lower Body"],
    exercises: [
      { name: "Squats", sets: 5, reps: 20, rest: 45 },
      { name: "Squats", sets: 4, reps: 25, rest: 45 },
      { name: "Jumping Jacks", sets: 3, reps: 20, rest: 30 },
      { name: "Squats", sets: 3, reps: 15, rest: 60 },
    ],
    benefits: [
      "Build powerful leg muscles",
      "Strengthen glutes and hamstrings",
      "Improve lower body endurance",
      "Enhance overall athletic performance",
    ],
  },
  {
    id: "quick-morning",
    name: "Quick Morning Energizer",
    description:
      "Start your day right with this quick, energizing routine. Perfect for busy mornings.",
    difficulty: "beginner",
    duration: 15,
    calories: 120,
    targetAreas: ["Full Body", "Energy", "Mobility"],
    exercises: [
      { name: "Jumping Jacks", sets: 3, reps: 20, rest: 30 },
      { name: "Squats", sets: 3, reps: 15, rest: 30 },
      { name: "Push-ups", sets: 2, reps: 10, rest: 45 },
      { name: "Plank", sets: 2, reps: 30, rest: 45 },
    ],
    benefits: [
      "Boost morning energy levels",
      "Wake up your metabolism",
      "Improve mental clarity",
      "Takes less than 15 minutes",
    ],
  },
];

// Add verifyJWT middleware
const getAllPlans = asyncHandler(async (req, res) => {
  // verify if user is loggedin.
  const userId = req.user?._id;
  if (!userId) {
    throw new ApiError(401, "Unauthorized request (user not found)");
  }
  /*
    2. FETCH ONLY CUSTOM PLANS FROM THE DATABASE
    We only extract the customized workout blueprints that belong specifically 
    to the currently authenticated user session.
  */
 console.log("dbCustomPlans");
  const dbCustomPlans = await WorkoutPlan.find({ user: userId }).sort({ createdAt: -1 });
  // console.log(dbCustomPlans);

  if (!dbCustomPlans) {
    throw new ApiError(500, "Something went wrong while pulling custom dashboard records");
  }

  /*
    3. DYNAMICALLY MERGE BOTH SOURCES IN MEMORY
    Using the JavaScript spread operator (...), we can combine your raw local array files 
    and your Mongoose database document arrays into one single payload.
    
    This ensures your newly created plans show up right next to your standard application plans.
  */
  const combinedWorkoutFeed = [
    ...dbCustomPlans,   // Puts your custom workout entries at the top of the feed list
    ...standardPlans    // Appends the default out-of-the-box workout structures below
  ];

  // console.log(`Successfully compiled feed. Total plans dispatched: ${combinedWorkoutFeed.length}`);

  // 4. Return the unified single array layout context back to your frontend
  return res
    .status(200)
    .json(new ApiResponse(200, combinedWorkoutFeed, "Standard and custom plans successfully compiled and fetched"));
});

const createCustomPlan = asyncHandler(async (req, res) => {
  // Check loggedIn or not.
  const user = req.user?._id;

  if (!user) {
    throw new ApiError(401, "Unauthorized request(user not found)");
  }
  // Get plan details.
  const {
    name,
    duration,
    difficulty,
    calories,
    targetAreas,
    description,
    exercises,
  } = req.body;

  //     In real projects, always:
  // 👉 Transform frontend data before saving
  // 👉 Never trust raw req.body

  // Insert details into the DB.
  const plan = await WorkoutPlan.create({
    planName: name,
    user: user._id,
    duration,
    difficulty,
    calories,
    description,
    targetAreas,
    exercises,
  });
  // console.log("Not ALl good 2");
  if (!plan) {
    // console.log("Not ALl good");
    throw new ApiError(500, "Something went wrong while creating the plan");
  }
  // Return res.
  // console.log("Plan created");
  return res
    .status(200)
    .json(new ApiResponse(201, plan, "Custom Plan created"));
});

const deleteCustomPlan = asyncHandler(async (req, res) => {
  // 1. Verify if user is logged in
  // 2. Extract the plan ID from the request URL parameters
  const { id } = req.params;
  if (!id) {
    throw new ApiError(400, "Workout plan ID is required");
  }

  // 3. Find the workout plan in the database
  const plan = await WorkoutPlan.findById(id);

  if (!plan) {
    throw new ApiError(404, "Workout plan not found or already deleted");
  }

  // 4. SECURITY CHECK: Ensure the authenticated user owns this specific plan
  // Note: .toString() is required because MongoDB ObjectIds are objects, not strings.
  // if (plan.user.toString() !== userId.toString()) {
  //   throw new ApiError(403, "You do not have permission to delete this plan");
  // }

  // 5. Delete the document from the collection
  await WorkoutPlan.findByIdAndDelete(id);

  // 6. Return a successful API response
  return res
    .status(200)
    .json(new ApiResponse(200, null, "Workout plan successfully deleted"));
});

const updateCustomPlan = asyncHandler(async (req, res) => {
  // 1. Verify if user is logged in
  // CHANGED: Saved as 'user' to match your createCustomPlan logic precisely
  const user = req.user?._id; 
    console.log("Here");
    if (!user) {
      throw new ApiError(401, "Unauthorized request (user not found)");
    }
    console.log("Here2");

  // 2. Extract the plan ID from the URL parameters
  
  const { id } = req.params;
  if (!id) {
    throw new ApiError(400, "Workout plan ID is required");
  }
  
  // 3. Extract update data from request body
  const { name, duration, difficulty, calories, targetAreas, description, exercises } = req.body;
  
  // 4. Find the plan and update it in one clean atomic step
  const updatedPlan = await WorkoutPlan.findOneAndUpdate(
    { 
      _id: id, 
      user: user // 🧠 FIX: Using 'user' here fixes the "userId is not defined" crash!
    }, 
    {
      $set: {
        planName: name, // Maps frontend 'name' property to backend 'planName' schema key
        duration,
        difficulty,
        calories,
        targetAreas,
        description,
        exercises
      }
    },
    { new: true, runValidators: true } // Returns the modified document instead of the old one
  );
  
  console.log(updatedPlan);
  // 5. Check if the query found a plan matching both criteria
  if (!updatedPlan) {
    throw new ApiError(404, "Workout plan not found or you are unauthorized to modify this file");
  }

  // 6. Return response back up the line
  console.log("Plan edited");
  return res
    .status(200)
    .json(new ApiResponse(200, updatedPlan, "Custom workout plan successfully updated"));
});

export { getAllPlans, createCustomPlan, deleteCustomPlan, updateCustomPlan };
