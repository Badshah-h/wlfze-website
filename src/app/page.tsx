"use client";

import React, { useState } from "react";
import { cn } from "@/lib/utils";
import { Sidebar } from "@/components/dashboard/sidebar";
import { Header } from "@/components/dashboard/header";
import { KPIRow } from "@/components/dashboard/kpi-row";
import { ShipmentStatusChart } from "@/components/dashboard/shipment-status-chart";
import { MonthlyShipmentsChart } from "@/components/dashboard/monthly-shipments-chart";
import { LeadConversionChart } from "@/components/dashboard/lead-conversion-chart";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { DelayPredictionChart } from "@/components/dashboard/delay-prediction-chart";
import { AIInsightsFeed } from "@/components/dashboard/ai-insights-feed";
import { GlobalFilters } from "@/components/dashboard/global-filters";
import { KPIDetailPanel } from "@/components/dashboard/kpi-detail-panel";

export default function Page() {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [dateRange, setDateRange] = useState("12m");
  const [serviceType, setServiceType] = useState("all");
  const [region, setRegion] = useState("All Regions");
  const [kpiPanelOpen, setKpiPanelOpen] = useState(false);
  const [selectedKpi, setSelectedKpi] = useState<number | null>(null);

  const handleKPIClick = (index: number) => {
    setSelectedKpi(index);
    setKpiPanelOpen(true);
  };

  return (
    <div className="min-h-screen bg-background">
      <Sidebar
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <Header sidebarCollapsed={sidebarCollapsed} />

      <main
        className={cn(
          "dot-grid-bg min-h-[calc(100vh-64px)] transition-all duration-[240ms]",
          sidebarCollapsed ? "ml-[68px]" : "ml-[240px]"
        )}
      >
        <div className="p-6">
          {/* Global Filters */}
          <div className="mb-6">
            <GlobalFilters
              dateRange={dateRange}
              serviceType={serviceType}
              region={region}
              onDateRangeChange={setDateRange}
              onServiceTypeChange={setServiceType}
              onRegionChange={setRegion}
            />
          </div>

          {/* KPI Cards */}
          <div className="mb-6">
            <KPIRow onCardClick={handleKPIClick} />
          </div>

          {/* Charts Grid + AI Insights */}
          <div className="grid grid-cols-1 gap-6 xl:grid-cols-[1fr_340px]">
            {/* Left: Charts */}
            <div className="space-y-6">
              {/* Row 1: Shipment Status + Monthly Volume */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <ShipmentStatusChart />
                <MonthlyShipmentsChart />
              </div>

              {/* Row 2: Lead Conversion + Revenue */}
              <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
                <LeadConversionChart />
                <RevenueChart />
              </div>

              {/* Row 3: Delay Prediction — full width */}
              <DelayPredictionChart />
            </div>

            {/* Right: AI Insights Feed */}
            <div className="hidden xl:block">
              <div className="sticky top-[80px]">
                <AIInsightsFeed />
              </div>
            </div>
          </div>

          {/* Mobile AI Insights */}
          <div className="mt-6 xl:hidden">
            <AIInsightsFeed />
          </div>
        </div>
      </main>

      {/* KPI Detail Panel */}
      <KPIDetailPanel
        open={kpiPanelOpen}
        onClose={() => setKpiPanelOpen(false)}
        kpiIndex={selectedKpi}
      />
    </div>
  );
}
