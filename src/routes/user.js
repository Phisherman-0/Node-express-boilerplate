import express from "express";

import { jwtAuth, requireAdmin } from '../controllers/jwtAuth.js';
import {
  create,
  login,
  findAllUsers,
  findById,
  update,
  deleteUser,
  getProfile,
  validateUser,
  validateLogin,
} from "../controllers/user.js";

const router = express.Router();

// Public routes
router.post("/register", validateUser, create);
router.post("/login", validateLogin, login);

// Protected routes
router.get("/profile", jwtAuth, getProfile);

// Admin routes
router.get("/", jwtAuth, requireAdmin, findAllUsers);

router.get("/:userId", jwtAuth, requireAdmin, findById);

router.put("/:userId", jwtAuth, update);

router.delete("/:userId", jwtAuth, requireAdmin, deleteUser);

export default router;
