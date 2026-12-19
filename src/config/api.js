// Single source of truth for the backend location.
// Override per environment with VITE_API_URL (see .env.example).
export const API_URL = (
  import.meta.env.VITE_API_URL || "https://api.ngcivilarchitects.com"
).replace(/\/+$/, "")

/** Build an API endpoint URL, e.g. apiUrl("/api/blog/"). */
export const apiUrl = (path) => `${API_URL}${path}`

/** Turn a media path from the API (e.g. "/media/teamimage/x.webp") into a full URL. */
export const mediaUrl = (path) => {
  if (!path) return ""
  if (/^https?:\/\//.test(path)) return path
  return `${API_URL}${path.startsWith("/") ? "" : "/"}${path}`
}
