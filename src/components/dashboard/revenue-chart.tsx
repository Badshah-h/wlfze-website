"use client";

import React from "react";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  ReferenceLine,
} from "recharts";
import { revenueData } from "@/lib/dashboard-data";
import { ChartWrapper } from "./chart-wrapper";

const formatRevenue = (val: number) => {
  if (val >= 1000000) return `$${(val / 1000000).toFixed(1)}M`;
  if (val >= 1000) return `$${(val / 1000).toFixed(0)}K`;
  return `$${val}`;
};

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const entry = payload[0];
    const isForecast = entry.payload.forecast;
    return (
      <div className="rounded-lg border border-[var(--wlfze-panel-border)] bg-card p-3 shadow-lg">
        <p className="font-body text-xs font-semibold text-foreground">{label}</p>
        <div className="mt-2">
          <div className="flex items-center gap-1.5">
            <div className={`h-2 w-2 rounded-full ${isForecast ? "bg-[#8DC63F]/50" : "bg-[#8DC63F]"}`} />
            <span className="font-mono-data text-[11px] text-muted-foreground">
              {isForecast ? "Forecast" : "Revenue"}
            </span>
            <span className="font-mono-data text-[11px] font-semibold text-foreground ml-2">
              {formatRevenue(entry.value)}
            </span>
          </div>
          {isForecast && (
            <p className="mt-1 font-mono-data text-[10px] text-[#F5A623]">
              AI-projected forecast
            </p>
          )}
        </div>
      </div>
    );
  }
  return null;
};

export function RevenueChart() {
  return (
    <ChartWrapper title="Revenue Over Time" subtitle="Monthly revenue with 3-month AI forecast">
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart
            data={revenueData}
            margin={{ top: 5, right: 5, left: -5, bottom: 5 }}
          >
            <defs>
              <linearGradient id="revenueGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#8DC63F" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#8DC63F" stopOpacity={0} />
              </linearGradient>
              <linearGradient id="forecastGradient" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#F5A623" stopOpacity={0.15} />
                <stop offset="95%" stopColor="#F5A623" stopOpacity={0} />
              </linearGradient>
            </defs>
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
              tickFormatter={formatRevenue}
              tick={{ fontSize: 11, fontFamily: "JetBrains Mono", fill: "#6B7A99" }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip content={<CustomTooltip />} />
            <ReferenceLine
              x="Dec"
              stroke="#F5A623"
              strokeDasharray="4 4"
              strokeOpacity={0.6}
              label={{
                value: "Forecast →",
                position: "top",
                fill: "#F5A623",
                fontSize: 10,
                fontFamily: "JetBrains Mono",
              }}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke="#8DC63F"
              strokeWidth={2.5}
              fill="url(#revenueGradient)"
              dot={(props: any) => {
                const { cx, cy, payload } = props;
                if (payload.forecast) {
                  return (
                    <circle
                      cx={cx}
                      cy={cy}
                      r={3}
                      fill="#F5A623"
                      stroke="#F5A623"
                      strokeWidth={0}
                      strokeDasharray="2 2"
                    />
                  );
                }
                return (
                  <circle cx={cx} cy={cy} r={3} fill="#8DC63F" strokeWidth={0} />
                );
              }}
              activeDot={{ r: 5, strokeWidth: 2, stroke: "#8DC63F", fill: "white" }}
              animationBegin={600}
              animationDuration={1200}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </ChartWrapper>
  );
}
