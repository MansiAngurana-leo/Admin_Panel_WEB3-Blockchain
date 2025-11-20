// src/pages/Health/HealthDashboard.tsx
import React, { useEffect, useState, useRef } from "react";
// import { Sparklines, SparklinesLine } from "react-sparklines";
import { type HealthItem, fetchHealth, type HealthResponse } from "../../api/health.api.ts";
import "./HealthDashboard.css";

export default function HealthDashboard() {
  const [loading, setLoading] = useState(true);
  const [list, setList] = useState<HealthItem[]>([]);
  const [search, setSearch] = useState("");
  const intervalRef = useRef<number | null>(null);

  const load = async () => {
    setLoading(true);
    try {
      const res: HealthResponse = await fetchHealth();
      setList(res.results || []);
    } catch (err) {
      console.error("Health fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();

    // Auto-refresh every 60 seconds
    intervalRef.current = window.setInterval(() => {
      load();
    }, 300000);

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const filtered = list.filter((item) =>
    item.name?.toLowerCase().includes(search.toLowerCase()) ||
    item.symbol?.toLowerCase().includes(search.toLowerCase()) ||
    item.chain?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="coinhealth-page">
      <div className="coinhealth-header">
        <div>
          <h1>Coin Health Dashboard</h1>
          <p>Live status, price, changes and mini sparkline (auto-refresh every 60s)</p>
        </div>

        <div className="coinhealth-search">
          <input
            type="text"
            placeholder="Search coin or chain..."
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      {loading ? (
        <div className="coinhealth-loading">Loading...</div>
      ) : (
        <div className="coinhealth-grid">
          {filtered.map((item, idx) => {
            const change = item.percent_change_24h ?? 0;
            const change1h = item.percent_change_1h ?? 0;
            const change7d = item.percent_change_7d ?? 0;
            const positive = change >= 0;

            return (
              <div className="coin-card" key={idx}>
                <div className="coin-card-header">
                  <div>
                    <h3>{item.name}{item.symbol ? ` (${item.symbol})` : ""}</h3>
                    {item.chain && <div className="symbol">{item.chain}</div>}
                  </div>

                  <div
                    className={
                      "change-tag " + (item.status === "UP" ? "positive" : item.status === "DEGRADED" ? "neutral" : "negative")
                    }
                  >
                    {item.status}
                  </div>
                </div>

                <div className="coin-stats">
                  {/* Price row */}
                  <div className="price-row">
                    <div className="price">
                      {item.price !== undefined ? (
                        <>
                          <span className="price-currency">$</span>
                          {Number(item.price).toLocaleString(undefined, { maximumFractionDigits: 8 })}
                        </>
                      ) : (
                        "—"
                      )}
                    </div>

                    {/* 24h change with arrow */}
                    <div className={"change24 " + (positive ? "positive" : "negative")}>
                      {positive ? "▲" : "▼"} {change.toFixed(2)}%
                    </div>
                  </div>

                  {/* Sparkline + mini-changes */}
                  {/* <div className="sparkline-row">
                    {item.sparkline && item.sparkline.length > 0 ? (
                      <div className="sparkline">
                        <Sparklines data={item.sparkline} width={120} height={40} margin={4}>
                          <SparklinesLine style={{ strokeWidth: 2, stroke: positive ? "#10b981" : "#ef4444", fill: "none" }} />
                        </Sparklines>
                      </div>
                    ) : (
                      <div className="sparkline placeholder">no sparkline</div>
                    )} */}

                    <div className="mini-changes">
                      <div className={"mini-change " + (change1h >= 0 ? "positive" : "negative")}>
                        1h {change1h >= 0 ? "▲" : "▼"} {Math.abs(change1h).toFixed(2)}%
                      </div>
                      <div className={"mini-change " + (change >= 0 ? "positive" : "negative")}>
                        24h {change >= 0 ? "▲" : "▼"} {Math.abs(change).toFixed(2)}%
                      </div>
                      <div className={"mini-change " + (change7d >= 0 ? "positive" : "negative")}>
                        7d {change7d >= 0 ? "▲" : "▼"} {Math.abs(change7d).toFixed(2)}%
                      </div>
                    </div>
                  </div>

                  {/* Market cap & volume */}
                  <div className="market-row">
                    <div className="market-left">
                      {/* <div className="muted">Market Cap</div>
                      <div className="market-value">
                        {item.market_cap ? `$${Number(item.market_cap).toLocaleString()}` : "—"}
                      </div> */}
                    </div>
                    <div className="market-right">
                      <div className="muted">24h Vol</div>
                      <div className="market-value">
                        {item.volume_24h ? `$${Number(item.volume_24h).toLocaleString()}` : "—"}
                      </div>
                    </div>
                  </div>

                  {/* Supply */}
                  {/* <div className="supply-row">
                    <div className="muted">Circulating</div>
                    <div>{item.circulating_supply ? Number(item.circulating_supply).toLocaleString() : "—"}</div>
                    {item.max_supply !== undefined && (<div className="muted">Max: {item.max_supply ? Number(item.max_supply).toLocaleString() : "—"}</div>)}
                  </div> */}

                </div>
              // </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
