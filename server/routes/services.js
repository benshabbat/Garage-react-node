import express from "express";
import {
  createService,
  updateService,
  deleteService,
  getService,
  getServices,
  getServicesByType,
  getServicesByCar,
  getServicesByUser,
} from "../controllers/service.js";
import { verifyAdmin, verifyToken, verifyUser } from "../utils/verifyToken.js";
import { auditAdmin } from "../middleware/audit.js";

// Auth middleware is attached per route (see routes/cars.js).
const router = express.Router();

// Admin routes
router.get("/populate", verifyAdmin, getServicesByType);
router.get("/", verifyAdmin, getServices);
router.post("/:carId", verifyAdmin, auditAdmin("CREATE_SERVICE", "Service"), createService);
router.put("/:id", verifyAdmin, auditAdmin("UPDATE_SERVICE", "Service"), updateService);
router.delete("/:id", verifyAdmin, auditAdmin("DELETE_SERVICE", "Service"), deleteService);

// User routes
router.get("/user/:user", verifyUser, getServicesByUser);
// Car ownership is enforced inside the service
router.get("/car/:car", verifyToken, getServicesByCar);
router.get("/:id", verifyUser, getService);

export default router;
