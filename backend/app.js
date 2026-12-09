import express from "express"; //creating routes
import helmet from "helmet"; //adding security
import cors from "cors";
import cookieParser from "cookie-parser";
import errorHandler from "./middleware/errorHandeler.js";
import studentRouter from "./route/studentRouter.js";
import aiRouter from "./route/aiRouter.js";


const app=express();
app.use(cors({
    origin: process.env.CLIENT_URL,
    credentials:true
}));
//read json data from request body
app.use(express.json());
app.use("/api/ai",aiRouter)

//Read cookies
app.use(cookieParser());

//add security header
app.use(helmet());
app.use("/api/students",studentRouter);

//simple api route
app.get("/api/student",(req,res)=>{
    res.status(200).json({
        message:"student api routes"
    })
})

app.get("/health", (req,res) => {
    res.status(200).json ({
        success: true,
        message: "Backend is running"
    });
});

app.use(errorHandler);
export default app;
