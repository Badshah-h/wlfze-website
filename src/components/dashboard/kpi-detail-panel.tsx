"use client";

import React from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetDescription,
} from "@/components/ui/sheet";
import { kpiData } from "@/lib/dashboard-data";
import { Brain, TrendingUp, Calendar } from "lucide-react";

interface KPIDetailPanelProps {
  open: boolean;
  onClose: () => void;
  kpiIndex: number | null;
}

const historicalData = [
  { period: "Dec 2024", value: "Current" },
  { period: "Nov 2024", value: "-4.2%" },
  { period: "Oct 2024", value: "-8.1%" },
  { period: "Sep 2024", value: "-12.5%" },
  { period: "Aug 2024", value: "-15.3%" },
  { period: "Jul 2024", value: "-18.7%" },
  { period: "Jun 2024", value: "-22.0%" },
];

const aiCommentary: Record<number, string> = {
  0: "Total shipment volume is trending 12.5% above last month, driven primarily by increased sea freight from India and air freight to Europe. AI models predict continued growth of 8-10% for Q1 2025 based on seasonal patterns and current pipeline.",
  1: "Active shipments have risen steadily, with 3,429 currently in transit. The Dubai-London air corridor accounts for 34% of active movements. Current capacity utilization is at 87%, approaching the recommended 90% threshold.",
  2: "Delayed shipments decreased by 15.3% — a positive trend. Key contributing factors: improved customs clearance at Jebel Ali (avg 1.2 days vs 2.1 days in prior month) and proactive rerouting of 23 shipments around port congestion.",
  3: "Lead generation surged 23.1% month-over-month. The new AI auto-responder contributed to 42% faster initial response times. High-quality leads (score >70) increased by 31%, suggesting improved targeting from the latest marketing campaign.",
  4: "Conversion rate improved to 34.8%, up 5.7 percentage points. AI analysis attributes this to: (1) faster quote turnaround — avg 4.2 hrs vs 8.6 hrs, (2) AI-powered lead scoring prioritization, and (3) improved follow-up automation sequences.",
  5: "Monthly revenue reached $2.4M, an 18.9% increase. Growth is primarily driven by premium air freight services (+28%) and new enterprise accounts (3 contracts >$100K/year signed). AI forecasts $2.65M for January based on current pipeline.",
};

export function KPIDetailPanel({ open, onClose, kpiIndex }: KPIDetailPanelProps) {
  if (kpiIndex === null) return null;
  const kpi = kpiData[kpiIndex];
  if (!kpi) return null;

  return (
    <Sheet open={open} onOpenChange={(v) => !v && onClose()}>
      <SheetContent className="w-[420px] sm:max-w-[420px] overflow-y-auto border-l border-[var(--wlfze-panel-border)] bg-card">
        <SheetHeader>
          <SheetTitle className="font-display text-lg">{kpi.label}</SheetTitle>
          <SheetDescription>Detailed breakdown and AI analysis</SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Current Value */}
          <div className="rounded-xl border border-[var(--wlfze-panel-border)] bg-secondary/30 p-5">
            <p className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
              Current Value
            </p>
            <p className="font-display mt-2 text-4xl font-bold text-foreground">
              {kpi.value}
            </p>
            <div className="mt-2 flex items-center gap-2">
              <div
                className={`flex items-center gap-1 rounded-full px-2 py-0.5 text-xs font-semibold ${
                  kpi.delta >= 0
                    ? "bg-[#8DC63F]/10 text-[#8DC63F]"
                    : "bg-[#E84040]/10 text-[#E84040]"
                }`}
              >
                <TrendingUp className="h-3 w-3" />
                {kpi.delta >= 0 ? "+" : ""}
                {kpi.delta}%
              </div>
              <span className="text-[11px] text-muted-foreground">{kpi.deltaLabel}</span>
            </div>
          </div>

          {/* Historical Breakdown */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Calendar className="h-4 w-4 text-muted-foreground" />
              <h4 className="text-sm font-semibold text-foreground">Historical Trend</h4>
            </div>
            <div className="space-y-2">
              {historicalData.map((item, i) => (
                <div
                  key={item.period}
                  className="flex items-center justify-between rounded-lg border border-[var(--wlfze-panel-border)] px-4 py-2.5"
                >
                  <span className="font-mono-data text-[11px] text-muted-foreground">
                    {item.period}
                  </span>
                  <span
                    className={`font-mono-data text-[11px] font-semibold ${
                      i === 0
                        ? "text-[#8DC63F]"
                        : "text-foreground"
                    }`}
                  >
                    {item.value}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* AI Commentary */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <Brain className="h-4 w-4 text-[#1F3C88] dark:text-[#8DC63F]" />
              <h4 className="text-sm font-semibold text-foreground">AI Analysis</h4>
            </div>
            <div className="rounded-xl border border-[var(--wlfze-panel-border)] bg-[#1F3C88]/5 dark:bg-[#1F3C88]/10 p-4">
              <p className="text-[12px] leading-relaxed text-foreground/80">
                {aiCommentary[kpiIndex] || "AI analysis is being generated for this metric..."}
              </p>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
