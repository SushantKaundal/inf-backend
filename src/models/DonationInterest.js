import mongoose from "mongoose";

const donationInterestSchema = new mongoose.Schema(
  {
    amount: { type: String, required: true, trim: true },
    name: { type: String, trim: true },
    phone: { type: String, trim: true },
    email: { type: String, trim: true },
    note: { type: String, trim: true },
  },
  { timestamps: true },
);

export default mongoose.model("DonationInterest", donationInterestSchema);
