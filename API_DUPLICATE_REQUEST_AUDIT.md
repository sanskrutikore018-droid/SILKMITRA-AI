# SILKMITRA AI — API Duplicate Request Audit

**Scope:** Complete Frontend (`src/**`) and Backend (`backend/**`) Request Lifecycle Audit  

---

## 1. Frontend API Call Site Audit

| Component / Page | Hook or Trigger | Previous Call Pattern | Fixed Call Pattern |
| :--- | :--- | :--- | :--- |
| [page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/page.js) | Initial mount `useEffect` | `checkBackendHealth()` -> `fetchClimateData` without abort signal. | Added `AbortController` cleanup passed through to `fetchClimateData`. |
| [page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/page.js) | `handlePredictYieldOnly` | Sequential `await fetchRearingCapacity` -> `setYieldResult` -> `await fetchRecommendations` -> `setRecommendationResult` without `useRef` lock (`2x` dashboard sync trigger). | Added synchronous `isPredictingRef` re-entrancy guard; runs `Promise.all([fetchRearingCapacity, fetchRecommendations])` and updates state together (1 dashboard sync). |
| [page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/page.js) | `handleAnalyzeLeafOnly`, `handleFetchClimate`, `handleRunCompleteAnalysis` | Relied solely on React async state booleans. | Added synchronous `useRef` guards (`isAnalyzingLeafRef`, `isFetchingClimateRef`, `isAnalyzingAllRef`). |
| [FarmerDashboard.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/FarmerDashboard.js) | `useEffect([leafResult, climateResult, recommendationResult, yieldResult])` | Immediate uncancelled `fetchIntegratedDecision` on every mount & intermediate state update + un-deduplicated `recordFarmerHistory`. | Added `150ms` debounce, `AbortController`, `lastDecisionKeyRef`, and `lastSavedHistoryKeyRef` deduplication. |
| [yield-prediction/page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/yield-prediction/page.js) | Mount `useEffect` + `handlePredict` | No `AbortController`, no synchronous `useRef` lock. | Added `AbortController` + `isSubmittingRef` guard (1 request per mount/click). |
| [recommendations/page.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/app/recommendations/page.js) | Mount `useEffect` + `handleFetchRecommendations` | No `AbortController`, no synchronous `useRef` lock. | Added `AbortController` + `isSubmittingRef` guard. |
| [SericultureAssistant.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/components/SericultureAssistant.js) | `handleSend` | Checked only async `isLoading`. | Added synchronous `isSendingRef` guard. |
| [api.js](file:///C:/Users/Sanskruti%20kore/OneDrive/Desktop/SilkmitraAi/src/lib/api.js) | Shared transport layer | Raw `fetchWithTimeout`; no single-flight dedupe, no `Retry-After` cooldown handling. | Added `executeApiJson()` with in-flight request deduplication (`inflightRequests`) and per-scope `429` cooldown enforcement (`rateLimitCooldowns` + `ApiRateLimitError`), with zero automatic retry loops. |

---

## 2. Measured Before vs. After Request Count (Homepage Workflow)

| Action | Before Fix (`task-9581.log`) | After Fix (`task-9738` / `task-9734.log`) |
| :--- | :---: | :---: |
| Single click on `Predict Silkworm Rearing Capacity` | `5–6` non-exempt calls (`rearing-capacity`, `recommendations`, **`2x` `decision-support`**, `farmer/history`) | **`4`** clean non-exempt calls (`rearing-capacity`, `recommendations`, **`1x` `decision-support`**, `farmer/history`) |
| 5 rapid consecutive DOM clicks | Up to multiple overlapping calls until React disabled state settled | **`1`** capacity + **`1`** recommendations + **`1`** decision-support + **`1`** history |
| Initial empty `/` boot (`farmer/history` spam) | No history POST on empty boot, but redundant uncancelled `decision-support` bursts | `climate` + minimal debounced `decision-support`, `0` history POSTs |
