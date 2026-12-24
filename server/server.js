const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Import Routes
const bookRoutes = require("./routes/bookRoutes");
const userRoutes = require("./routes/userRoutes");

// Register Routes
app.use("/api/books", bookRoutes);
app.use("/api/users", userRoutes);

// MongoDB Connection
mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB Connected Successfully");
  })
  .catch((error) => {
    console.log("MongoDB Connection Error:", error);
  });

// Default Route
app.get("/", (req, res) => {
  res.send("LIBRIVO Server is Running Successfully");
});

// Server Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("LIBRIVO Server Started Successfully");
  console.log(`Localhost Link: http://localhost:${PORT}`);
  console.log(`Book API Link: http://localhost:${PORT}/api/books`);
  console.log(`User API Link: http://localhost:${PORT}/api/users`);
}); 