import { v2 as cloudinary } from "cloudinary";
import fs from "fs";
import dotenv from "dotenv";

dotenv.config({ path: "./src/.env" });

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

const uploadCloudinary = async (fileData) => {
  try {
    if (!fileData) {
      return null;
    }

    const response = await cloudinary.uploader.upload(fileData, {
      resource_type: "auto",
      folder: "SaaS-App",
    });

    if (fs.existsSync(fileData)) {
      fs.unlinkSync(fileData);
    }

    return response;
  } catch (error) {
    // fs.unlinkSync(localFilePath);
    console.error("Cloudinary Upload Error:", error);
    if (fs.existsSync(fileData)) {
      fs.unlinkSync(fileData);
    }
    return null;
  }
};

export default uploadCloudinary;
//    folder:
