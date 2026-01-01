"use client";

import React, { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import StudentSidebar from "@/components/layout/StudentSidebar";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(true);

  // Set sidebar collapsed by default on mobile/tablet
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth < 1024) {
        setSidebarCollapsed(true);
      }
    };
    
    // Set initial state
    handleResize();
    
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const pathname = usePathname();

  const getActivePage = (path?: string) => {
    if (!path) return "dashboard";
    if (path.startsWith("/student/lessons")) return "lessons";
    if (path.startsWith("/student/assignments")) return "assignments";
    if (path.startsWith("/student/quizzes")) return "quizzes";
    if (path.startsWith("/student/progress") || path.includes("progress")) return "progress";
    if (path.startsWith("/student/announcements")) return "announcements";
    if (path.startsWith("/student/profile") || path.startsWith("/student/my-profile")) return "profile";
    if (path.startsWith("/student/settings")) return "settings";
    return "dashboard";
  };

  const activePage = getActivePage(pathname);

  return (
    <div className="min-h-screen student-bg-gradient">
      {/* Sidebar - Always visible, collapsed by default on mobile/tablet */}
      <div className="fixed z-50">
        <StudentSidebar 
          studentName="RANDYLL PARADO" 
          activePage={activePage}
          collapsed={sidebarCollapsed}
          onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        />
      </div>

      {/* Main Content */}
      <div className={`
        transition-all duration-300 
        ${sidebarCollapsed ? "ml-[60px]" : "ml-[180px]"}
      `}>
        <main className="p-3 sm:p-4">{children}</main>
      </div>
    </div>
  );
}
