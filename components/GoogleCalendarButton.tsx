"use client";

import React from "react";

interface GoogleCalendarButtonProps {
  eventTitle: string;
  date: string;
  description: string;
  className?: string;
}

export default function GoogleCalendarButton({
  eventTitle,
  date,
  description,
  className = "",
}: GoogleCalendarButtonProps) {
  const calendarUrl = new URL(
    "https://calendar.google.com/calendar/render"
  );
  calendarUrl.searchParams.set("action", "TEMPLATE");
  calendarUrl.searchParams.set("text", eventTitle);
  calendarUrl.searchParams.set("dates", date);
  calendarUrl.searchParams.set("details", description);

  return (
    <a
      href={calendarUrl.toString()}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Add to Google Calendar: ${eventTitle}`}
      className={`inline-flex items-center gap-2 bg-white text-[#1a73e8] border-2 border-[#1a73e8] font-semibold px-5 py-2.5 rounded-xl hover:bg-[#e8f0fe] transition-all text-sm shadow-sm hover:shadow-md ${className}`}
    >
      <span aria-hidden="true">📅</span>
      Add to Google Calendar
    </a>
  );
}
