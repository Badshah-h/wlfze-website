"use client";

import React from "react";
import {
  AlertTriangle,
  Info,
  AlertOctagon,
  ArrowRight,
  Brain,
  Zap,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { aiInsights, type AIInsight } from "@/lib/dashboard-data";
import { ScrollArea } from "@/components/ui/scroll-area";

const severityConfig = {
  info: {
    icon: Info,
    badgeClass: "bg-[#1F3C88]/10 text-[#1F3C88] dark:bg-[#1F3C88]/30 dark:text-[#8DC63F]",
    borderClass: "border-l-[#1F3C88]",
    label: "Info",
  },
  warning: {
    icon: AlertTriangle,
    badgeClass: "bg-[#F5A623]/10 text-[#F5A623]",
    borderClass: "border-l-[#F5A623]",
    label: "Warning",
  },
  critical: {
    icon: AlertOctagon,
    badgeClass: "bg-[#E84040]/10 text-[#E84040]",
    borderClass: "border-l-[#E84040]",
    label: "Critical",
  },
};

function InsightItem({ insight }: { insight: AIInsight }) {
  const config = severityConfig[insight.severity];
  const Icon = config.icon;

  return (
    <div
      className={cn(
        "group rounded-lg border border-[var(--wlfze-panel-border)] border-l-[3px] bg-card p-3.5 transition-all duration-150 hover:-translate-y-0.5 hover:shadow-md",
        config.borderClass
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-start gap-2.5">
          <div className={cn("mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md", config.badgeClass)}>
            <Icon className="h-3.5 w-3.5" />
          </div>
          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h4 className="text-[13px] font-semibold leading-tight text-foreground">
                {insight.title}
              </h4>
            </div>
            <p className="mt-1 text-[11px] leading-relaxed text-muted-foreground">
              {insight.description}
            </p>
          </div>
        </div>
      </div>

      <div className="mt-3 flex items-center justify-between">
        <span className="font-mono-data text-[10px] text-muted-foreground/70">
          {insight.timestamp}
        </span>
        <button className="flex items-center gap-1 rounded-md bg-[#1F3C88]/5 px-2.5 py-1 text-[11px] font-medium text-[#1F3C88] transition-colors hover:bg-[#1F3C88]/10 dark:bg-[#1F3C88]/20 dark:text-[#8DC63F] dark:hover:bg-[#1F3C88]/30">
          {insight.actionLabel}
          <ArrowRight className="h-3 w-3" />
        </button>
      </div>
    </div>
  );
}

export function AIInsightsFeed() {
  return (
    <div className="flex h-full flex-col rounded-xl border border-[var(--wlfze-panel-border)] bg-card panel-shadow">
      <div className="flex items-center gap-2 border-b border-[var(--wlfze-panel-border)] px-5 py-4">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#1F3C88]/10 dark:bg-[#1F3C88]/30">
          <Brain className="h-4 w-4 text-[#1F3C88] dark:text-[#8DC63F]" />
        </div>
        <div>
          <h3 className="text-sm font-semibold text-foreground">AI Insights</h3>
          <p className="text-[11px] text-muted-foreground">Real-time advisories</p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <Zap className="h-3 w-3 text-[#8DC63F]" />
          <span className="font-mono-data text-[10px] font-medium text-[#8DC63F]">
            {aiInsights.length} active
          </span>
        </div>
      </div>

      <ScrollArea className="flex-1 px-4 py-3">
        <div className="space-y-3">
          {aiInsights.map((insight) => (
            <InsightItem key={insight.id} insight={insight} />
          ))}
        </div>
      </ScrollArea>
    </div>
  );
}
