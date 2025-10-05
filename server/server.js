import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import nasaService from "./nasaService.js";

dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());

app.get("/api/nasa", async (req, res) => {
  try {
    const { lat, lon, start = "20250101", end = "20250103" } = req.query;
    if (!lat || !lon) {
      return res.status(400).json({ error: "Missing lat or lon parameters" });
    }

    const data = await nasaService(lat, lon, start, end);
    res.json(data);
  } catch (err) {
    console.error("NASA API Error:", err);
    res.status(500).json({ error: "Failed to fetch NASA data" });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 NASA API Server running on port ${PORT}`));
