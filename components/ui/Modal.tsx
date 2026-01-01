"use client";

import React from "react";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  children: React.ReactNode;
  size?: "sm" | "md" | "lg" | "xl";
}

const sizeClasses = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
  xl: "max-w-xl",
};

export default function Modal({
  isOpen,
  onClose,
  title,
  children,
  size = "md",
}: ModalProps) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 transition-opacity"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="flex min-h-full items-center justify-center p-4">
        <div
          className={`
            relative w-full ${sizeClasses[size]} bg-white rounded-lg shadow-xl
            transform transition-all
          `}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-[#dadce0]">
            <h3 className="text-lg font-medium text-[#202124]">{title}</h3>
            <button
              onClick={onClose}
              className="p-2 rounded-full text-[#5f6368] hover:bg-[#f1f3f4] transition-colors"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          {/* Content */}
          <div className="px-6 py-4">{children}</div>
        </div>
      </div>
    </div>
  );
}

// Create Class Modal
interface CreateClassModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function CreateClassModal({ isOpen, onClose }: CreateClassModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create class" size="md">
      <div className="space-y-4">
        <div>
          <label className="block text-sm text-[#5f6368] mb-1">
            Class name (required)
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border-b-2 border-[#dadce0] focus:border-[#1a73e8] focus:outline-none transition-colors"
            placeholder="Class name"
          />
        </div>
        <div>
          <label className="block text-sm text-[#5f6368] mb-1">Section</label>
          <input
            type="text"
            className="w-full px-3 py-2 border-b-2 border-[#dadce0] focus:border-[#1a73e8] focus:outline-none transition-colors"
            placeholder="Section"
          />
        </div>
        <div>
          <label className="block text-sm text-[#5f6368] mb-1">Subject</label>
          <input
            type="text"
            className="w-full px-3 py-2 border-b-2 border-[#dadce0] focus:border-[#1a73e8] focus:outline-none transition-colors"
            placeholder="Subject"
          />
        </div>
        <div>
          <label className="block text-sm text-[#5f6368] mb-1">Room</label>
          <input
            type="text"
            className="w-full px-3 py-2 border-b-2 border-[#dadce0] focus:border-[#1a73e8] focus:outline-none transition-colors"
            placeholder="Room"
          />
        </div>
      </div>
      <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-[#dadce0]">
        <button
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium text-[#1a73e8] hover:bg-[#e8f0fe] rounded transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium text-white bg-[#1a73e8] hover:bg-[#1557b0] rounded transition-colors"
        >
          Create
        </button>
      </div>
    </Modal>
  );
}

// Join Class Modal
interface JoinClassModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function JoinClassModal({ isOpen, onClose }: JoinClassModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Join class" size="md">
      <div className="space-y-4">
        <p className="text-sm text-[#5f6368]">
          Ask your teacher for the class code, then enter it here.
        </p>
        <div>
          <label className="block text-sm text-[#5f6368] mb-1">
            Class code
          </label>
          <input
            type="text"
            className="w-full px-3 py-2 border-b-2 border-[#dadce0] focus:border-[#1a73e8] focus:outline-none transition-colors text-lg tracking-wider"
            placeholder="Class code"
          />
        </div>
        <div className="bg-[#f1f3f4] rounded-lg p-4 text-sm text-[#5f6368]">
          <p className="font-medium text-[#202124] mb-2">To sign in with a class code</p>
          <ul className="list-disc list-inside space-y-1">
            <li>Use an authorized account</li>
            <li>Use a class code with 5-7 letters or numbers, and no spaces or symbols</li>
          </ul>
        </div>
      </div>
      <div className="flex justify-end gap-2 mt-6 pt-4 border-t border-[#dadce0]">
        <button
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium text-[#1a73e8] hover:bg-[#e8f0fe] rounded transition-colors"
        >
          Cancel
        </button>
        <button
          onClick={onClose}
          className="px-4 py-2 text-sm font-medium text-white bg-[#1a73e8] hover:bg-[#1557b0] rounded transition-colors"
        >
          Join
        </button>
      </div>
    </Modal>
  );
}
