// export interface HealthItem {
//   name: string;
//   symbol: string;
//   chain?: string;
//   status: "UP" | "DOWN" | "DEGRADED";
//     change24h?: number;       // NEW
//   sparkline?: number[];  

//   price?: number;
//   percent_change_1h?: number;
//   percent_change_24h?: number;
//   percent_change_7d?: number;
//   market_cap?: number;
//   volume_24h?: number;

//   circulating_supply?: number;                                
//   max_supply?: number;

//   last_updated?: string;
// }

// export interface HealthResponse {
//   status: string;
//   results: HealthItem[];
// }

// export async function fetchHealth(): Promise<HealthResponse> {
//   const res = await fetch("/api/v1/health");
//   return res.json();
// }



// src/api/health.api.ts

export interface HealthItem {
  name: string;
  symbol?: string;
  chain?: string;
  status: "UP" | "DOWN" | "DEGRADED";

  // Price & % changes
  price?: number;
  percent_change_1h?: number;
  percent_change_24h?: number;
  percent_change_7d?: number;

  // Sparkline points (small line chart)
  // sparkline?: number[];

  // Market data
  market_cap?: number;
  volume_24h?: number;

  // Supply
  circulating_supply?: number;
  max_supply?: number;

  last_updated?: string;
}

export interface HealthResponse {
  status: "UP" | "DOWN" | "DEGRADED";
  results: HealthItem[];
}

// API CALL
export async function fetchHealth(): Promise<HealthResponse> {
  const res = await fetch("/api/v1/health");
  if (!res.ok) {
    throw new Error("Failed to fetch health");
  }
  return res.json();
}
