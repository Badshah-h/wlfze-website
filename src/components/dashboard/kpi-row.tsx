"use client";

import React, { useEffect, useState } from "react";
import {
  Package,
  Truck,
  AlertTriangle,
  Users,
  TrendingUp,
  DollarSign,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { kpiData } from "@/lib/dashboard-data";

const iconMap: Record<string, React.ElementType> = {
  package: Package,
  truck: Truck,
  "alert-triangle": AlertTriangle,
  users: Users,
  "trending-up": TrendingUp,
  "dollar-sign": DollarSign,
};

interface KPICardProps {
  data: (typeof kpiData)[0];
  index: number;
  onClick: () => void;
}

function MiniSparkline({ data, positive }: { data: number[]; positive: boolean }) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const range = max - min || 1;
  const height = 32;
  const width = 80;
  const step = width / (data.length - 1);

  const points = data
    .map((val, i) => {
      const x = i * step;
      const y = height - ((val - min) / range) * height;
      return `${x},${y}`;
    })
    .join(" ");

  const color = positive ? "#8DC63F" : "#E84040";

  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={`spark-${positive}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polygon
        points={`0,${height} ${points} ${width},${height}`}
        fill={`url(#spark-${positive})`}
      />
    </svg>
  );
}

function KPICard({ data, index, onClick }: KPICardProps) {
  const Icon = iconMap[data.icon] || Package;
  const isPositive = data.delta >= 0;
  // For "Delayed Shipments", negative delta is good
  const isGoodTrend = data.icon === "alert-triangle" ? data.delta < 0 : data.delta >= 0;

  return (
    <div
      onClick={onClick}
      className="animate-fade-in-up group cursor-pointer rounded-xl border border-[var(--wlfze-panel-border)] bg-card p-5 kpi-shadow transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg"
      style={{ animationDelay: `${index * 80}ms` }}
    >
      <div className="flex items-start justify-between">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#1F3C88]/10 dark:bg-[#1F3C88]/30">
          <Icon className="h-5 w-5 text-[#1F3C88] dark:text-[#8DC63F]" />
        </div>
        <MiniSparkline data={data.sparkline} positive={isGoodTrend} />
      </div>

      <div className="mt-4">
        <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
          {data.label}
        </p>
        <p className="font-display mt-1 text-2xl font-bold tracking-tight text-foreground">
          {data.value}
        </p>
      </div>

      <div className="mt-3 flex items-center gap-1.5">
        <div
          className={cn(
            "flex items-center gap-0.5 rounded-full px-2 py-0.5 text-xs font-semibold",
            isGoodTrend
              ? "bg-[#8DC63F]/10 text-[#8DC63F]"
              : "bg-[#E84040]/10 text-[#E84040]"
          )}
        >
          {isPositive ? (
            <ArrowUpRight className="h-3 w-3" />
          ) : (
            <ArrowDownRight className="h-3 w-3" />
          )}
          {Math.abs(data.delta)}%
        </div>
        <span className="text-[11px] text-muted-foreground">{data.deltaLabel}</span>
      </div>
    </div>
  );
}

interface KPIRowProps {
  onCardClick: (index: number) => void;
}

export function KPIRow({ onCardClick }: KPIRowProps) {
  return (
    <div className="grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-6">
      {kpiData.map((data, index) => (
        <KPICard
          key={data.label}
          data={data}
          index={index}
          onClick={() => onCardClick(index)}
        />
      ))}
    </div>
  );
}
