"use client";

import React, { useState } from "react";
import Link from "next/link";

export interface SidebarItem {
  icon: React.ReactNode;
  label: string;
  href: string;
  active?: boolean;
}

interface SidebarProps {
  items: SidebarItem[];
  role: "student" | "teacher" | "admin";
}

export default function Sidebar({ items, role }: SidebarProps) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <aside
      className={`
        fixed left-0 top-16 h-[calc(100vh-64px)] bg-white border-r border-[#dadce0]
        transition-all duration-200 z-30
        ${collapsed ? "w-[72px]" : "w-[280px]"}
      `}
    >
      {/* Collapse Button */}
      <button
        onClick={() => setCollapsed(!collapsed)}
        className="absolute -right-3 top-4 w-6 h-6 bg-white border border-[#dadce0] rounded-full flex items-center justify-center hover:bg-[#f1f3f4] transition-colors shadow-sm"
      >
        <svg
          className={`w-4 h-4 text-[#5f6368] transition-transform ${collapsed ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M15 19l-7-7 7-7"
          />
        </svg>
      </button>

      {/* Navigation */}
      <nav className="p-2 space-y-1">
        {items.map((item, index) => (
          <Link
            key={index}
            href={item.href}
            className={`
              flex items-center gap-4 px-3 py-2.5 rounded-full transition-all duration-200
              ${item.active
                ? role === "admin" 
                  ? "bg-[#e8f0fe] text-[#1967d2]"
                  : role === "teacher"
                  ? "bg-[#e6f4ea] text-[#1e8e3e]"
                  : "bg-[#e8f0fe] text-[#1967d2]"
                : "text-[#3c4043] hover:bg-[#f1f3f4]"
              }
            `}
          >
            <span className="w-6 h-6 flex-shrink-0">{item.icon}</span>
            {!collapsed && (
              <span className="font-medium text-sm">{item.label}</span>
            )}
          </Link>
        ))}
      </nav>

      {/* Divider */}
      <div className="my-2 mx-4 border-t border-[#dadce0]" />

      {/* Enrolled/Teaching classes section header */}
      {!collapsed && (
        <div className="px-6 py-2">
          <p className="text-xs font-medium text-[#5f6368] uppercase tracking-wide">
            {role === "teacher" ? "Teaching" : role === "admin" ? "Management" : "Enrolled"}
          </p>
        </div>
      )}

      {/* Bottom Section */}
      <div className="absolute bottom-0 left-0 right-0 p-2 border-t border-[#dadce0]">
        <Link
          href="/"
          className="flex items-center gap-4 px-3 py-2.5 rounded-full text-[#3c4043] hover:bg-[#f1f3f4] transition-all duration-200"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
            />
          </svg>
          {!collapsed && <span className="font-medium text-sm">Sign out</span>}
        </Link>
      </div>
    </aside>
  );
}
