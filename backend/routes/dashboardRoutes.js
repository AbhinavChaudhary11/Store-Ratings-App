import express from "express";
import {
  getAdminDashboard,
  getOwnerDashboard,
  getUserDashboard,
  addRating,
} from "../services/dashboardService.js";
import { authenticate, authorizeRoles } from "../middleware/middleware.js";

const router = express.Router();

// Admin Dashboard
router.get("/admin", authenticate, authorizeRoles(1), async (req, res) => {
  res.json(await getAdminDashboard());
});

// Owner Dashboard
router.get("/owner", authenticate, authorizeRoles(3), async (req, res) => {
  res.json(await getOwnerDashboard(req.user.id));
});

// User dashboard
router.get("/user", authenticate, authorizeRoles(2), async (req, res) => {
  res.json(await getUserDashboard(req.user.id));
});

// User adds rating
router.post("/ratings", authenticate, authorizeRoles(2), async (req, res) => {
  const { storeId, rating } = req.body;
  res.json(await addRating(req.user.id, storeId, rating));
});

export default router;
