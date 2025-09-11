import ApiError from "../utils/apiError.js";
import ApiResponse from "../utils/apiResponse.js";
import asyncHandler from "../utils/asyncHandler.js";
import fetch from "node-fetch";
import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import uploadCloudinary from "../utils/cloudinary.js";
import path from "path";
import artical from "../model/articals.model.js";
import blogModel from "../model/blog.model.js";
const ImageGenrater = asyncHandler(async (req, res) => {
  const { prompt } = req.body;

  if (!prompt) {
    throw new ApiError(400, "prompt are requred");
  }

  const response = await fetch(
    `https://api-inference.huggingface.co/models/${process.env.HF_MODEL_ID}`,
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${process.env.HF_API_KEY}`,
        "Content-Type": "application/json",
        Accept: "image/png",
      },
      body: JSON.stringify({
        inputs: prompt,
        options: { wait_for_model: true },
      }),
    }
  );
  // console.log("response", response);

  if (!response.ok) {
    const err = await response.text();
    return res.status(response.status).json(new ApiError(response.status, err));
  }

  const buffer = Buffer.from(await response.arrayBuffer());

  res.set("Content-Type", "image/png");

  if (!buffer || buffer.length === 0) {
    throw new ApiError(500, "No image data received from HuggingFace");
  }

  // const tempFilePath = `temp_${Date.now()}.png`;
  // fs.writeFileSync(tempFilePath, buffer);

  const base64Image = `data:image/png;base64,${buffer.toString("base64")}`;
  // const base64Image = `data:image/png;base64,${Buffer.from(
  //   response,
  //   "binary"
  // ).toString("base64")}`;
  const imageUploadInCloudinary = await uploadCloudinary(base64Image);

  console.log("imageUploadInCloudinary", imageUploadInCloudinary);
  if (!imageUploadInCloudinary) {
    throw new ApiError(400, "image uploading error in cloudinary ");
  }
  const CreateImage = ImageGenerater.create({
    prompt: prompt,
    image_url: imageUploadInCloudinary.secure_url,
    public_id: imageUploadInCloudinary.public_id,
  });
  res.status(200).json(new ApiResponse(200, { CreateImage }));
});

const handleWriteArticals = asyncHandler(async (req, res) => {
  const { prompt } = req.body;
  const { userId } = req.auth();
  console.log(userId);

  if (!prompt) {
    throw new ApiError(400, "Prompt is requerd ");
  }
  console.log(prompt);

  const ai = new GoogleGenAI({ apiKey: process.env.GEMNI_API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: prompt,
  });

  if (!response) {
    throw new ApiError(400, "response is not generate");
  }

  const data = await response.text;
  console.log(data);

  const articals = await artical.create({
    prompt,
    data,
    createdBy: userId,
    status: "completed",
  });
  console.log(articals);

  res.status(200).json(new ApiResponse(200, `${data}`));
});

const handleGenerateBlog = asyncHandler(async (req, res) => {
  const { prompt } = req.body;
  const { userId } = req.auth();
  if (!prompt) {
    throw new ApiError(400, "prompt is requred ");
  }
  const ai = new GoogleGenAI({ apiKey: process.env.GEMNI_API_KEY });
  const response = await ai.models.generateContent({
    model: "gemini-2.0-flash",
    contents: prompt,
  });
  if (!response) {
    throw new ApiError(400, "response is not genrated ");
  }
  const data = await response.text;
  const blog = await blogModel.create({
    prompt: prompt,
    data: data,
    createdBy: userId,
    status: "completed",
  });
  res.status(200).json(new ApiResponse(200, `${data}`));
});

const handleRemoveBacground = asyncHandler(async (req, res) => {
  // const avatarLocalPath = req.files;

  const imagePath = req.files?.image?.[0]?.path;
  console.log(imagePath);

  if (!imagePath) {
    throw new ApiError(400, "Image file is required");
  }

  const imageBuffer = fs.readFileSync(imagePath);
  console.log(imageBuffer);

  const response = await fetch(
    "https://router.huggingface.co/fal-ai/fal-ai/bria/background/remove?_subdomain=queue",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/octet-stream",
        Authorization: `Bearer ${process.env.HF_API_KEY} `,
      },
      body: imageBuffer,
    }
  );
  // console.log(response);
  console.log(process.env.HF_API_KEY);

  if (!response.ok) {
    let errorMessage;
    try {
      const err = await response.json();
      errorMessage = err.error || JSON.stringify(err);
    } catch {
      errorMessage = `HTTP ${response.status}`;
    }
    throw new ApiError(response.status, errorMessage);
  }

  const arraybuffer = await response.arrayBuffer();
  const buffer = Buffer.from(arraybuffer);

  if (!buffer || buffer.length === 0) {
    return res.status(500).json(500, { message: "No image data received" });
  }

  const base64Image = `data:image/png;base64,${buffer.toString("base64")}`;

  console.log(buffer);
  console.log(base64Image);
  const tempFilePath = path.join("uploads", `temp_${Date.now()}.png`);
  fs.writeFileSync(tempFilePath, buffer);
  const uploadImage = await uploadCloudinary(tempFilePath);

  console.log(uploadImage);

  return res.status(200).json(new ApiResponse(200, uploadImage));
});

export {
  ImageGenrater,
  handleWriteArticals,
  handleGenerateBlog,
  handleRemoveBacground,
};
