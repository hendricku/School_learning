"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

// Subject data mapping
const subjectsMap: Record<string, { name: string }> = {
  "1": { name: "Filipino" },
  "2": { name: "EPP" },
  "3": { name: "Mathematics" },
  "4": { name: "Araling Panlipunan" },
  "5": { name: "English" },
  "6": { name: "Science" },
  "7": { name: "GMRC" },
  "8": { name: "MAPEH" },
};

const quarterNames: Record<string, string> = {
  "1": "First Quarter",
  "2": "Second Quarter",
  "3": "Third Quarter",
  "4": "Fourth Quarter",
};

const weeks = [
  { id: 1, name: "Week 1" },
  { id: 2, name: "Week 2" },
  { id: 3, name: "Week 3" },
  { id: 4, name: "Week 4" },
  { id: 5, name: "Week 5" },
  { id: 6, name: "Week 6" },
  { id: 7, name: "Week 7" },
  { id: 8, name: "Week 8" },
];

// Folder Icon Component
function FolderIcon() {
  return (
    <svg className="w-28 h-28" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shadow */}
      <ellipse cx="50" cy="88" rx="30" ry="5" fill="#00000010" />
      
      {/* Back folder tab */}
      <path
        d="M15 30C15 26.134 18.134 23 22 23H38L45 32H78C81.866 32 85 35.134 85 39V72C85 75.866 81.866 79 78 79H22C18.134 79 15 75.866 15 72V30Z"
        fill="url(#week-folder-back)"
      />
      
      {/* Front folder face */}
      <path
        d="M15 42C15 38.134 18.134 35 22 35H78C81.866 35 85 38.134 85 42V72C85 75.866 81.866 79 78 79H22C18.134 79 15 75.866 15 72V42Z"
        fill="url(#week-folder-front)"
      />
      
      {/* Folder tab highlight */}
      <path
        d="M22 23H38L45 32H22C18.134 32 15 28.866 15 25V30C15 26.134 18.134 23 22 23Z"
        fill="#E8A756"
      />
      
      {/* Top edge highlight */}
      <path
        d="M17 39C17 37.3431 18.3431 36 20 36H80C81.6569 36 83 37.3431 83 39V41H17V39Z"
        fill="#FFBB5C"
        opacity="0.5"
      />
      
      {/* Colorful papers inside */}
      <rect x="24" y="44" width="12" height="16" rx="2" fill="#FF6B9D" opacity="0.85" />
      <rect x="30" y="41" width="12" height="19" rx="2" fill="#A78BFA" opacity="0.85" />
      <rect x="37" y="43" width="12" height="17" rx="2" fill="#60A5FA" opacity="0.85" />
      
      <defs>
        <linearGradient id="week-folder-back" x1="15" y1="23" x2="85" y2="79" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFD093" />
          <stop offset="1" stopColor="#F5A623" />
        </linearGradient>
        <linearGradient id="week-folder-front" x1="15" y1="35" x2="85" y2="79" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFCC80" />
          <stop offset="1" stopColor="#FFB347" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// Week Card Component
function WeekCard({ week, subjectId, quarterId }: { week: typeof weeks[0]; subjectId: string; quarterId: string }) {
  return (
    <Link href={`/student/lessons/${subjectId}/quarter/${quarterId}/week/${week.id}`} className="block">
      <div className="flex items-center gap-2 group cursor-pointer">
        {/* Folder Icon */}
        <div className="transform group-hover:scale-105 group-hover:-rotate-2 transition-all duration-300 drop-shadow-xl flex-shrink-0">
          <FolderIcon />
        </div>
        
        {/* Week Name Container */}
        <div className="flex-1 bg-white/90 backdrop-blur-sm rounded-full px-10 py-4 shadow-xl border border-white/70 group-hover:shadow-2xl group-hover:bg-white group-hover:scale-[1.02] transition-all duration-300">
          <h3 className="text-xl font-bold text-gray-700 group-hover:text-blue-600 transition-colors text-center">
            {week.name}
          </h3>
        </div>
      </div>
    </Link>
  );
}

export default function QuarterPage() {
  const params = useParams();
  const subjectId = params.id as string;
  const quarterId = params.quarterId as string;
  const subject = subjectsMap[subjectId] || { name: "Subject" };
  const quarterName = quarterNames[quarterId] || "Quarter";
  
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  // Split weeks into two columns
  const leftWeeks = weeks.filter((_, index) => index < 4);
  const rightWeeks = weeks.filter((_, index) => index >= 4);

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
                <Link href="/student/lessons" className="hover:text-blue-600 transition-colors">
                  Lessons
                </Link>
                <span className="text-gray-400">»</span>
                <Link href={`/student/lessons/${subjectId}`} className="hover:text-blue-600 transition-colors">
                  {subject.name}
                </Link>
                <span className="text-gray-400">»</span>
                <span className="text-blue-600 font-medium">{quarterName}</span>
              </div>
              
              {/* Quarter Title */}
              <div className="flex items-center gap-3">
                <div className="w-8 md:w-10 h-8 md:h-10 bg-blue-500 rounded-xl flex items-center justify-center shadow-md">
                  <svg className="w-4 md:w-5 h-4 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 7v10a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-6l-2-2H5a2 2 0 00-2 2z" />
                  </svg>
                </div>
                <h1 className="text-lg md:text-2xl font-bold text-gray-800 uppercase">{quarterName}</h1>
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
                placeholder="Search pages, services, categories..."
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

      {/* Main Content - Weeks */}
      <main className="relative z-10 px-4 md:px-8 py-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
            {/* Left Column - Weeks 1-4 */}
            <div className="flex flex-col gap-3">
              {leftWeeks.map((week) => (
                <WeekCard key={week.id} week={week} subjectId={subjectId} quarterId={quarterId} />
              ))}
            </div>
            
            {/* Right Column - Weeks 5-8 */}
            <div className="flex flex-col gap-3">
              {rightWeeks.map((week) => (
                <WeekCard key={week.id} week={week} subjectId={subjectId} quarterId={quarterId} />
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
