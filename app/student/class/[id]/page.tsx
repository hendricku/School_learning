"use client";

import React, { useState } from "react";
import Link from "next/link";
import Tabs, { TabContent } from "@/components/ui/Tabs";

const classData = {
  name: "Biology 101",
  section: "Period 1",
  subject: "Science",
  room: "Room 204",
  teacher: "Dr. Sarah Miller",
  teacherEmail: "s.miller@school.edu",
  classCode: "abc123",
};

const announcements = [
  {
    id: 1,
    author: "Dr. Sarah Miller",
    date: "Dec 28, 2025",
    content: "Welcome to Biology 101! Please make sure to review the syllabus attached below. We'll have our first quiz next week covering Chapter 1.",
  },
  {
    id: 2,
    author: "Dr. Sarah Miller",
    date: "Dec 26, 2025",
    content: "Don't forget to bring your lab notebooks for tomorrow's class. We'll be starting our first experiment!",
  },
];

const classwork = [
  {
    id: 1,
    type: "assignment",
    title: "Cell Structure Diagram",
    dueDate: "Dec 30, 2025",
    points: 100,
    status: "assigned",
  },
  {
    id: 2,
    type: "quiz",
    title: "Chapter 1 Quiz",
    dueDate: "Jan 2, 2026",
    points: 50,
    status: "assigned",
  },
  {
    id: 3,
    type: "material",
    title: "Course Syllabus",
    posted: "Dec 20, 2025",
  },
  {
    id: 4,
    type: "assignment",
    title: "Introduction to Biology",
    dueDate: "Dec 22, 2025",
    points: 25,
    status: "submitted",
    grade: "23/25",
  },
];

const people = {
  teachers: [
    { name: "Dr. Sarah Miller", email: "s.miller@school.edu" },
  ],
  students: [
    { name: "Alex Johnson", email: "alex.j@school.edu" },
    { name: "Emma Wilson", email: "e.wilson@school.edu" },
    { name: "Michael Brown", email: "m.brown@school.edu" },
    { name: "Sophia Davis", email: "s.davis@school.edu" },
    { name: "James Garcia", email: "j.garcia@school.edu" },
    { name: "Olivia Martinez", email: "o.martinez@school.edu" },
  ],
};

const tabs = [
  { id: "stream", label: "Stream" },
  { id: "classwork", label: "Classwork" },
  { id: "people", label: "People" },
];

export default function ClassDetailPage() {
  const [activeTab, setActiveTab] = useState("stream");

  return (
    <div className="max-w-5xl mx-auto">
      {/* Class Header */}
      <div className="bg-[#1e8e3e] rounded-lg p-6 mb-6 text-white relative overflow-hidden">
        <div className="relative z-10">
          <h1 className="text-3xl font-normal mb-1">{classData.name}</h1>
          <p className="text-white/80">{classData.section}</p>
        </div>
        <div className="absolute right-6 bottom-6 text-right">
          <p className="text-sm text-white/70">{classData.room}</p>
        </div>
        {/* Decorative circles */}
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white/10 rounded-full" />
        <div className="absolute -right-5 -bottom-5 w-24 h-24 bg-white/10 rounded-full" />
      </div>

      {/* Tabs */}
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onTabChange={setActiveTab}
      />

      {/* Stream Tab */}
      {activeTab === "stream" && (
        <TabContent>
          <div className="grid lg:grid-cols-4 gap-6">
            {/* Sidebar Info */}
            <div className="space-y-4">
              {/* Class Code */}
              <div className="bg-white rounded-lg border border-[#dadce0] p-4">
                <p className="text-xs text-[#5f6368] mb-1">Class code</p>
                <p className="text-2xl font-medium text-[#1a73e8]">{classData.classCode}</p>
              </div>

              {/* Upcoming */}
              <div className="bg-white rounded-lg border border-[#dadce0] p-4">
                <p className="text-sm font-medium text-[#3c4043] mb-3">Upcoming</p>
                <p className="text-sm text-[#5f6368]">No work due soon</p>
              </div>
            </div>

            {/* Stream Content */}
            <div className="lg:col-span-3 space-y-4">
              {/* Announcements */}
              {announcements.map((post) => (
                <div key={post.id} className="bg-white rounded-lg border border-[#dadce0] p-4">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 bg-[#1e8e3e] rounded-full flex items-center justify-center text-white font-medium">
                      {post.author.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="text-sm font-medium text-[#202124]">{post.author}</p>
                        <span className="text-xs text-[#5f6368]">{post.date}</span>
                      </div>
                      <p className="text-sm text-[#3c4043] mt-2 whitespace-pre-wrap">{post.content}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </TabContent>
      )}

      {/* Classwork Tab */}
      {activeTab === "classwork" && (
        <TabContent>
          <div className="space-y-4">
            {classwork.map((item) => (
              <div key={item.id} className="bg-white rounded-lg border border-[#dadce0] hover:shadow-md transition-shadow">
                <div className="p-4 flex items-center gap-4">
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                    item.type === "assignment" ? "bg-[#1a73e8]" :
                    item.type === "quiz" ? "bg-[#9334e6]" : "bg-[#5f6368]"
                  }`}>
                    {item.type === "assignment" && (
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    )}
                    {item.type === "quiz" && (
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    )}
                    {item.type === "material" && (
                      <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#202124]">{item.title}</p>
                    <p className="text-xs text-[#5f6368] mt-1">
                      {item.dueDate ? `Due ${item.dueDate}` : `Posted ${item.posted}`}
                      {item.points && ` • ${item.points} points`}
                    </p>
                  </div>
                  {item.status === "submitted" && item.grade && (
                    <span className="text-sm font-medium text-[#1e8e3e] bg-[#e6f4ea] px-3 py-1 rounded-full">
                      {item.grade}
                    </span>
                  )}
                  {item.status === "assigned" && (
                    <span className="text-sm text-[#5f6368]">
                      Assigned
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>
        </TabContent>
      )}

      {/* People Tab */}
      {activeTab === "people" && (
        <TabContent>
          <div className="space-y-6">
            {/* Teachers */}
            <div className="bg-white rounded-lg border border-[#dadce0]">
              <div className="p-4 border-b border-[#dadce0]">
                <h3 className="text-lg font-medium text-[#1a73e8]">Teachers</h3>
              </div>
              <div className="divide-y divide-[#dadce0]">
                {people.teachers.map((teacher, index) => (
                  <div key={index} className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#1e8e3e] rounded-full flex items-center justify-center text-white font-medium">
                      {teacher.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-[#202124]">{teacher.name}</p>
                      <p className="text-xs text-[#5f6368]">{teacher.email}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Students */}
            <div className="bg-white rounded-lg border border-[#dadce0]">
              <div className="p-4 border-b border-[#dadce0] flex items-center justify-between">
                <h3 className="text-lg font-medium text-[#1a73e8]">Classmates</h3>
                <span className="text-sm text-[#5f6368]">{people.students.length} students</span>
              </div>
              <div className="divide-y divide-[#dadce0]">
                {people.students.map((student, index) => (
                  <div key={index} className="p-4 flex items-center gap-3">
                    <div className="w-10 h-10 bg-[#1a73e8] rounded-full flex items-center justify-center text-white font-medium text-sm">
                      {student.name.split(" ").map(n => n[0]).join("")}
                    </div>
                    <p className="text-sm text-[#202124]">{student.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </TabContent>
      )}

      {/* Back Link */}
      <div className="mt-6">
        <Link href="/student" className="text-sm text-[#1a73e8] hover:underline inline-flex items-center gap-1">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Back to classes
        </Link>
      </div>
    </div>
  );
}
