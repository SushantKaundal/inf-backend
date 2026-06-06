import dns from "dns";
import mongoose from "mongoose";

dns.setDefaultResultOrder("ipv4first");

function getMongoUris() {
  const uris = [];

  if (process.env.MONGO_URI) {
    uris.push(process.env.MONGO_URI.trim());
  }

  if (process.env.MONGO_URI_STANDARD) {
    const standard = process.env.MONGO_URI_STANDARD.trim();
    if (!uris.includes(standard)) {
      uris.push(standard);
    }
  }

  return uris;
}

export async function connectDB() {
  const uris = getMongoUris();

  if (!uris.length) {
    console.warn("MONGO_URI is empty. API will run without database persistence.");
    return;
  }

  let lastError;

  for (const uri of uris) {
    try {
      await mongoose.connect(uri, {
        serverSelectionTimeoutMS: 30000,
      });
      console.log("MongoDB connected successfully");
      if (uri.includes("directConnection=true")) {
        console.warn(
          'MONGO_URI_STANDARD uses directConnection — writes may fail with "not primary". Use mongodb+srv or a multi-host URI without directConnection.',
        );
      }
      return;
    } catch (error) {
      lastError = error;
      if (mongoose.connection.readyState !== 0) {
        await mongoose.disconnect().catch(() => {});
      }
      console.warn(`MongoDB connection attempt failed (${uri.slice(0, 30)}...): ${error.message}`);
    }
  }

  console.error("\nMongoDB connection failed:", lastError?.message);

  if (lastError?.message?.includes("querySrv")) {
    console.error(`
Use MONGO_URI_STANDARD in .env with all shard hosts (no directConnection).
See backend/.env.example
`);
  } else if (lastError?.message?.includes("timed out")) {
    console.error(`
Connection timed out. In Atlas: Network Access must allow your IP (0.0.0.0/0).
`);
  }

  process.exit(1);
}
