"use client";

import React, { useState } from "react";
import Link from "next/link";
import Tabs, { TabContent } from "@/components/ui/Tabs";
import Button from "@/components/ui/Button";

const classInfo = {
  name: "Biology 101",
  section: "Period 1",
  subject: "Biology",
  room: "Room 204",
  teacher: "Dr. Sarah Miller",
  code: "abc123",
  color: "#1e8e3e",
};

const announcements = [
  {
    id: 1,
    author: "Dr. Sarah Miller",
    avatar: "SM",
    time: "2 hours ago",
    content: "Welcome back, class! Please remember to bring your lab notebooks tomorrow for our photosynthesis experiment.",
  },
  {
    id: 2,
    author: "Dr. Sarah Miller",
    avatar: "SM",
    time: "1 day ago",
    content: "Great work on the cell structure diagrams! I'll have them graded by Friday.",
  },
];

const classworkItems = [
  {
    id: 1,
    title: "Cell Structure Diagram",
    type: "assignment",
    dueDate: "Due yesterday",
    turnedIn: 24,
    assigned: 28,
    points: 100,
  },
  {
    id: 2,
    title: "Chapter 5: Photosynthesis",
    type: "material",
    posted: "Posted Dec 20",
  },
  {
    id: 3,
    title: "Cell Division Quiz",
    type: "quiz",
    dueDate: "Due Dec 30",
    turnedIn: 0,
    assigned: 28,
    points: 50,
  },
  {
    id: 4,
    title: "Lab Safety Guidelines",
    type: "material",
    posted: "Posted Dec 15",
  },
];

const students = [
  { name: "Alex Johnson", email: "alex.j@school.edu", avatar: "AJ", lastActive: "2 hours ago" },
  { name: "Emily Davis", email: "emily.d@school.edu", avatar: "ED", lastActive: "5 hours ago" },
  { name: "Michael Chen", email: "michael.c@school.edu", avatar: "MC", lastActive: "1 day ago" },
  { name: "Sarah Wilson", email: "sarah.w@school.edu", avatar: "SW", lastActive: "2 days ago" },
  { name: "James Brown", email: "james.b@school.edu", avatar: "JB", lastActive: "3 hours ago" },
  { name: "Olivia Martin", email: "olivia.m@school.edu", avatar: "OM", lastActive: "1 hour ago" },
];

const grades = [
  { student: "Alex Johnson", assignment: "Cell Structure Diagram", score: 92, maxScore: 100 },
  { student: "Emily Davis", assignment: "Cell Structure Diagram", score: 88, maxScore: 100 },
  { student: "Michael Chen", assignment: "Cell Structure Diagram", score: 95, maxScore: 100 },
  { student: "Sarah Wilson", assignment: "Cell Structure Diagram", score: null, maxScore: 100 },
  { student: "James Brown", assignment: "Cell Structure Diagram", score: 85, maxScore: 100 },
  { student: "Olivia Martin", assignment: "Cell Structure Diagram", score: 91, maxScore: 100 },
];

const tabs = [
  { id: "stream", label: "Stream" },
  { id: "classwork", label: "Classwork" },
  { id: "people", label: "People" },
  { id: "grades", label: "Grades" },
];

export default function TeacherClassPage() {
  const [activeTab, setActiveTab] = useState("stream");
  const [showAnnouncementModal, setShowAnnouncementModal] = useState(false);
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  return (
    <div className="max-w-5xl mx-auto">
      {/* Class Header */}
      <div
        className="rounded-lg p-6 text-white mb-6 relative overflow-hidden"
        style={{ backgroundColor: classInfo.color }}
      >
        <div className="relative z-10">
          <h1 className="text-2xl font-normal mb-1">{classInfo.name}</h1>
          <p className="text-white/90 text-sm">{classInfo.section}</p>
          <p className="text-white/80 text-xs mt-2">{classInfo.room}</p>
        </div>
        <div className="absolute right-6 bottom-6">
          <div className="bg-white/20 px-4 py-2 rounded-lg">
            <p className="text-xs text-white/80">Class code</p>
            <p className="text-lg font-medium">{classInfo.code}</p>
          </div>
        </div>
        {/* Decorative pattern */}
        <div className="absolute inset-0 opacity-10">
          <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
            <circle cx="80" cy="20" r="40" fill="white" />
            <circle cx="20" cy="80" r="30" fill="white" />
          </svg>
        </div>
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
          {/* Announcement Input */}
          <div className="bg-white rounded-lg border border-[#dadce0] p-4 mb-4 flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-[#1e8e3e] flex items-center justify-center text-white font-medium">
              SM
            </div>
            <button
              onClick={() => setShowAnnouncementModal(true)}
              className="flex-1 text-left text-[#5f6368] px-4 py-2 bg-[#f8f9fa] hover:bg-[#f1f3f4] rounded-full transition-colors"
            >
              Announce something to your class
            </button>
          </div>

          {/* Announcements */}
          <div className="space-y-4">
            {announcements.map((post) => (
              <div key={post.id} className="bg-white rounded-lg border border-[#dadce0] p-4">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-full bg-[#1e8e3e] flex items-center justify-center text-white font-medium flex-shrink-0">
                    {post.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-[#202124]">{post.author}</p>
                      <span className="text-xs text-[#5f6368]">{post.time}</span>
                    </div>
                    <p className="text-sm text-[#3c4043] mt-2">{post.content}</p>
                  </div>
                  <button className="p-2 hover:bg-[#f1f3f4] rounded-full">
                    <svg className="w-5 h-5 text-[#5f6368]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}
          </div>
        </TabContent>
      )}

      {/* Classwork Tab */}
      {activeTab === "classwork" && (
        <TabContent>
          <div className="mb-4">
            <Button onClick={() => setShowAssignmentModal(true)}>
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
              Create
            </Button>
          </div>

          <div className="space-y-2">
            {classworkItems.map((item) => (
              <Link key={item.id} href={`/teacher/class/0/assignment/${item.id}`}>
                <div className="bg-white rounded-lg border border-[#dadce0] p-4 hover:shadow-md transition-shadow flex items-center gap-4">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      item.type === "assignment"
                        ? "bg-[#1a73e8]"
                        : item.type === "quiz"
                        ? "bg-[#9334e6]"
                        : "bg-[#5f6368]"
                    } text-white`}
                  >
                    {item.type === "assignment" ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                      </svg>
                    ) : item.type === "quiz" ? (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8.228 9c.549-1.165 2.03-2 3.772-2 2.21 0 4 1.343 4 3 0 1.4-1.278 2.575-3.006 2.907-.542.104-.994.54-.994 1.093m0 3h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                      </svg>
                    ) : (
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                      </svg>
                    )}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#202124]">{item.title}</p>
                    <p className="text-xs text-[#5f6368]">
                      {item.dueDate || item.posted}
                      {item.points && ` · ${item.points} points`}
                    </p>
                  </div>
                  {item.turnedIn !== undefined && (
                    <div className="text-right">
                      <p className="text-sm font-medium text-[#1e8e3e]">
                        {item.turnedIn}/{item.assigned}
                      </p>
                      <p className="text-xs text-[#5f6368]">turned in</p>
                    </div>
                  )}
                </div>
              </Link>
            ))}
          </div>
        </TabContent>
      )}

      {/* People Tab */}
      {activeTab === "people" && (
        <TabContent>
          {/* Teacher Section */}
          <div className="mb-6">
            <h3 className="text-sm font-medium text-[#1a73e8] mb-3 pb-2 border-b border-[#1a73e8]">
              Teacher
            </h3>
            <div className="bg-white rounded-lg border border-[#dadce0] p-4 flex items-center gap-4">
              <div className="w-10 h-10 rounded-full bg-[#1e8e3e] flex items-center justify-center text-white font-medium">
                SM
              </div>
              <div>
                <p className="font-medium text-[#202124]">{classInfo.teacher}</p>
                <p className="text-sm text-[#5f6368]">sarah.miller@school.edu</p>
              </div>
            </div>
          </div>

          {/* Students Section */}
          <div>
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-[#1a73e8]">
              <h3 className="text-sm font-medium text-[#1a73e8]">
                Students ({students.length})
              </h3>
              <button className="p-2 hover:bg-[#f1f3f4] rounded-full">
                <svg className="w-5 h-5 text-[#1a73e8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M18 9v3m0 0v3m0-3h3m-3 0h-3m-2-5a4 4 0 11-8 0 4 4 0 018 0zM3 20a6 6 0 0112 0v1H3v-1z" />
                </svg>
              </button>
            </div>
            <div className="space-y-1">
              {students.map((student, index) => (
                <div
                  key={index}
                  className="bg-white rounded-lg border border-[#dadce0] p-4 flex items-center gap-4 hover:bg-[#f8f9fa] transition-colors"
                >
                  <div className="w-10 h-10 rounded-full bg-[#1a73e8] flex items-center justify-center text-white font-medium">
                    {student.avatar}
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-[#202124]">{student.name}</p>
                    <p className="text-sm text-[#5f6368]">{student.email}</p>
                  </div>
                  <span className="text-xs text-[#5f6368]">{student.lastActive}</span>
                  <button className="p-2 hover:bg-[#f1f3f4] rounded-full">
                    <svg className="w-5 h-5 text-[#5f6368]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </button>
                </div>
              ))}
            </div>
          </div>
        </TabContent>
      )}

      {/* Grades Tab */}
      {activeTab === "grades" && (
        <TabContent>
          <div className="bg-white rounded-lg border border-[#dadce0] overflow-hidden">
            <div className="p-4 border-b border-[#dadce0] flex items-center justify-between">
              <h3 className="font-medium text-[#202124]">Grade book</h3>
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
                  </svg>
                  Export
                </Button>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-[#f8f9fa] text-left">
                  <tr>
                    <th className="px-4 py-3 text-xs font-medium text-[#5f6368] uppercase">Student</th>
                    <th className="px-4 py-3 text-xs font-medium text-[#5f6368] uppercase">Assignment</th>
                    <th className="px-4 py-3 text-xs font-medium text-[#5f6368] uppercase text-right">Score</th>
                    <th className="px-4 py-3 text-xs font-medium text-[#5f6368] uppercase text-right">Grade</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#dadce0]">
                  {grades.map((grade, index) => (
                    <tr key={index} className="hover:bg-[#f8f9fa]">
                      <td className="px-4 py-3">
                        <div className="flex items-center gap-3">
                          <div className="w-8 h-8 rounded-full bg-[#1a73e8] flex items-center justify-center text-white text-xs font-medium">
                            {grade.student.split(" ").map((n) => n[0]).join("")}
                          </div>
                          <span className="text-sm font-medium text-[#202124]">{grade.student}</span>
                        </div>
                      </td>
                      <td className="px-4 py-3 text-sm text-[#3c4043]">{grade.assignment}</td>
                      <td className="px-4 py-3 text-sm text-right">
                        {grade.score !== null ? (
                          <span className="font-medium text-[#202124]">
                            {grade.score}/{grade.maxScore}
                          </span>
                        ) : (
                          <span className="text-[#5f6368]">Not turned in</span>
                        )}
                      </td>
                      <td className="px-4 py-3 text-right">
                        {grade.score !== null ? (
                          <span
                            className={`inline-block px-2 py-1 rounded text-xs font-medium ${
                              grade.score >= 90
                                ? "bg-[#e6f4ea] text-[#1e8e3e]"
                                : grade.score >= 80
                                ? "bg-[#e8f0fe] text-[#1a73e8]"
                                : grade.score >= 70
                                ? "bg-[#fef7e0] text-[#f9ab00]"
                                : "bg-[#fce8e6] text-[#d93025]"
                            }`}
                          >
                            {grade.score >= 90 ? "A" : grade.score >= 80 ? "B" : grade.score >= 70 ? "C" : "D"}
                          </span>
                        ) : (
                          <span className="text-[#5f6368]">—</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </TabContent>
      )}

      {/* Announcement Modal */}
      {showAnnouncementModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between p-4 border-b border-[#dadce0]">
              <h2 className="text-lg font-medium text-[#202124]">Announce to your class</h2>
              <button
                onClick={() => setShowAnnouncementModal(false)}
                className="p-2 hover:bg-[#f1f3f4] rounded-full"
              >
                <svg className="w-5 h-5 text-[#5f6368]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-4 space-y-4">
              <textarea
                value={announcement}
                onChange={(e) => setAnnouncement(e.target.value)}
                placeholder="Share with your class..."
                className="w-full h-32 px-4 py-3 border border-[#dadce0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a73e8] focus:border-transparent resize-none"
              />
              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setShowAnnouncementModal(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setShowAnnouncementModal(false)}>Post</Button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Create Assignment Modal */}
      {showAssignmentModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
            <div className="flex items-center justify-between p-4 border-b border-[#dadce0]">
              <h2 className="text-lg font-medium text-[#202124]">Create assignment</h2>
              <button
                onClick={() => setShowAssignmentModal(false)}
                className="p-2 hover:bg-[#f1f3f4] rounded-full"
              >
                <svg className="w-5 h-5 text-[#5f6368]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1">Title</label>
                <input
                  type="text"
                  placeholder="Assignment title"
                  className="w-full px-4 py-2 border border-[#dadce0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a73e8] focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-[#202124] mb-1">Instructions (optional)</label>
                <textarea
                  placeholder="Add instructions..."
                  className="w-full h-24 px-4 py-2 border border-[#dadce0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a73e8] focus:border-transparent resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-[#202124] mb-1">Points</label>
                  <input
                    type="number"
                    placeholder="100"
                    className="w-full px-4 py-2 border border-[#dadce0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a73e8] focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-[#202124] mb-1">Due date</label>
                  <input
                    type="date"
                    className="w-full px-4 py-2 border border-[#dadce0] rounded-lg focus:outline-none focus:ring-2 focus:ring-[#1a73e8] focus:border-transparent"
                  />
                </div>
              </div>
              <div className="flex justify-end gap-2">
                <Button variant="ghost" onClick={() => setShowAssignmentModal(false)}>
                  Cancel
                </Button>
                <Button onClick={() => setShowAssignmentModal(false)}>Create</Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
