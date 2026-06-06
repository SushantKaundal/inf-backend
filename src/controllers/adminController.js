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

function mapRecentActivity(join, support, contact, donations) {
  const items = [
    ...join.map((row) => ({
      id: row._id,
      type: "join",
      label: "Join Request",
      name: row.fullName,
      detail: row.interestedArea,
      phone: row.phone,
      email: row.email || "",
      createdAt: row.createdAt,
    })),
    ...support.map((row) => ({
      id: row._id,
      type: "support",
      label: "Support Request",
      name: row.name,
      detail: row.supportCategory,
      phone: row.phone,
      email: row.email || "",
      createdAt: row.createdAt,
    })),
    ...contact.map((row) => ({
      id: row._id,
      type: "contact",
      label: "Contact Message",
      name: row.name,
      detail: row.subject,
      phone: row.phone || "",
      email: row.email,
      createdAt: row.createdAt,
    })),
    ...donations.map((row) => ({
      id: row._id,
      type: "donation",
      label: "Donation Interest",
      name: row.name || "Anonymous",
      detail: row.amount,
      phone: row.phone || "",
      email: row.email || "",
      createdAt: row.createdAt,
    })),
  ];

  return items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
}

export async function getDashboardOverview(req, res) {
  try {
    const [
      joinCount,
      supportCount,
      contactCount,
      donationCount,
      join,
      support,
      contact,
      donations,
    ] = await Promise.all([
      JoinRequest.countDocuments(),
      SupportRequest.countDocuments(),
      ContactMessage.countDocuments(),
      DonationInterest.countDocuments(),
      JoinRequest.find().sort({ createdAt: -1 }).limit(100).lean(),
      SupportRequest.find().sort({ createdAt: -1 }).limit(100).lean(),
      ContactMessage.find().sort({ createdAt: -1 }).limit(100).lean(),
      DonationInterest.find().sort({ createdAt: -1 }).limit(100).lean(),
    ]);

    const stats = { joinCount, supportCount, contactCount, donationCount };
    const recentActivity = mapRecentActivity(join, support, contact, donations).slice(0, 50);

    return sendSuccess(
      res,
      "Dashboard overview fetched",
      { stats, join, support, contact, donations, recentActivity },
      200,
    );
  } catch (error) {
    return sendError(res, 500, error.message);
  }
}
