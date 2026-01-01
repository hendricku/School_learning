"use client";

import React from "react";

interface Column<T> {
  key: keyof T | string;
  header: string;
  render?: (item: T) => React.ReactNode;
  className?: string;
}

interface TableProps<T> {
  columns: Column<T>[];
  data: T[];
  className?: string;
}

export default function Table<T extends Record<string, unknown>>({
  columns,
  data,
  className = "",
}: TableProps<T>) {
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="w-full">
        <thead>
          <tr className="border-b border-[#dadce0]">
            {columns.map((column) => (
              <th
                key={String(column.key)}
                className="px-4 py-3 text-left text-xs font-medium text-[#5f6368] uppercase tracking-wider"
              >
                {column.header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-[#e8eaed]">
          {data.map((item, index) => (
            <tr
              key={index}
              className="hover:bg-[#f8f9fa] transition-colors"
            >
              {columns.map((column) => (
                <td
                  key={String(column.key)}
                  className={`px-4 py-3 text-sm text-[#3c4043] ${column.className || ""}`}
                >
                  {column.render
                    ? column.render(item)
                    : String(item[column.key as keyof T] ?? "")}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

interface StatusBadgeProps {
  status: "active" | "inactive" | "pending" | "approved" | "rejected" | "submitted" | "graded" | "missing";
}

export function StatusBadge({ status }: StatusBadgeProps) {
  const statusClasses = {
    active: "bg-[#e6f4ea] text-[#1e8e3e]",
    inactive: "bg-[#f1f3f4] text-[#5f6368]",
    pending: "bg-[#fef7e0] text-[#e8710a]",
    approved: "bg-[#e6f4ea] text-[#1e8e3e]",
    rejected: "bg-[#fce8e6] text-[#d93025]",
    submitted: "bg-[#e8f0fe] text-[#1a73e8]",
    graded: "bg-[#e6f4ea] text-[#1e8e3e]",
    missing: "bg-[#fce8e6] text-[#d93025]",
  };

  return (
    <span
      className={`inline-flex items-center px-2 py-0.5 rounded text-xs font-medium capitalize ${statusClasses[status]}`}
    >
      {status}
    </span>
  );
}
