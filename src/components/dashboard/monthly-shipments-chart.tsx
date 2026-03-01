"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { monthlyShipmentsData } from "@/lib/dashboard-data";
import { ChartWrapper } from "./chart-wrapper";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const total = payload.reduce((sum: number, p: any) => sum + p.value, 0);
    return (
      <div className="rounded-lg border border-[var(--wlfze-panel-border)] bg-card p-3 shadow-lg">
        <p className="font-body text-xs font-semibold text-foreground">{label}</p>
        <div className="mt-2 space-y-1">
          {payload.map((p: any) => (
            <div key={p.name} className="flex items-center justify-between gap-4">
              <div className="flex items-center gap-1.5">
                <div
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: p.fill }}
                />
                <span className="font-mono-data text-[11px] text-muted-foreground capitalize">
                  {p.name}
                </span>
              </div>
              <span className="font-mono-data text-[11px] font-semibold text-foreground">
                {p.value}
              </span>
            </div>
          ))}
          <div className="mt-1 border-t border-[var(--wlfze-panel-border)] pt-1">
            <div className="flex items-center justify-between">
              <span className="font-mono-data text-[11px] text-muted-foreground">Total</span>
              <span className="font-mono-data text-[11px] font-bold text-foreground">{total}</span>
            </div>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export function MonthlyShipmentsChart() {
  return (
    <ChartWrapper title="Monthly Shipments Volume" subtitle="By service type (Air / Sea / Road)">
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart
            data={monthlyShipmentsData}
            margin={{ top: 5, right: 5, left: -15, bottom: 5 }}
            barCategoryGap="20%"
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--wlfze-panel-border)"
              opacity={0.5}
              vertical={false}
            />
            <XAxis
              dataKey="month"
              tick={{ fontSize: 11, fontFamily: "JetBrains Mono", fill: "#6B7A99" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 11, fontFamily: "JetBrains Mono", fill: "#6B7A99" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(31, 60, 136, 0.05)" }} />
            <Bar
              dataKey="air"
              fill="#1F3C88"
              radius={[4, 4, 0, 0]}
              animationBegin={600}
              animationDuration={800}
            />
            <Bar
              dataKey="sea"
              fill="#8DC63F"
              radius={[4, 4, 0, 0]}
              animationBegin={800}
              animationDuration={800}
            />
            <Bar
              dataKey="road"
              fill="#F5A623"
              radius={[4, 4, 0, 0]}
              animationBegin={1000}
              animationDuration={800}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex items-center justify-center gap-6">
        {[
          { label: "Air", color: "#1F3C88" },
          { label: "Sea", color: "#8DC63F" },
          { label: "Road", color: "#F5A623" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1.5">
            <div
              className="h-2.5 w-2.5 rounded-sm"
              style={{ backgroundColor: item.color }}
            />
            <span className="font-mono-data text-[11px] text-muted-foreground">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </ChartWrapper>
  );
}
