import React from "react";

const Spinner = ({ className = "" }) => (
  <svg className={`animate-spin ${className}`} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"></path>
  </svg>
);

export function LoaderOverlay({ fullScreen = false }) {
  const baseClasses = "flex items-center justify-center bg-background/80 backdrop-blur-sm";
  const containerClasses = fullScreen
    ? `fixed inset-0 z-50 ${baseClasses}`
    : `absolute inset-0 rounded-lg ${baseClasses}`;

  return (
    <div className={containerClasses}>
      <div className="flex flex-col items-center gap-3">
        <Spinner className="w-10 h-10 text-primary" />
      </div>
    </div>
  );
}
