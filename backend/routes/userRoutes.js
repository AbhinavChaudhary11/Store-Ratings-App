import express from "express";
import db from "../app.js";
import bcrypt from "bcryptjs";
import { authenticate, authorizeRoles } from "../middleware/middleware.js";
import { getAllUsers, getUserById, updatePassword } from "../services/userService.js";

const router = express.Router();

// Get all users (Admin only)
router.get("/", authenticate, authorizeRoles(1), async (req, res) => {
  const users = await getAllUsers(req.query);
  res.json(users);
});

// Get user by ID (Admin + Owner can view)
router.get("/:id", authenticate, authorizeRoles(1, 3), async (req, res) => {
  const user = await getUserById(req.params.id);
  res.json(user);
});

// Update password (self or Admin)
router.put("/:id/password", authenticate, async (req, res) => {
  if (req.user.id != req.params.id && req.user.role_id !== 1) {
    return res.status(403).json({ error: "Forbidden" });
  }
  const result = await updatePassword(req.params.id, req.body.password);
  res.json(result);
});

// ✅ Add new user (Admin only)
router.post("/", authenticate, authorizeRoles(1), async (req, res) => {
  try {
    const { name, email, address, password, role_id } = req.body;

    if (!name || !email || !address || !password || !role_id) {
      return res.status(400).json({ error: "All fields are required" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const [result] = await db.query(
      "INSERT INTO users (name, email, address, password, role_id) VALUES (?, ?, ?, ?, ?)",
      [name, email, address, hashedPassword, role_id]
    );

    res.status(201).json({ message: "User created successfully", userId: result.insertId });
  } catch (err) {
    console.error("Error creating user:", err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

// ✅ Toggle user active/inactive (Admin only)
router.patch("/:id/toggle-active", authenticate, authorizeRoles(1), async (req, res) => {
  const { id } = req.params;
  try {
    // Get current active status
    const [user] = await db.query("SELECT is_active FROM users WHERE id = ?", [id]);
    if (!user.length) return res.status(404).json({ error: "User not found" });

    const newStatus = !user[0].is_active;
    await db.query("UPDATE users SET is_active = ? WHERE id = ?", [newStatus, id]);

    res.json({ success: true, is_active: newStatus });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Internal Server Error" });
  }
});

export default router;
