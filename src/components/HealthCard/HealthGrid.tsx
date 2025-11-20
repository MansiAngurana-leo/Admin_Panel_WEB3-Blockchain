import React from "react";
import HealthCard from "./HealthCard";
import { type HealthItem } from "../../api/health.api.ts";

interface Props {
  data: HealthItem[];
}

export default function HealthGrid({ data }: Props) {
  return (
    <div className="grid gap-6 p-4 grid-cols-1 sm:grid-cols-2 xl:grid-cols-3">
      {data.map((item, i) => (
        <HealthCard key={i} item={item} />
      ))}
    </div>
  );
}
