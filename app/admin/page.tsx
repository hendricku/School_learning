"use client";

import React, { useState } from "react";
import Link from "next/link";
import Button from "@/components/ui/Button";

const stats = [
  { label: "Total Users", value: "1,248", change: "+24 this week", icon: "users", color: "#8ab4f8" },
  { label: "Total Classes", value: "186", change: "+12 this week", icon: "classes", color: "#81c995" },
  { label: "Active Teachers", value: "42", change: "+3 pending", icon: "teachers", color: "#fcad70" },
  { label: "Active Students", value: "1,206", change: "+21 this week", icon: "students", color: "#c58af9" },
];

const pendingTeachers = [
  { id: 1, name: "Dr. Emily Watson", email: "emily.w@school.edu", subject: "Chemistry", applied: "2 hours ago" },
  { id: 2, name: "Prof. James Lee", email: "james.l@school.edu", subject: "Physics", applied: "5 hours ago" },
  { id: 3, name: "Sarah Martinez", email: "sarah.m@school.edu", subject: "History", applied: "1 day ago" },
];

const recentUsers = [
  { name: "Alex Johnson", email: "alex.j@school.edu", role: "Student", joined: "2 hours ago", status: "active" },
  { name: "Emily Davis", email: "emily.d@school.edu", role: "Student", joined: "5 hours ago", status: "active" },
  { name: "Dr. Sarah Miller", email: "sarah.m@school.edu", role: "Teacher", joined: "1 day ago", status: "active" },
  { name: "Michael Chen", email: "michael.c@school.edu", role: "Student", joined: "2 days ago", status: "inactive" },
  { name: "James Brown", email: "james.b@school.edu", role: "Student", joined: "3 days ago", status: "active" },
];

const recentClasses = [
  { name: "Biology 101", teacher: "Dr. Sarah Miller", students: 28, created: "Dec 20, 2025" },
  { name: "AP Mathematics", teacher: "Prof. John Smith", students: 24, created: "Dec 18, 2025" },
  { name: "World History", teacher: "Ms. Emily Davis", students: 32, created: "Dec 15, 2025" },
  { name: "Chemistry Lab", teacher: "Dr. Robert Lee", students: 18, created: "Dec 12, 2025" },
];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState<"users" | "classes" | "approvals">("users");

  return (
    <div className="max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="mb-6">
        <h1 className="text-2xl font-normal text-white">Admin Dashboard</h1>
        <p className="text-[#9aa0a6] mt-1">Platform overview and management</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {stats.map((stat, index) => (
          <div key={index} className="bg-[#303134] rounded-lg p-4 border border-[#3c4043]">
            <div className="flex items-center justify-between mb-3">
              <div
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: `${stat.color}20` }}
              >
                {stat.icon === "users" && (
                  <svg className="w-5 h-5" style={{ color: stat.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                  </svg>
                )}
                {stat.icon === "classes" && (
                  <svg className="w-5 h-5" style={{ color: stat.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                  </svg>
                )}
                {stat.icon === "teachers" && (
                  <svg className="w-5 h-5" style={{ color: stat.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                  </svg>
                )}
                {stat.icon === "students" && (
                  <svg className="w-5 h-5" style={{ color: stat.color }} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z" />
                  </svg>
                )}
              </div>
            </div>
            <p className="text-2xl font-medium text-white">{stat.value}</p>
            <div className="flex items-center justify-between mt-1">
              <p className="text-sm text-[#9aa0a6]">{stat.label}</p>
              <p className="text-xs text-[#81c995]">{stat.change}</p>
            </div>
          </div>
        ))}
      </div>

      {/* Teacher Approvals Alert */}
      {pendingTeachers.length > 0 && (
        <div className="bg-[#3c3000] border border-[#f9ab00] rounded-lg p-4 mb-6 flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-[#f9ab00] flex items-center justify-center flex-shrink-0">
            <svg className="w-5 h-5 text-[#202124]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-[#f9ab00]">{pendingTeachers.length} pending teacher approvals</p>
            <p className="text-xs text-[#9aa0a6]">Review and approve teacher registration requests</p>
          </div>
          <Link href="/admin/approvals">
            <Button size="sm" className="bg-[#f9ab00] hover:bg-[#f9ab00]/90 text-[#202124]">
              Review
            </Button>
          </Link>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 mb-6 border-b border-[#3c4043]">
        {[
          { id: "users", label: "Recent Users" },
          { id: "classes", label: "Classes" },
          { id: "approvals", label: "Teacher Approvals" },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as "users" | "classes" | "approvals")}
            className={`px-4 py-3 text-sm font-medium transition-colors relative ${
              activeTab === tab.id
                ? "text-[#8ab4f8]"
                : "text-[#9aa0a6] hover:text-white"
            }`}
          >
            {tab.label}
            {tab.id === "approvals" && (
              <span className="ml-2 px-2 py-0.5 text-xs bg-[#f28b82] text-[#202124] rounded-full">
                {pendingTeachers.length}
              </span>
            )}
            {activeTab === tab.id && (
              <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#8ab4f8]" />
            )}
          </button>
        ))}
      </div>

      {/* Users Tab */}
      {activeTab === "users" && (
        <div className="bg-[#303134] rounded-lg border border-[#3c4043] overflow-hidden">
          <div className="p-4 border-b border-[#3c4043] flex items-center justify-between">
            <h3 className="font-medium text-white">Recent Users</h3>
            <Link href="/admin/users" className="text-sm text-[#8ab4f8] hover:underline">
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#202124]">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#9aa0a6] uppercase">User</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#9aa0a6] uppercase">Role</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#9aa0a6] uppercase">Status</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#9aa0a6] uppercase">Joined</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-[#9aa0a6] uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3c4043]">
                {recentUsers.map((user, index) => (
                  <tr key={index} className="hover:bg-[#3c4043]/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-[#8ab4f8] flex items-center justify-center text-[#202124] text-xs font-medium">
                          {user.name.split(" ").map((n) => n[0]).join("")}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{user.name}</p>
                          <p className="text-xs text-[#9aa0a6]">{user.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-block px-2 py-1 text-xs rounded ${
                        user.role === "Teacher"
                          ? "bg-[#81c995]/20 text-[#81c995]"
                          : "bg-[#8ab4f8]/20 text-[#8ab4f8]"
                      }`}>
                        {user.role}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <span className={`inline-flex items-center gap-1 text-xs ${
                        user.status === "active" ? "text-[#81c995]" : "text-[#9aa0a6]"
                      }`}>
                        <span className={`w-2 h-2 rounded-full ${
                          user.status === "active" ? "bg-[#81c995]" : "bg-[#9aa0a6]"
                        }`} />
                        {user.status}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-sm text-[#9aa0a6]">{user.joined}</td>
                    <td className="px-4 py-3 text-right">
                      <button className="p-1 hover:bg-[#3c4043] rounded">
                        <svg className="w-5 h-5 text-[#9aa0a6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Classes Tab */}
      {activeTab === "classes" && (
        <div className="bg-[#303134] rounded-lg border border-[#3c4043] overflow-hidden">
          <div className="p-4 border-b border-[#3c4043] flex items-center justify-between">
            <h3 className="font-medium text-white">All Classes</h3>
            <Link href="/admin/classes" className="text-sm text-[#8ab4f8] hover:underline">
              View all
            </Link>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-[#202124]">
                <tr>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#9aa0a6] uppercase">Class</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#9aa0a6] uppercase">Teacher</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#9aa0a6] uppercase">Students</th>
                  <th className="px-4 py-3 text-left text-xs font-medium text-[#9aa0a6] uppercase">Created</th>
                  <th className="px-4 py-3 text-right text-xs font-medium text-[#9aa0a6] uppercase">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#3c4043]">
                {recentClasses.map((classItem, index) => (
                  <tr key={index} className="hover:bg-[#3c4043]/50">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded bg-[#81c995]/20 flex items-center justify-center">
                          <svg className="w-4 h-4 text-[#81c995]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
                          </svg>
                        </div>
                        <p className="text-sm font-medium text-white">{classItem.name}</p>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-sm text-[#9aa0a6]">{classItem.teacher}</td>
                    <td className="px-4 py-3 text-sm text-[#9aa0a6]">{classItem.students}</td>
                    <td className="px-4 py-3 text-sm text-[#9aa0a6]">{classItem.created}</td>
                    <td className="px-4 py-3 text-right">
                      <button className="p-1 hover:bg-[#3c4043] rounded">
                        <svg className="w-5 h-5 text-[#9aa0a6]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 5v.01M12 12v.01M12 19v.01" />
                        </svg>
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Teacher Approvals Tab */}
      {activeTab === "approvals" && (
        <div className="space-y-4">
          {pendingTeachers.map((teacher) => (
            <div
              key={teacher.id}
              className="bg-[#303134] rounded-lg border border-[#3c4043] p-4 flex items-center gap-4"
            >
              <div className="w-12 h-12 rounded-full bg-[#fcad70]/20 flex items-center justify-center flex-shrink-0">
                <span className="text-[#fcad70] font-medium">
                  {teacher.name.split(" ").map((n) => n[0]).join("")}
                </span>
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-white">{teacher.name}</p>
                <p className="text-xs text-[#9aa0a6]">{teacher.email}</p>
                <p className="text-xs text-[#9aa0a6] mt-1">Subject: {teacher.subject} · Applied {teacher.applied}</p>
              </div>
              <div className="flex items-center gap-2">
                <Button size="sm" variant="outline" className="border-[#3c4043] text-[#9aa0a6] hover:bg-[#3c4043] hover:text-white">
                  View Profile
                </Button>
                <Button size="sm" className="bg-[#81c995] hover:bg-[#81c995]/90 text-[#202124]">
                  Approve
                </Button>
                <Button size="sm" className="bg-[#f28b82] hover:bg-[#f28b82]/90 text-[#202124]">
                  Reject
                </Button>
              </div>
            </div>
          ))}

          {pendingTeachers.length === 0 && (
            <div className="bg-[#303134] rounded-lg border border-[#3c4043] p-8 text-center">
              <svg className="w-12 h-12 text-[#3c4043] mx-auto mb-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              <p className="text-[#9aa0a6]">No pending teacher approvals</p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
