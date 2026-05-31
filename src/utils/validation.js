import mongoose from "mongoose";

export function validateRequired(body, fields) {
  const missing = fields.filter((field) => {
    const value = body[field];
    return value === undefined || value === null || String(value).trim() === "";
  });

  if (missing.length) {
    return `${missing.join(", ")} ${missing.length === 1 ? "is" : "are"} required`;
  }

  return "";
}

export function isValidEmail(email) {
  if (!email) return true;
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export function sendSuccess(res, message, data = {}, status = 201) {
  return res.status(status).json({
    success: true,
    message,
    data,
  });
}

export function sendError(res, status, message) {
  return res.status(status).json({
    success: false,
    message,
    data: {},
  });
}

export async function createRecord(Model, payload) {
  if (mongoose.connection.readyState !== 1) {
    return {
      ...payload,
      persistence: "skipped: database not connected",
    };
  }

  return Model.create(payload);
}
