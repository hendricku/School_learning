"use client";

import React from "react";
import Link from "next/link";
import { ClassCard } from "@/components/ui/Card";

const teachingClasses = [
  {
    title: "Biology 101",
    section: "Period 1",
    teacher: "Dr. Sarah Miller",
    color: "green" as const,
    studentCount: 28,
  },
  {
    title: "AP Biology",
    section: "Period 3",
    teacher: "Dr. Sarah Miller",
    color: "blue" as const,
    studentCount: 24,
  },
  {
    title: "Environmental Science",
    section: "Period 5",
    teacher: "Dr. Sarah Miller",
    color: "teal" as const,
    studentCount: 32,
  },
  {
    title: "Biology Lab",
    section: "Period 6",
    teacher: "Dr. Sarah Miller",
    color: "purple" as const,
    studentCount: 18,
  },
];

const toReview = [
  {
    id: 1,
    title: "Cell Structure Diagram",
    className: "Biology 101",
    submittedCount: 24,
    totalCount: 28,
    dueDate: "Due yesterday",
  },
  {
    id: 2,
    title: "Photosynthesis Lab Report",
    className: "AP Biology",
    submittedCount: 20,
    totalCount: 24,
    dueDate: "Due Dec 28",
  },
  {
    id: 3,
    title: "Ecosystem Analysis",
    className: "Environmental Science",
    submittedCount: 15,
    totalCount: 32,
    dueDate: "Due Dec 30",
  },
];

export default function TeacherDashboard() {
  return (
    <div className="max-w-7xl mx-auto">
      {/* To Review Section */}
      <div className="bg-white rounded-lg border border-[#dadce0] mb-6">
        <div className="p-4 border-b border-[#dadce0]">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium text-[#3c4043]">To review</h2>
            <Link href="/teacher/review" className="text-sm text-[#1a73e8] hover:underline">
              View all
            </Link>
          </div>
        </div>
        <div className="divide-y divide-[#dadce0]">
          {toReview.map((item) => (
            <Link key={item.id} href={`/teacher/class/0/assignment/${item.id}`}>
              <div className="p-4 hover:bg-[#f8f9fa] transition-colors flex items-center gap-4">
                <div className="w-10 h-10 bg-[#1e8e3e] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                  </svg>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-[#202124]">{item.title}</p>
                  <p className="text-xs text-[#5f6368] mt-1">{item.className}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-[#1e8e3e]">
                    {item.submittedCount}/{item.totalCount} turned in
                  </p>
                  <p className="text-xs text-[#5f6368]">{item.dueDate}</p>
                </div>
              </div>
            </Link>
          ))}
          {toReview.length === 0 && (
            <div className="p-8 text-center">
              <svg className="w-12 h-12 text-[#dadce0] mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
              </svg>
              <p className="text-sm text-[#5f6368]">No work to review</p>
            </div>
          )}
        </div>
      </div>

      {/* Classes Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
        {teachingClasses.map((classItem, index) => (
          <Link key={index} href={`/teacher/class/${index}`}>
            <ClassCard
              title={classItem.title}
              section={classItem.section}
              teacher={classItem.teacher}
              color={classItem.color}
              studentCount={classItem.studentCount}
            />
          </Link>
        ))}

        {/* Create Class Card */}
        <button className="h-full min-h-[180px] bg-white rounded-lg border-2 border-dashed border-[#dadce0] hover:border-[#1a73e8] hover:bg-[#f8f9fa] transition-all flex flex-col items-center justify-center gap-2 group">
          <div className="w-12 h-12 rounded-full bg-[#e8f0fe] group-hover:bg-[#1a73e8] flex items-center justify-center transition-colors">
            <svg className="w-6 h-6 text-[#1a73e8] group-hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
            </svg>
          </div>
          <span className="text-sm font-medium text-[#1a73e8]">Create class</span>
        </button>
      </div>

      {/* Empty State (if no classes) */}
      {teachingClasses.length === 0 && (
        <div className="text-center py-16 bg-white rounded-lg border border-[#dadce0]">
          <svg className="w-24 h-24 text-[#dadce0] mx-auto mb-4" viewBox="0 0 48 48" fill="currentColor">
            <path d="M24 4L4 14l20 10 20-10L24 4z" />
            <path d="M4 24v10l20 10 20-10V24L24 34 4 24z" opacity="0.6" />
          </svg>
          <h3 className="text-lg font-medium text-[#202124] mb-2">No classes yet</h3>
          <p className="text-[#5f6368] mb-6 max-w-sm mx-auto">
            Click the + button in the top right or the &quot;Create class&quot; card to create your first class.
          </p>
        </div>
      )}
    </div>
  );
}
