import { Router } from "express";
import {
  getAdminContent,
  updateSiteContent,
  resetSiteContent,
} from "../controllers/contentController.js";
import {
  getJoinSubmissions,
  getSupportSubmissions,
  getContactSubmissions,
  getDonationSubmissions,
  getDashboardStats,
} from "../controllers/adminController.js";
import { protectAdmin } from "../middleware/auth.js";

const router = Router();

router.use(protectAdmin);

router.get("/stats", getDashboardStats);
router.get("/content", getAdminContent);
router.put("/content", updateSiteContent);
router.post("/content/reset", resetSiteContent);

router.get("/submissions/join", getJoinSubmissions);
router.get("/submissions/support", getSupportSubmissions);
router.get("/submissions/contact", getContactSubmissions);
router.get("/submissions/donations", getDonationSubmissions);

export default router;
