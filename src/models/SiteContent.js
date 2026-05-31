import mongoose from "mongoose";

const siteContentSchema = new mongoose.Schema(
  {
    key: { type: String, default: "main", unique: true },
    party: {
      name: String,
      shortName: String,
      website: String,
      sloganHindi: String,
      sloganEnglish: String,
      punjabSlogan: String,
    },
    mission: String,
    vision: String,
    coreObjectives: [String],
    workActions: [String],
    initiatives: [
      {
        title: String,
        icon: String,
        description: String,
      },
    ],
    supportCategories: [String],
    interestedAreas: [String],
    officeBearers: [{ name: String, role: String }],
    spokespersons: [{ name: String, role: String }],
    joinTeams: [String],
    donationAmounts: [String],
    newsItems: [
      {
        category: String,
        title: String,
        description: String,
      },
    ],
    contact: {
      address: String,
      email: String,
      phone: String,
    },
  },
  { timestamps: true },
);

export default mongoose.model("SiteContent", siteContentSchema);
