// Import Mongoose, the library that lets Node.js talk to MongoDB
const mongoose = require("mongoose");

// Connect to MongoDB
const connectDB = async () => {
  try {
    // process.env.MONGO_URI is read from the .env file
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected successfully");
  } catch (error) {
    // This runs if the connection fails (for example, MongoDB is not running)
    console.log("MongoDB connection failed:", error.message);
  }
};

// Export the function so app.js can use it
module.exports = connectDB;
