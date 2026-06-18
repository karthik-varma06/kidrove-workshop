import mongoose from "mongoose";

let connected = false;

export async function connectDb() {
  const uri = process.env.MONGO_URI?.trim();
  if (!uri) return { connected: false, skipped: true };

  if (connected || mongoose.connection.readyState === 1) {
    connected = true;
    return { connected: true, skipped: false };
  }

  await mongoose.connect(uri);
  connected = true;
  return { connected: true, skipped: false };
}

export function isMongoReady() {
  return connected || mongoose.connection.readyState === 1;
}
