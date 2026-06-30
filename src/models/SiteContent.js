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
      movementSloganEnglish: String,
      movementSloganPunjabi: String,
    },
    mission: String,
    vision: String,
    coreObjectives: [String],
    workActions: [String],
    focusAreas: [
      {
        slug: String,
        title: String,
        icon: String,
        pageEnabled: { type: Boolean, default: true },
        tagline: String,
        summary: String,
        intro: String,
        commitments: [String],
        priorities: [String],
      },
    ],
    initiatives: [
      {
        title: String,
        icon: String,
        description: String,
      },
    ],
    supportCategories: [String],
    interestedAreas: [String],
    officeBearers: [{ name: String, role: String, photoUrl: String }],
    spokespersons: [{ name: String, role: String, photoUrl: String }],
    joinTeams: [String],
    donationAmounts: [String],
    donationPage: {
      qrCodeUrl: String,
    },
    homePage: {
      featuredVideoUrl: String,
      featuredVideoPosterUrl: String,
      featuredTitle: String,
      featuredSubtitle: String,
    },
    newsPage: {
      featuredVideoUrl: String,
      featuredVideoPosterUrl: String,
      featuredTitle: String,
      featuredSubtitle: String,
    },
    newsEventSections: [
      {
        title: String,
        thumbnailUrl: String,
      },
    ],
    newsItems: [
      {
        slug: String,
        category: String,
        title: String,
        description: String,
        body: String,
        thumbnailUrl: String,
        publishedAt: String,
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
