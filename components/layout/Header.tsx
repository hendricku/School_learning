"use client";

import React, { useState } from "react";
import Link from "next/link";

interface HeaderProps {
  userName?: string;
  userRole?: string;
  userAvatar?: string;
  onCreateClass?: () => void;
  onJoinClass?: () => void;
}

export default function Header({
  userName = "John Doe",
  userRole = "Student",
  onCreateClass,
  onJoinClass,
}: HeaderProps) {
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [plusMenuOpen, setPlusMenuOpen] = useState(false);
  const [appsMenuOpen, setAppsMenuOpen] = useState(false);

  return (
    <header className="h-16 bg-white border-b border-[#dadce0] flex items-center justify-between px-4 fixed top-0 left-0 right-0 z-40">
      {/* Left Section - Logo & Menu */}
      <div className="flex items-center gap-2">
        {/* Hamburger Menu */}
        <button className="p-3 rounded-full hover:bg-[#f1f3f4] text-[#5f6368]">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <svg className="w-8 h-8 text-[#1a73e8]" viewBox="0 0 48 48" fill="currentColor">
            <path d="M24 4L4 14l20 10 20-10L24 4z" />
            <path d="M4 24v10l20 10 20-10V24L24 34 4 24z" opacity="0.6" />
          </svg>
          <span className="text-[22px] text-[#5f6368] font-normal hidden sm:block">
            Classroom
          </span>
        </Link>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-1">
        {/* Plus Button */}
        <div className="relative">
          <button
            onClick={() => setPlusMenuOpen(!plusMenuOpen)}
            className="p-3 rounded-full hover:bg-[#f1f3f4] text-[#5f6368]"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </button>

          {plusMenuOpen && (
            <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-[#dadce0] py-2 z-50">
              {userRole === "Teacher" && (
                <button
                  onClick={() => {
                    setPlusMenuOpen(false);
                    onCreateClass?.();
                  }}
                  className="w-full px-4 py-2 text-left text-sm text-[#3c4043] hover:bg-[#f1f3f4] flex items-center gap-3"
                >
                  <svg className="w-5 h-5 text-[#5f6368]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                  </svg>
                  Create class
                </button>
              )}
              <button
                onClick={() => {
                  setPlusMenuOpen(false);
                  onJoinClass?.();
                }}
                className="w-full px-4 py-2 text-left text-sm text-[#3c4043] hover:bg-[#f1f3f4] flex items-center gap-3"
              >
                <svg className="w-5 h-5 text-[#5f6368]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
                Join class
              </button>
            </div>
          )}
        </div>

        {/* Google Apps */}
        <div className="relative">
          <button
            onClick={() => setAppsMenuOpen(!appsMenuOpen)}
            className="p-3 rounded-full hover:bg-[#f1f3f4] text-[#5f6368]"
          >
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="currentColor">
              <path d="M6 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM6 14c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zM6 20c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm6 0c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2z" />
            </svg>
          </button>

          {appsMenuOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-white rounded-lg shadow-lg border border-[#dadce0] p-4 z-50">
              <div className="grid grid-cols-3 gap-4">
                {[
                  { name: "Calendar", color: "#4285f4" },
                  { name: "Drive", color: "#0f9d58" },
                  { name: "Docs", color: "#4285f4" },
                  { name: "Sheets", color: "#0f9d58" },
                  { name: "Slides", color: "#f4b400" },
                  { name: "Forms", color: "#7b1fa2" },
                ].map((app) => (
                  <button
                    key={app.name}
                    className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-[#f1f3f4]"
                  >
                    <div
                      className="w-10 h-10 rounded-full flex items-center justify-center text-white text-xs font-medium"
                      style={{ backgroundColor: app.color }}
                    >
                      {app.name[0]}
                    </div>
                    <span className="text-xs text-[#5f6368]">{app.name}</span>
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Menu */}
        <div className="relative ml-2">
          <button
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="w-9 h-9 rounded-full bg-[#1a73e8] flex items-center justify-center text-white font-medium text-sm hover:shadow-md transition-shadow"
          >
            {userName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
          </button>

          {dropdownOpen && (
            <div className="absolute right-0 mt-2 w-80 bg-white rounded-2xl shadow-lg border border-[#dadce0] overflow-hidden z-50">
              <div className="p-4 text-center border-b border-[#dadce0]">
                <div className="w-16 h-16 mx-auto rounded-full bg-[#1a73e8] flex items-center justify-center text-white font-medium text-2xl mb-3">
                  {userName.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                </div>
                <p className="font-medium text-[#202124]">{userName}</p>
                <p className="text-sm text-[#5f6368]">{userRole}</p>
              </div>
              <div className="p-2">
                <Link
                  href="#"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#3c4043] hover:bg-[#f1f3f4]"
                >
                  <svg className="w-5 h-5 text-[#5f6368]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                  Manage your Google Account
                </Link>
                <Link
                  href="/"
                  className="flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-[#3c4043] hover:bg-[#f1f3f4]"
                >
                  <svg className="w-5 h-5 text-[#5f6368]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Sign out
                </Link>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
