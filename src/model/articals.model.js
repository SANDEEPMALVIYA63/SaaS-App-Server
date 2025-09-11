import mongoose, { model, Schema } from "mongoose";

const articalShema = new Schema(
{

  prompt: {
    type: String,
    required: true,
  },

  data: {
    type: String,
    required: true, // article ka result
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

}

);

const artical = mongoose.model("artical", articalShema);

export default artical;
