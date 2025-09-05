import express from "express";
import { registerAdmin, loginAdmin } from "../controllers/adminController.js";

const router = express.Router();

// Register (run once manually to create admin)
router.post("/register", registerAdmin);

// Login
router.post("/login", loginAdmin);

export default router;
