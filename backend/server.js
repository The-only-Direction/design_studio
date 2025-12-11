require("dotenv").config();
const express = require("express");
const connectDB = require("./db");

const app = express();

connectDB(); // Connect to MongoDB

app.get("/", (req, res) => {
  res.send("Backend + MongoDB connected successfully!");
});

app.listen(4000, () => {
  console.log("Server running on port 4000");
});
