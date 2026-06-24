import fs from "fs";
import path from "path";
import multer from "multer";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const uploadsRoot = path.join(__dirname, "../../uploads");

export const leadershipUploadDir = path.join(uploadsRoot, "leadership");
export const newsUploadDir = path.join(uploadsRoot, "news");
export const donationUploadDir = path.join(uploadsRoot, "donation");

fs.mkdirSync(leadershipUploadDir, { recursive: true });
fs.mkdirSync(newsUploadDir, { recursive: true });
fs.mkdirSync(donationUploadDir, { recursive: true });

function createUpload({ destination, maxSize, mimePattern, defaultExt, fieldName = "file" }) {
  const storage = multer.diskStorage({
    destination,
    filename: (req, file, cb) => {
      const ext = path.extname(file.originalname).toLowerCase() || defaultExt;
      const base = path
        .basename(file.originalname, ext)
        .replace(/[^a-zA-Z0-9-_]/g, "-")
        .replace(/-+/g, "-")
        .slice(0, 40);
      cb(null, `${Date.now()}-${base || "file"}${ext}`);
    },
  });

  return multer({
    storage,
    limits: { fileSize: maxSize },
    fileFilter: (req, file, cb) => {
      if (mimePattern.test(file.mimetype)) {
        cb(null, true);
        return;
      }
      cb(new Error(`Invalid file type: ${file.mimetype}`));
    },
  }).single(fieldName);
}

const IMAGE_MAX_SIZE = 25 * 1024 * 1024; // 25 MB
const VIDEO_MAX_SIZE = 200 * 1024 * 1024; // 200 MB

export const leadershipPhotoUpload = createUpload({
  destination: leadershipUploadDir,
  maxSize: IMAGE_MAX_SIZE,
  mimePattern: /^image\/(jpeg|jpg|png|webp)$/i,
  defaultExt: ".jpg",
  fieldName: "photo",
});

export const newsImageUpload = createUpload({
  destination: newsUploadDir,
  maxSize: IMAGE_MAX_SIZE,
  mimePattern: /^image\/(jpeg|jpg|png|webp)$/i,
  defaultExt: ".jpg",
});

export const newsVideoUpload = createUpload({
  destination: newsUploadDir,
  maxSize: VIDEO_MAX_SIZE,
  mimePattern: /^video\/(mp4|webm|quicktime)$/i,
  defaultExt: ".mp4",
});

export const donationQrUpload = createUpload({
  destination: donationUploadDir,
  maxSize: IMAGE_MAX_SIZE,
  mimePattern: /^image\/(jpeg|jpg|png|webp)$/i,
  defaultExt: ".jpg",
});
