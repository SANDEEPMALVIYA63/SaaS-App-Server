import User from "../model/user.model.js";
import ApiResponse from "../utils/apiResponse.js";
import ApiError from "../utils/apiError.js";
import asyncHandler from "../utils/asyncHandler.js";
import { clerkClient } from "@clerk/express";

const handleUserRagister = asyncHandler(async (req, res) => {
  const { userId } = req.auth();
  const user = await clerkClient.users.getUser(userId);

  if (
    [user.fullName, user.primaryEmailAddress?.emailAddress].some(
      (field) => field?.trim() === ""
    )
  ) {
    throw new ApiError(400, "All field are requred");
  }

  const usexistedUserer = await User.findOne({
    email: user.primaryEmailAddress?.emailAddress,
  });

  if (!usexistedUserer) {
    const cretedUser = await User.create({
      clerkId: user.id,
      fullName: user.fullName,
      email: user.primaryEmailAddress?.emailAddress,
      image: user.imageUrl,
    });
    console.log("user ragister successfully", cretedUser);

    return res
      .status(201)
      .json(new ApiResponse(200, cretedUser, "User registered"));
  }

  console.log("user logged ", usexistedUserer);

  return res
    .status(201)
    .json(new ApiResponse(201, usexistedUserer, "User logged in"));
});

// const handleUserLogin = asyncHandler(async (req, res) => {
//   const { email, password } = req.body;
//   console.log( email, password);
//    const{clerkId}=req.auth
//   if (!email&&!clerkId) {
//     throw new ApiError(200, "this  field are requred");
//   }

//   const user = await User.findOne({
//     $or: [{ clerkId:clerkId  }, { email: email }],
//   });

//   if (!user) {
//     throw new ApiError(200, "user not found ");
//   }

//   // if (email !== user.email) {
//   //   throw new ApiError(400, "email is invalid ");
//   // }
//   // if (userName !== user.userName) {
//   //   throw new ApiError(400, "userName is invalied ");
//   // }

//   // const isPasswordValid = await user.isPasswordCorrect(password);
//   // if (!isPasswordValid) {
//   //   throw new ApiError(400, "Password is not valid ");
//   // }
//   return res
//     .status(200)
//     .json(new ApiResponse(200, user, "user Login successFully"));
// });

export {
  handleUserRagister,
  //  handleUserLogin
};
