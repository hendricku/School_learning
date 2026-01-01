"use client";

import React from "react";
import Link from "next/link";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";

export default function AdminLoginPage() {
  return (
    <div className="min-h-screen bg-[#202124] flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-2">
            <svg className="w-10 h-10 text-white" viewBox="0 0 48 48" fill="currentColor">
              <path d="M24 4L4 14l20 10 20-10L24 4z" />
              <path d="M4 24v10l20 10 20-10V24L24 34 4 24z" opacity="0.6" />
            </svg>
          </Link>
        </div>

        {/* Admin Badge */}
        <div className="flex justify-center mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#3c4043] text-[#e8eaed] text-sm font-medium">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
            </svg>
            Administrator Access
          </span>
        </div>

        {/* Login Card */}
        <div className="bg-[#292a2d] rounded-lg p-10">
          <div className="text-center mb-8">
            <h1 className="text-2xl font-normal text-white">Admin Console</h1>
            <p className="text-[#9aa0a6] mt-2">
              Sign in to manage Classroom
            </p>
          </div>

          <form className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-[#e8eaed] mb-2">
                Admin Email
              </label>
              <input
                type="email"
                placeholder="admin@school.edu"
                className="w-full px-4 py-3 bg-[#3c4043] border border-[#5f6368] rounded-md text-white placeholder-[#9aa0a6] focus:outline-none focus:ring-2 focus:ring-[#8ab4f8] focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#e8eaed] mb-2">
                Password
              </label>
              <input
                type="password"
                placeholder="••••••••"
                className="w-full px-4 py-3 bg-[#3c4043] border border-[#5f6368] rounded-md text-white placeholder-[#9aa0a6] focus:outline-none focus:ring-2 focus:ring-[#8ab4f8] focus:border-transparent"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-[#e8eaed] mb-2">
                Security Code
              </label>
              <input
                type="text"
                placeholder="Enter 6-digit code"
                className="w-full px-4 py-3 bg-[#3c4043] border border-[#5f6368] rounded-md text-white placeholder-[#9aa0a6] focus:outline-none focus:ring-2 focus:ring-[#8ab4f8] focus:border-transparent"
              />
              <p className="mt-2 text-xs text-[#9aa0a6]">Check your authenticator app</p>
            </div>

            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="w-[18px] h-[18px] rounded border-[#5f6368] bg-[#3c4043] text-[#8ab4f8] focus:ring-[#8ab4f8] focus:ring-offset-0 focus:ring-offset-transparent"
                />
                <span className="text-sm text-[#e8eaed]">Remember this device</span>
              </label>
            </div>

            <Link href="/admin" className="block">
              <button className="w-full px-6 py-3 bg-[#8ab4f8] text-[#202124] font-medium rounded-md hover:bg-[#aecbfa] transition-colors">
                Access Admin Console
              </button>
            </Link>
          </form>

          <div className="mt-6 p-4 bg-[#3c4043] rounded-lg border border-[#5f6368]">
            <div className="flex gap-3">
              <svg className="w-5 h-5 text-[#f9ab00] flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
              </svg>
              <div>
                <p className="text-sm font-medium text-[#e8eaed]">Security Notice</p>
                <p className="text-xs text-[#9aa0a6] mt-1">
                  This area is restricted to authorized personnel only. All login attempts are logged and monitored.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Back Link */}
        <p className="mt-6 text-center text-sm">
          <Link
            href="/login"
            className="text-[#8ab4f8] hover:text-[#aecbfa] font-medium inline-flex items-center gap-1"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
            </svg>
            Back to regular login
          </Link>
        </p>
      </div>
    </div>
  );
}
