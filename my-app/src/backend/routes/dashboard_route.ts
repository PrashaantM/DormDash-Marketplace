import express from "express";
import { transactions } from "../db";

const router = express.Router();

// GET /api/dashboard/transactions
router.get("/transactions", (_req, res) => {
  res.json({
    success: true,
    data: transactions,
  });
});

// GET /api/dashboard/stats
router.get("/stats", (_req, res) => {
  const bought = transactions.filter(t => t.type === "bought").length;
  const sold = transactions.filter(t => t.type === "sold").length;
  const rating = 4.8; // static for now — can be dynamic later

  res.json({
    success: true,
    data: {
      bought,
      sold,
      rating,
      boughtThisMonth: 2,
      soldThisMonth: 3
    },
  });
});

export default router;
