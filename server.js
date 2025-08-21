const dotenv = require("dotenv");
const express = require("express");
const connectDB = require("./config/db");
const cors = require("cors");
const postRoutes = require("./routes/postRoutes");
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

connectDB;

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/posts", postRoutes);

// Error handling middleware
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
