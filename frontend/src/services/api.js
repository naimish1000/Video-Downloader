
const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://127.0.0.1:8000";

/**
 * Detect the platform from a video URL.
 */
export async function detectVideoUrl(url) {
  const response = await fetch(`${API_BASE_URL}/api/detect`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ url }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to detect video URL.");
  }

  return data;
}

function createStreamUrl(url, download = false) {
  const params = new URLSearchParams({ url });
  if (download) {
    params.set("download", "true");
  }
  return `${API_BASE_URL}/api/stream?${params.toString()}`;
}

/**
 * Prepare an authorized video and return backend-proxied playback/download URLs.
 */
export async function prepareVideoDownload(url) {
  const response = await fetch(`${API_BASE_URL}/api/download`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ url }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Failed to process the video.");
  }

  return {
    ...data,
    preview_url: createStreamUrl(url),
    download_url: createStreamUrl(url, true),
  };
}

/**
 * Upload a user-owned or authorized video file.
 */
export async function uploadVideo(file) {
  const formData = new FormData();
  formData.append("file", file);

  const response = await fetch(`${API_BASE_URL}/api/uploads`, {
    method: "POST",
    body: formData,
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.detail || "Video upload failed.");
  }

  return data;
}

/**
 * Check backend health.
 */
export async function checkBackendHealth() {
  const response = await fetch(`${API_BASE_URL}/api/health`);

  if (!response.ok) {
    throw new Error("Backend is not responding.");
  }

  return response.json();
}
