import ContactMessage from "../models/ContactMessage.js";
import {
  createRecord,
  isValidEmail,
  sendError,
  sendSuccess,
  validateRequired,
} from "../utils/validation.js";

export async function createContactMessage(req, res) {
  try {
    const requiredError = validateRequired(req.body, [
      "name",
      "email",
      "subject",
      "message",
    ]);

    if (requiredError) return sendError(res, 400, requiredError);
    if (!isValidEmail(req.body.email)) return sendError(res, 400, "Invalid email address");

    const data = await createRecord(ContactMessage, req.body);
    return sendSuccess(res, "Contact message submitted successfully", data);
  } catch (error) {
    return sendError(res, 500, error.message || "Unable to submit contact message");
  }
}
