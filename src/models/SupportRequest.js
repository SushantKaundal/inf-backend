import mongoose from "mongoose";
import { supportCategories } from "../constants/supportCategories.js";

const supportRequestSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    phone: { type: String, required: true, trim: true },
    email: { type: String, trim: true },
    state: { type: String, required: true, trim: true },
    district: { type: String, required: true, trim: true },
    supportCategory: { type: String, enum: supportCategories, required: true },
    requirementDescription: { type: String, required: true, trim: true },
    documentName: { type: String, trim: true },
  },
  { timestamps: true },
);

export default mongoose.model("SupportRequest", supportRequestSchema);
