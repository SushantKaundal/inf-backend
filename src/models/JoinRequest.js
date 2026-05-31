import mongoose from "mongoose";
import { interestedAreas } from "../constants/supportCategories.js";

const joinRequestSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    state: { type: String, required: true, trim: true },
    district: { type: String, required: true, trim: true },
    cityVillage: { type: String, trim: true },
    profession: { type: String, trim: true },
    age: { type: Number },
    interestedArea: { type: String, enum: interestedAreas, required: true },
    message: { type: String, trim: true },
  },
  { timestamps: true },
);

export default mongoose.model("JoinRequest", joinRequestSchema);
