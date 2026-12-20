import express from "express";
import {
  getAppointments,
  getAppointment,
  createAppointment,
  updateAppointment,
  updateAppointmentStatus,
  deleteAppointment,
  getAppointmentsByStatus,
  getAppointmentsByDateRange,
} from "../controllers/appointment.js";
import { verifyAdmin, verifyUser } from "../utils/verifyToken.js";
import {
  validateAppointmentCreation,
  validateAppointmentUpdate,
  validateStatusUpdate,
} from "../middleware/validateAppointment.js";
import { auditAdmin } from "../middleware/audit.js";

const router = express.Router();

// Public routes
router.post("/", validateAppointmentCreation, createAppointment);

// Admin routes — auth middleware is attached per route (see routes/cars.js)
router.get("/", verifyAdmin, getAppointments);
router.get("/status", verifyAdmin, getAppointmentsByStatus);
router.get("/date-range", verifyAdmin, getAppointmentsByDateRange);
router.put(
  "/:id",
  verifyAdmin,
  validateAppointmentUpdate,
  auditAdmin("UPDATE_APPOINTMENT", "Appointment"),
  updateAppointment
);
router.patch(
  "/:id/status",
  verifyAdmin,
  validateStatusUpdate,
  auditAdmin("UPDATE_APPOINTMENT_STATUS", "Appointment"),
  updateAppointmentStatus
);
router.delete(
  "/:id",
  verifyAdmin,
  auditAdmin("DELETE_APPOINTMENT", "Appointment"),
  deleteAppointment
);

// User routes
router.get("/:id", verifyUser, getAppointment);

export default router;
