"use client";

import React from "react";

interface SimpleBarChartProps {
  data: { name: string; value: number }[];
  colors: string[]; // e.g., ["#22c55e", "#818cf8"]
}

const SimpleBarChart: React.FC<SimpleBarChartProps> = ({ data, colors }) => {
  const maxValue = Math.max(...data.map((d) => d.value));
  const barGap = 10;
  const barWidth = 40;
  const chartHeight = 120;

  return (
    <div
      className="flex justify-center items-end"
      style={{ height: chartHeight, gap: `${barGap}px` }}
    >
      {data.map((item, index) => {
        const height = (item.value / maxValue) * chartHeight;
        return (
          <div key={item.name} className="flex flex-col items-center">
            <div
              className="w-full rounded-t-md"
              style={{
                height: `${height}px`,
                width: `${barWidth}px`,
                backgroundColor: colors[index % colors.length],
                transition: "height 0.5s ease-out",
              }}
            />
            <div className="mt-2 text-xs text-muted-foreground">
              {item.name}
            </div>
            <div className="text-sm font-bold">
              ${item.value.toLocaleString()}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default SimpleBarChart;
