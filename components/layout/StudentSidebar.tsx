"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";

interface StudentSidebarProps {
  studentName?: string;
  profileImage?: string;
  activePage?: string;
  collapsed?: boolean;
  onToggle?: () => void;
}

const navItems = [
  { icon: "dashboard", label: "Dashboard", href: "/student", key: "dashboard" },
  { icon: "lessons", label: "Lessons", href: "/student/lessons", key: "lessons" },
  { icon: "assignments", label: "Assignments", href: "/student/assignments", key: "assignments" },
  { icon: "quizzes", label: "Quizzes", href: "/student/quizzes", key: "quizzes" },
  { icon: "progress", label: "Progress Report", href: "/student/progress-report", key: "progress" },
  { icon: "announcements", label: "Announcements", href: "/student/announcements", key: "announcements" },
];

const bottomNavItems = [
  { icon: "profile", label: "My Profile", href: "/student/profile", key: "profile" },
  { icon: "settings", label: "Settings", href: "/student/settings", key: "settings" },
];

const NavIcon = ({ type }: { type: string }) => {
  switch (type) {
    case "dashboard":
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z" />
        </svg>
      );
    case "lessons":
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
      );
    case "assignments":
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
        </svg>
      );
    case "quizzes":
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      );
    case "progress":
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
        </svg>
      );
    case "announcements":
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
        </svg>
      );
    case "profile":
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
        </svg>
      );
    case "settings":
      return (
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      );
    default:
      return null;
  }
};

export default function StudentSidebar({
  studentName = "RANDYLL PARADO",
  profileImage,
  activePage = "dashboard",
  collapsed = false,
  onToggle,
}: StudentSidebarProps) {
  return (
    <aside 
      className={`fixed left-0 top-0 h-screen flex flex-col z-40 transition-all duration-300 ${
        collapsed ? "w-[60px]" : "w-[200px]"
      }`}
      style={{
        background: "linear-gradient(180deg, #7ec8e3 0%, #5eb3d9 20%, #4a9cc9 40%, #3d8ab8 60%, #2d6a9f 80%, #1e5078 100%)"
      }}
    >
      {/* Toggle Button */}
      <button
        onClick={onToggle}
        className="absolute -right-3 top-32 w-6 h-6 bg-white rounded-full shadow-lg flex items-center justify-center hover:bg-gray-100 transition-colors z-50 border border-gray-200"
      >
        <svg
          className={`w-3 h-3 text-gray-600 transition-transform duration-300 ${collapsed ? "rotate-180" : ""}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
      </button>

      {/* Profile Section */}
      <div className={`pt-8 pb-6 ${collapsed ? "px-2" : "px-5"}`}>
        <div className={`relative mx-auto ${collapsed ? "w-10 h-10" : "w-28 h-28"}`}>
          {/* Profile Image with Camera Badge */}
          <div className={`${collapsed ? "w-10 h-10" : "w-28 h-28"} rounded-full overflow-hidden border-[3px] border-white shadow-xl`}>
            {profileImage ? (
              <Image
                src={profileImage}
                alt={studentName}
                width={112}
                height={112}
                className="w-full h-full object-cover"
              />
            ) : (
              <div className="w-full h-full bg-gradient-to-br from-amber-600 to-amber-800 flex items-center justify-center">
                <svg className="w-14 h-14 text-white/80" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                </svg>
              </div>
            )}
          </div>
          {/* Camera Icon Overlay */}
          {!collapsed && (
            <div className="absolute bottom-0 right-0 w-8 h-8 bg-[#4a9cc9] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#3d8ab8] transition-colors border-[3px] border-white shadow-lg">
              <svg className="w-4 h-4 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 15.2c1.76 0 3.2-1.44 3.2-3.2S13.76 8.8 12 8.8 8.8 10.24 8.8 12s1.44 3.2 3.2 3.2zm9-9.6h-2.4l-1.8-2.4H7.2L5.4 5.6H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2v-12c0-1.1-.9-2-2-2z"/>
              </svg>
            </div>
          )}
        </div>
        
        {/* Name Section */}
        {!collapsed && (
          <div className="text-center mt-4">
            <p className="text-xs text-white font-normal tracking-wide">Hello!</p>
            <h3 className="font-bold text-base text-white uppercase tracking-wide leading-tight mt-1">{studentName}</h3>
            <p className="text-xs text-white/95 italic mt-1">Get ready to learn today!</p>
          </div>
        )}
      </div>

      {/* Main Navigation */}
      <nav className={`flex-1 overflow-y-auto ${collapsed ? "px-2" : "px-5"}`}>
        <div className="space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                activePage === item.key
                  ? "bg-white/95 shadow-sm"
                  : "bg-transparent hover:bg-white/10"
              } ${collapsed ? "justify-center px-2" : ""}`}
              title={collapsed ? item.label : undefined}
            >
              <span className={activePage === item.key ? "text-[#3d8ab8]" : "text-white"}>
                <NavIcon type={item.icon} />
              </span>
              {!collapsed && (
                <span className={`text-[13px] font-medium ${
                  activePage === item.key ? "text-[#3d8ab8]" : "text-white"
                }`}>
                  {item.label}
                </span>
              )}
            </Link>
          ))}
        </div>

        {/* Bottom Nav Items */}
        <div className="mt-8 space-y-1">
          {bottomNavItems.map((item) => (
            <Link
              key={item.key}
              href={item.href}
              className={`flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                activePage === item.key
                  ? "bg-white/95 shadow-sm"
                  : "bg-transparent hover:bg-white/10"
              } ${collapsed ? "justify-center px-2" : ""}`}
              title={collapsed ? item.label : undefined}
            >
              <span className={activePage === item.key ? "text-[#3d8ab8]" : "text-white"}>
                <NavIcon type={item.icon} />
              </span>
              {!collapsed && (
                <span className={`text-[13px] font-medium ${
                  activePage === item.key ? "text-[#3d8ab8]" : "text-white"
                }`}>
                  {item.label}
                </span>
              )}
            </Link>
          ))}
        </div>
      </nav>

      {/* E-Certificate Button */}
      <div className={`p-5 pb-6 ${collapsed ? "px-2" : ""}`}>
        <button 
          className={`w-full rounded-xl py-3 px-4 flex items-center gap-3 transition-all duration-200 shadow-lg hover:shadow-xl hover:scale-[1.02] ${
            collapsed ? "justify-center px-2" : ""
          }`}
          style={{
            background: "linear-gradient(135deg, #3d8ab8 0%, #2d6a9f 50%, #1e5078 100%)"
          }}
        >
          {/* Certificate Icon */}
          <div className="w-8 h-8 flex-shrink-0 flex items-center justify-center bg-white/10 rounded-full">
            <svg className="w-5 h-5 text-cyan-300" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4zm0 4.5c1.93 0 3.5 1.57 3.5 3.5s-1.57 3.5-3.5 3.5S8.5 10.93 8.5 9 10.07 5.5 12 5.5zm0 12c-2.33 0-4.31-1.46-5.11-3.5h10.22c-.8 2.04-2.78 3.5-5.11 3.5z"/>
            </svg>
          </div>
          {!collapsed && (
            <div className="text-left flex-1">
              <p className="text-[13px] font-bold text-white leading-tight">E-Certificate</p>
              <p className="text-[11px] text-white/90 italic mt-0.5">Download File</p>
            </div>
          )}
        </button>
      </div>
    </aside>
  );
}