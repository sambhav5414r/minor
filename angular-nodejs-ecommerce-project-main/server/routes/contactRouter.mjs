import express from "express";
import {
  createContactMessage,
  getAllContactMessages,
  deleteContactMessage,
} from "../controllers/contactController.mjs";
import { protect, restrictTo } from "../controllers/authController.mjs";

const router = express.Router();

router.post("/contact", createContactMessage);

router.get("/contact-messages", protect, restrictTo("admin"), getAllContactMessages);

router.delete("/contact-messages/:id", protect, restrictTo("admin"), deleteContactMessage);

export default router;
