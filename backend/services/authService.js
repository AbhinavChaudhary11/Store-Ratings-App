import db from "../app.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
dotenv.config();

export const signup = async ({ name, email, password, address, role_id }) => {
  const hashed = await bcrypt.hash(password, 10);
  const [result] = await db.execute(
    `INSERT INTO users (name,email,password,address,role_id) VALUES (?,?,?,?,?)`,
    [name, email, hashed, address, role_id]
  );
  return result.insertId;
};

export const login = async ({ email, password }) => {
  const [rows] = await db.execute(`SELECT * FROM users WHERE email=? AND is_active=1`, [email]);
  if (rows.length === 0) throw new Error("User not found");

  const user = rows[0];
  const match = await bcrypt.compare(password, user.password);
  if (!match) throw new Error("Invalid credentials");

  const token = jwt.sign({ id: user.id, role_id: user.role_id }, process.env.JWT_SECRET, { expiresIn: "1d" });
  return { token, user: { id: user.id, name: user.name, email: user.email, role_id: user.role_id } };
};
