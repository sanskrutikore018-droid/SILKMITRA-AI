/**
 * Centralized API Client for SILKMITRA AI Frontend
 * Connects directly to the FastAPI backend endpoints (port 8001 / 8000).
 */

let activeApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8001";

export function getApiBaseUrl() {
  return activeApiBaseUrl;
}

export function setApiBaseUrl(url) {
  activeApiBaseUrl = url;
}

/**
 * Helper to execute fetch with timeout
 */
async function fetchWithTimeout(resource, options = {}, timeout = 12000) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(resource, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    if (error.name === "AbortError") {
      throw new Error("Request timed out. The server took too long to respond.");
    }
    throw error;
  }
}

/**
 * 1. Health check with smart port fallback
 */
export async function checkBackendHealth() {
  const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
  const candidateUrls = [
    activeApiBaseUrl,
    `http://${hostname}:8001`,
    "http://127.0.0.1:8001",
    "http://localhost:8001",
    `http://${hostname}:8000`,
    "http://127.0.0.1:8000"
  ];

  // De-duplicate candidates while preserving order
  const uniqueCandidates = Array.from(new Set(candidateUrls));

  for (const baseUrl of uniqueCandidates) {
    try {
      const res = await fetchWithTimeout(`${baseUrl}/health`, {}, 3000);
      if (res.ok) {
        const data = await res.json();
        activeApiBaseUrl = baseUrl;
        return { isOnline: true, data, port: new URL(baseUrl).port || "8001" };
      }
    } catch {
      // Try next candidate
    }
  }

  return { isOnline: false, error: "Backend server is unreachable on port 8001 or 8000." };
}

/**
 * 2. Upload and analyze mulberry leaf image
 */
export async function uploadAndAnalyzeLeaf(file) {
  if (!file) throw new Error("No image file provided.");
  
  const formData = new FormData();
  formData.append("file", file);

  const res = await fetchWithTimeout(`${activeApiBaseUrl}/api/v1/leaf-analysis`, {
    method: "POST",
    body: formData,
  }, 15000);

  const data = await res.json();
  if (!res.ok) {
    const errorMsg = data.detail || `Server error (${res.status})`;
    throw new Error(errorMsg);
  }

  return data;
}

/**
 * 3. Retrieve climate data
 */
export async function fetchClimateData({ location, lat, lon }) {
  const params = new URLSearchParams();
  if (lat !== undefined && lat !== null && lon !== undefined && lon !== null) {
    params.append("lat", lat.toString());
    params.append("lon", lon.toString());
  } else if (location) {
    params.append("location", location);
  }

  const queryString = params.toString() ? `?${params.toString()}` : "";
  const res = await fetchWithTimeout(`${activeApiBaseUrl}/api/v1/climate${queryString}`, {}, 8000);

  const data = await res.json();
  if (!res.ok) {
    const errorMsg = data.detail || `Climate service error (${res.status})`;
    throw new Error(errorMsg);
  }

  return data;
}

/**
 * 4. Yield Prediction
 */
export async function fetchYieldPrediction(payload) {
  const res = await fetchWithTimeout(`${activeApiBaseUrl}/api/v1/yield-prediction`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }, 10000);

  const data = await res.json();
  if (!res.ok) {
    const errorMsg = data.detail || `Prediction error (${res.status})`;
    throw new Error(errorMsg);
  }

  return data;
}

/**
 * 5. Silkworm Rearing Recommendations
 */
export async function fetchRecommendations(payload) {
  const res = await fetchWithTimeout(`${activeApiBaseUrl}/api/v1/recommendations`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  }, 10000);

  const data = await res.json();
  if (!res.ok) {
    const errorMsg = data.detail || `Recommendation error (${res.status})`;
    throw new Error(errorMsg);
  }

  return data;
}

/**
 * 6. Verified Sericulture Knowledge Base
 */
export async function fetchKnowledgeTopics({ category, search } = {}) {
  const params = new URLSearchParams();
  if (category) params.append("category", category);
  if (search) params.append("search", search);
  const qs = params.toString() ? `?${params.toString()}` : "";

  const res = await fetchWithTimeout(`${activeApiBaseUrl}/api/v1/knowledge${qs}`, {}, 8000);
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || `Knowledge service error (${res.status})`);
  return data;
}

/**
 * 7. Submit Field Leaf Sample for Pathologist Review
 */
export async function submitFieldSample(formData) {
  const res = await fetchWithTimeout(`${activeApiBaseUrl}/api/v1/farmer/collect-sample`, {
    method: "POST",
    body: formData,
  }, 15000);
  const data = await res.json();
  if (!res.ok) throw new Error(data.detail || `Collection error (${res.status})`);
  return data;
}

/**
 * 8. Anonymous Farmer History Tracking
 */
export async function recordFarmerHistory({ session_type, inputs_summary, outcome_summary, notes }) {
  const formData = new FormData();
  formData.append("session_type", session_type);
  formData.append("inputs_summary_json", JSON.stringify(inputs_summary));
  formData.append("outcome_summary_json", JSON.stringify(outcome_summary));
  if (notes) formData.append("notes", notes);

  const res = await fetchWithTimeout(`${activeApiBaseUrl}/api/v1/farmer/history`, {
    method: "POST",
    body: formData,
  }, 8000);
  const data = await res.json();
  return data;
}
