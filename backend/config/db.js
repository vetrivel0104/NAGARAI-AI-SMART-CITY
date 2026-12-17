
const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      serverSelectionTimeoutMS: 10000
    });

    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.log("Connection Error:", error.message);

    if (error.reason && error.reason.servers) {
      for (const [address, server] of error.reason.servers) {
        console.log("Server:", address);
        console.log("Server Error:", server.error?.message || "No detailed error");
      }
    }

    throw error;
  }
};

module.exports = connectDB;
