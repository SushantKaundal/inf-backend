import { Router } from "express";
import { createJoinRequest } from "../controllers/joinController.js";

const router = Router();

router.post("/", createJoinRequest);

export default router;
