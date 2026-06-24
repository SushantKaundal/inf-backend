import { sendError, sendSuccess } from "../utils/validation.js";

export function uploadLeadershipPhoto(req, res) {
  try {
    if (!req.file) {
      return sendError(res, 400, "Photo file is required");
    }

    const photoUrl = `/uploads/leadership/${req.file.filename}`;
    return sendSuccess(res, "Leadership photo uploaded", { photoUrl, fileUrl: photoUrl }, 201);
  } catch (error) {
    return sendError(res, 500, error.message || "Unable to upload photo");
  }
}

export function uploadNewsImage(req, res) {
  try {
    if (!req.file) {
      return sendError(res, 400, "Image file is required");
    }

    const fileUrl = `/uploads/news/${req.file.filename}`;
    return sendSuccess(res, "News image uploaded", { fileUrl, thumbnailUrl: fileUrl }, 201);
  } catch (error) {
    return sendError(res, 500, error.message || "Unable to upload image");
  }
}

export function uploadNewsVideo(req, res) {
  try {
    if (!req.file) {
      return sendError(res, 400, "Video file is required");
    }

    const fileUrl = `/uploads/news/${req.file.filename}`;
    return sendSuccess(res, "News video uploaded", { fileUrl, videoUrl: fileUrl }, 201);
  } catch (error) {
    return sendError(res, 500, error.message || "Unable to upload video");
  }
}

export function uploadDonationQr(req, res) {
  try {
    if (!req.file) {
      return sendError(res, 400, "QR code image is required");
    }

    const qrCodeUrl = `/uploads/donation/${req.file.filename}`;
    return sendSuccess(res, "Donation QR code uploaded", { qrCodeUrl, fileUrl: qrCodeUrl }, 201);
  } catch (error) {
    return sendError(res, 500, error.message || "Unable to upload QR code");
  }
}
