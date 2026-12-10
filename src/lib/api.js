/**
 * Centralized API Client for SILKMITRA AI Frontend
 * Connects directly to the FastAPI backend endpoints (port 8001 / 8000).
 * Includes:
 *  - In-flight identical request deduplication (prevents React Strict Mode / double-click floods)
 *  - Client-side HTTP 429 cooldown tracking respecting Retry-After headers
 *  - Zero automatic retry storms
 */

let activeApiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL || "http://127.0.0.1:8001";

const inflightRequests = new Map();
const rateLimitCooldowns = new Map(); // scope -> unix epoch ms when next attempt is allowed

export class ApiRateLimitError extends Error {
  constructor(message, retryAfterSeconds = 60, scope = "default") {
    super(message);
    this.name = "ApiRateLimitError";
    this.status = 429;
    this.retryAfterSeconds = retryAfterSeconds;
    this.scope = scope;
  }
}

export function getApiBaseUrl() {
  return activeApiBaseUrl;
}

export function setApiBaseUrl(url) {
  activeApiBaseUrl = url;
}

export function getScopeCooldownRemainingSeconds(scope) {
  const until = rateLimitCooldowns.get(scope);
  if (!until) return 0;
  const remaining = Math.ceil((until - Date.now()) / 1000);
  if (remaining <= 0) {
    rateLimitCooldowns.delete(scope);
    return 0;
  }
  return remaining;
}

/**
 * Helper to execute fetch with timeout + optional external AbortSignal
 */
async function fetchWithTimeout(resource, options = {}, timeout = 12000) {
  const controller = new AbortController();
  const externalSignal = options.signal;

  const onExternalAbort = () => controller.abort();
  if (externalSignal) {
    if (externalSignal.aborted) {
      controller.abort();
    } else {
      externalSignal.addEventListener("abort", onExternalAbort, { once: true });
    }
  }

  const id = setTimeout(() => controller.abort(), timeout);
  try {
    const response = await fetch(resource, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);
    if (externalSignal) externalSignal.removeEventListener("abort", onExternalAbort);
    return response;
  } catch (error) {
    clearTimeout(id);
    if (externalSignal) externalSignal.removeEventListener("abort", onExternalAbort);
    if (error.name === "AbortError") {
      if (externalSignal?.aborted) {
        throw error;
      }
      throw new Error("Request timed out. The server took too long to respond.");
    }
    throw error;
  }
}

/**
 * Shared JSON request runner with cooldown respect & single-flight deduplication
 */
async function executeApiJson(url, options = {}, timeout = 10000, scope = "default", fallbackPrefix = "Server error") {
  const waitSec = getScopeCooldownRemainingSeconds(scope);
  if (waitSec > 0) {
    throw new ApiRateLimitError(
      `Too many requests for ${scope.replace("_", " ")}. Please wait ${waitSec} seconds before submitting more queries.`,
      waitSec,
      scope
    );
  }

  const method = (options.method || "GET").toUpperCase();
  const bodyKey = typeof options.body === "string" ? options.body : "";
  const dedupeKey = `${method}:${url}:${bodyKey}`;

  if (!options.signal && inflightRequests.has(dedupeKey)) {
    return inflightRequests.get(dedupeKey);
  }

  const requestPromise = (async () => {
    const res = await fetchWithTimeout(url, options, timeout);
    let data = {};
    try {
      data = await res.json();
    } catch {
      data = {};
    }

    if (res.status === 429) {
      const headerRetry = parseInt(res.headers.get("Retry-After") || "", 10);
      const bodyRetry = typeof data.retry_after_seconds === "number" ? data.retry_after_seconds : NaN;
      const retryAfter = Number.isFinite(bodyRetry)
        ? Math.max(1, bodyRetry)
        : Number.isFinite(headerRetry)
        ? Math.max(1, headerRetry)
        : 30;
      rateLimitCooldowns.set(scope, Date.now() + retryAfter * 1000);
      const msg =
        data.detail ||
        `Too many requests for ${scope.replace("_", " ")}. Please wait ${retryAfter} seconds before submitting more queries.`;
      throw new ApiRateLimitError(msg, retryAfter, scope);
    }

    if (!res.ok) {
      const detail = Array.isArray(data.detail)
        ? data.detail.map((d) => d.msg || JSON.stringify(d)).join("; ")
        : data.detail;
      throw new Error(detail || `${fallbackPrefix} (${res.status})`);
    }

    return data;
  })();

  if (!options.signal) {
    inflightRequests.set(dedupeKey, requestPromise);
    requestPromise.finally(() => {
      if (inflightRequests.get(dedupeKey) === requestPromise) {
        inflightRequests.delete(dedupeKey);
      }
    });
  }

  return requestPromise;
}

/**
 * 1. Health check with smart port fallback
 */
export async function checkBackendHealth() {
  const isHttps = typeof window !== 'undefined' && window.location.protocol === 'https:';
  const isCloudBase = activeApiBaseUrl.startsWith('https://');

  let candidateUrls = [activeApiBaseUrl];

  // Only probe local fallback ports in non-production local development
  if (process.env.NODE_ENV !== 'production' && !isHttps && !isCloudBase) {
    const hostname = typeof window !== 'undefined' ? window.location.hostname : '127.0.0.1';
    candidateUrls.push(
      `http://${hostname}:8001`,
      "http://127.0.0.1:8001",
      "http://localhost:8001",
      `http://${hostname}:8000`,
      "http://127.0.0.1:8000"
    );
  }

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

  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/leaf-analysis`,
    { method: "POST", body: formData },
    15000,
    "leaf_analysis",
    "Server error"
  );
}

/**
 * 3. Retrieve climate data
 */
export async function fetchClimateData({ location, lat, lon, signal = undefined }) {
  const params = new URLSearchParams();
  if (lat !== undefined && lat !== null && lon !== undefined && lon !== null) {
    params.append("lat", lat.toString());
    params.append("lon", lon.toString());
  } else if (location) {
    params.append("location", location);
  }

  const queryString = params.toString() ? `?${params.toString()}` : "";
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/climate${queryString}`,
    { signal },
    8000,
    "climate",
    "Climate service error"
  );
}

/**
 * 4. Silkworm Rearing Capacity Prediction
 */
export async function fetchRearingCapacity(payload, signal = undefined) {
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/rearing-capacity`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal
    },
    10000,
    "rearing_capacity",
    "Prediction error"
  );
}

/**
 * Backward-compatible alias for fetchRearingCapacity
 */
export async function fetchYieldPrediction(payload, signal = undefined) {
  return fetchRearingCapacity(payload, signal);
}

/**
 * 5. Silkworm Rearing Recommendations
 */
export async function fetchRecommendations(payload, signal = undefined) {
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/recommendations`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal
    },
    10000,
    "recommendations",
    "Recommendation error"
  );
}

/**
 * 6. Verified Sericulture Knowledge Base
 */
export async function fetchKnowledgeTopics({ category, search } = {}) {
  const params = new URLSearchParams();
  if (category) params.append("category", category);
  if (search) params.append("search", search);
  const qs = params.toString() ? `?${params.toString()}` : "";

  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/knowledge${qs}`,
    {},
    8000,
    "dashboard_sync",
    "Knowledge service error"
  );
}

/**
 * 7. Submit Field Leaf Sample for Pathologist Review
 */
export async function submitFieldSample(formData) {
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/farmer/collect-sample`,
    { method: "POST", body: formData },
    15000,
    "default",
    "Collection error"
  );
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

  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/farmer/history`,
    { method: "POST", body: formData },
    8000,
    "dashboard_sync",
    "History save error"
  );
}

export async function fetchFarmerHistory(limit = 10, session_type = null) {
  const params = new URLSearchParams();
  if (limit) params.append("limit", limit.toString());
  if (session_type) params.append("session_type", session_type);
  const qs = params.toString() ? `?${params.toString()}` : "";
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/farmer/history${qs}`,
    {},
    8000,
    "dashboard_sync",
    "History fetch error"
  );
}

export async function compareFarmerSessions(session_1, session_2) {
  const params = new URLSearchParams({ session_1, session_2 });
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/farmer/history/compare?${params.toString()}`,
    {},
    8000,
    "dashboard_sync",
    "Comparison failed"
  );
}

/**
 * 9. Sericulture AI Assistant Chat
 */
export async function askAssistant(message, language = "en", farm_context = null) {
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/assistant/chat`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ message, language, farm_context })
    },
    10000,
    "assistant",
    "Assistant error"
  );
}

/**
 * 10. Integrated Sericulture Decision Engine
 */
export async function fetchIntegratedDecision(payload, signal = undefined) {
  return executeApiJson(
    `${activeApiBaseUrl}/api/v1/decision-support`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal
    },
    10000,
    "dashboard_sync",
    "Decision Engine error"
  );
}
