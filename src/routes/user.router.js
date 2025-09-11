import { Router } from "express";
import {
  handleUserRagister,
  // handleUserLogin,
} from "../controller/user.controller.js";
import isAuthenticated from "../middlewares/auth.js";
const userRouter = Router();



// public route
userRouter.route("/user").post(isAuthenticated,handleUserRagister);


// private route 



export default userRouter;
