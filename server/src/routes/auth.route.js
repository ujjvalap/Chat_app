import express from "express";
import jwt from "jsonwebtoken";
import {
  checkAuth,
  login,
  logout,
  signup,
  updateProfile,
  getAllUsers,
  deleteUserById
} from "../controllers/auth.controller.js";

import {
  protectRoute,
  protectAdmin
} from "../middleware/auth.middleware.js";

const router = express.Router();

// ===== User Routes =====
router.post("/signup", signup);
router.post("/login", login);
router.post("/logout", logout);

router.put("/update-profile", protectRoute, updateProfile);
router.get("/check", protectRoute, checkAuth);

// ===== Admin Routes =====
router.post("/admin/login", async (req, res) => {
  const { email, password } = req.body;

  if (email !== "admin123@gmail.com" || password !== "admin@123") {
    return res.status(401).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ userId: "admin", email }, process.env.JWT_SECRET, {
    expiresIn: "1h",
  });

  res.cookie("jwt", token, {
    httpOnly: true,
    sameSite: "Lax",
    secure: false, // Set true in production
  });

  res.status(200).json({ message: "Admin login successful" });
});

router.get("/admin/users", protectAdmin, getAllUsers);
router.delete("/admin/user/:id", protectAdmin, deleteUserById);

export default router;
