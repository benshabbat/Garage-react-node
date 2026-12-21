import express from "express";
import { getAuditLogs } from "../controllers/audit.js";
import { verifyAdmin } from "../utils/verifyToken.js";

const router = express.Router();

router.get("/", verifyAdmin, getAuditLogs);

export default router;
