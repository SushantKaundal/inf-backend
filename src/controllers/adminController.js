import JoinRequest from "../models/JoinRequest.js";
import SupportRequest from "../models/SupportRequest.js";
import ContactMessage from "../models/ContactMessage.js";
import DonationInterest from "../models/DonationInterest.js";
import { sendError, sendSuccess } from "../utils/validation.js";

export async function getJoinSubmissions(req, res) {
  try {
    const data = await JoinRequest.find().sort({ createdAt: -1 }).limit(200);
    return sendSuccess(res, "Join submissions fetched", data, 200);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
}

export async function getSupportSubmissions(req, res) {
  try {
    const data = await SupportRequest.find().sort({ createdAt: -1 }).limit(200);
    return sendSuccess(res, "Support submissions fetched", data, 200);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
}

export async function getContactSubmissions(req, res) {
  try {
    const data = await ContactMessage.find().sort({ createdAt: -1 }).limit(200);
    return sendSuccess(res, "Contact submissions fetched", data, 200);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
}

export async function getDonationSubmissions(req, res) {
  try {
    const data = await DonationInterest.find().sort({ createdAt: -1 }).limit(200);
    return sendSuccess(res, "Donation interest submissions fetched", data, 200);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
}

export async function getDashboardStats(req, res) {
  try {
    const [joinCount, supportCount, contactCount, donationCount] = await Promise.all([
      JoinRequest.countDocuments(),
      SupportRequest.countDocuments(),
      ContactMessage.countDocuments(),
      DonationInterest.countDocuments(),
    ]);

    return sendSuccess(res, "Dashboard stats fetched", {
      joinCount,
      supportCount,
      contactCount,
      donationCount,
    }, 200);
  } catch (error) {
    return sendError(res, 500, error.message);
  }
}
