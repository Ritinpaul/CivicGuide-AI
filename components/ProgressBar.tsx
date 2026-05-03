"use client";

import React from "react";

interface ProgressBarProps {
  completed: number;
  total: number;
}

export default function ProgressBar({ completed, total }: ProgressBarProps) {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);
  const isComplete = percentage === 100;

  return (
    <div
      className="bg-white rounded-2xl shadow-sm border border-gray-200 p-5 mb-6"
      aria-label={`Civic readiness progress: ${completed} of ${total} steps complete`}
    >
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-sm font-semibold text-gray-700">
            Step{" "}
            <span className="text-primary-500 font-bold">{completed}</span> of{" "}
            <span className="font-bold">{total}</span> complete
          </p>
          <p className="text-xs text-gray-400 mt-0.5">
            Your Civic Readiness Journey
          </p>
        </div>

        <div
          className={`text-2xl font-black tabular-nums ${
            isComplete ? "text-accent-500" : "text-primary-500"
          }`}
          aria-label={`${percentage}% complete`}
        >
          {percentage}%
        </div>
      </div>

      {/* Progress track */}
      <div
        role="progressbar"
        aria-valuenow={percentage}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label={`${percentage}% of your election journey complete`}
        className="relative h-4 bg-gray-100 rounded-full overflow-hidden"
      >
        <div
          className={`h-full rounded-full progress-bar-fill transition-all duration-700 ease-out ${
            isComplete
              ? "bg-gradient-to-r from-accent-400 to-accent-500"
              : "bg-gradient-to-r from-primary-400 to-primary-500"
          }`}
          style={{ width: `${percentage}%` }}
        />

        {/* Shimmer effect */}
        {percentage > 0 && percentage < 100 && (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"
            style={{
              backgroundSize: "200% 100%",
            }}
          />
        )}
      </div>

      {/* Step dots */}
      <div className="flex justify-between mt-3 px-0.5">
        {Array.from({ length: total }, (_, i) => i + 1).map((step) => (
          <div
            key={step}
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center text-xs font-bold transition-all duration-300 ${
              step <= completed
                ? "border-accent-500 bg-accent-500 text-white"
                : "border-gray-300 bg-white text-gray-400"
            }`}
            aria-label={`Step ${step} ${step <= completed ? "complete" : "incomplete"}`}
          >
            {step <= completed ? "✓" : step}
          </div>
        ))}
      </div>

      {/* Completion badge */}
      {isComplete && (
        <div
          className="mt-4 flex items-center justify-center gap-2 text-accent-600 font-semibold text-sm animate-fade-in"
          role="status"
          aria-live="polite"
        >
          <span aria-hidden="true">🎉</span>
          Congratulations! You&apos;re fully civic-ready!
          <span aria-hidden="true">🎉</span>
        </div>
      )}

      {/* Readiness label */}
      <div className="mt-3 text-center">
        <span
          className={`text-xs font-semibold px-3 py-1 rounded-full ${
            isComplete
              ? "bg-accent-50 text-accent-700"
              : percentage >= 60
              ? "bg-primary-50 text-primary-700"
              : "bg-gray-100 text-gray-600"
          }`}
        >
          {isComplete
            ? "🏆 Fully Civic-Ready"
            : percentage >= 60
            ? "🌟 Almost There!"
            : percentage > 0
            ? "📚 Learning in Progress"
            : "🚀 Ready to Begin"}
        </span>
      </div>
    </div>
  );
}
