import db from "../app.js";
import bcrypt from "bcryptjs";

export const getAllUsers = async (filters = {}) => {
  let query = `SELECT u.*, r.name as role_name FROM users u JOIN roles r ON u.role_id=r.id WHERE 1`;
  const params = [];

  if (filters.name) { query += " AND u.name LIKE ?"; params.push(`%${filters.name}%`); }
  if (filters.email) { query += " AND u.email LIKE ?"; params.push(`%${filters.email}%`); }
  if (filters.address) { query += " AND u.address LIKE ?"; params.push(`%${filters.address}%`); }
  if (filters.role_id) { query += " AND u.role_id=?"; params.push(filters.role_id); }

  const [rows] = await db.execute(query, params);
  return rows;
};

export const getUserById = async (id) => {
  const [rows] = await db.execute(`SELECT u.*, r.name as role_name FROM users u JOIN roles r ON u.role_id=r.id WHERE u.id=?`, [id]);
  return rows[0];
};

export const updatePassword = async (userId, newPassword) => {
  const hashed = await bcrypt.hash(newPassword, 10);
  await db.execute(`UPDATE users SET password=? WHERE id=?`, [hashed, userId]);
  return { message: "Password updated" };
};
