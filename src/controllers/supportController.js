import SupportRequest from "../models/SupportRequest.js";
import { supportCategories } from "../constants/supportCategories.js";
import {
  createRecord,
  isValidEmail,
  sendError,
  sendSuccess,
  validateRequired,
} from "../utils/validation.js";

export async function createSupportRequest(req, res) {
  try {
    const requiredError = validateRequired(req.body, [
      "name",
      "phone",
      "state",
      "district",
      "supportCategory",
      "requirementDescription",
    ]);

    if (requiredError) return sendError(res, 400, requiredError);
    if (!isValidEmail(req.body.email)) return sendError(res, 400, "Invalid email address");
    if (!supportCategories.includes(req.body.supportCategory)) {
      return sendError(res, 400, "Invalid support category");
    }

    const data = await createRecord(SupportRequest, req.body);
    return sendSuccess(res, "Support request submitted successfully", data);
  } catch (error) {
    return sendError(res, 500, error.message || "Unable to submit support request");
  }
}
