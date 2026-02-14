import axios from "axios";

const API_URL = "https://localhost:7164/api";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});


api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);


api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);


export const get = async (path) => {
  const res = await api.get(path);
  return res.data;
};

export const getById = async (path) => {
  const res = await api.get(path);
  return res.data;
};

export const create = async (path, data) => {
  const res = await api.post(path, data);
  return res.data;
};

export const edit = async (path, data) => {
  const res = await api.put(path, data);
  return res.data;
};

export const del = async (path) => {
  const res = await api.delete(path);
  return res.data;
};

export default api;
