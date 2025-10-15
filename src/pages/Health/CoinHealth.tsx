// src/pages/Health/CoinHealth.tsx
import React, { useEffect, useState } from "react";
import axios from "axios";
import { ArrowUpRight, ArrowDownRight, Search } from "lucide-react";
import "./CoinHealth.css";

interface CoinData {
  id: string;
  symbol: string;
  name: string;
  priceUsd: number;
  changePercent24Hr: number;
}

const CoinHealth: React.FC = () => {
  const [coins, setCoins] = useState<CoinData[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const response = await axios.get("https://api.coincap.io/v2/assets?limit=12");
        const data = response.data.data.map((coin: any) => ({
          id: coin.id,
          symbol: coin.symbol,
          name: coin.name,
          priceUsd: parseFloat(coin.priceUsd),
          changePercent24Hr: parseFloat(coin.changePercent24Hr),
        }));
        setCoins(data);
      } catch (err) {
        console.error("Error fetching coin data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchCoins();
  }, []);

  const filteredCoins = coins.filter(
    (coin) =>
      coin.name.toLowerCase().includes(search.toLowerCase()) ||
      coin.symbol.toLowerCase().includes(search.toLowerCase())
  );

  if (loading)
    return (
      <div className="coinhealth-loading">
        <p>Loading Coin Health Data...</p>
      </div>
    );

  return (
    <div className="coinhealth-page">
      {/* Header Section */}
      <div className="coinhealth-header">
        <div>
          <h1>Coin Health Dashboard</h1>
          <p>Analyze live market stats and performance metrics</p>
        </div>
        <div className="coinhealth-search">
          <Search size={18} />
          <input
            type="text"
            placeholder="Search for a coin..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="coinhealth-grid">
        {filteredCoins.map((coin) => (
          <div key={coin.id} className="coin-card">
            <div className="coin-card-header">
              <div>
                <h3>{coin.name}</h3>
                <span className="symbol">{coin.symbol}</span>
              </div>
              <div
                className={`change-tag ${
                  coin.changePercent24Hr >= 0 ? "positive" : "negative"
                }`}
              >
                {coin.changePercent24Hr >= 0 ? (
                  <ArrowUpRight size={14} />
                ) : (
                  <ArrowDownRight size={14} />
                )}
                {coin.changePercent24Hr.toFixed(2)}%
              </div>
            </div>

            <div className="coin-stats">
              <p className="price">
                ${coin.priceUsd.toLocaleString(undefined, { maximumFractionDigits: 2 })}
              </p>
              <p className="health">
                Health Score:{" "}
                <span
                  className={
                    coin.changePercent24Hr > 5
                      ? "excellent"
                      : coin.changePercent24Hr > 0
                      ? "good"
                      : coin.changePercent24Hr > -5
                      ? "neutral"
                      : "poor"
                  }
                >
                  {coin.changePercent24Hr > 5
                    ? "Excellent"
                    : coin.changePercent24Hr > 0
                    ? "Good"
                    : coin.changePercent24Hr > -5
                    ? "Stable"
                    : "Weak"}
                </span>
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CoinHealth;
