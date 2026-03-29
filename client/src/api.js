import axios from "axios";

const API = "http://localhost:5000/api";

export const enhanceText = (prompt) =>
  axios.post(`${API}/text/enhance`, { prompt });

export const generateImage = (prompt) =>
  axios.post(`${API}/text/generate-image`, { prompt });

export const analyzeImage = (base64) =>
  axios.post(`${API}/image/analyze`, { base64 });

export const generateVariation = (description) =>
  axios.post(`${API}/image/variation`, { description });