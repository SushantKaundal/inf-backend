import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";
import SiteContent from "../models/SiteContent.js";
import { defaultContent } from "../data/defaultContent.js";

export async function seedDatabase() {
  const contentExists = await SiteContent.findOne({ key: "main" });
  if (!contentExists) {
    await SiteContent.create({ key: "main", ...defaultContent });
    console.log("Default site content seeded");
  }

  const adminEmail = process.env.ADMIN_EMAIL || "admin@infiindia.org";
  const adminPassword = process.env.ADMIN_PASSWORD || "InfIndia@2026";
  const adminExists = await Admin.findOne({ email: adminEmail });

  if (!adminExists) {
    const hashed = await bcrypt.hash(adminPassword, 12);
    await Admin.create({
      name: "INF INDIA Admin",
      email: adminEmail,
      password: hashed,
    });
    console.log(`Default admin created: ${adminEmail}`);
  }
}
