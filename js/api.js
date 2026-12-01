/* Property API client: one place for all data requests. */
window.api = {
  async getProperties() {
    const res = await fetch(window.CONFIG.API_URL, { headers: { Accept: "application/json" } });
    if (!res.ok) throw new Error("API request failed: " + res.status);
    const data = await res.json();
    if (!Array.isArray(data)) throw new Error("API did not return a list");
    return data;
  },
};
