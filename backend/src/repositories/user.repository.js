import pool from "../config/db.js";

export const findUserByGoogleId = async (googleId) => {
  const [rows] = await pool.query("SELECT * FROM users WHERE googleId = ?", [
    googleId,
  ]);
  return rows[0];
};

export const findUserById = async (id) => {
  const [rows] = await pool.query("SELECT id, email, name, googleId, created_at FROM users WHERE id = ?", [
    id,
  ]);
  return rows[0];
};

export const createUser = async (id, email, name, googleId) => {
  await pool.query(
    "INSERT INTO users (id, email, name, googleId) VALUES (?, ?, ?, ?)",
    [id, email, name, googleId]
  );
};