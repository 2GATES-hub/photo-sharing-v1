// /lib/fetchModelData.js
/**
 * fetchModel - Fetch a model from the web server.
 *
 * @param {string} url      The URL to issue the GET request.
 *
 * The frontend will call fetchModel('/user/list') or fetchModel('/user/<id>')
 * This function prefixes the backend base URL (default http://localhost:8081).
 *
 */
const BASE = "https://8yxvfs-8081.csb.app";

async function fetchModel(url) {
  const fullUrl = url.startsWith("http") ? url : `${BASE}${url}`;
  try {
    const res = await fetch(fullUrl, { credentials: "include" });
    if (!res.ok) {
      const text = await res.text();
      throw new Error(`HTTP ${res.status}: ${text}`);
    }
    const data = await res.json();
    return data;
  } catch (err) {
    console.error("fetchModel error for", fullUrl, err);
    throw err;
  }
}
export default fetchModel;
