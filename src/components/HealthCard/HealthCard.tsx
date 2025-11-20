import { Card, Tag } from "antd";
import {  type HealthItem } from "../../api/health.api";
import eth from "../../assets/chains/eth.svg";
import polygon from "../../assets/chains/polygon.svg";
import bsc from "../../assets/chains/bsc.svg";

interface Props {
  item: HealthItem;
}

export default function HealthCard({ item }: Props) {
  const getColor = (): string => {
    if (item.status === "UP") return "green";
    if (item.status === "DEGRADED") return "gold";
    return "red";
  };

  const getLogo = () => {
    if (item.chain === "ethereum") return eth;
    if (item.chain === "polygon") return polygon;
    if (item.chain === "bsc") return bsc;
    return null;
  };

  return (
    <Card
      className="
        transition-all duration-300 
        hover:scale-[1.02]
        hover:shadow-xl 
        dark:bg-[#1f1f1f]
        rounded-xl 
      "
      style={{
        borderLeft: `6px solid ${getColor()}`,
      }}
    >
      <div className="flex items-center gap-3 mb-3">
        {getLogo() && <img src={getLogo()} className="w-8 h-8 animate-pulse" />}
        <h2 className="text-xl font-semibold text-gray-800 dark:text-gray-200">
          {item.name.replace("_", " ")}
        </h2>
      </div>

      <div className="text-sm text-gray-700 dark:text-gray-400">
        {Object.keys(item).map((key) =>
          ["name", "status", "chain"].includes(key) ? null : (
            <p key={key} className="leading-tight">
              <strong>{key}: </strong>
              {JSON.stringify(item[key])}
            </p>
          )
        )}
      </div>

      <div className="mt-3">
        <Tag color={getColor()} className="px-3 py-1 text-lg font-medium animate-pulse">
          {item.status}
        </Tag>
      </div>
    </Card>
  );
}
