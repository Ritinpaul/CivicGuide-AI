"use client";

import React, { useState } from "react";
import StepCard from "@/components/StepCard";
import ProgressBar from "@/components/ProgressBar";
import GoogleCalendarButton from "@/components/GoogleCalendarButton";

const JOURNEY_STEPS = [
  {
    step: 1,
    icon: "📋",
    title: "Voter Registration",
    description:
      "Check if you're registered and learn how to register in your state. Deadlines vary — don't miss yours!",
    actionLabel: "Check Registration Status",
    actionUrl: "https://vote.gov",
    aiPrompt:
      "Explain voter registration requirements, deadlines, and how to check registration status. Include information about online registration, same-day registration states, and what information is needed to register.",
  },
  {
    step: 2,
    icon: "🗳️",
    title: "Understanding the Ballot",
    description:
      "Learn about candidates, ballot measures, and propositions. Know what you're voting on before you go.",
    actionLabel: "Preview Sample Ballot",
    actionUrl: "https://ballotpedia.org",
    aiPrompt:
      "Explain what is typically on a ballot and how to research candidates and ballot measures. Describe the difference between federal, state, and local races, and what ballot propositions/initiatives are.",
  },
  {
    step: 3,
    icon: "📍",
    title: "Find Your Polling Place",
    description:
      "Locate your nearest polling station, check hours, and plan your route. Be prepared before Election Day.",
    actionLabel: "Find My Polling Place",
    actionUrl: "https://vote.gov/polling-place-locator",
    aiPrompt:
      "Explain how to find a polling place and what ID to bring. Include information about polling hours, accessibility accommodations, provisional ballots, and what to do if your polling place has changed.",
    hasMap: true,
  },
  {
    step: 4,
    icon: "✅",
    title: "Voting Day Checklist",
    description:
      "Everything you need to know before you walk in. Be prepared and confident on Election Day.",
    actionLabel: "Add Election Day to Calendar",
    actionUrl: "",
    aiPrompt:
      "What should I bring to vote and what are common mistakes to avoid on Election Day? Include tips for long lines, what happens if you make a mistake on your ballot, and how to handle problems at the polling place.",
    hasChecklist: true,
    hasCalendar: true,
  },
  {
    step: 5,
    icon: "🎉",
    title: "After You Vote",
    description:
      "Track your ballot and understand what happens next. Your vote is now part of the democratic process!",
    actionLabel: "Track My Ballot",
    actionUrl: "https://vote.gov/ballot-status",
    aiPrompt:
      "How do I track my ballot and when are election results announced? Explain the ballot counting process, when results are certified, and how to verify that your mail-in or absentee ballot was received.",
  },
];

const CHECKLIST_ITEMS = [
  "Government-issued photo ID",
  "Know your polling location and hours",
  "Research all ballot items in advance",
  "Plan your transportation to the polls",
  "Check if your state allows same-day registration",
  "Bring any required voter registration card",
];

export default function JourneyPage() {
  const [completedSteps, setCompletedSteps] = useState<Set<number>>(new Set());
  const [currentStep, setCurrentStep] = useState(1);
  const [checkedItems, setCheckedItems] = useState<Set<number>>(new Set());

  const toggleStep = (stepNum: number) => {
    setCompletedSteps((prev) => {
      const next = new Set(prev);
      if (next.has(stepNum)) {
        next.delete(stepNum);
      } else {
        next.add(stepNum);
        // Advance current step
        if (stepNum >= currentStep && stepNum < JOURNEY_STEPS.length) {
          setCurrentStep(stepNum + 1);
        }
      }
      return next;
    });
  };

  const toggleChecklistItem = (idx: number) => {
    setCheckedItems((prev) => {
      const next = new Set(prev);
      if (next.has(idx)) next.delete(idx);
      else next.add(idx);
      return next;
    });
  };

  const completedCount = completedSteps.size;

  return (
    <div className="max-w-4xl mx-auto px-4 py-10">
      {/* Page header */}
      <div className="text-center mb-10">
        <div className="inline-flex items-center gap-2 bg-primary-50 text-primary-700 border border-primary-200 rounded-full px-4 py-2 text-sm font-semibold mb-4">
          <span aria-hidden="true">🗳️</span>
          Your 5-Step Election Journey
        </div>
        <h1 className="text-3xl sm:text-4xl font-black text-gray-900 mb-3">
          From Registration to the Ballot Box
        </h1>
        <p className="text-gray-500 max-w-xl mx-auto">
          Complete each step at your own pace. Click{" "}
          <strong>Ask AI</strong> at any point to get personalized, nonpartisan
          guidance from your CivicGuide AI advisor.
        </p>
      </div>

      {/* Progress Bar */}
      <ProgressBar completed={completedCount} total={JOURNEY_STEPS.length} />

      {/* Steps */}
      <div className="space-y-6" role="list" aria-label="Election journey steps">
        {JOURNEY_STEPS.map((step) => (
          <div key={step.step} role="listitem">
            <StepCard
              step={step.step}
              icon={step.icon}
              title={step.title}
              description={step.description}
              actionLabel={step.actionLabel}
              actionUrl={step.actionUrl}
              aiPrompt={step.aiPrompt}
              isComplete={completedSteps.has(step.step)}
              isCurrent={currentStep === step.step}
              onComplete={() => toggleStep(step.step)}
            >
              {/* Step 3: Google Maps embed */}
              {step.hasMap && (
                <div className="mt-2 mb-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                    📍 Sample Polling Location Map
                  </p>
                  <div className="rounded-xl overflow-hidden border border-gray-200 shadow-sm">
                    <iframe
                      title="Sample polling location map"
                      src="https://maps.google.com/maps?q=local+government+office&t=&z=14&ie=UTF8&iwloc=&output=embed"
                      width="100%"
                      height="220"
                      style={{ border: 0 }}
                      allowFullScreen={false}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      aria-label="Google Map showing a sample local government polling location"
                    />
                  </div>
                  <p className="text-xs text-gray-400 mt-1.5" role="note">
                    Sample location — use vote.gov to find your exact polling
                    place.
                  </p>
                </div>
              )}

              {/* Step 4: Checklist */}
              {step.hasChecklist && (
                <div className="mt-2 mb-4">
                  <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
                    ✅ Voting Day Checklist
                  </p>
                  <ul className="space-y-2" role="list" aria-label="Voting day checklist">
                    {CHECKLIST_ITEMS.map((item, idx) => (
                      <li key={idx} className="checklist-item">
                        <button
                          onClick={() => toggleChecklistItem(idx)}
                          aria-pressed={checkedItems.has(idx)}
                          aria-label={`${checkedItems.has(idx) ? "Uncheck" : "Check"}: ${item}`}
                          className={`flex-shrink-0 w-5 h-5 rounded border-2 transition-all flex items-center justify-center ${
                            checkedItems.has(idx)
                              ? "bg-accent-500 border-accent-500"
                              : "border-gray-300 hover:border-primary-400"
                          }`}
                        >
                          {checkedItems.has(idx) && (
                            <span
                              className="text-white text-xs font-bold"
                              aria-hidden="true"
                            >
                              ✓
                            </span>
                          )}
                        </button>
                        <span
                          className={`text-sm ${
                            checkedItems.has(idx)
                              ? "line-through text-gray-400"
                              : "text-gray-700"
                          }`}
                        >
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-4">
                    <GoogleCalendarButton
                      eventTitle="Election Day - Don't Forget to Vote!"
                      date="20241105/20241106"
                      description="Time to exercise your right to vote! Find your polling place at vote.gov/polling-place-locator and check your registration at vote.gov."
                    />
                  </div>
                </div>
              )}
            </StepCard>
          </div>
        ))}
      </div>

      {/* Civic Readiness Score */}
      <div
        className="mt-10 bg-gradient-to-br from-primary-500 to-primary-700 rounded-2xl p-8 text-white text-center shadow-xl"
        aria-label={`Your civic readiness score: ${completedCount} out of 5 steps complete`}
      >
        <div className="text-5xl font-black mb-2">
          {completedCount}
          <span className="text-white/50">/5</span>
        </div>
        <p className="text-xl font-semibold mb-1">
          {completedCount === 5
            ? "🏆 You're Fully Civic-Ready!"
            : completedCount >= 3
            ? "🌟 Great Progress!"
            : completedCount > 0
            ? "📚 Keep Going!"
            : "🚀 Start Your Journey"}
        </p>
        <p className="text-white/70 text-sm">
          Your Civic Readiness: {completedCount} of 5 steps complete
        </p>

        {completedCount < 5 && (
          <a
            href={`#step-${currentStep}`}
            className="mt-5 inline-flex items-center gap-2 bg-white text-primary-600 font-semibold text-sm px-6 py-2.5 rounded-xl hover:bg-white/90 transition-all shadow-md"
            aria-label={`Continue to step ${currentStep}`}
          >
            Continue to Step {currentStep}
            <span aria-hidden="true">→</span>
          </a>
        )}

        {completedCount === 5 && (
          <div className="mt-5 space-y-3">
            <p className="text-white/80 text-sm">
              You&apos;re ready to vote! Share your readiness with others.
            </p>
            <div className="flex justify-center gap-3">
              <a
                href="https://vote.gov"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-white text-primary-600 font-semibold text-sm px-5 py-2 rounded-xl hover:bg-white/90 transition-all"
                aria-label="Go to vote.gov to take action (opens in new tab)"
              >
                Take Action at vote.gov ↗
              </a>
            </div>
          </div>
        )}
      </div>

      {/* Disclaimer */}
      <div
        className="mt-6 text-center text-xs text-gray-400 bg-gray-100 rounded-xl p-4"
        role="note"
      >
        <span aria-hidden="true">🔒</span> CivicGuide AI is 100% nonpartisan.
        We never endorse any candidate, party, or political viewpoint. All
        external links go to official government or established nonpartisan
        sources.
      </div>
    </div>
  );
}
