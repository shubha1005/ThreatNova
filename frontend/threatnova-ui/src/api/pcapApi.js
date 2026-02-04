import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
});

export const uploadPcap = (formData) =>
  api.post("/pcaps", formData);

export const getPcaps = () =>
  api.get("/pcaps");

export const deletePcap = (id) =>
  api.delete(`/pcaps/${id}`);

export const getPackets = (pcapId) =>
  api.get(`/pcaps/${pcapId}/packets`);

