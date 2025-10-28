import mongoose from "mongoose";

const connectDB = async () => {
  try {
    // prefer IPv4 loopback to avoid ::1 resolution issues; allow override via MONGO_URI
    const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/book-inventory";
    // Mongoose v6+ doesn't require the old connect options; let driver defaults apply
    await mongoose.connect(mongoUri);
    console.log("✅ MongoDB Connected Successfully to", mongoUri);
  } catch (error) {
    console.error("❌ MongoDB Connection Failed:", error.message);
    process.exit(1);
  }
};

export default connectDB;
