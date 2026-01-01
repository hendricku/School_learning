"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";

// Subject data mapping
const subjectsMap: Record<string, { name: string; color: string }> = {
  "1": { name: "Filipino", color: "from-orange-100 to-red-100" },
  "2": { name: "EPP", color: "from-yellow-100 to-orange-100" },
  "3": { name: "Mathematics", color: "from-blue-100 to-cyan-100" },
  "4": { name: "Araling Panlipunan", color: "from-green-100 to-emerald-100" },
  "5": { name: "English", color: "from-red-100 to-pink-100" },
  "6": { name: "Science", color: "from-green-100 to-teal-100" },
  "7": { name: "GMRC", color: "from-purple-100 to-pink-100" },
  "8": { name: "MAPEH", color: "from-pink-100 to-rose-100" },
};

const quarters = [
  { id: 1, name: "First Quarter" },
  { id: 2, name: "Second Quarter" },
  { id: 3, name: "Third Quarter" },
  { id: 4, name: "Fourth Quarter" },
];

// Folder Icon Component - Big and Cute!
function FolderIcon() {
  return (
    <svg className="w-24 h-24" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Shadow */}
      <ellipse cx="50" cy="88" rx="35" ry="6" fill="#00000010" />
      
      {/* Back folder tab */}
      <path
        d="M12 28C12 23.5817 15.5817 20 20 20H38L46 30H80C84.4183 30 88 33.5817 88 38V75C88 79.4183 84.4183 83 80 83H20C15.5817 83 12 79.4183 12 75V28Z"
        fill="url(#folder-back)"
      />
      
      {/* Front folder face */}
      <path
        d="M12 40C12 35.5817 15.5817 32 20 32H80C84.4183 32 88 35.5817 88 40V75C88 79.4183 84.4183 83 80 83H20C15.5817 83 12 79.4183 12 75V40Z"
        fill="url(#folder-front)"
      />
      
      {/* Folder tab highlight */}
      <path
        d="M20 20H38L46 30H20C15.5817 30 12 26.4183 12 22V28C12 23.5817 15.5817 20 20 20Z"
        fill="#E8A756"
      />
      
      {/* Top edge highlight */}
      <path
        d="M14 36C14 34.3431 15.3431 33 17 33H83C84.6569 33 86 34.3431 86 36V38H14V36Z"
        fill="#FFBB5C"
        opacity="0.6"
      />
      
      {/* Colorful papers/documents inside */}
      <rect x="22" y="42" width="14" height="18" rx="2" fill="#FF6B9D" opacity="0.9" />
      <rect x="28" y="38" width="14" height="22" rx="2" fill="#A78BFA" opacity="0.9" />
      <rect x="36" y="40" width="14" height="20" rx="2" fill="#60A5FA" opacity="0.9" />
      
      {/* Paper lines on blue paper */}
      <line x1="40" y1="48" x2="46" y2="48" stroke="white" strokeWidth="1.5" opacity="0.6" />
      <line x1="40" y1="52" x2="46" y2="52" stroke="white" strokeWidth="1.5" opacity="0.6" />
      <line x1="40" y1="56" x2="44" y2="56" stroke="white" strokeWidth="1.5" opacity="0.6" />
      
      <defs>
        <linearGradient id="folder-back" x1="12" y1="20" x2="88" y2="83" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFD093" />
          <stop offset="1" stopColor="#F5A623" />
        </linearGradient>
        <linearGradient id="folder-front" x1="12" y1="32" x2="88" y2="83" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FFCC80" />
          <stop offset="1" stopColor="#FFB347" />
        </linearGradient>
      </defs>
    </svg>
  );
}

// Quarter Card Component
function QuarterCard({ quarter, subjectId }: { quarter: typeof quarters[0]; subjectId: string }) {
  return (
    <Link href={`/student/lessons/${subjectId}/quarter/${quarter.id}`} className="block">
      <div className="flex items-center gap-3 group cursor-pointer">
        {/* Folder Icon */}
        <div className="transform group-hover:scale-105 group-hover:-rotate-2 transition-all duration-300 drop-shadow-xl flex-shrink-0">
          <FolderIcon />
        </div>
        
        {/* Quarter Name Container */}
        <div className="flex-1 bg-white/90 backdrop-blur-sm rounded-full px-8 py-4 shadow-xl border border-white/70 group-hover:shadow-2xl group-hover:bg-white group-hover:scale-[1.02] transition-all duration-300">
          <h3 className="text-xl font-bold text-gray-700 group-hover:text-blue-600 transition-colors">
            {quarter.name}
          </h3>
        </div>
      </div>
    </Link>
  );
}

export default function SubjectPage() {
  const params = useParams();
  const subjectId = params.id as string;
  const subject = subjectsMap[subjectId] || { name: "Subject", color: "from-blue-100 to-cyan-100" };
  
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
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-200/20 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2"></div>

      {/* Header Container */}
      <header className="relative z-10 px-4 md:px-8 pt-4 pb-2">
        <div className="max-w-[1400px] mx-auto">
          {/* Top Row - Subject on left, Search/Menu/Date on right */}
          <div className="flex items-start justify-between gap-4 md:gap-8">
            {/* Left Side - Title Container with gradient background */}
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
                <span className="text-blue-600 font-medium">{subject.name}</span>
              </div>
              
              {/* Subject Title */}
              <div className="flex items-center gap-3">
                <div className="w-8 md:w-10 h-8 md:h-10 bg-blue-500 rounded-xl flex items-center justify-center shadow-md">
                  <svg className="w-4 md:w-5 h-4 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h1 className="text-lg md:text-2xl font-bold text-gray-800 uppercase">{subject.name}</h1>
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

      {/* Main Content - Quarters */}
      <main className="relative z-10 px-4 md:px-8 py-6">
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
            {quarters.map((quarter) => (
              <QuarterCard key={quarter.id} quarter={quarter} subjectId={subjectId} />
            ))}
          </div>
        </div>
      </main>
    </div>
  );
}
