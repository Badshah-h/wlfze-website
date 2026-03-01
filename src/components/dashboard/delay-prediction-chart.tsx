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
  ReferenceArea,
  ReferenceLine,
} from "recharts";
import { delayPredictionData } from "@/lib/dashboard-data";
import { ChartWrapper } from "./chart-wrapper";

const CustomTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const probability = payload.find((p: any) => p.dataKey === "probability")?.value || 0;
    const threshold = payload.find((p: any) => p.dataKey === "threshold")?.value || 25;
    const isHighRisk = probability > threshold;

    return (
      <div className="rounded-lg border border-[var(--wlfze-panel-border)] bg-card p-3 shadow-lg">
        <p className="font-body text-xs font-semibold text-foreground">{label}</p>
        <div className="mt-2 space-y-1">
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono-data text-[11px] text-muted-foreground">
              Delay Probability
            </span>
            <span
              className={`font-mono-data text-[11px] font-semibold ${
                isHighRisk ? "text-[#E84040]" : "text-foreground"
              }`}
            >
              {probability}%
            </span>
          </div>
          <div className="flex items-center justify-between gap-4">
            <span className="font-mono-data text-[11px] text-muted-foreground">
              Threshold
            </span>
            <span className="font-mono-data text-[11px] text-[#F5A623]">{threshold}%</span>
          </div>
          {isHighRisk && (
            <p className="mt-1 font-mono-data text-[10px] text-[#E84040]">
              ⚠ High risk period — AI recommends proactive rerouting
            </p>
          )}
        </div>
      </div>
    );
  }
  return null;
};

export function DelayPredictionChart() {
  // Find high risk zones (above threshold)
  const highRiskStart = delayPredictionData.findIndex(
    (d) => d.probability > d.threshold
  );
  const highRiskEnd =
    delayPredictionData.length -
    1 -
    [...delayPredictionData].reverse().findIndex((d) => d.probability > d.threshold);

  return (
    <ChartWrapper title="AI Delay Prediction" subtitle="Weekly delay probability with risk threshold">
      <div className="h-[280px]">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={delayPredictionData}
            margin={{ top: 5, right: 5, left: -15, bottom: 5 }}
          >
            <CartesianGrid
              strokeDasharray="3 3"
              stroke="var(--wlfze-panel-border)"
              opacity={0.5}
              vertical={false}
            />
            <XAxis
              dataKey="week"
              tick={{ fontSize: 11, fontFamily: "JetBrains Mono", fill: "#6B7A99" }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tickFormatter={(val) => `${val}%`}
              tick={{ fontSize: 11, fontFamily: "JetBrains Mono", fill: "#6B7A99" }}
              axisLine={false}
              tickLine={false}
              domain={[0, 45]}
            />
            <Tooltip content={<CustomTooltip />} />
            {highRiskStart >= 0 && (
              <ReferenceArea
                x1={delayPredictionData[highRiskStart]?.week}
                x2={delayPredictionData[highRiskEnd]?.week}
                y1={25}
                y2={45}
                fill="#E84040"
                fillOpacity={0.06}
                strokeOpacity={0}
              />
            )}
            <ReferenceLine
              y={25}
              stroke="#F5A623"
              strokeDasharray="6 4"
              strokeWidth={1.5}
              label={{
                value: "Risk Threshold",
                position: "right",
                fill: "#F5A623",
                fontSize: 10,
                fontFamily: "JetBrains Mono",
              }}
            />
            <Line
              type="monotone"
              dataKey="probability"
              stroke="#E84040"
              strokeWidth={2.5}
              dot={(props: any) => {
                const { cx, cy, payload } = props;
                const isHighRisk = payload.probability > payload.threshold;
                return (
                  <circle
                    cx={cx}
                    cy={cy}
                    r={isHighRisk ? 4 : 3}
                    fill={isHighRisk ? "#E84040" : "#1F3C88"}
                    strokeWidth={isHighRisk ? 2 : 0}
                    stroke={isHighRisk ? "#E84040" : "none"}
                    strokeOpacity={0.3}
                  />
                );
              }}
              activeDot={{ r: 5, strokeWidth: 2, stroke: "#E84040", fill: "white" }}
              animationBegin={600}
              animationDuration={1200}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </ChartWrapper>
  );
}
