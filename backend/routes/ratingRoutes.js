// routes/ratingRoutes.js
import express from "express";
import db from "../app.js";
import { authenticate, authorizeRoles } from "../middleware/middleware.js";

const router = express.Router();

// POST /ratings
router.post("/", authenticate, authorizeRoles(2), async (req, res) => {
  try {
    const { storeId, rating } = req.body;

    if (!storeId || !rating) {
      return res.status(400).json({ message: "storeId and rating are required" });
    }

    if (rating < 1 || rating > 5) {
      return res.status(400).json({ message: "Rating must be between 1 and 5" });
    }

    // Insert or update rating (because of UNIQUE(user_id, store_id))
    await db.execute(
      `
      INSERT INTO ratings (user_id, store_id, rating)
      VALUES (?, ?, ?)
      ON DUPLICATE KEY UPDATE rating = VALUES(rating), updated_at = CURRENT_TIMESTAMP
      `,
      [req.user.id, storeId, rating]
    );

    res.json({ message: "Rating saved successfully" });
  } catch (err) {
    console.error("Error saving rating:", err);
    res.status(500).json({ message: "Server error" });
  }
});

export default router;
