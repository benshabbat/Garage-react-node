import AuditLog from "../models/AuditLog.js";
import { paginate } from "../utils/queryHelpers.js";

export const getAuditLogs = async (req, res, next) => {
  try {
    const { data: logs, ...meta } = await paginate(AuditLog, req, {
      sort: { timestamp: -1 },
      populate: { path: "actor", select: "username email" },
    });
    res.status(200).json({ logs, ...meta });
  } catch (error) {
    next(error);
  }
};
