"use client";

import React from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "danger" | "ghost" | "text";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  children: React.ReactNode;
  fullWidth?: boolean;
  icon?: React.ReactNode;
}

const variantClasses: Record<ButtonVariant, string> = {
  primary:
    "bg-[#1a73e8] text-white hover:bg-[#1557b0] hover:shadow-md focus:ring-[#1a73e8]",
  secondary:
    "bg-[#e8f0fe] text-[#1a73e8] hover:bg-[#d2e3fc] focus:ring-[#1a73e8]",
  outline:
    "border border-[#dadce0] text-[#3c4043] hover:bg-[#f1f3f4] focus:ring-[#1a73e8]",
  danger: "bg-[#d93025] text-white hover:bg-[#b3261e] focus:ring-[#d93025]",
  ghost: "text-[#5f6368] hover:bg-[#f1f3f4] focus:ring-[#1a73e8]",
  text: "text-[#1a73e8] hover:bg-[#e8f0fe] focus:ring-[#1a73e8]",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 text-sm",
  md: "px-4 py-2 text-sm",
  lg: "px-6 py-2.5 text-base",
};

export default function Button({
  variant = "primary",
  size = "md",
  children,
  fullWidth = false,
  icon,
  className = "",
  disabled,
  ...props
}: ButtonProps) {
  return (
    <button
      className={`
        inline-flex items-center justify-center gap-2 font-medium rounded-md
        transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2
        ${disabled ? "opacity-50 cursor-not-allowed" : ""}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      disabled={disabled}
      {...props}
    >
      {icon && <span className="w-5 h-5">{icon}</span>}
      {children}
    </button>
  );
}
