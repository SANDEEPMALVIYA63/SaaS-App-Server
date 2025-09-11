import express from "express";
import cookieParser from "cookie-parser";
import cors from "cors";
import userRouter from "./src/routes/user.router.js";
import { clerkMiddleware, requireAuth } from "@clerk/express";
import aiRouter from "./src/routes/ai.route.js";

const app = express();

app.use(cors());

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
console.log(requireAuth.authorization);
app.use(clerkMiddleware());

app.use("/api/v1/user", userRouter);
app.use("/api/v1/ai", aiRouter);
// app.use("/api/v1/ai", aiRouter);

export default app;
