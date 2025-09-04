import express from "express";
import { signup, login } from "../services/authService.js";
const router = express.Router();

router.post("/signup", async (req, res) => {
  try {
    const id = await signup(req.body);
    res.status(201).json({ id });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

router.post("/login", async (req, res) => {
  try {
    const data = await login(req.body);
    res.json(data);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

export default router;
