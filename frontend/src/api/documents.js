import axios from "axios";

const API = axios.create({ baseURL: "http://localhost:8000/api" });

export async function uploadPDF(file, onProgress) {
  const form = new FormData();
  form.append("file", file);
  const { data } = await API.post("/documents/upload", form, {
    headers: { "Content-Type": "multipart/form-data" },
    onUploadProgress: (e) => onProgress?.(Math.round((e.loaded * 100) / e.total)),
  });
  return data;
}
