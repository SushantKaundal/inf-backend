import { Router } from "express";
import { loginAdmin, getAdminProfile } from "../controllers/authController.js";
import { protectAdmin } from "../middleware/auth.js";

const router = Router();

router.post("/login", loginAdmin);
router.get("/me", protectAdmin, getAdminProfile);

export default router;
