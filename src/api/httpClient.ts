import axios from "axios";

export const httpClient = axios.create({
    baseURL: "http://localhost:5197/api/",
    headers: {
        "Content-Type": "application/json",
    },
});

httpClient.interceptors.response.use(
  response => response,
  error => {
    console.error("Erro na API:", error.response?.data || error.message);
    return Promise.reject(error);
  }
);