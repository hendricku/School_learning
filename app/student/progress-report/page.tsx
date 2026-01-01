"use client";

import React, { useState } from "react";
import Link from "next/link";

// Sample data for assignments and quizzes
const assignmentsData = [
  { subject: "GMRC", myScore: 68, totalScore: 80 },
  { subject: "MAPEH", myScore: 66, totalScore: 80 },
  { subject: "EPP", myScore: 70, totalScore: 80 },
  { subject: "AP", myScore: 65, totalScore: 80 },
  { subject: "Math", myScore: 63, totalScore: 80 },
  { subject: "Science", myScore: 74, totalScore: 80 },
  { subject: "English", myScore: 58, totalScore: 80 },
  { subject: "Filipino", myScore: 63, totalScore: 80 },
];

const quizzesData = [
  { subject: "GMRC", myScore: 90, totalScore: 100 },
  { subject: "MAPEH", myScore: 89, totalScore: 100 },
  { subject: "EPP", myScore: 91, totalScore: 100 },
  { subject: "AP", myScore: 88, totalScore: 100 },
  { subject: "Math", myScore: 78, totalScore: 100 },
  { subject: "Science", myScore: 80, totalScore: 100 },
  { subject: "English", myScore: 79, totalScore: 100 },
  { subject: "Filipino", myScore: 85, totalScore: 100 },
];

export default function ProgressReportPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-200 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-orange-200/20 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>

      {/* Header */}
      <header className="relative z-10 px-4 md:px-8 pt-4 pb-2">
        <div className="max-w-[1400px] mx-auto">
          {/* Top Row */}
          <div className="flex items-start justify-between gap-4 md:gap-8">
            {/* Left Side - Title Container */}
            <div className="flex-1 bg-gradient-to-r from-slate-100/95 via-blue-50/95 to-sky-100/80 backdrop-blur-md rounded-2xl px-4 md:px-8 py-4 md:py-5 shadow-lg border border-white/60">
              {/* Breadcrumb */}
              <div className="flex items-center gap-1 md:gap-2 text-xs md:text-sm text-gray-500 mb-1 flex-wrap">
                <Link href="/student" className="hover:text-blue-600 transition-colors">
                  Dashboard
                </Link>
                <span className="text-gray-400">»</span>
                <span className="text-blue-600 font-medium">Progress Report</span>
              </div>
              
              {/* Title */}
              <div className="flex items-center gap-3">
                <div className="w-8 md:w-10 h-8 md:h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-md">
                  <svg className="w-4 md:w-5 h-4 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                </div>
                <h1 className="text-lg md:text-2xl font-bold text-gray-800">PROGRESS REPORT</h1>
              </div>
            </div>

            {/* Right Side - Search and Date */}
            <div className="flex flex-col items-end gap-3">
              {/* Desktop: Inline Expandable Search */}
              <div className="hidden lg:flex items-center gap-3">
                <div className="relative">
                  <div 
                    className={`flex items-center bg-white rounded-full shadow-md border border-gray-100 transition-all duration-300 ease-in-out ${
                      isSearchExpanded ? "px-4 py-2.5" : "p-3"
                    }`}
                  >
                    <button 
                      onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                      className="flex items-center justify-center"
                    >
                      <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                      </svg>
                    </button>
                    <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                      isSearchExpanded ? "w-48 ml-2 opacity-100" : "w-0 opacity-0"
                    }`}>
                      <input
                        type="text"
                        placeholder="Search Here"
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="bg-transparent outline-none text-gray-700 placeholder-gray-400 w-full"
                        onBlur={() => {
                          if (!searchQuery) setIsSearchExpanded(false);
                        }}
                        autoFocus={isSearchExpanded}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Mobile/Tablet: Search Icon Button */}
              <button 
                onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                className="lg:hidden w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-300"
              >
                <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </button>

              {/* Date Display */}
              <div className="hidden lg:flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm border border-gray-100">
                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm text-gray-600 font-medium">{currentDate}</span>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet: Expandable Search Bar */}
          <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isSearchExpanded ? "max-h-20 opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"
          }`}>
            <div className="flex items-center bg-white rounded-xl shadow-md border border-gray-100 px-4 py-3">
              <svg className="w-5 h-5 text-cyan-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400 ml-3"
                autoFocus={isSearchExpanded}
              />
              <button 
                onClick={() => {
                  setSearchQuery("");
                  setIsSearchExpanded(false);
                }}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 px-4 md:px-8 py-6">
        <div className="max-w-[1400px] mx-auto space-y-8">
          
          {/* Assignments Section */}
          <section>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-gradient-to-b from-blue-500 to-indigo-600 rounded-full"></span>
              ASSIGNMENTS
            </h2>
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 md:p-6 shadow-lg border border-white/60">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chart */}
                <div className="lg:col-span-2">
                  <div className="space-y-3">
                    {assignmentsData.map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-16 md:w-20 text-xs md:text-sm font-medium text-gray-600 text-right flex-shrink-0">
                          {item.subject}
                        </div>
                        <div className="flex-1 space-y-1">
                          {/* My Score Bar */}
                          <div className="h-3 md:h-4 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-500 ease-out"
                              style={{ width: `${(item.myScore / item.totalScore) * 100}%` }}
                            ></div>
                          </div>
                          {/* Total Score Bar */}
                          <div className="h-3 md:h-4 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full"
                              style={{ width: '100%' }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Legend */}
                  <div className="flex items-center gap-6 mt-4 text-xs md:text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-3 bg-gradient-to-r from-blue-400 to-blue-600 rounded"></div>
                      <span className="text-gray-600">My Score</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-3 bg-gradient-to-r from-orange-400 to-orange-500 rounded"></div>
                      <span className="text-gray-600">Total Score</span>
                    </div>
                  </div>
                </div>

                {/* Score Table */}
                <div className="lg:col-span-1">
                  <div className="bg-gradient-to-br from-slate-50 to-blue-50 rounded-xl p-4 border border-gray-100">
                    <div className="space-y-2">
                      {assignmentsData.map((item, index) => (
                        <div 
                          key={index} 
                          className="flex items-center justify-between py-2 px-3 bg-white rounded-lg shadow-sm border border-gray-50 hover:shadow-md transition-shadow"
                        >
                          <span className="font-semibold text-gray-700 text-sm">{item.subject}</span>
                          <span className="text-sm font-bold text-blue-600">{item.myScore}/{item.totalScore}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Quizzes Section */}
          <section>
            <h2 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
              <span className="w-1.5 h-6 bg-gradient-to-b from-orange-400 to-orange-600 rounded-full"></span>
              QUIZZES
            </h2>
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 md:p-6 shadow-lg border border-white/60">
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                {/* Chart */}
                <div className="lg:col-span-2">
                  <div className="space-y-3">
                    {quizzesData.map((item, index) => (
                      <div key={index} className="flex items-center gap-3">
                        <div className="w-16 md:w-20 text-xs md:text-sm font-medium text-gray-600 text-right flex-shrink-0">
                          {item.subject}
                        </div>
                        <div className="flex-1 space-y-1">
                          {/* My Score Bar */}
                          <div className="h-3 md:h-4 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-blue-400 to-blue-600 rounded-full transition-all duration-500 ease-out"
                              style={{ width: `${(item.myScore / item.totalScore) * 100}%` }}
                            ></div>
                          </div>
                          {/* Total Score Bar */}
                          <div className="h-3 md:h-4 bg-gray-100 rounded-full overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-orange-400 to-orange-500 rounded-full"
                              style={{ width: '100%' }}
                            ></div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                  {/* Legend */}
                  <div className="flex items-center gap-6 mt-4 text-xs md:text-sm">
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-3 bg-gradient-to-r from-blue-400 to-blue-600 rounded"></div>
                      <span className="text-gray-600">My Score</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-4 h-3 bg-gradient-to-r from-orange-400 to-orange-500 rounded"></div>
                      <span className="text-gray-600">Total Score</span>
                    </div>
                  </div>
                </div>

                {/* Score Table */}
                <div className="lg:col-span-1">
                  <div className="bg-gradient-to-br from-slate-50 to-orange-50 rounded-xl p-4 border border-gray-100">
                    <div className="space-y-2">
                      {quizzesData.map((item, index) => (
                        <div 
                          key={index} 
                          className="flex items-center justify-between py-2 px-3 bg-white rounded-lg shadow-sm border border-gray-50 hover:shadow-md transition-shadow"
                        >
                          <span className="font-semibold text-gray-700 text-sm">{item.subject}</span>
                          <span className="text-sm font-bold text-orange-600">{item.myScore}/{item.totalScore}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Motivational Footer */}
          <div className="text-center py-6">
            <div className="inline-flex items-center gap-2 bg-gradient-to-r from-amber-100 via-orange-100 to-amber-100 px-6 py-3 rounded-full shadow-md border border-amber-200/50">
              <span className="text-amber-500">⭐</span>
              <span className="text-sm md:text-base font-semibold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                SMALL STEPS TODAY, BIG GROWTH TOMORROW.
              </span>
              <span className="text-amber-500">⭐</span>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
