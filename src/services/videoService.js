import { mockVideos } from "../data/videos";

const API_BASE_URL = import.meta.env.VITE_VIDEO_API_BASE_URL || "";

function isComplete(video) {
  return Boolean(video && video.slug && video.title && video.category);
}

async function readJson(response) {
  try {
    return await response.json();
  } catch {
    throw new Error("The video service returned an unreadable response.");
  }
}

/**
 * Reads the published catalogue.
 * With no API base URL, the illustrative Stitch catalogue is used.
 * When VITE_VIDEO_API_BASE_URL points at the Express API, failures stay failures.
 */
export async function getVideos() {
  if (!API_BASE_URL) {
    return { items: mockVideos.filter(isComplete), source: "mock" };
  }

  const response = await fetch(`${API_BASE_URL}/api/videos`);
  if (!response.ok) {
    throw new Error("Unable to retrieve videos");
  }

  const data = await readJson(response);
  const items = Array.isArray(data.items) ? data.items.filter(isComplete) : null;
  if (!items) {
    throw new Error("The video catalogue was missing its items list.");
  }
  return { items, source: "api" };
}

export async function getVideoBySlug(slug) {
  if (!API_BASE_URL) {
    if (!slug) {
      return mockVideos.find((video) => video.featured) || mockVideos[0] || null;
    }
    return mockVideos.find((video) => video.slug === slug) || null;
  }

  if (!slug) {
    const response = await fetch(`${API_BASE_URL}/api/videos/featured`);
    if (response.status === 404) return null;
    if (!response.ok) throw new Error("Unable to retrieve the featured video");
    const video = await readJson(response);
    return isComplete(video) ? video : null;
  }

  const response = await fetch(`${API_BASE_URL}/api/videos/${encodeURIComponent(slug)}`);
  if (response.status === 404) return null;
  if (!response.ok) throw new Error("Unable to retrieve video details");
  const video = await readJson(response);
  return isComplete(video) ? video : null;
}

export async function getRelatedVideos(slug) {
  if (!API_BASE_URL) {
    return mockVideos.filter((video) => video.slug !== slug).slice(0, 3);
  }

  const response = await fetch(`${API_BASE_URL}/api/videos/${encodeURIComponent(slug)}/related`);
  if (response.status === 404) return [];
  if (!response.ok) throw new Error("Unable to retrieve related videos");
  const data = await readJson(response);
  if (Array.isArray(data)) return data.filter(isComplete);
  if (Array.isArray(data.relatedVideos)) return data.relatedVideos.filter(isComplete);
  if (Array.isArray(data.items)) return data.items.filter(isComplete);
  return [];
}
