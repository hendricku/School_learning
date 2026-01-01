"use client";

import React, { useState } from "react";
import Link from "next/link";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function SignupPage() {
  const [selectedRole, setSelectedRole] = useState<"student" | "teacher">("student");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100 flex items-center justify-center p-4 lg:p-8">
      {/* Main Container Card - Wider */}
      <div className="w-full max-w-7xl bg-white rounded-3xl shadow-2xl overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          {/* Left Side - Branding & Features */}
          <div className="lg:w-1/2 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-900 p-10 lg:p-16 relative overflow-hidden">
            {/* Decorative Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -mr-48 -mt-48"></div>
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full -ml-32 -mb-32"></div>
            <div className="absolute top-1/2 right-1/4 w-40 h-40 bg-white/5 rounded-full"></div>
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNDAiIGhlaWdodD0iNDAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PGRlZnM+PHBhdHRlcm4gaWQ9ImdyaWQiIHdpZHRoPSI0MCIgaGVpZ2h0PSI0MCIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+PGNpcmNsZSBjeD0iMiIgY3k9IjIiIHI9IjEiIGZpbGw9InJnYmEoMjU1LDI1NSwyNTUsMC4xKSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNncmlkKSIvPjwvc3ZnPg==')] opacity-30"></div>
            
            <div className="relative z-10 h-full flex flex-col justify-center text-white">
              <div>
                {/* Logo */}
                <Link href="/" className="inline-flex items-center gap-3 mb-16">
                  <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center ring-2 ring-white/30">
                    <svg
                      className="w-8 h-8 text-white"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2.5}
                        d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
                      />
                    </svg>
                  </div>
                  <span className="text-2xl font-bold">EduLearn</span>
                </Link>

                <div className="space-y-8">
                  <div>
                    <h1 className="text-5xl lg:text-6xl font-bold mb-6 leading-tight">
                      Welcome to the Future of Learning
                    </h1>
                    <p className="text-xl text-blue-100 leading-relaxed">
                      Empowering learners and educators worldwide with innovative tools and collaborative environments.
                    </p>
                  </div>

                  {/* Feature List */}
                  <div className="space-y-6 pt-6">
                    <div className="flex items-start gap-5 group">
                      <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0 group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300 ring-1 ring-white/20">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-xl mb-2">Interactive Learning Experience</h3>
                        <p className="text-blue-100 leading-relaxed">Engage with dynamic content, real-time collaboration, and hands-on activities that make learning enjoyable.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-5 group">
                      <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0 group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300 ring-1 ring-white/20">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-xl mb-2">Progress Tracking & Analytics</h3>
                        <p className="text-blue-100 leading-relaxed">Monitor your growth with detailed insights, achievement badges, and personalized learning paths.</p>
                      </div>
                    </div>

                    <div className="flex items-start gap-5 group">
                      <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-sm flex items-center justify-center flex-shrink-0 group-hover:bg-white/20 group-hover:scale-110 transition-all duration-300 ring-1 ring-white/20">
                        <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                        </svg>
                      </div>
                      <div>
                        <h3 className="font-semibold text-xl mb-2">Expert-Led Courses</h3>
                        <p className="text-blue-100 leading-relaxed">Learn from industry professionals and certified educators who are passionate about teaching.</p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side - Signup Form */}
          <div className="lg:w-1/2 p-10 lg:p-16 flex items-center">
            <div className="w-full max-w-lg mx-auto">
              <div className="mb-10">
                <h2 className="text-4xl font-bold text-slate-900 mb-3">Create Your Account</h2>
                <p className="text-lg text-slate-600">Join our community and start learning today</p>
              </div>

              {/* Role Selection */}
              <div className="mb-8">
                <label className="block text-sm font-semibold text-slate-700 mb-4">
                  I want to join as
                </label>
                <div className="grid grid-cols-2 gap-4">
                  <button
                    type="button"
                    onClick={() => setSelectedRole("student")}
                    className={`relative p-6 rounded-2xl border-2 transition-all duration-300 ${
                      selectedRole === "student"
                        ? "border-blue-600 bg-blue-50 shadow-lg shadow-blue-100/50"
                        : "border-slate-200 hover:border-slate-300 hover:shadow-md"
                    }`}
                  >
                    {selectedRole === "student" && (
                      <div className="absolute top-4 right-4">
                        <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                    )}
                    <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 ${
                      selectedRole === "student"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-slate-100 text-slate-500"
                    }`}>
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14zm-4 6v-7.5l4-2.222" />
                      </svg>
                    </div>
                    <p className={`text-base font-bold mb-1 ${selectedRole === "student" ? "text-blue-600" : "text-slate-700"}`}>
                      Student
                    </p>
                    <p className="text-sm text-slate-500">Learn and grow</p>
                  </button>

                  <button
                    type="button"
                    onClick={() => setSelectedRole("teacher")}
                    className={`relative p-6 rounded-2xl border-2 transition-all duration-300 ${
                      selectedRole === "teacher"
                        ? "border-blue-600 bg-blue-50 shadow-lg shadow-blue-100/50"
                        : "border-slate-200 hover:border-slate-300 hover:shadow-md"
                    }`}
                  >
                    {selectedRole === "teacher" && (
                      <div className="absolute top-4 right-4">
                        <div className="w-6 h-6 bg-blue-600 rounded-full flex items-center justify-center">
                          <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                          </svg>
                        </div>
                      </div>
                    )}
                    <div className={`w-16 h-16 mx-auto rounded-2xl flex items-center justify-center mb-4 transition-all duration-300 ${
                      selectedRole === "teacher"
                        ? "bg-blue-100 text-blue-600"
                        : "bg-slate-100 text-slate-500"
                    }`}>
                      <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 20H5a2 2 0 01-2-2V6a2 2 0 012-2h10a2 2 0 012 2v1m2 13a2 2 0 01-2-2V7m2 13a2 2 0 002-2V9a2 2 0 00-2-2h-2m-4-3H9M7 16h6M7 8h6v4H7V8z" />
                      </svg>
                    </div>
                    <p className={`text-base font-bold mb-1 ${selectedRole === "teacher" ? "text-blue-600" : "text-slate-700"}`}>
                      Teacher
                    </p>
                    <p className="text-sm text-slate-500">Share knowledge</p>
                  </button>
                </div>
              </div>

              <form className="space-y-5">
                <div className="grid grid-cols-2 gap-4">
                  <Input label="First name" placeholder="John" />
                  <Input label="Last name" placeholder="Doe" />
                </div>

                <Input
                  label="Email address"
                  type="email"
                  placeholder="name@example.com"
                />

                <Input
                  label="Password"
                  type="password"
                  placeholder="Create a strong password"
                  helperText="Minimum 8 characters"
                />

                <Input
                  label="Confirm password"
                  type="password"
                  placeholder="Re-enter your password"
                />

                <div className="pt-2">
                  <label className="flex items-start gap-3 cursor-pointer group">
                    <input
                      type="checkbox"
                      className="w-5 h-5 mt-0.5 rounded-md border-slate-300 text-blue-600 focus:ring-blue-500 focus:ring-2 cursor-pointer"
                    />
                    <span className="text-sm text-slate-600 leading-relaxed">
                      I agree to the{" "}
                      <Link href="#" className="text-blue-600 hover:text-blue-700 font-semibold hover:underline">
                        Terms of Service
                      </Link>{" "}
                      and{" "}
                      <Link href="#" className="text-blue-600 hover:text-blue-700 font-semibold hover:underline">
                        Privacy Policy
                      </Link>
                    </span>
                  </label>
                </div>

                <Link href={selectedRole === "student" ? "/student" : "/teacher"} className="block pt-2">
                  <Button fullWidth size="lg">
                    Create Account
                  </Button>
                </Link>
              </form>

              <div className="mt-8 pt-6 border-t border-slate-200">
                <p className="text-center text-slate-600">
                  Already have an account?{" "}
                  <Link
                    href="/login"
                    className="text-blue-600 hover:text-blue-700 font-semibold hover:underline"
                  >
                    Sign in here
                  </Link>
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}