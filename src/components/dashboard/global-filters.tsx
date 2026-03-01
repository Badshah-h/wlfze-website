"use client";

import React from "react";
import { Calendar, Plane, Ship, Truck, MapPin, X } from "lucide-react";
import { cn } from "@/lib/utils";

const serviceTypes = [
  { label: "All", value: "all", icon: null },
  { label: "Air", value: "air", icon: Plane },
  { label: "Sea", value: "sea", icon: Ship },
  { label: "Road", value: "road", icon: Truck },
];

const regions = [
  "All Regions",
  "UAE",
  "Saudi Arabia",
  "India",
  "UK",
  "Europe",
  "Asia Pacific",
];

interface GlobalFiltersProps {
  dateRange: string;
  serviceType: string;
  region: string;
  onDateRangeChange: (val: string) => void;
  onServiceTypeChange: (val: string) => void;
  onRegionChange: (val: string) => void;
}

export function GlobalFilters({
  dateRange,
  serviceType,
  region,
  onDateRangeChange,
  onServiceTypeChange,
  onRegionChange,
}: GlobalFiltersProps) {
  const hasActiveFilter = serviceType !== "all" || region !== "All Regions" || dateRange !== "12m";

  return (
    <div className="flex flex-wrap items-center gap-3 rounded-xl border border-[var(--wlfze-panel-border)] bg-card px-4 py-3 panel-shadow">
      {/* Date Range */}
      <div className="flex items-center gap-2">
        <Calendar className="h-4 w-4 text-muted-foreground" />
        <select
          value={dateRange}
          onChange={(e) => onDateRangeChange(e.target.value)}
          className="rounded-md border border-[var(--wlfze-panel-border)] bg-transparent px-2.5 py-1.5 font-mono-data text-[11px] text-foreground outline-none focus:ring-1 focus:ring-[#1F3C88]"
        >
          <option value="7d">Last 7 Days</option>
          <option value="30d">Last 30 Days</option>
          <option value="3m">Last 3 Months</option>
          <option value="6m">Last 6 Months</option>
          <option value="12m">Last 12 Months</option>
          <option value="ytd">Year to Date</option>
        </select>
      </div>

      <div className="h-6 w-px bg-[var(--wlfze-panel-border)]" />

      {/* Service Type */}
      <div className="flex items-center gap-1">
        {serviceTypes.map((type) => {
          const Icon = type.icon;
          return (
            <button
              key={type.value}
              onClick={() => onServiceTypeChange(type.value)}
              className={cn(
                "flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-[11px] font-medium transition-all duration-150",
                serviceType === type.value
                  ? "bg-[#1F3C88] text-white shadow-sm"
                  : "text-muted-foreground hover:bg-secondary hover:text-foreground"
              )}
            >
              {Icon && <Icon className="h-3 w-3" />}
              {type.label}
            </button>
          );
        })}
      </div>

      <div className="h-6 w-px bg-[var(--wlfze-panel-border)]" />

      {/* Region */}
      <div className="flex items-center gap-2">
        <MapPin className="h-4 w-4 text-muted-foreground" />
        <select
          value={region}
          onChange={(e) => onRegionChange(e.target.value)}
          className="rounded-md border border-[var(--wlfze-panel-border)] bg-transparent px-2.5 py-1.5 font-mono-data text-[11px] text-foreground outline-none focus:ring-1 focus:ring-[#1F3C88]"
        >
          {regions.map((r) => (
            <option key={r} value={r}>
              {r}
            </option>
          ))}
        </select>
      </div>

      {hasActiveFilter && (
        <>
          <div className="h-6 w-px bg-[var(--wlfze-panel-border)]" />
          <button
            onClick={() => {
              onDateRangeChange("12m");
              onServiceTypeChange("all");
              onRegionChange("All Regions");
            }}
            className="flex items-center gap-1 rounded-md px-2 py-1 text-[11px] font-medium text-[#E84040] transition-colors hover:bg-[#E84040]/10"
          >
            <X className="h-3 w-3" />
            Reset
          </button>
        </>
      )}
    </div>
  );
}
