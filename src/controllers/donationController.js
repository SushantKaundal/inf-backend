import DonationInterest from "../models/DonationInterest.js";
import {
  createRecord,
  isValidEmail,
  sendError,
  sendSuccess,
  validateRequired,
} from "../utils/validation.js";

export async function createDonationInterest(req, res) {
  try {
    const requiredError = validateRequired(req.body, ["amount"]);

    if (requiredError) return sendError(res, 400, requiredError);
    if (!isValidEmail(req.body.email)) return sendError(res, 400, "Invalid email address");

    const data = await createRecord(DonationInterest, req.body);
    return sendSuccess(res, "Donation interest submitted successfully", data);
  } catch (error) {
    return sendError(res, 500, error.message || "Unable to submit donation interest");
  }
}
