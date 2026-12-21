import express from "express";
import { register, login, logout, refresh, getAdminId } from "../controllers/auth.js";
import { verifyAdmin, verifyToken } from "../utils/verifyToken.js";

const router = express.Router();

// Public routes
router.post("/login", login);
router.post("/logout", logout);
router.post("/refresh", refresh);
router.post("/signup", register);

// Any verified user
router.get("/admin-id", verifyToken, getAdminId);

// Admin only
router.post("/register", verifyAdmin, register);

export default router;
