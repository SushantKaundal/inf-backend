import { Router } from "express";
import { createDonationInterest } from "../controllers/donationController.js";

const router = Router();

router.post("/", createDonationInterest);

export default router;
