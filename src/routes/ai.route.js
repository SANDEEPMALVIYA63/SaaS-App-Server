import { Router } from "express";

import {
  // ImageGenrater,
  handleWriteArticals,
  handleGenerateBlog,
} from "../controller/ai.controller.js";
import { upload } from "../middlewares/multer.middlewares.js";
import isAuthenticated from "../middlewares/auth.js";

const aiRouter = Router();

// aiRouter.route("/image-Generater").post(ImageGenrater);
aiRouter.route("/artical-Generater").post(isAuthenticated, handleWriteArticals);
aiRouter.route("/blog-title").post(isAuthenticated, handleGenerateBlog);

// aiRouter.route("/remove-baground").post(
//   upload.fields([
//     {
//       name: "image",
//       maxCount: 1,
//     },
//   ]),
//   handleRemoveBacground
// );

export default aiRouter;
