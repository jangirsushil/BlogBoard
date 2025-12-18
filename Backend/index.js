import express from "express";
import connectDB from "./config/db.js";
import cookieParser from "cookie-parser";
import app from "./app.js";
import cors from "cors";
import dotenv from "dotenv";
dotenv.config();
app.use(
  cors({
    origin: "http://localhost:3000",
    credentials: true,
  })
);
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());

const PORT = process.env.PORT;

const startServer = async () => {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (error) {
    console.log(`Server is not connected ${error.message}`);
  }
};

startServer();
