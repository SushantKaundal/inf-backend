import SiteContent from "../models/SiteContent.js";
import { defaultContent } from "../data/defaultContent.js";
import { sendError, sendSuccess } from "../utils/validation.js";

function mergeLeadershipMembers(members, defaults) {
  return (members || []).map((member) => {
    const fallback = defaults.find((item) => item.name === member.name);
    return {
      ...member,
      photoUrl: member.photoUrl || fallback?.photoUrl || "",
    };
  });
}

function formatContent(doc) {
  if (!doc) return { ...defaultContent };
  const obj = doc.toObject();
  delete obj._id;
  delete obj.__v;
  delete obj.key;
  delete obj.createdAt;
  delete obj.updatedAt;

  const merged = { ...defaultContent, ...obj };
  if (!obj.focusAreas?.length) {
    merged.focusAreas = defaultContent.focusAreas;
  }
  merged.officeBearers = mergeLeadershipMembers(
    obj.officeBearers,
    defaultContent.officeBearers,
  );
  merged.spokespersons = mergeLeadershipMembers(
    obj.spokespersons,
    defaultContent.spokespersons,
  );
  if (!obj.newsPage || !Object.keys(obj.newsPage).length) {
    merged.newsPage = defaultContent.newsPage;
  } else {
    merged.newsPage = { ...defaultContent.newsPage, ...obj.newsPage };
  }
  if (!obj.newsEventSections?.length) {
    merged.newsEventSections = defaultContent.newsEventSections;
  }
  merged.newsItems = (obj.newsItems?.length ? obj.newsItems : defaultContent.newsItems).map(
    (item) => ({
      category: item.category || "",
      title: item.title || "",
      description: item.description || "",
      thumbnailUrl: item.thumbnailUrl || "",
    }),
  );
  return merged;
}

export async function getPublicContent(req, res) {
  try {
    const content = await SiteContent.findOne({ key: "main" });
    return sendSuccess(res, "Site content fetched", formatContent(content), 200);
  } catch (error) {
    return sendError(res, 500, error.message || "Unable to fetch content");
  }
}

export async function getAdminContent(req, res) {
  try {
    const content = await SiteContent.findOne({ key: "main" });
    return sendSuccess(res, "Site content fetched", formatContent(content), 200);
  } catch (error) {
    return sendError(res, 500, error.message || "Unable to fetch content");
  }
}

export async function updateSiteContent(req, res) {
  try {
    const payload = req.body;
    const allowedKeys = Object.keys(defaultContent);

    const update = {};
    for (const key of allowedKeys) {
      if (payload[key] !== undefined) {
        update[key] = payload[key];
      }
    }

    const content = await SiteContent.findOneAndUpdate(
      { key: "main" },
      { $set: update },
      { new: true, upsert: true, runValidators: true },
    );

    return sendSuccess(res, "Site content updated successfully", formatContent(content));
  } catch (error) {
    return sendError(res, 500, error.message || "Unable to update content");
  }
}

export async function resetSiteContent(req, res) {
  try {
    const content = await SiteContent.findOneAndUpdate(
      { key: "main" },
      { $set: defaultContent },
      { new: true, upsert: true },
    );
    return sendSuccess(res, "Site content reset to defaults", formatContent(content));
  } catch (error) {
    return sendError(res, 500, error.message || "Unable to reset content");
  }
}
