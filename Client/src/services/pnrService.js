import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  headers: {
    "Content-Type": "application/json",
  },
});

export const getPnrStatus = async (pnr) => {
  const response = await api.post("/pnr/status", {
    pnr,
  });

  return response.data;
};

export default api;