"use client";

import React, { useState } from "react";
import AIPanel from "./AIPanel";

interface StepCardProps {
  step: number;
  icon: string;
  title: string;
  description: string;
  actionLabel: string;
  actionUrl: string;
  aiPrompt: string;
  isComplete: boolean;
  isCurrent: boolean;
  onComplete: () => void;
  children?: React.ReactNode;
}

export default function StepCard({
  step,
  icon,
  title,
  description,
  actionLabel,
  actionUrl,
  aiPrompt,
  isComplete,
  isCurrent,
  onComplete,
  children,
}: StepCardProps) {
  const [showAI, setShowAI] = useState(false);

  const toggleAI = () => {
    setShowAI((prev) => !prev);
  };

  return (
    <div
      id={`step-${step}`}
      className={`relative bg-white rounded-2xl border-2 p-6 transition-all duration-300 shadow-sm ${
        isComplete
          ? "border-accent-300 bg-accent-50/30 opacity-80"
          : isCurrent
          ? "border-primary-400 step-card-current"
          : "border-gray-200 hover:border-gray-300"
      }`}
      aria-label={`Step ${step}: ${title}${isComplete ? " (completed)" : isCurrent ? " (current step)" : ""}`}
    >
      {/* Completed overlay badge */}
      {isComplete && (
        <div
          className="absolute top-4 right-4 w-10 h-10 bg-accent-500 rounded-full flex items-center justify-center shadow-md"
          aria-label="Step completed"
          role="img"
        >
          <span className="text-white text-lg" aria-hidden="true">
            ✓
          </span>
        </div>
      )}

      {/* Current step indicator */}
      {isCurrent && !isComplete && (
        <div
          className="absolute top-4 right-4 flex items-center gap-1.5 bg-primary-50 text-primary-600 text-xs font-semibold px-2.5 py-1 rounded-full border border-primary-200"
          aria-label="This is your current step"
        >
          <span
            className="w-1.5 h-1.5 rounded-full bg-primary-500 animate-pulse"
            aria-hidden="true"
          />
          Current Step
        </div>
      )}

      {/* Card header */}
      <div className="flex items-start gap-4 mb-4">
        {/* Step number badge */}
        <div
          className={`flex-shrink-0 w-11 h-11 rounded-xl flex items-center justify-center font-black text-base ${
            isComplete
              ? "bg-accent-100 text-accent-700"
              : isCurrent
              ? "bg-primary-100 text-primary-700"
              : "bg-gray-100 text-gray-600"
          }`}
          aria-hidden="true"
        >
          {step}
        </div>

        <div className="flex-1">
          <div className="flex items-center gap-2 mb-1">
            <span className="text-2xl" aria-hidden="true">
              {icon}
            </span>
            <h3 className="text-lg font-bold text-gray-900">{title}</h3>
          </div>
          <p className="text-gray-500 text-sm">{description}</p>
        </div>
      </div>

      {/* Extra content (checklist, maps, etc.) */}
      {children && <div className="mb-4">{children}</div>}

      {/* Action buttons row */}
      <div className="flex flex-wrap gap-3 mt-5">
        {/* External action button */}
        <a
          href={actionUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl transition-all border-2 ${
            isComplete
              ? "border-accent-300 text-accent-700 bg-accent-50 hover:bg-accent-100"
              : "border-primary-400 text-primary-600 bg-primary-50 hover:bg-primary-100"
          }`}
          aria-label={`${actionLabel} — opens in a new tab`}
        >
          {actionLabel}
          <span aria-hidden="true">↗</span>
        </a>

        {/* Ask AI button */}
        <button
          onClick={toggleAI}
          aria-expanded={showAI}
          aria-controls={`ai-panel-${step}`}
          aria-label={`${showAI ? "Hide" : "Show"} AI assistant for ${title}`}
          className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl border-2 border-gray-200 text-gray-700 bg-white hover:bg-gray-50 hover:border-gray-300 transition-all"
        >
          <span aria-hidden="true">🤖</span>
          {showAI ? "Hide AI" : "Ask AI about this step"}
          <span
            aria-hidden="true"
            className={`transition-transform duration-200 ${showAI ? "rotate-180" : ""}`}
          >
            ▾
          </span>
        </button>

        {/* Mark complete button */}
        {!isComplete && (
          <button
            onClick={onComplete}
            aria-pressed={isComplete}
            aria-label={`Mark step ${step}: ${title} as complete`}
            className="inline-flex items-center gap-2 text-sm font-semibold px-4 py-2.5 rounded-xl bg-accent-500 text-white hover:bg-accent-600 transition-all shadow-sm hover:shadow-md ml-auto"
          >
            <span aria-hidden="true">✅</span>
            Mark Complete
          </button>
        )}

        {isComplete && (
          <button
            onClick={onComplete}
            aria-pressed={isComplete}
            aria-label={`Unmark step ${step}: ${title} as complete`}
            className="inline-flex items-center gap-2 text-sm font-medium px-3 py-2 rounded-xl bg-gray-100 text-gray-500 hover:bg-gray-200 transition-all ml-auto"
          >
            <span aria-hidden="true">↩</span>
            Undo
          </button>
        )}
      </div>

      {/* AI Panel */}
      {showAI && (
        <div
          id={`ai-panel-${step}`}
          className="mt-4 animate-slide-up"
          role="region"
          aria-label={`AI assistant panel for ${title}`}
        >
          <AIPanel stepContext={aiPrompt} stepTitle={title} />
        </div>
      )}
    </div>
  );
}
