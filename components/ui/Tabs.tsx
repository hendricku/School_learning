"use client";

import React from "react";

interface Tab {
  id: string;
  label: string;
  icon?: React.ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  className?: string;
}

export default function Tabs({
  tabs,
  activeTab,
  onTabChange,
  className = "",
}: TabsProps) {
  return (
    <div className={`border-b border-[#dadce0] ${className}`}>
      <nav className="flex gap-1" aria-label="Tabs">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => onTabChange(tab.id)}
            className={`
              relative px-4 py-3 text-sm font-medium transition-colors
              flex items-center gap-2
              ${
                activeTab === tab.id
                  ? "text-[#1a73e8]"
                  : "text-[#5f6368] hover:text-[#202124] hover:bg-[#f1f3f4]"
              }
            `}
          >
            {tab.icon && <span className="w-5 h-5">{tab.icon}</span>}
            {tab.label}
            {activeTab === tab.id && (
              <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#1a73e8] rounded-t-full" />
            )}
          </button>
        ))}
      </nav>
    </div>
  );
}

// Simple tab content wrapper
interface TabContentProps {
  children: React.ReactNode;
  className?: string;
}

export function TabContent({ children, className = "" }: TabContentProps) {
  return <div className={`py-4 ${className}`}>{children}</div>;
}
