import api from "./api";

// The backend serves uploads relative to its own origin (e.g. /uploads/xyz.png),
// so we resolve them against the API's origin, not the frontend's.
const apiOrigin = (import.meta.env.VITE_API_URL || "http://localhost:5000/api").replace(/\/api\/?$/, "");

export const resolveUploadUrl = (url) => {
  if (!url) return "";
  if (url.startsWith("http://") || url.startsWith("https://")) return url;
  return `${apiOrigin}${url}`;
};

export const uploadImage = async (file) => {
  const formData = new FormData();
  formData.append("image", file);

  const { data } = await api.post("/upload", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });

  return resolveUploadUrl(data.url);
};
