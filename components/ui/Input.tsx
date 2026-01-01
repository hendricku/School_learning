"use client";

import React from "react";

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  helperText?: string;
  variant?: "outlined" | "filled";
}

export default function Input({
  label,
  error,
  helperText,
  variant = "outlined",
  className = "",
  id,
  ...props
}: InputProps) {
  const inputId = id || label?.toLowerCase().replace(/\s+/g, "-");

  const baseClasses = variant === "outlined"
    ? "w-full px-3 py-2.5 rounded border border-[#dadce0] focus:border-[#1a73e8] focus:ring-2 focus:ring-[#e8f0fe]"
    : "w-full px-3 py-2.5 border-b-2 border-[#dadce0] bg-[#f1f3f4] focus:border-[#1a73e8] focus:bg-white";

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={inputId}
          className="block text-sm font-medium text-[#5f6368] mb-1.5"
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        className={`
          ${baseClasses}
          transition-all duration-200 focus:outline-none
          text-[#202124] placeholder:text-[#9aa0a6]
          ${error ? "border-[#d93025] focus:border-[#d93025] focus:ring-[#fce8e6]" : ""}
          ${className}
        `}
        {...props}
      />
      {error && <p className="mt-1.5 text-sm text-[#d93025]">{error}</p>}
      {helperText && !error && (
        <p className="mt-1.5 text-sm text-[#5f6368]">{helperText}</p>
      )}
    </div>
  );
}

interface TextareaProps
  extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
}

export function Textarea({
  label,
  error,
  className = "",
  id,
  ...props
}: TextareaProps) {
  const textareaId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={textareaId}
          className="block text-sm font-medium text-[#5f6368] mb-1.5"
        >
          {label}
        </label>
      )}
      <textarea
        id={textareaId}
        className={`
          w-full px-3 py-2.5 rounded border border-[#dadce0] 
          focus:border-[#1a73e8] focus:ring-2 focus:ring-[#e8f0fe]
          transition-all duration-200 focus:outline-none resize-none
          text-[#202124] placeholder:text-[#9aa0a6]
          ${error ? "border-[#d93025] focus:border-[#d93025] focus:ring-[#fce8e6]" : ""}
          ${className}
        `}
        rows={4}
        {...props}
      />
      {error && <p className="mt-1.5 text-sm text-[#d93025]">{error}</p>}
    </div>
  );
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  error?: string;
  options: { value: string; label: string }[];
}

export function Select({
  label,
  error,
  options,
  className = "",
  id,
  ...props
}: SelectProps) {
  const selectId = id || label?.toLowerCase().replace(/\s+/g, "-");

  return (
    <div className="w-full">
      {label && (
        <label
          htmlFor={selectId}
          className="block text-sm font-medium text-[#5f6368] mb-1.5"
        >
          {label}
        </label>
      )}
      <select
        id={selectId}
        className={`
          w-full px-3 py-2.5 rounded border border-[#dadce0]
          focus:border-[#1a73e8] focus:ring-2 focus:ring-[#e8f0fe]
          transition-all duration-200 focus:outline-none
          bg-white text-[#202124]
          ${error ? "border-[#d93025] focus:border-[#d93025] focus:ring-[#fce8e6]" : ""}
          ${className}
        `}
        {...props}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {error && <p className="mt-1.5 text-sm text-[#d93025]">{error}</p>}
    </div>
  );
}
