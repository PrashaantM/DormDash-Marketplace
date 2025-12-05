import express from "express";
import fs from "fs";
import path from "path";
import type { Listing } from "../types/listing_type";

const router = express.Router();
const dataPath = path.join(__dirname, "../data/listing_data.json");

// GET /api/listings
router.get("/", (_req, res) => {
  const rawData = fs.readFileSync(dataPath, "utf-8");
  const listings: Listing[] = JSON.parse(rawData);
  res.json({ success: true, data: listings });
});

// GET /api/listings/:id
router.get("/:id", (req, res) => {
  const id = Number(req.params.id);
  const rawData = fs.readFileSync(dataPath, "utf-8");
  const listings: Listing[] = JSON.parse(rawData);
  const listing = listings.find(l => l.id === id);
  if (!listing) return res.status(404).json({ success: false, message: "Listing not found" });
  res.json({ success: true, data: listing });
});

export default router;
