import mongoose from "mongoose";

let isConnected = false; // Prevent multiple connections

export async function ConnectDB() {
  if (isConnected) {
    console.log("⚡ Already connected to MongoDB.");
    return;
  }

  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error("❌ MONGO_URI is not defined in environment variables.");
    return;
  }

  try {
    const db = await mongoose.connect(uri);
    isConnected = true;
    console.log("✅ MongoDB Connected Successfully"); // ✅ Reliable log

    // Optional event listeners
    mongoose.connection.on("error", (err) => {
      console.error("❌ MongoDB Connection Error:", err);
    });

    mongoose.connection.on("disconnected", () => {
      console.log("⚠️ MongoDB Disconnected");
    });

  } catch (error) {
    console.error("❌ Something went wrong while connecting to DB");
    console.error(error);
  }
}
