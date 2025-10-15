import axios from "axios";

const API = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api" });


export const signup = (data: { name: string; email: string; password: string }) =>
  API.post("/auth/signup", data);

export const login = (data: { email: string; password: string }) =>
  API.post("/auth/login", data);

export const forgotPassword = (data: { email: string }) =>
  API.post("/auth/forgot-password", data);

export const resetPassword = (data: { email: string; otp: string; newPassword: string }) =>
  API.post("/auth/reset-password", data);