import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs";
import Admin from "../models/Admin.js";
import { sendError, sendSuccess } from "../utils/validation.js";

export async function loginAdmin(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return sendError(res, 400, "Email and password are required");
    }

    const admin = await Admin.findOne({ email: email.toLowerCase().trim() });
    if (!admin) {
      return sendError(res, 401, "Invalid admin credentials");
    }

    const valid = await bcrypt.compare(password, admin.password);
    if (!valid) {
      return sendError(res, 401, "Invalid admin credentials");
    }

    const token = jwt.sign(
      { id: admin._id, email: admin.email, name: admin.name },
      process.env.JWT_SECRET,
      { expiresIn: "7d" },
    );

    return sendSuccess(
      res,
      "Login successful",
      {
        token,
        admin: { id: admin._id, name: admin.name, email: admin.email },
      },
      200,
    );
  } catch (error) {
    return sendError(res, 500, error.message || "Unable to login");
  }
}

export async function getAdminProfile(req, res) {
  try {
    const admin = await Admin.findById(req.admin.id).select("-password");
    if (!admin) return sendError(res, 404, "Admin not found");
    return sendSuccess(res, "Admin profile fetched", admin, 200);
  } catch (error) {
    return sendError(res, 500, error.message || "Unable to fetch profile");
  }
}
