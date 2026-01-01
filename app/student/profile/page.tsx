"use client";

import React, { useState } from "react";
import Link from "next/link";

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false);
  const [firstName, setFirstName] = useState("Randyll");
  const [lastName, setLastName] = useState("Parado");
  const [email, setEmail] = useState("randyll.parado@example.com");
  
  const [photo, setPhoto] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [isSearchExpanded, setIsSearchExpanded] = useState(false);

  const currentDate = new Date().toLocaleDateString("en-US", {
    weekday: "long",
    day: "2-digit",
    month: "long",
    year: "numeric",
  });

  const initials = (firstName[0] || "") + (lastName[0] || "");

  function handlePhotoChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (file) {
      setPhoto(URL.createObjectURL(file));
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-100 via-indigo-100 to-purple-200 relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-blue-200/30 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-purple-200/30 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      {/* Header Container - Same as Announcements */}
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
                <span className="text-blue-600 font-medium">Profile</span>
              </div>
              
              {/* Title */}
              <div className="flex items-center gap-3">
                <div className="w-8 md:w-10 h-8 md:h-10 bg-orange-500 rounded-xl flex items-center justify-center shadow-md">
                  <svg className="w-4 md:w-5 h-4 md:h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                </div>
                <h1 className="text-lg md:text-2xl font-bold text-gray-800">MY PROFILE</h1>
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
        <div className="max-w-[1400px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Card - Profile Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-lg border border-white/60">
                <div className="flex items-center gap-5">
                  {/* Avatar */}
                  <div className="relative flex-shrink-0">
                    {photo ? (
                      <img src={photo} alt="Profile" className="w-20 h-20 rounded-full object-cover shadow-lg" />
                    ) : (
                      <div className="w-20 h-20 rounded-full bg-red-500 flex items-center justify-center text-white text-2xl font-bold shadow-lg">
                        {initials}
                      </div>
                    )}
                    <label className="absolute -bottom-1 -right-1 w-7 h-7 bg-blue-500 rounded-full flex items-center justify-center cursor-pointer shadow-md hover:bg-blue-600 transition-colors border-2 border-white">
                      <svg className="w-3.5 h-3.5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
                      </svg>
                      <input type="file" accept="image/*" onChange={handlePhotoChange} className="hidden" />
                    </label>
                  </div>

                  {/* Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-bold text-gray-800 truncate">{firstName} {lastName}</h3>

                    <div className="mt-2 flex items-center gap-2">
                      <svg className="w-4 h-4 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                      </svg>
                      <div className="min-w-0">
                        <div className="text-[10px] text-gray-400 uppercase tracking-wide">Email</div>
                        <div className="text-sm text-gray-700 truncate">{email}</div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right - Edit Form */}
            <div className="lg:col-span-2">
              <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 md:p-8 shadow-lg border border-white/60">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-800">Personal Information</h2>
                  {!isEditing && (
                    <button
                      onClick={() => setIsEditing(true)}
                      className="px-4 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-medium shadow-sm transition-colors"
                    >
                      Edit Profile
                    </button>
                  )}
                </div>

                <form onSubmit={(e) => { e.preventDefault(); setIsEditing(false); }} className="space-y-5">
                  {/* First Name / Last Name */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">First Name</label>
                      <input
                        disabled={!isEditing}
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-lg border ${
                          isEditing ? "border-gray-300 bg-white" : "border-gray-100 bg-gray-50"
                        } outline-none focus:ring-2 focus:ring-blue-200 transition-all`}
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-500 mb-1">Last Name</label>
                      <input
                        disabled={!isEditing}
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        className={`w-full px-4 py-2.5 rounded-lg border ${
                          isEditing ? "border-gray-300 bg-white" : "border-gray-100 bg-gray-50"
                        } outline-none focus:ring-2 focus:ring-blue-200 transition-all`}
                      />
                    </div>
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Email Address</label>
                    <input
                      disabled={!isEditing}
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className={`w-full px-4 py-2.5 rounded-lg border ${
                        isEditing ? "border-gray-300 bg-white" : "border-gray-100 bg-gray-50"
                      } outline-none focus:ring-2 focus:ring-blue-200 transition-all`}
                    />
                  </div>

                  {/* Role removed per request */}

                  {/* Buttons */}
                  {isEditing && (
                    <div className="flex items-center gap-3 pt-4">
                      <button
                        type="submit"
                        className="px-5 py-2.5 bg-green-500 hover:bg-green-600 text-white rounded-lg font-medium shadow-sm transition-colors"
                      >
                        Save Changes
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsEditing(false)}
                        className="px-5 py-2.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg font-medium transition-colors"
                      >
                        Cancel
                      </button>
                    </div>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
