import React from "react";
import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-white border-t border-[#dadce0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          {/* Logo */}
          <div className="flex items-center gap-2">
            <svg className="w-6 h-6 text-[#1a73e8]" viewBox="0 0 48 48" fill="currentColor">
              <path d="M24 4L4 14l20 10 20-10L24 4z" />
              <path d="M4 24v10l20 10 20-10V24L24 34 4 24z" opacity="0.6" />
            </svg>
            <span className="text-[#5f6368] font-normal">
              Classroom
            </span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-6 text-sm">
            <Link
              href="#"
              className="text-[#5f6368] hover:text-[#202124] transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="#"
              className="text-[#5f6368] hover:text-[#202124] transition-colors"
            >
              Terms of Service
            </Link>
            <Link
              href="#"
              className="text-[#5f6368] hover:text-[#202124] transition-colors"
            >
              Help
            </Link>
            <Link
              href="#"
              className="text-[#5f6368] hover:text-[#202124] transition-colors"
            >
              Send feedback
            </Link>
          </div>

          {/* Copyright */}
          <p className="text-sm text-[#5f6368]">
            © {new Date().getFullYear()} Google LLC
          </p>
        </div>
      </div>
    </footer>
  );
}
