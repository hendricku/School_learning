"use client";

import React, { useState } from "react";

// Sample data for continue learning courses
const continueLearning = [
  {
    id: 1,
    title: "Mathematics",
    subtitle: "GEMDAS",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    progress: 65,
    bgImage: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=300&fit=crop",
    icon: "📐",
  },
  {
    id: 2,
    title: "Araling Panlipunan",
    subtitle: "Kalokalang Galyon",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    progress: 90,
    bgImage: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?w=400&h=300&fit=crop",
    icon: "🌏",
  },
  {
    id: 3,
    title: "Science",
    subtitle: "Plant Cell",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit...",
    progress: 70,
    bgImage: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=400&h=300&fit=crop",
    icon: "🔬",
  },
];

// Leading achievers data
const leadingAchievers = [
  { rank: 1, name: "PRINCESS MENDOZA", points: 98 },
  { rank: 2, name: "PHOEBE DERASMO", points: 95 },
  { rank: 3, name: "RANDYLL PARADO", points: 90 },
  { rank: 4, name: "DYSHIE GAPAC", points: 89 },
  { rank: 5, name: "AYESHA QUITLONG", points: 86 },
];

// Medal Badge Component
const MedalBadge = ({ rank }: { rank: number }) => {
  const colors: Record<number, string> = {
    1: "#FFD700",
    2: "#C0C0C0", 
    3: "#CD7F32",
    4: "#4A90E2",
    5: "#9B59B6",
  };

  return (
    <div className="relative w-12 h-16 flex flex-col items-center">
      {/* Medal Circle */}
      <div 
        className="w-10 h-10 rounded-full flex items-center justify-center shadow-lg"
        style={{ 
          background: `linear-gradient(135deg, ${colors[rank] || colors[5]}, ${colors[rank] || colors[5]}dd)`,
          border: '2px solid rgba(255,255,255,0.5)'
        }}
      >
        <span className="text-white font-black text-lg">{rank}</span>
      </div>
      {/* Ribbon */}
      <div className="flex gap-1 mt-1">
        <div 
          className="w-2 h-6"
          style={{ 
            background: `linear-gradient(180deg, ${colors[rank] || colors[5]}, ${colors[rank] || colors[5]}aa)`,
            clipPath: 'polygon(0 0, 100% 0, 100% 85%, 50% 70%, 0 85%)'
          }}
        />
        <div 
          className="w-2 h-6"
          style={{ 
            background: `linear-gradient(180deg, ${colors[rank] || colors[5]}, ${colors[rank] || colors[5]}aa)`,
            clipPath: 'polygon(0 0, 100% 0, 100% 85%, 50% 70%, 0 85%)'
          }}
        />
      </div>
    </div>
  );
};

// Progress Donut Component
const ProgressDonut = ({ completed }: { completed: number }) => {
  const inProgress = 100 - completed;
  
  return (
    <div className="relative w-32 h-32 mx-auto">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 120 120">
        {/* Outer ring - In progress (light purple) */}
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="#a78bfa"
          strokeWidth="16"
        />
        {/* Inner ring - Completed (dark purple) */}
        <circle
          cx="60"
          cy="60"
          r="50"
          fill="none"
          stroke="#6d28d9"
          strokeWidth="16"
          strokeDasharray={`${completed * 3.14} ${(100 - completed) * 3.14}`}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex items-center justify-center">
        <span className="text-3xl font-black text-white">{completed}%</span>
      </div>
    </div>
  );
};

export default function StudentDashboard() {
  const [sortBy, setSortBy] = useState("Latest");
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  const studentName = "Randyll";

  return (
    <div 
      className="min-h-screen p-3 sm:p-4 lg:p-6"
      style={{
        background: 'linear-gradient(135deg, #e0f2fe 0%, #ddd6fe 50%, #fce7f3 100%)'
      }}
    >
      <div className="flex flex-col lg:flex-row gap-4 lg:gap-6">
        {/* Main Content Area */}
        <div className="flex-1 min-w-0">
          {/* Top Header */}
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-4 lg:mb-6 gap-2">
            {/* Welcome Section */}
            <div>
              <h1 className="text-xl sm:text-2xl lg:text-3xl font-black text-gray-900 flex items-center gap-2" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                Welcome Back {studentName}! 👋
              </h1>
              <p className="text-[10px] sm:text-xs text-gray-600 uppercase tracking-wider mt-1 max-w-2xl">
                I'm glad you're here. This is your space to learn, grow and keep moving forward.
              </p>
            </div>
          </div>

          {/* Continue Learning Section */}
          <div className="mb-4 lg:mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-3 lg:mb-4 gap-2">
              <div>
                <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-gray-900" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                  Continue Learning
                </h2>
                <p className="text-[10px] sm:text-xs text-gray-600">Pick up where you left off in your current classes</p>
              </div>
              <div className="flex items-center gap-2 sm:gap-3">
                <div className="flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                  <span className="text-gray-600 hidden sm:inline">Sort by</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="bg-white/60 backdrop-blur-sm px-2 sm:px-3 py-1 sm:py-1.5 rounded-lg font-semibold text-gray-800 border border-gray-200 focus:outline-none cursor-pointer shadow-sm text-xs sm:text-sm"
                  >
                    <option value="Latest">Latest</option>
                    <option value="Progress">Progress</option>
                    <option value="Name">Name</option>
                  </select>
                </div>
                <button className="px-3 sm:px-4 py-1.5 sm:py-2 bg-blue-400 text-white font-bold rounded-full shadow-lg hover:bg-blue-500 transition-all flex items-center gap-1 sm:gap-2 text-xs sm:text-sm">
                  See All
                  <svg className="w-3 h-3 sm:w-4 sm:h-4" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                  </svg>
                </button>
              </div>
            </div>

            {/* Course Cards Grid - Responsive */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4 lg:gap-6">
              {continueLearning.map((course) => (
                <div
                  key={course.id}
                  className="bg-white rounded-2xl lg:rounded-3xl overflow-hidden shadow-lg lg:shadow-xl hover:shadow-2xl transition-all duration-300 cursor-pointer hover:-translate-y-1 lg:hover:-translate-y-2"
                >
                  {/* Course Header Image */}
                  <div className="h-28 sm:h-32 lg:h-40 relative overflow-hidden bg-gradient-to-br from-blue-400 via-purple-400 to-pink-400">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="text-5xl sm:text-6xl lg:text-7xl opacity-90">{course.icon}</span>
                    </div>
                    <div className="absolute top-2 right-2 sm:top-3 sm:right-3 bg-white/90 backdrop-blur-sm rounded-full p-1.5 sm:p-2 shadow-lg">
                      <svg className="w-4 h-4 sm:w-5 sm:h-5 text-blue-500" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z"/>
                      </svg>
                    </div>
                  </div>
                  
                  {/* Course Info */}
                  <div className="p-3 sm:p-4">
                    <h3 className="font-black text-gray-900 text-sm sm:text-base" style={{ fontFamily: 'Arial, sans-serif' }}>
                      {course.title}
                    </h3>
                    <p className="text-[10px] sm:text-xs text-gray-600 flex items-center gap-1 mt-0.5">
                      <svg className="w-2 h-2 sm:w-2.5 sm:h-2.5" fill="currentColor" viewBox="0 0 24 24">
                        <circle cx="12" cy="12" r="3"/>
                      </svg>
                      {course.subtitle}
                    </p>
                    <p className="text-[9px] sm:text-[10px] text-gray-400 mt-1.5 sm:mt-2 line-clamp-2 leading-relaxed">{course.description}</p>
                    
                    {/* Progress Bar - Pill Badge Style */}
                    <div className="mt-2 sm:mt-3">
                      <div className="relative h-5 sm:h-6 bg-gray-200 rounded-full overflow-hidden shadow-inner">
                        {/* Progress fill */}
                        <div
                          className="absolute inset-y-0 left-0 rounded-full transition-all duration-500"
                          style={{ 
                            width: `${course.progress}%`,
                            background: course.progress >= 90 
                              ? 'linear-gradient(90deg, #10b981 0%, #059669 100%)'
                              : course.progress >= 70 
                              ? 'linear-gradient(90deg, #3b82f6 0%, #2563eb 100%)'
                              : 'linear-gradient(90deg, #06b6d4 0%, #0891b2 100%)'
                          }}
                        />
                        {/* Percentage badge */}
                        <div className="relative h-full flex items-center px-2 sm:px-3">
                          <span className="text-[10px] sm:text-xs font-bold text-white relative z-10">
                            {course.progress}% Completed
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Leading Achievers Section */}
          <div className="bg-white/80 backdrop-blur-sm rounded-2xl lg:rounded-3xl p-4 sm:p-5 lg:p-6 shadow-lg lg:shadow-xl">
            <h2 className="text-lg sm:text-xl lg:text-2xl font-black text-gray-900 mb-3 sm:mb-4 lg:mb-5 flex items-center gap-2" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
              <span className="text-xl sm:text-2xl">#</span>
              Leading Achievers
            </h2>

            {/* Table Header */}
            <div className="grid grid-cols-12 gap-2 sm:gap-4 mb-2 sm:mb-3 px-2 sm:px-4">
              <span className="col-span-2 text-[10px] sm:text-xs font-black text-gray-700 uppercase">Rank</span>
              <span className="col-span-7 text-[10px] sm:text-xs font-black text-gray-700 uppercase">Name</span>
              <span className="col-span-3 text-[10px] sm:text-xs font-black text-gray-700 uppercase text-right">Points</span>
            </div>

            {/* Achievers List */}
            <div className="space-y-1.5 sm:space-y-2">
              {leadingAchievers.map((achiever) => (
                <div
                  key={achiever.rank}
                  className="grid grid-cols-12 gap-2 sm:gap-4 items-center px-2 sm:px-4 py-2 sm:py-3 rounded-xl sm:rounded-2xl bg-gradient-to-r from-gray-50 to-transparent hover:from-gray-100 transition-all"
                >
                  <div className="col-span-2 flex justify-start">
                    <div className="scale-75 sm:scale-100 origin-left">
                      <MedalBadge rank={achiever.rank} />
                    </div>
                  </div>
                  <span className="col-span-7 font-black text-gray-900 text-xs sm:text-sm lg:text-base tracking-wide truncate" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                    {achiever.name}
                  </span>
                  <span className="col-span-3 text-right font-black text-gray-900 text-sm sm:text-base lg:text-lg">
                    {achiever.points} pts.
                  </span>
                </div>
              ))}
            </div>

            {/* Motivational Quote */}
            <div className="mt-4 sm:mt-6 text-center border-t-2 border-gray-200 pt-3 sm:pt-4">
              <p className="text-gray-700 font-bold text-xs sm:text-sm" style={{ fontFamily: 'Comic Sans MS, cursive' }}>
                One step at a time. You'll get there.
              </p>
            </div>
          </div>
        </div>

        {/* Right Sidebar Widgets - Shows below on mobile/tablet, side on desktop */}
        <div className="w-full lg:w-64 flex-shrink-0 space-y-3 sm:space-y-4 lg:space-y-5 mt-4 lg:mt-0">
          {/* Grid layout for mobile/tablet widgets */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3 sm:gap-4 lg:gap-5">
            
            {/* Search - Desktop inline, Mobile expands below; removed burger menu */}
            <div className="hidden lg:flex items-center justify-end gap-3 mb-2 col-span-full">
              <div className="relative">
                <div
                  className={`flex items-center bg-white rounded-full shadow-md border border-gray-100 transition-all duration-300 ease-in-out ${
                    isSearchExpanded ? "px-4 py-2.5" : "p-3"
                  }`}>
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
                      onBlur={() => { if (!searchQuery) setIsSearchExpanded(false); }}
                      autoFocus={isSearchExpanded}
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Mobile/Tablet: Search Icon Button - below header expands full width */}
            <div className="lg:hidden col-span-full">
              <div className="flex justify-end mb-2">
                <button
                  onClick={() => setIsSearchExpanded(!isSearchExpanded)}
                  className="w-10 h-10 bg-white rounded-xl flex items-center justify-center shadow-md hover:shadow-lg transition-all duration-300"
                >
                  <svg className="w-5 h-5 text-cyan-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                </button>
              </div>
              <div className={`overflow-hidden transition-all duration-300 ease-in-out ${
                isSearchExpanded ? "max-h-20 opacity-100 mt-3" : "max-h-0 opacity-0 mt-0"
              }`}>
                <div className="flex items-center bg-white rounded-xl shadow-md border border-gray-100 px-4 py-3">
                  <svg className="w-5 h-5 text-cyan-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                  </svg>
                  <input
                    type="text"
                    placeholder="Search here..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="flex-1 bg-transparent outline-none text-gray-700 placeholder-gray-400 ml-3"
                    autoFocus={isSearchExpanded}
                  />
                  <button
                    onClick={() => { setSearchQuery(""); setIsSearchExpanded(false); }}
                    className="text-gray-400 hover:text-gray-600 transition-colors"
                  >
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>

            {/* Calendar Widget */}
            <div className="bg-white/90 backdrop-blur-sm rounded-2xl lg:rounded-3xl p-3 sm:p-4 lg:p-5 shadow-lg lg:shadow-xl">
              <div className="flex items-center justify-between mb-2 sm:mb-3 lg:mb-4">
                <h3 className="font-black text-gray-900 text-sm sm:text-base">February 2026</h3>
                <div className="flex gap-1">
                  <button className="p-1 sm:p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                    </svg>
                  </button>
                  <button className="p-1 sm:p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
                    <svg className="w-3 h-3 sm:w-4 sm:h-4 text-gray-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Calendar Grid */}
              <div className="grid grid-cols-7 gap-0.5 sm:gap-1 text-center text-[9px] sm:text-xs">
                {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map((day) => (
                  <div key={day} className="font-bold text-gray-500 py-1 sm:py-2 text-[8px] sm:text-[10px]">{day}</div>
                ))}
                {/* Calendar days */}
                {Array.from({ length: 35 }, (_, i) => {
                  const day = i - 5;
                  const isCurrentMonth = day >= 1 && day <= 29;
                  const isToday = day === 2;
                  
                  return (
                    <div
                      key={i}
                      className={`py-1 sm:py-2 font-semibold text-[10px] sm:text-xs ${
                        isToday
                          ? "bg-blue-500 text-white rounded-full"
                          : isCurrentMonth
                          ? "text-gray-800"
                          : "text-gray-300"
                      }`}
                    >
                      {day < 1 ? 31 + day : day > 29 ? day - 29 : day}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Progress Widget */}
            <div 
              className="rounded-2xl lg:rounded-3xl p-3 sm:p-4 lg:p-5 shadow-lg lg:shadow-xl text-white"
              style={{
                background: 'linear-gradient(135deg, #5b21b6 0%, #7c3aed 50%, #a78bfa 100%)'
              }}
            >
              <div className="flex items-center justify-between mb-2 sm:mb-3">
                <h3 className="font-black text-base sm:text-lg">Progress</h3>
                <button className="text-white/80 hover:text-white">
                  <svg className="w-4 h-4 sm:w-5 sm:h-5" fill="currentColor" viewBox="0 0 24 24">
                    <circle cx="12" cy="5" r="2" />
                    <circle cx="12" cy="12" r="2" />
                    <circle cx="12" cy="19" r="2" />
                  </svg>
                </button>
              </div>
              
              <div className="scale-90 sm:scale-100">
                <ProgressDonut completed={65} />
              </div>
              
              {/* Legend */}
              <div className="flex justify-center gap-3 sm:gap-4 mt-3 sm:mt-4 text-[10px] sm:text-xs">
                <div className="flex items-center gap-1 sm:gap-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-purple-900" />
                  <span className="font-semibold">Completed</span>
                </div>
                <div className="flex items-center gap-1 sm:gap-2">
                  <div className="w-2 h-2 sm:w-3 sm:h-3 rounded-full bg-purple-300" />
                  <span className="font-semibold">In progress</span>
                </div>
              </div>
            </div>

            {/* Your Score Widget */}
            <div 
              className="rounded-2xl lg:rounded-3xl p-4 sm:p-5 lg:p-6 shadow-lg lg:shadow-xl text-center relative overflow-hidden sm:col-span-2 lg:col-span-1"
              style={{
                background: 'linear-gradient(135deg, #e0f2fe 0%, #ddd6fe 100%)'
              }}
            >
              {/* Decorative confetti */}
              <div className="absolute top-2 left-3 text-yellow-400 text-xs sm:text-sm">✨</div>
              <div className="absolute top-3 left-8 text-pink-400 text-[8px] sm:text-xs">✨</div>
              <div className="absolute top-2 right-3 text-blue-400 text-xs sm:text-sm">✨</div>
              <div className="absolute top-4 right-8 text-purple-400 text-[8px] sm:text-xs">✨</div>
              
              <div className="absolute bottom-3 left-4 text-yellow-400 text-xs sm:text-sm">✨</div>
              <div className="absolute bottom-4 left-10 text-pink-400 text-[8px] sm:text-xs">✨</div>
              <div className="absolute bottom-3 right-4 text-blue-400 text-xs sm:text-sm">✨</div>
              <div className="absolute bottom-5 right-10 text-purple-400 text-[8px] sm:text-xs">✨</div>
              
              {/* Stars */}
              <div className="absolute top-2 left-12 text-yellow-300 text-lg sm:text-2xl">⭐</div>
              <div className="absolute top-8 left-4 text-yellow-300 text-sm sm:text-lg">⭐</div>
              <div className="absolute bottom-8 left-6 text-yellow-300 text-base sm:text-xl">⭐</div>
              
              {/* Party popper */}
              <div className="absolute bottom-2 right-2 text-2xl sm:text-4xl">🎉</div>
              
              <div className="relative">
                <h3 
                  className="text-xl sm:text-2xl mb-1 sm:mb-2 text-gray-900"
                  style={{ fontFamily: 'Comic Sans MS, cursive', fontWeight: 'bold' }}
                >
                  Your Score
                </h3>
                
                <div className="flex items-baseline justify-center gap-1">
                  <span 
                    className="text-4xl sm:text-5xl lg:text-6xl text-gray-900"
                    style={{ fontFamily: 'Comic Sans MS, cursive', fontWeight: 'black' }}
                  >
                    90
                  </span>
                  <span 
                    className="text-xl sm:text-2xl lg:text-3xl text-gray-700"
                    style={{ fontFamily: 'Comic Sans MS, cursive', fontWeight: 'black' }}
                  >
                    /100
                  </span>
                </div>
                
                {/* Bottom celebration emojis - static */}
                <div className="flex justify-center gap-2 mt-2 sm:mt-3 text-lg sm:text-2xl">
                  <span>🎉</span>
                  <span>✨</span>
                  <span>🎊</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}