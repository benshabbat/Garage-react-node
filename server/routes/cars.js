import express from "express";
import {
  updateCar,
  deleteCar,
  getCar,
  getCars,
  createCar,
  getCarsByType,
  getCarsWithService,
  getCarsByOwner,
} from "../controllers/car.js";
import { verifyAdmin, verifyUser } from "../utils/verifyToken.js";
import { auditAdmin } from "../middleware/audit.js";

// Auth middleware is attached per route: a router-level `router.use(verifyAdmin)`
// would also run for (and reject) the user routes registered after it.
const router = express.Router();

// Admin routes
router.get("/populate", verifyAdmin, getCarsByType);
router.get("/", verifyAdmin, getCars);
router.post("/:userId", verifyAdmin, auditAdmin("CREATE_CAR", "Car"), createCar);
router.put("/:id", verifyAdmin, auditAdmin("UPDATE_CAR", "Car"), updateCar);
router.delete("/:id/:userId", verifyAdmin, auditAdmin("DELETE_CAR", "Car"), deleteCar);

// User routes — verifyUser compares the route's user id with the logged-in user
router.get("/service", verifyUser, getCarsWithService);
router.get("/user/:user", verifyUser, getCarsByOwner);
router.get("/:id", verifyUser, getCar);

export default router;
