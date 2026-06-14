import mongoose from "mongoose";

const MONGODB_URL = process.env.MONGO_URL;

if (!MONGODB_URL) {
  throw new Error("MONGODB_URL or MONGO_URL environment variable is not defined");
}

async function connectDB() {
  try {
    await mongoose.connect(MONGODB_URL!);
    console.log("Connected to MongoDB");
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
    throw new Error("Failed to connect to MongoDB");
  }
}

export default connectDB;