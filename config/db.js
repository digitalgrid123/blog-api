const mongoose = require("mongoose");
const dotenv = require("dotenv");

dotenv.config();

const Mongodb_uri = process.env.MONGO_URI;

const connectDB = async () => {
  try {
    await mongoose.connect(Mongodb_uri, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected successfully");
  } catch (error) {
    console.error("MongoDB connection error:", error.message);
    process.exit(1);
  }
};

module.exports = connectDB;
