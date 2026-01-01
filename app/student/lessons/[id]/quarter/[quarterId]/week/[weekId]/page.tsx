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

// Sample lesson topics
const topics = [
  {
    id: 1,
    title: "Aralin 1",
    subtitle: "Magandang araw, mga bata!",
    content: `Napansin ba ninyo kung paano tayo nagbibilang ng mga bagay sa ating paligid? Ilang lapis ang nasa bag, pang-ilan ka sa pila, o gaano karaming oras ang ginugugol natin sa pag-aaral? Ang mga salitang ginagamit natin sa pagbibilang at pagsasaad ng dami ay may espesyal na tawag sa Filipino.

Sa araling ito, tatalakayin ang Pang-uring Pamilang. Matututuhan ninyo kung paano ito ginagamit upang ilarawan ang bilang, dami, o pagkakasunod-sunod ng mga pangngalan.

Sa pamamagitan nito, mas magiging malinaw at tiyak ang ating mga pangungusap.

Handa na ba kayong matuto at magbilang? Simulan na natin ang aralin!`,
  },
  {
    id: 2,
    title: "Aralin 2",
    subtitle: "Magandang araw, mga bata!",
    content: `Napansin ba ninyo kung paano tayo nagbibilang ng mga bagay sa ating paligid? Ilang lapis ang nasa bag, pang-ilan ka sa pila, o gaano karaming oras ang ginugugol natin sa pag-aaral? Ang mga salitang ginagamit natin sa pagbibilang at pagsasaad ng dami ay may espesyal na tawag sa Filipino.`,
  },
  {
    id: 3,
    title: "Aralin 3",
    subtitle: "Magandang araw!",
    content: `Napansin ba ninyo kung paano tayo nagbibilang ng mga bagay sa ating paligid? Ilang lapis ang nasa bag, pang-ilan ka sa pila, o gaano karaming oras ang ginugugol natin sa pag-aaral? Ang mga salitang ginagamit natin sa pagbibilang at pagsasaad ng dami.`,
  },
  {
    id: 4,
    title: "Aralin 4",
    subtitle: "Magandang araw, mga bata!",
    content: `Napansin ba ninyo kung paano tayo nagbibilang ng mga bagay sa ating paligid? Ilang lapis ang nasa bag, pang-ilan ka sa pila, o gaano karaming oras ang ginugugol natin sa pag-aaral?`,
  },
  {
    id: 5,
    title: "Aralin 5",
    subtitle: "Magandang araw!",
    content: `Napansin ba ninyo kung paano tayo nagbibilang ng mga bagay sa ating paligid? Ilang lapis ang nasa bag, pang-ilan ka sa pila.`,
  },
  {
    id: 6,
    title: "Aralin 6",
    subtitle: "Magandang araw, mga bata!",
    content: `Napansin ba ninyo kung paano tayo nagbibilang ng mga bagay sa ating paligid?`,
  },
];

// Topic Card Component
function TopicCard({ topic, isActive, onClick }: { topic: typeof topics[0]; isActive: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full text-left p-4 rounded-xl border-2 transition-all duration-300 ${
        isActive 
          ? "bg-blue-50 border-blue-400 shadow-md" 
          : "bg-white border-gray-100 hover:border-blue-200 hover:shadow-sm"
      }`}
    >
      <h4 className={`font-bold text-lg mb-1 ${isActive ? "text-blue-600" : "text-gray-800"}`}>
        {topic.title}
      </h4>
      <p className="text-sm text-gray-500 italic mb-2">{topic.subtitle}</p>
      <p className="text-xs text-gray-400 line-clamp-3">{topic.content}</p>
    </button>
  );
}

export default function WeekPage() {
  const params = useParams();
  const subjectId = params.id as string;
  const quarterId = params.quarterId as string;
  const weekId = params.weekId as string;
  const subject = subjectsMap[subjectId] || { name: "Subject" };
  const quarterName = quarterNames[quarterId] || "Quarter";
  
  const [activeTopic, setActiveTopic] = useState(topics[0]);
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
                <Link href={`/student/lessons/${subjectId}/quarter/${quarterId}`} className="hover:text-blue-600 transition-colors">
                  {quarterName}
                </Link>
                <span className="text-gray-400">»</span>
                <span className="text-blue-600 font-medium">Week {weekId}</span>
              </div>
              
              {/* Week Title */}
              <div className="flex items-center gap-3">
                <div className="w-8 md:w-10 h-8 md:h-10 bg-blue-500 rounded-xl flex items-center justify-center shadow-md">
                  <svg className="w-4 md:w-5 h-4 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h1 className="text-lg md:text-2xl font-bold text-gray-800 uppercase">Week {weekId}</h1>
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
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Sidebar - Topics */}
            <div className="lg:col-span-1">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 md:p-6 shadow-lg border border-white/60">
                <div className="flex items-center gap-2 mb-4 md:mb-6">
                  <span className="text-lg md:text-xl">📚</span>
                  <h2 className="text-lg md:text-xl font-bold text-gray-800">Topics</h2>
                </div>
                
                <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                  {topics.map((topic) => (
                    <TopicCard
                      key={topic.id}
                      topic={topic}
                      isActive={activeTopic.id === topic.id}
                      onClick={() => setActiveTopic(topic)}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Content - Lesson Content */}
            <div className="lg:col-span-2">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-4 md:p-6 shadow-lg border border-white/60">
                <div className="flex items-center gap-2 mb-4 md:mb-6">
                  <span className="text-lg md:text-xl">📖</span>
                  <h2 className="text-lg md:text-xl font-bold text-gray-800">Lesson&apos;s Content</h2>
                </div>

                {/* Lesson Image/Video Placeholder */}
                <div className="relative mb-4 md:mb-6 rounded-2xl overflow-hidden bg-gradient-to-br from-green-100 via-teal-50 to-cyan-100 aspect-video flex items-center justify-center">
                  <div className="text-center px-4">
                    {/* Illustration */}
                    <div className="mb-4">
                      <div className="w-20 h-20 md:w-32 md:h-32 mx-auto bg-gradient-to-br from-amber-200 to-amber-300 rounded-full flex items-center justify-center">
                        <span className="text-4xl md:text-6xl">👦</span>
                      </div>
                    </div>
                    <div className="bg-gradient-to-r from-pink-400 via-purple-400 to-indigo-400 text-transparent bg-clip-text">
                      <h3 className="text-xl md:text-3xl font-bold">Pagtukoy sa</h3>
                      <h2 className="text-2xl md:text-4xl font-extrabold">Pang-uring Pamilang</h2>
                    </div>
                  </div>
                  
                  {/* Video Controls */}
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex items-center gap-3">
                    <button className="w-8 h-8 md:w-10 md:h-10 bg-white/90 rounded-full flex items-center justify-center shadow-lg hover:bg-white transition-colors">
                      <svg className="w-4 h-4 md:w-5 md:h-5 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                        <path d="M6 4l12 8-12 8V4z" />
                      </svg>
                    </button>
                    <div className="flex gap-1">
                      <span className="w-2 h-2 rounded-full bg-blue-500"></span>
                      <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                      <span className="w-2 h-2 rounded-full bg-gray-300"></span>
                    </div>
                  </div>
                </div>

                {/* Lesson Text Content */}
                <div className="prose max-w-none">
                  <div className="flex items-center gap-2 mb-4">
                    <h3 className="text-lg md:text-xl font-bold text-gray-800">{activeTopic.title}</h3>
                    <span className="text-yellow-500">⭐⭐⭐</span>
                  </div>
                  
                  <p className="text-base md:text-lg font-medium text-amber-600 italic mb-4">
                    {activeTopic.subtitle}
                  </p>
                  
                  <div className="text-sm md:text-base text-gray-700 leading-relaxed whitespace-pre-line">
                    {activeTopic.content}
                  </div>
                  
                  <div className="mt-6 pt-4 border-t border-gray-100">
                    <p className="text-sm md:text-base text-green-600 font-medium flex items-center gap-2">
                      Handa na ba kayong matuto at magbilang? Simulan na natin ang aralin!
                      <span>📚✨</span>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
