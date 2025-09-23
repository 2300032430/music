import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import connectCloudinary from "./src/config/cloudinary.js";
import connectDB from "./src/config/mongodb.js";
import songRouter from "./src/routes/songRoute.js";
import albumRouter from "./src/routes/albumRoute.js";

// ✅ explicitly load .env file
dotenv.config({ path: "./.env" });

const app = express();
const port = process.env.PORT || 3000;

// debug log
console.log("Loaded MONGODB_URI:", process.env.MONGODB_URI);

connectCloudinary();
connectDB();

app.use(express.json());
app.use(cors());
app.use("/uploads", express.static("uploads"));

app.use("/api/song", songRouter);
app.use("/api/album", albumRouter);

app.get("/", (req, res) => res.send("API Working"));

app.listen(port, () => console.log(`🚀 Server started on ${port}`));
