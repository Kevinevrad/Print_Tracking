import express from "express";
import bcrypt from "bcrypt";
import db from "../../config/config.js";

const User = {
  create: async (req, res) => {
    const { email, service, password } = req.body;
    const hashedPassword = await bcrypt.hash(password, 10);
    if (!email || !service || !password) {
      return res.status(400).json({ error: "All fields must be filled" });
    }
    try {
      const stmt = db.prepare(
        "INSERT INTO users (email, service, password) VALUES (?, ?, ?)",
      );
      const result = stmt.run(email, service, hashedPassword);
      const currUser = { id: result.lastInsertRowid, email, service, password };
      res.status(200).json({ currUser });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  delete: async (req, res) => {
    const { id } = req.params;
    try {
      const stmt = db.prepare("DELETE FROM users WHERE id = ?");
      stmt.run(id);
      res.status(200).json({ message: "User deleted successfully" });
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },

  login: async (req, res) => {
    const { email, password } = req.body;
    if (!email || !password) {
      return res.status(400).json({ error: "All fields must be filled" });
    }
    try {
      const stmt = db.prepare("SELECT * FROM users WHERE email = ?");
      const user = stmt.get(email);
      if (!user) {
        return res.status(400).json({ error: "Invalid email or password" });
      } else {
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
          return res.status(400).json({ error: "Invalid email or password" });
        } else {
          res.status(200).json({ user });
        }
      }
    } catch (error) {
      res.status(400).json({ error: error.message });
    }
  },
};
