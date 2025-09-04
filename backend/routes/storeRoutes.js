import express from "express";
import db from "../app.js"; // assuming you use db.js for MySQL connection
import { authenticate, authorizeRoles } from "../middleware/middleware.js";
import { getAllStores, getStoreById } from "../services/storeService.js";

const router = express.Router();

// Get all stores
router.get("/", authenticate, async (req, res) => {
  const stores = await getAllStores(req.query);
  res.json(stores);
});

// Get single store by ID
router.get("/:id", authenticate, async (req, res) => {
  const store = await getStoreById(req.params.id);
  res.json(store);
});

// Add a new store (Admin only)
router.post("/", authenticate, authorizeRoles(1), async (req, res) => {
  try {
    const { name, email, address, owner_id } = req.body;

    if (!name || !email || !address) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const [result] = await db.query(
      "INSERT INTO stores (name, email, address, owner_id) VALUES (?, ?, ?, ?)",
      [name, email, address, owner_id || null]
    );

    res.status(201).json({ message: "Store created successfully", storeId: result.insertId });
  } catch (err) {
    console.error("Error creating store:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;



