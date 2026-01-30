const express = require("express");
const mongoose = require("mongoose");
const itemsRouter = require("./src/routes/items");

require("dotenv").config();

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ status: "ok", message: "API is running" });
});

app.get("/version", (req, res) => {
  res.json({ version: "1.1", updatedAt: "2026-01-30" });
});

app.use("/api/items", itemsRouter);

app.use((req, res) => {
  res.status(404).json({ error: "Not Found" });
});

app.use((err, req, res, next) => {
  // Basic error handler to keep responses JSON
  const status = err.status || 500;
  res.status(status).json({ error: err.message || "Server Error" });
});

const PORT = process.env.PORT || 3000;
const MONGO_URI = process.env.MONGO_URI;

if (!MONGO_URI) {
  // Fail fast if env is missing
  throw new Error("MONGO_URI is not set");
}

mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`Server listening on port ${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error", err);
    process.exit(1);
  });
