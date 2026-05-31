import jwt from "jsonwebtoken";
import { sendError } from "../utils/validation.js";

export function protectAdmin(req, res, next) {
  const header = req.headers.authorization || "";
  const token = header.startsWith("Bearer ") ? header.slice(7) : null;

  if (!token) {
    return sendError(res, 401, "Admin authentication required");
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    req.admin = decoded;
    next();
  } catch {
    return sendError(res, 401, "Invalid or expired admin token");
  }
}
