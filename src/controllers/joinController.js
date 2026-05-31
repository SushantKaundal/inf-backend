import JoinRequest from "../models/JoinRequest.js";
import { interestedAreas } from "../constants/supportCategories.js";
import {
  createRecord,
  isValidEmail,
  sendError,
  sendSuccess,
  validateRequired,
} from "../utils/validation.js";

export async function createJoinRequest(req, res) {
  try {
    const requiredError = validateRequired(req.body, [
      "fullName",
      "phone",
      "state",
      "district",
      "interestedArea",
    ]);

    if (requiredError) return sendError(res, 400, requiredError);
    if (!isValidEmail(req.body.email)) return sendError(res, 400, "Invalid email address");
    if (!interestedAreas.includes(req.body.interestedArea)) {
      return sendError(res, 400, "Invalid interested area");
    }

    const payload = {
      ...req.body,
      age: req.body.age ? Number(req.body.age) : undefined,
    };

    const data = await createRecord(JoinRequest, payload);
    return sendSuccess(res, "Join request submitted successfully", data);
  } catch (error) {
    return sendError(res, 500, error.message || "Unable to submit join request");
  }
}
