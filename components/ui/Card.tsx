"use client";

import React from "react";

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({
  children,
  className = "",
  hover = false,
}: CardProps) {
  return (
    <div
      className={`
        bg-white rounded-lg border border-[#dadce0]
        ${hover ? "gc-card-hover cursor-pointer" : ""}
        ${className}
      `}
    >
      {children}
    </div>
  );
}

interface StatsCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  trend?: { value: string; positive: boolean };
  color?: "blue" | "green" | "orange" | "red" | "purple";
}

const colorClasses = {
  blue: "bg-[#e8f0fe] text-[#1a73e8]",
  green: "bg-[#e6f4ea] text-[#1e8e3e]",
  orange: "bg-[#fef7e0] text-[#e8710a]",
  red: "bg-[#fce8e6] text-[#d93025]",
  purple: "bg-[#f3e8fd] text-[#7c4dff]",
};

export function StatsCard({
  title,
  value,
  icon,
  trend,
  color = "blue",
}: StatsCardProps) {
  return (
    <Card className="p-5">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-[#5f6368]">{title}</p>
          <p className="mt-2 text-3xl font-normal text-[#202124]">{value}</p>
          {trend && (
            <p
              className={`mt-2 text-sm font-medium ${
                trend.positive ? "text-[#1e8e3e]" : "text-[#d93025]"
              }`}
            >
              {trend.positive ? "↑" : "↓"} {trend.value}
            </p>
          )}
        </div>
        <div className={`p-3 rounded-full ${colorClasses[color]}`}>{icon}</div>
      </div>
    </Card>
  );
}

// Google Classroom-style class card
interface ClassCardProps {
  title: string;
  section?: string;
  teacher: string;
  color: "green" | "blue" | "purple" | "orange" | "teal" | "pink";
  studentCount?: number;
  href?: string;
}

const cardColors = {
  green: "bg-[#1e8e3e]",
  blue: "bg-[#1a73e8]",
  purple: "bg-[#7c4dff]",
  orange: "bg-[#e8710a]",
  teal: "bg-[#129eaf]",
  pink: "bg-[#d01884]",
};

export function ClassCard({
  title,
  section,
  teacher,
  color,
  studentCount,
}: ClassCardProps) {
  return (
    <Card hover className="overflow-hidden">
      {/* Header with color */}
      <div className={`${cardColors[color]} p-4 relative h-24`}>
        <div className="flex justify-between items-start">
          <div className="flex-1 min-w-0">
            <h3 className="text-xl font-normal text-white truncate">{title}</h3>
            {section && (
              <p className="text-sm text-white/80 truncate mt-0.5">{section}</p>
            )}
            <p className="text-sm text-white/80 truncate mt-0.5">{teacher}</p>
          </div>
          {/* Teacher avatar placeholder */}
          <div className="absolute right-4 bottom-0 translate-y-1/2">
            <div className="w-16 h-16 rounded-full bg-[#5f6368] border-2 border-white flex items-center justify-center text-white text-xl font-medium">
              {teacher.split(" ").map((n) => n[0]).join("").slice(0, 2)}
            </div>
          </div>
        </div>
      </div>

      {/* Body */}
      <div className="p-4 pt-10 min-h-[80px] border-b border-[#dadce0]">
        {/* Empty space for content or assignments */}
      </div>

      {/* Footer */}
      <div className="p-2 flex items-center justify-between">
        <div className="flex items-center gap-2">
          {studentCount !== undefined && (
            <span className="text-xs text-[#5f6368] flex items-center gap-1">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
              </svg>
              {studentCount}
            </span>
          )}
        </div>
        <div className="flex items-center gap-1">
          <button className="p-2 rounded-full hover:bg-[#f1f3f4] text-[#5f6368]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
          </button>
          <button className="p-2 rounded-full hover:bg-[#f1f3f4] text-[#5f6368]">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
            </svg>
          </button>
        </div>
      </div>
    </Card>
  );
}

// Course Card for assignments/materials
interface CourseCardProps {
  title: string;
  instructor: string;
  image: string;
  progress?: number;
  lessons: number;
  duration: string;
  category: string;
}

export function CourseCard({
  title,
  instructor,
  progress,
  lessons,
  duration,
  category,
}: CourseCardProps) {
  return (
    <Card hover className="overflow-hidden">
      <div className="aspect-video bg-[#f1f3f4] relative">
        <div className="w-full h-full bg-gradient-to-br from-[#1a73e8] to-[#7c4dff] flex items-center justify-center">
          <svg
            className="w-12 h-12 text-white/80"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z"
            />
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
        </div>
        <span className="absolute top-3 left-3 px-2 py-1 text-xs font-medium bg-white text-[#3c4043] rounded">
          {category}
        </span>
      </div>
      <div className="p-4">
        <h3 className="font-medium text-[#202124] line-clamp-2">{title}</h3>
        <p className="mt-1 text-sm text-[#5f6368]">{instructor}</p>
        <div className="mt-3 flex items-center gap-4 text-xs text-[#5f6368]">
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
            {lessons} lessons
          </span>
          <span className="flex items-center gap-1">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {duration}
          </span>
        </div>
        {progress !== undefined && (
          <div className="mt-3">
            <div className="flex items-center justify-between text-xs mb-1">
              <span className="text-[#5f6368]">Progress</span>
              <span className="font-medium text-[#1a73e8]">{progress}%</span>
            </div>
            <div className="h-1 bg-[#e8eaed] rounded-full overflow-hidden">
              <div
                className="h-full bg-[#1a73e8] rounded-full transition-all duration-300"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}
