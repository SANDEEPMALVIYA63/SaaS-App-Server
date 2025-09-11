import mongoose, { Schema } from "mongoose";

const blogShema = new Schema({
  prompt: {
    type: String,
    required: true,
  },
  data: {
    type: String,
    required: true,
  },
  status: {
    type: String,
    enum: ["pending", "completed", "failed"],
    default: "completed",
  },
  createdBy: {
   type: String, 
   required: true, 
  },
});


 const blogModel  = mongoose.model("blog" ,blogShema)

   export default blogModel