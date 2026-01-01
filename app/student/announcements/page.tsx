"use client";

import React, { useState } from "react";
import Link from "next/link";

// Sample announcements data
const announcements = [
  {
    id: 1,
    title: "Announcement to Grade 5 Students",
    greeting: "Good day, Grade 5 learners!",
    content: `Please be reminded that we will have our Math Quiz on Friday, February 13, during our regular class time. Make sure to review addition and subtraction of fractions and bring your paper, pencil, and quiz notebook.
Come to school on time and be ready to do your best.
Good luck, everyone — I believe in you! ⭐`,
    sender: "Your Teacher",
    date: "February 10, 2026",
    isNew: true,
  },
  {
    id: 2,
    title: "Science Fair Announcement",
    greeting: "Hello, young scientists!",
    content: `We are excited to announce our upcoming Science Fair on March 15, 2026! Start thinking about your project ideas. More details will be shared next week.`,
    sender: "Science Department",
    date: "February 8, 2026",
    isNew: false,
  },
];

// Bell Icon Component with notification badge
function BellIcon({ notificationCount }: { notificationCount: number }) {
  return (
    <div className="relative">
      {/* Bell SVG */}
      <svg 
        className="w-24 h-24 md:w-32 md:h-32 drop-shadow-lg" 
        viewBox="0 0 100 100"
      >
        {/* Bell gradient */}
        <defs>
          <linearGradient id="bellGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFD700" />
            <stop offset="50%" stopColor="#FFC107" />
            <stop offset="100%" stopColor="#FF9800" />
          </linearGradient>
          <linearGradient id="bellShine" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FFEB3B" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#FFF59D" stopOpacity="0.4" />
            <stop offset="100%" stopColor="#FFD700" stopOpacity="0" />
          </linearGradient>
        </defs>
        
        {/* Bell body */}
        <path 
          d="M50 10 C50 10 52 8 50 6 C48 8 50 10 50 10 M35 20 C25 25 20 40 20 55 L20 65 C20 68 17 70 15 72 L85 72 C83 70 80 68 80 65 L80 55 C80 40 75 25 65 20 C62 18 58 15 50 15 C42 15 38 18 35 20 Z" 
          fill="url(#bellGradient)"
          stroke="#E6A800"
          strokeWidth="1"
        />
        
        {/* Bell shine */}
        <ellipse cx="35" cy="45" rx="8" ry="15" fill="url(#bellShine)" />
        
        {/* Bell bottom rim */}
        <ellipse cx="50" cy="72" rx="35" ry="5" fill="#E6A800" />
        
        {/* Bell clapper holder */}
        <rect x="47" y="72" width="6" height="8" rx="2" fill="#B8860B" />
        
        {/* Bell clapper */}
        <circle cx="50" cy="85" r="6" fill="#B8860B" />
        <circle cx="48" cy="83" r="2" fill="#DAA520" opacity="0.6" />
      </svg>
      
      {/* Notification Badge */}
      {notificationCount > 0 && (
        <div className="absolute -top-1 -right-1 md:top-0 md:right-0 w-8 h-8 md:w-10 md:h-10 bg-red-500 rounded-full flex items-center justify-center shadow-lg border-2 border-white animate-bounce">
          <span className="text-white font-bold text-sm md:text-base">{notificationCount}</span>
        </div>
      )}
    </div>
  );
}

// Announcement Card Component
function AnnouncementCard({ announcement }: { announcement: typeof announcements[0] }) {
  return (
    <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-lg border border-white/60 relative">
      {/* New badge */}
      {announcement.isNew && (
        <div className="absolute -top-2 -left-2 bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
          NEW
        </div>
      )}
      
      {/* Title */}
      <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="text-2xl">📢</span>
        {announcement.title}
      </h3>
      
      {/* Greeting */}
      <p className="text-gray-700 font-medium italic mb-3">
        {announcement.greeting}
      </p>
      
      {/* Content */}
      <div className="text-gray-600 leading-relaxed whitespace-pre-line mb-6">
        {announcement.content}
      </div>
      
      {/* Sender */}
      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <span className="text-sm text-gray-400">{announcement.date}</span>
        <span className="text-gray-700 font-medium">— {announcement.sender}</span>
      </div>
    </div>
  );
}

export default function AnnouncementsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const newAnnouncementsCount = announcements.filter(a => a.isNew).length;

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-200 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-200/20 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2"></div>

      {/* Header Container */}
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
                <span className="text-blue-600 font-medium">Announcements</span>
              </div>
              
              {/* Title */}
              <div className="flex items-center gap-3">
                <div className="w-8 md:w-10 h-8 md:h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-md">
                  <svg className="w-4 md:w-5 h-4 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z" />
                  </svg>
                </div>
                <h1 className="text-lg md:text-2xl font-bold text-gray-800">ANNOUNCEMENTS</h1>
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

              {/* Date Display - Hidden on mobile */}
              <div className="hidden lg:flex items-center gap-2 bg-white/90 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm border border-gray-100">
                <svg className="w-4 h-4 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
                <span className="text-sm text-gray-600 font-medium">{currentDate}</span>
              </div>
            </div>
          </div>

          {/* Mobile/Tablet: Expandable Search Bar - Below header row */}
          <div className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            isSearchExpanded ? "max-h-20 opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"
          }`}>
            <div className="flex items-center bg-white rounded-xl shadow-md border border-gray-100 px-4 py-3">
              <svg className="w-5 h-5 text-cyan-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
              </svg>
              <input
                type="text"
                placeholder="Search announcements..."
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
        <div className="max-w-[1400px] mx-auto">
          {/* Bell Icon Section */}
          <div className="flex justify-center mb-8">
            <BellIcon notificationCount={newAnnouncementsCount} />
          </div>

          {/* Announcements Grid - 2 columns on desktop */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {announcements.map((announcement) => (
              <AnnouncementCard key={announcement.id} announcement={announcement} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
