import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import mongoose from "mongoose";
import itemRoutes from "./routes/itemRoutes.js";
import { setUseInMemoryDb } from "./utils/dbMode.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Item Manager API is running..." });
});

app.use("/api/items", itemRoutes);

const PORT = process.env.PORT || 5000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log("MongoDB connected");
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.warn("Database connection error:", error.message);
    console.warn("Falling back to in-memory storage for local development.");
    setUseInMemoryDb(true);
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT} using in-memory data store`);
    });
  });