"use client";

import React from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { leadConversionData } from "@/lib/dashboard-data";
import { ChartWrapper } from "./chart-wrapper";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const submitted = payload.find((p: any) => p.dataKey === "submitted")?.value || 0;
    const converted = payload.find((p: any) => p.dataKey === "converted")?.value || 0;
    const rate = submitted > 0 ? ((converted / submitted) * 100).toFixed(1) : "0";

    return (
      <div className="rounded-lg border border-[var(--wlfze-panel-border)] bg-card p-3 shadow-lg">
        <p className="font-body text-xs font-semibold text-foreground">{label}</p>
        <div className="mt-2 space-y-1">
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-[#1F3C88]" />
              <span className="font-mono-data text-[11px] text-muted-foreground">
                Submitted
              </span>
            </div>
            <span className="font-mono-data text-[11px] font-semibold text-foreground">
              {submitted}
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <div className="flex items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-[#8DC63F]" />
              <span className="font-mono-data text-[11px] text-muted-foreground">
                Converted
              </span>
            </div>
            <span className="font-mono-data text-[11px] font-semibold text-foreground">
              {converted}
            </span>
          </div>
          <div className="mt-1 border-t border-[var(--wlfze-panel-border)] pt-1">
            <span className="font-mono-data text-[11px] text-[#8DC63F]">
              {rate}% conversion rate
            </span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

export function LeadConversionChart() {
  return (
    <ChartWrapper title="Lead Conversion Trend" subtitle="Submitted vs Converted (12 months)">
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={leadConversionData}
            margin={{ top: 5, right: 5, left: -15, bottom: 5 }}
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
            <Tooltip content={<CustomTooltip />} />
            <Line
              type="monotone"
              dataKey="submitted"
              stroke="#1F3C88"
              strokeWidth={2.5}
              dot={{ r: 3, strokeWidth: 0, fill: "#1F3C88" }}
              activeDot={{ r: 5, strokeWidth: 2, stroke: "#1F3C88", fill: "white" }}
              animationBegin={600}
              animationDuration={1200}
            />
            <Line
              type="monotone"
              dataKey="converted"
              stroke="#8DC63F"
              strokeWidth={2.5}
              dot={{ r: 3, strokeWidth: 0, fill: "#8DC63F" }}
              activeDot={{ r: 5, strokeWidth: 2, stroke: "#8DC63F", fill: "white" }}
              animationBegin={800}
              animationDuration={1200}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="mt-2 flex items-center justify-center gap-6">
        {[
          { label: "Submitted", color: "#1F3C88" },
          { label: "Converted", color: "#8DC63F" },
        ].map((item) => (
          <div key={item.label} className="flex items-center gap-1.5">
            <div
              className="h-2.5 w-2.5 rounded-full"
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
