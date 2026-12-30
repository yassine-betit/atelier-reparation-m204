const BASE_URL = import.meta.env.VITE_API_URL || "https://example.mockapi.io/api/v1";

export async function apiRequest(endpoint, options = {}, timeoutMs = 8000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(`${BASE_URL}${endpoint}`, {
      headers: { "Content-Type": "application/json", ...(options.headers || {}) },
      signal: controller.signal,
      ...options,
    });

    if (!response.ok) {
      throw new Error(`Erreur serveur (${response.status})`);
    }
    return response.status === 204 ? null : await response.json();
  } catch (err) {
    if (err.name === "AbortError") {
      throw new Error("Délai dépassé : le serveur ne répond pas.");
    }
    throw new Error("Serveur indisponible. Vérifiez votre connexion API.");
  } finally {
    clearTimeout(timer);
  }
}
