"use client";

import React, { useState } from "react";
import Link from "next/link";

// Subject data
const subjects = [
  {
    id: 1,
    name: "Filipino",
    topic: "Pang-uri",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    progress: 0,
    color: "from-orange-100 to-red-100",
    image: "🇵🇭",
    position: "top-0 left-0",
  },
  {
    id: 2,
    name: "EPP",
    topic: "Croshet",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    progress: 0,
    color: "from-yellow-100 to-orange-100",
    image: "🧵",
    position: "top-0 left-1/4",
  },
  {
    id: 3,
    name: "Mathematics",
    topic: "GEMDAS",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    progress: 65,
    color: "from-blue-100 to-cyan-100",
    image: "🔢",
    position: "top-1/4 left-1/3",
  },
  {
    id: 4,
    name: "Araling Panlipunan",
    topic: "Kasalikang Dahon",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    progress: 90,
    color: "from-green-100 to-emerald-100",
    image: "🌍",
    position: "top-0 right-0",
  },
  {
    id: 5,
    name: "English",
    topic: "Figures of Speech",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    progress: 0,
    color: "from-red-100 to-pink-100",
    image: "📚",
    position: "bottom-1/4 left-0",
  },
  {
    id: 6,
    name: "Science",
    topic: "Plant Cell",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    progress: 70,
    color: "from-green-100 to-teal-100",
    image: "🔬",
    position: "bottom-1/4 left-1/4",
  },
  {
    id: 7,
    name: "GMRC",
    topic: "Plant Cell",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    progress: 0,
    color: "from-purple-100 to-pink-100",
    image: "🤝",
    position: "bottom-0 left-1/3",
  },
  {
    id: 8,
    name: "MAPEH",
    topic: "Plant Cell",
    description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
    progress: 0,
    color: "from-pink-100 to-rose-100",
    image: "🎨",
    position: "bottom-1/4 right-0",
  },
];

// Progress bar component
function ProgressBar({ progress }: { progress: number }) {
  const getColor = () => {
    if (progress >= 70) return "bg-green-500";
    if (progress >= 40) return "bg-blue-500";
    if (progress > 0) return "bg-yellow-500";
    return "bg-gray-300";
  };

  return (
    <div className="w-full">
      <div className="h-6 bg-gray-100 rounded-full overflow-hidden border border-gray-200">
        <div
          className={`h-full ${getColor()} rounded-full transition-all duration-500 flex items-center justify-center`}
          style={{ width: `${Math.max(progress, 0)}%` }}
        >
          {progress > 0 && (
            <span className="text-xs font-bold text-white">{progress}% Completed</span>
          )}
        </div>
      </div>
      {progress === 0 && (
        <p className="text-xs text-gray-500 mt-1">0% Completed</p>
      )}
    </div>
  );
}

// Subject card component
function SubjectCard({ subject }: { subject: typeof subjects[0] }) {
  return (
    <Link href={`/student/lessons/${subject.id}`} className="block h-full">
      <div className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 cursor-pointer overflow-hidden border border-gray-100/50 h-full flex flex-col">
        {/* Image/Illustration Area */}
        <div className={`h-32 bg-gradient-to-br ${subject.color} flex items-center justify-center relative overflow-hidden`}>
          <div className="text-6xl">{subject.image}</div>
        </div>
        
        {/* Content */}
        <div className="p-5 flex flex-col flex-grow">
          <h3 className="font-bold text-gray-800 text-lg mb-1">{subject.name}</h3>
          <p className="text-sm text-blue-600 mb-2 flex items-center gap-1.5">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path d="M9 4.804A7.968 7.968 0 005.5 4c-1.255 0-2.443.29-3.5.804v10A7.969 7.969 0 015.5 14c1.669 0 3.218.51 4.5 1.385A7.962 7.962 0 0114.5 14c1.255 0 2.443.29 3.5.804v-10A7.968 7.968 0 0014.5 4c-1.255 0-2.443.29-3.5.804V12a1 1 0 11-2 0V4.804z" />
            </svg>
            {subject.topic}
          </p>
          <p className="text-sm text-gray-500 mb-4 line-clamp-2 flex-grow">{subject.description}</p>
          <ProgressBar progress={subject.progress} />
        </div>
      </div>
    </Link>
  );
}

export default function LessonsPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);
  
  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const filteredSubjects = subjects.filter(
    (subject) =>
      subject.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      subject.topic.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-200 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>
      <div className="absolute top-1/2 left-1/2 w-64 h-64 bg-indigo-200/20 rounded-full blur-2xl -translate-x-1/2 -translate-y-1/2"></div>

      {/* Header Container */}
      <header className="relative z-10 px-4 md:px-8 pt-4 pb-2">
        <div className="max-w-[1400px] mx-auto">
          {/* Top Row - Lessons on left, Search/Menu/Date on right */}
          <div className="flex items-start justify-between gap-4 md:gap-8">
            {/* Left Side - Title Container */}
            <div className="flex-1 bg-gradient-to-r from-slate-100/95 via-blue-50/95 to-sky-100/80 backdrop-blur-md rounded-2xl px-4 md:px-8 py-4 md:py-5 shadow-lg border border-white/60">
              <div className="flex items-center gap-2 text-xs md:text-sm text-gray-500 mb-1">
                <Link href="/student" className="hover:text-blue-600 transition-colors">
                  Dashboard
                </Link>
                <span className="text-gray-400">»</span>
                <span className="text-blue-600 font-medium">Lessons</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-8 md:w-10 h-8 md:h-10 bg-blue-500 rounded-xl flex items-center justify-center shadow-md">
                  <svg className="w-4 md:w-5 h-4 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h1 className="text-lg md:text-2xl font-bold text-gray-800">LESSONS</h1>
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

      {/* Main Content */}
      <main className="relative z-10 px-4 md:px-8 py-6">
        <div className="max-w-[1400px] mx-auto">
          {/* Section Title */}
          <div className="flex items-center gap-2 mb-6">
            <span className="text-xl md:text-2xl">👆</span>
            <h2 className="text-lg md:text-xl font-bold text-gray-800">Choose your subject</h2>
          </div>

          {/* Subjects Grid - Professional 4-column Layout */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredSubjects.map((subject, index) => (
              <div
                key={subject.id}
                className={`transform ${
                  index % 4 === 0 ? "lg:translate-y-4" : 
                  index % 4 === 1 ? "lg:-translate-y-2" : 
                  index % 4 === 2 ? "lg:translate-y-6" : 
                  "lg:-translate-y-3"
                }`}
              >
                <SubjectCard subject={subject} />
              </div>
            ))}
          </div>

          {/* Empty State */}
          {filteredSubjects.length === 0 && (
            <div className="text-center py-16">
              <div className="text-5xl mb-4">📚</div>
              <h3 className="text-lg font-semibold text-gray-700 mb-2">No subjects found</h3>
              <p className="text-gray-500 text-sm">Try searching with different keywords</p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
