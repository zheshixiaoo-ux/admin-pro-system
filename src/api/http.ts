import axios from "axios";
import { message } from "antd";
import { getToken, clearToken } from "@/utils/token";

export const http = axios.create({
  baseURL: "/api",
  timeout: 15000,
});

http.interceptors.request.use((config) => {
  const token = getToken();
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

http.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const status = err?.response?.status;
    const msg = err?.response?.data?.message || err.message || "请求失败";

    if (status === 401) {
      clearToken();
      message.error("登录已过期，请重新登录");
      window.location.href = "/login";
      return Promise.reject(err);
    }

    message.error(msg);
    return Promise.reject(err);
  }
);