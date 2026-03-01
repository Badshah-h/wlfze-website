"use client";

import React, { useState, useEffect } from "react";
import { Bell, Moon, Sun, Search } from "lucide-react";
import { useTheme } from "next-themes";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

interface HeaderProps {
  sidebarCollapsed: boolean;
}

export function Header({ sidebarCollapsed }: HeaderProps) {
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    setMounted(true);
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleDateString("en-AE", {
          weekday: "short",
          year: "numeric",
          month: "short",
          day: "numeric",
        }) +
          " · " +
          now.toLocaleTimeString("en-AE", {
            hour: "2-digit",
            minute: "2-digit",
            hour12: false,
          }) + " GST"
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 60000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 flex h-16 items-center justify-between border-b border-[var(--wlfze-panel-border)] bg-card/80 px-6 backdrop-blur-xl transition-all duration-[240ms]",
        sidebarCollapsed ? "ml-[68px]" : "ml-[240px]"
      )}
    >
      <div className="flex items-center gap-4">
        <div>
          <h1 className="font-display text-lg font-bold text-foreground">
            Analytics Dashboard
          </h1>
          <p className="font-mono-data text-[11px] text-muted-foreground">
            {currentTime || "Loading..."}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3">
        {/* Live Connection Status */}
        <div className="flex items-center gap-2 rounded-full border border-[var(--wlfze-panel-border)] bg-card px-3 py-1.5">
          <div className="pulse-live h-2 w-2 rounded-full bg-[#8DC63F]" />
          <span className="font-mono-data text-[11px] font-medium text-[#8DC63F]">
            LIVE
          </span>
        </div>

        {/* Search */}
        <button className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--wlfze-panel-border)] bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
          <Search className="h-4 w-4" />
        </button>

        {/* Notifications */}
        <button className="relative flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--wlfze-panel-border)] bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground">
          <Bell className="h-4 w-4" />
          <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-[#E84040] text-[9px] font-bold text-white">
            3
          </span>
        </button>

        {/* Dark Mode Toggle */}
        {mounted && (
          <button
            onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-[var(--wlfze-panel-border)] bg-card text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
          >
            {theme === "dark" ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>
        )}
      </div>
    </header>
  );
}
