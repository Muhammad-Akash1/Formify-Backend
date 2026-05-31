import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";

const app = express();

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}));

app.use(express.json({limit: "16kb"})); // We don't want that someone sends a big amount of data and crash our server. So we are limiting it the JSON data to 16kb. It's a security/best practice. (Taking data from form)
app.use(express.urlencoded({extended: true, limit: "16kb"}))

app.use(cookieParser()); // To access and set cookies in user's browser from our server.

// Routes importing
import userRouter from "./routes/user.routes.js";
import planRouter from "./routes/workoutPlan.routes.js";
// import historyRouter from "./routes/history.routes.js"
import historyRouter from "./routes/history.routes.js";

// Routes declaration
app.use("/api/v1/users", userRouter);
app.use("/api/v1/plans", planRouter);
app.use("/api/v1/history", historyRouter);


export {app}