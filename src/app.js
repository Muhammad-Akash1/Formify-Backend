import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));

app.use(express.json({limit: "16kb"})); 
app.use(express.urlencoded({extended: true, limit: "16kb"}))

app.use(cookieParser()); 

// Routes importing
import userRouter from "./routes/user.routes.js";
import planRouter from "./routes/workoutPlan.routes.js";
import historyRouter from "./routes/history.routes.js";

// Routes declaration
app.use("/api/v1/users", userRouter);
app.use("/api/v1/plans", planRouter);
app.use("/api/v1/history", historyRouter);


export {app}