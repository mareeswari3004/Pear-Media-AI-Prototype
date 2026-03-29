import dotenv from "dotenv";
dotenv.config({ path: "./.env" }); // ✅ FIRST

console.log("KEY VALUE:", process.env.OPENAI_API_KEY); // 👈 இங்க போடணும்

import express from "express";
import cors from "cors";

import textRoutes from "./routes/text.js";
import imageRoutes from "./routes/image.js";

const app = express();
app.use(cors());
app.use(express.json({ limit: "10mb" }));

app.use("/api/text", textRoutes);
app.use("/api/image", imageRoutes);

const PORT = 5000;
app.listen(PORT, () => console.log(`Server running on ${PORT}`));