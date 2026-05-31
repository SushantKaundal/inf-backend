import dns from "dns";
import mongoose from "mongoose";

dns.setDefaultResultOrder("ipv4first");

function resolveMongoUri() {
  if (process.env.MONGO_URI_STANDARD) {
    return process.env.MONGO_URI_STANDARD;
  }

  const uri = process.env.MONGO_URI || "";

  if (uri.startsWith("mongodb+srv://")) {
    console.warn(
      "mongodb+srv may fail on Windows — set MONGO_URI_STANDARD in .env (see .env.example)",
    );
  }

  return uri;
}

export async function connectDB() {
  const uri = resolveMongoUri();

  if (!uri) {
    console.warn("MONGO_URI is empty. API will run without database persistence.");
    return;
  }

  try {
    await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 30000,
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("\nMongoDB connection failed:", error.message);

    if (error.message.includes("querySrv")) {
      console.error(`
Use MONGO_URI_STANDARD in .env (copy from backend/.env.example)
`);
    } else if (error.message.includes("timed out")) {
      console.error(`
Connection timed out. In Atlas: Network Access must allow your IP (0.0.0.0/0).
Use the directConnection URI in MONGO_URI_STANDARD (already in .env).
`);
    }

    process.exit(1);
  }
}
