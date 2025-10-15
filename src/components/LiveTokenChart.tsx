import React, { useEffect, useRef } from "react";
import { createChart, type ISeriesApi } from "lightweight-charts";

interface LiveTokenChartProps {
  symbol: string;
  interval?: number;
}

interface CandlestickData {
  time: number;
  open: number;
  high: number;
  low: number;
  close: number;
}

const LiveTokenChart: React.FC<LiveTokenChartProps> = ({ symbol, interval = 5000 }) => {
  const chartContainerRef = useRef<HTMLDivElement | null>(null);
  const seriesRef = useRef<ISeriesApi<"Candlestick"> | null>(null);

  useEffect(() => {
    if (!chartContainerRef.current) return;

    const chart = createChart(chartContainerRef.current, {
      width: chartContainerRef.current.clientWidth,
      height: 400,
      grid: { vertLines: { color: "#eee" }, horzLines: { color: "#eee" } },
      rightPriceScale: { borderColor: "#ccc" },
      timeScale: { borderColor: "#ccc" },
    });

    const candlestickSeries = chart.addCandlestickSeries();
    seriesRef.current = candlestickSeries;

    const fetchData = async () => {
      try {
        const res = await fetch(`/api/ohlc/${symbol.toLowerCase()}`);
        const data: [number, number, number, number, number][] = await res.json();

        if (!Array.isArray(data)) return;

        const formatted: CandlestickData[] = data.map(([time, open, high, low, close]) => ({
          time: Math.floor(time / 1000),
          open,
          high,
          low,
          close,
        }));

        seriesRef.current?.setData(formatted );
      } catch (err) {
        console.error("Error fetching data:", err);
      }
    };

    fetchData();
    const intervalId = setInterval(fetchData, interval);

    const resizeObserver = new ResizeObserver(() => {
      if (chartContainerRef.current) {
        chart.applyOptions({ width: chartContainerRef.current.clientWidth });
      }
    });
    resizeObserver.observe(chartContainerRef.current);

    return () => {
      clearInterval(intervalId);
      resizeObserver.disconnect();
      chart.remove();
    };
  }, [symbol, interval]);

  return <div ref={chartContainerRef} style={{ width: "100%", height: 400 }} />;
};

export default LiveTokenChart;
