import express from "express";
import { readFileSync } from "fs";
import { join } from "path";
import type { NotificationType } from "../types/notification_type";

const router = express.Router();

// Load JSON file once
const notifications: NotificationType[] = JSON.parse(
  readFileSync(join(__dirname, "../data/notification_data.json"), "utf-8")
);

// GET /api/notifications
router.get("/", (_req, res) => {
  res.json({
    success: true,
    data: notifications
  });
});

export default router;
