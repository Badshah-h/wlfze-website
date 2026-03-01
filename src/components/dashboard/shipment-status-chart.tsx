"use client";

import React, { useState, useCallback } from "react";
import {
  PieChart,
  Pie,
  Cell,
  Sector,
  ResponsiveContainer,
  Tooltip,
} from "recharts";
import { shipmentStatusData } from "@/lib/dashboard-data";
import { ChartWrapper } from "./chart-wrapper";

const renderActiveShape = (props: any) => {
  const {
    cx,
    cy,
    innerRadius,
    outerRadius,
    startAngle,
    endAngle,
    fill,
    payload,
    value,
    percent,
  } = props;

  return (
    <g>
      <text
        x={cx}
        y={cy - 10}
        dy={0}
        textAnchor="middle"
        fill="currentColor"
        className="font-display text-2xl font-bold"
        style={{ fontFamily: "Syne, sans-serif", fontWeight: 700, fontSize: "24px" }}
      >
        {value.toLocaleString()}
      </text>
      <text
        x={cx}
        y={cy + 14}
        textAnchor="middle"
        fill="#6B7A99"
        style={{ fontFamily: "Space Grotesk, sans-serif", fontSize: "12px" }}
      >
        {payload.name}
      </text>
      <Sector
        cx={cx}
        cy={cy}
        innerRadius={innerRadius}
        outerRadius={outerRadius + 6}
        startAngle={startAngle}
        endAngle={endAngle}
        fill={fill}
        cornerRadius={4}
      />
      <Sector
        cx={cx}
        cy={cy}
        startAngle={startAngle}
        endAngle={endAngle}
        innerRadius={outerRadius + 10}
        outerRadius={outerRadius + 14}
        fill={fill}
        opacity={0.4}
        cornerRadius={2}
      />
    </g>
  );
};

export function ShipmentStatusChart() {
  const [activeIndex, setActiveIndex] = useState(0);
  const total = shipmentStatusData.reduce((sum, entry) => sum + entry.value, 0);

  const onPieEnter = useCallback((_: unknown, index: number) => {
    setActiveIndex(index);
  }, []);

  return (
    <ChartWrapper title="Shipment Status" subtitle="Distribution by status">
      <div className="flex h-[280px] items-center justify-center">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              activeIndex={activeIndex}
              activeShape={renderActiveShape}
              data={shipmentStatusData}
              cx="50%"
              cy="50%"
              innerRadius={65}
              outerRadius={90}
              paddingAngle={3}
              dataKey="value"
              onMouseEnter={onPieEnter}
              cornerRadius={4}
              animationBegin={400}
              animationDuration={800}
            >
              {shipmentStatusData.map((entry, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={entry.color}
                  strokeWidth={0}
                />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex flex-wrap items-center justify-center gap-4 px-2">
        {shipmentStatusData.map((entry) => (
          <div key={entry.name} className="flex items-center gap-2">
            <div
              className="h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: entry.color }}
            />
            <span className="font-mono-data text-[11px] text-muted-foreground">
              {entry.name}
            </span>
            <span className="font-mono-data text-[11px] font-semibold text-foreground">
              {entry.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>
    </ChartWrapper>
  );
}
