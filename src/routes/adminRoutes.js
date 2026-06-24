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
  getDashboardOverview,
} from "../controllers/adminController.js";
import { protectAdmin } from "../middleware/auth.js";
import {
  leadershipPhotoUpload,
  newsImageUpload,
  newsVideoUpload,
  donationQrUpload,
} from "../middleware/upload.js";
import {
  uploadLeadershipPhoto,
  uploadNewsImage,
  uploadNewsVideo,
  uploadDonationQr,
} from "../controllers/uploadController.js";

function handleUpload(uploadMiddleware, handler) {
  return (req, res) => {
    uploadMiddleware(req, res, (error) => {
      if (error) {
        return res.status(400).json({
          success: false,
          message: error.message || "Upload failed",
          data: {},
        });
      }
      return handler(req, res);
    });
  };
}

const router = Router();

router.use(protectAdmin);

router.post("/upload/leadership-photo", handleUpload(leadershipPhotoUpload, uploadLeadershipPhoto));
router.post("/upload/news-image", handleUpload(newsImageUpload, uploadNewsImage));
router.post("/upload/news-video", handleUpload(newsVideoUpload, uploadNewsVideo));
router.post("/upload/donation-qr", handleUpload(donationQrUpload, uploadDonationQr));

router.get("/stats", getDashboardStats);
router.get("/dashboard", getDashboardOverview);
router.get("/content", getAdminContent);
router.put("/content", updateSiteContent);
router.post("/content/reset", resetSiteContent);

router.get("/submissions/join", getJoinSubmissions);
router.get("/submissions/support", getSupportSubmissions);
router.get("/submissions/contact", getContactSubmissions);
router.get("/submissions/donations", getDonationSubmissions);

export default router;
