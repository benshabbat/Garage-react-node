import express from "express";
import {
  createMessage,
  updateMessage,
  deleteMessage,
  getMessage,
  getMessages,
  createMessageToAdmin,
  getMessagesByType,
  getMessageByUser,
} from "../controllers/message.js";
import { verifyAdmin, verifyToken, verifyUser } from "../utils/verifyToken.js";

// Auth middleware is attached per route (see routes/cars.js).
const router = express.Router();

// Admin routes
router.get("/", verifyAdmin, getMessages);
router.get("/populate", verifyAdmin, getMessagesByType);

// User routes — verifyUser checks req.user.id === req.params.id
router.get("/user/:id", verifyUser, getMessageByUser);

// Auth routes — verifyToken only; ownership is enforced inside the service
router.post("/to/:to", verifyToken, createMessageToAdmin);
router.put("/:id", verifyToken, updateMessage);
router.delete("/:id", verifyToken, deleteMessage);
router.get("/:id", verifyToken, getMessage);
router.post("/:to", verifyToken, createMessage);

export default router;
