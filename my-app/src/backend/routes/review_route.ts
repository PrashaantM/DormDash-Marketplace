import express from "express";
import type { Review } from "../types/review_type";
import reviewData from "../data/review_data.json";

const router = express.Router();

// GET all reviews
router.get("/all", (_req, res) => {
  res.json({
    success: true,
    data: reviewData as Review[],
  });
});

// GET stats (average rating, counts)
router.get("/stats", (_req, res) => {
  const reviews = reviewData as Review[];
  const receivedReviews = reviews.filter(r => r.type === "received");
  const averageRating =
    receivedReviews.length > 0
      ? receivedReviews.reduce((sum, r) => sum + r.rating, 0) / receivedReviews.length
      : 0;

  res.json({
    success: true,
    data: {
      averageRating: Number(averageRating.toFixed(1)),
      totalReceived: receivedReviews.length,
      totalGiven: reviews.filter(r => r.type === "given").length
    },
  });
});

export default router;
