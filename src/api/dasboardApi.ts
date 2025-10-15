// import axios from "axios";

// const API = axios.create({ baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api" });

// export interface Asset {
//   id: number;
//   name: string;
//   symbol: string;
//   price: number;
//   change: string;
//   volume: number;
//   marketCap: number;
// }

// export interface UserProfile {
//   id: number;
//   name: string;
//   handle: string;
//   avatarUrl: string;
//   proBadge: boolean;
// }

// export interface Notification {
//   id: number;
//   message: string;
//   date: string;
// }

// // Axios instance with token
// const api = axios.create({
//   baseURL: API_BASE,
//   headers: {
//     "Content-Type": "application/json",
//     Authorization: `Bearer ${localStorage.getItem("authToken") || ""}`,
//   },
// });

// // Fetch top assets
// export const fetchTopAssets = async (timeframe: string = "24H"): Promise<Asset[]> => {
//   const { data } = await api.get(`/dashboard/top-assets?timeframe=${timeframe}`);
//   return data;
// };

// // Fetch user portfolio
// export const fetchPortfolio = async (): Promise<Asset[]> => {
//   const { data } = await api.get("/dashboard/portfolio");
//   return data;
// };

// // Fetch user profile
// export const fetchProfile = async (): Promise<UserProfile> => {
//   const { data } = await api.get("/dashboard/profile");
//   return data;
// };

// // Fetch notifications
// export const fetchNotifications = async (): Promise<Notification[]> => {
//   const { data } = await api.get("/dashboard/notifications");
//   return data;
// };

// api/index.ts
import axios from "axios";

const API = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api",
});

export const fetchDashboardData = () => API.get("/dashboard/portfolio");
