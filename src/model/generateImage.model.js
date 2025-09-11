// import express from "express";
// import mongoose, { Schema, Types } from "mongoose";

// const imageGenerateSchema = new Schema(
//   {
//     prompt: {
//       type: String,
//       required: true,
//     },

//     image_url: {
//       type: String,
//       required: true,
//     },

//     public_id: {
//       type: String,
//       required: true,
//     },

//     size: {
//       type: String,
//       default: "1024x1024",
//     },

//     createdBy: {
//       type: mongoose.Schema.Types.ObjectId, // lis user ne promt diya hai ya create kiya hai
//       ref: "user",
//     },
//   },

//   { timestamps: true }

// );

//  const   ImageGenerater = mongoose.model("image",imageGenerateSchema)
//   export default ImageGenerater