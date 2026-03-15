const mongoose = require("mongoose");
require("dotenv").config();

// Nếu .env có MONGODB_URI sai (bad auth): xóa hoặc comment dòng MONGODB_URI trong .env
// để dùng MongoDB local: mongodb://localhost:27017/NNPTUD-C3
const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://localhost:27017/NNPTUD-C3";

mongoose
  .connect(MONGODB_URI)
  .catch((err) => console.error("mongoose.connect error:", err.message));

mongoose.connection.on("connected", () => {
  console.log("connected");
});

mongoose.connection.on("disconnected", () => {
  console.log("disconnected");
});

mongoose.connection.on("error", (err) => {
  console.error("mongoose connection error:", err.message);
});

module.exports = mongoose;

