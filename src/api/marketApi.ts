import axios from "./axios"; // axios instance with baseURL

export const fetchOverview = async () => {
  const res = await axios.get("/market/overview");
  return res.data;
};


export const fetchTopCoins = async () => {
  const res = await axios.get("/market/top-coins");
  return res.data;
};

export const fetchChartData = async () => {
  const res = await axios.get("/market/chart");
  return res.data;
};

export const fetchExchangeData = async () => {
  const res = await axios.get("/market/exchange");
  return res.data;
};
