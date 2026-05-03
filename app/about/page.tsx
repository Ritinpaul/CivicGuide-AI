import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-14">
      {/* Hero */}
      <div className="text-center mb-16">
        <div className="w-20 h-20 hero-gradient rounded-3xl flex items-center justify-center text-4xl mx-auto mb-6 shadow-lg">
          <span aria-hidden="true">🗳️</span>
        </div>
        <h1 className="text-4xl font-black text-gray-900 mb-4">
          About CivicGuide AI
        </h1>
        <p className="text-xl text-gray-500 max-w-2xl mx-auto">
          An AI-powered, nonpartisan civic education platform built to empower
          every citizen — especially first-time voters — to participate
          confidently in democracy.
        </p>
      </div>

      {/* What is CivicGuide AI */}
      <section
        className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8"
        aria-label="What is CivicGuide AI"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <span aria-hidden="true">💡</span>
          What is CivicGuide AI?
        </h2>
        <p className="text-gray-600 leading-relaxed mb-4">
          CivicGuide AI is an interactive civic education platform that guides
          users through a structured 5-step election journey. Unlike traditional
          chatbots, it provides a <strong>structured journey engine</strong>{" "}
          with AI support at every step — from voter registration all the way to
          ballot tracking after Election Day.
        </p>
        <p className="text-gray-600 leading-relaxed">
          Our AI advisor, powered by{" "}
          <strong className="text-[#1a73e8]">Google Gemini</strong>, answers
          questions in plain language, cites official government sources, and
          stays strictly nonpartisan. We&apos;re designed for first-time voters,
          naturalized citizens, students, and anyone who wants to make sense of
          the voting process.
        </p>
      </section>

      {/* How It Works */}
      <section
        className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8"
        aria-label="How CivicGuide AI works"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <span aria-hidden="true">⚙️</span>
          How It Works
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {[
            {
              step: "01",
              icon: "🎯",
              title: "Choose Your Step",
              desc: "Navigate our 5-step election journey. You can jump to any step — there are no locks or prerequisites.",
              color: "text-[#1a73e8]",
              bg: "bg-blue-50",
            },
            {
              step: "02",
              icon: "🤖",
              title: "Ask AI",
              desc: "Each step has a built-in CivicGuide AI assistant. Ask anything — the AI explains it clearly and cites official sources.",
              color: "text-[#34a853]",
              bg: "bg-green-50",
            },
            {
              step: "03",
              icon: "✅",
              title: "Take Action",
              desc: "Use official links to register at vote.gov, find your polling place, preview ballots at ballotpedia.org, and track your vote.",
              color: "text-[#ea4335]",
              bg: "bg-red-50",
            },
          ].map((item) => (
            <div key={item.step} className="text-center p-4">
              <div
                className={`w-14 h-14 ${item.bg} rounded-2xl flex items-center justify-center text-2xl mx-auto mb-3`}
                aria-hidden="true"
              >
                {item.icon}
              </div>
              <div
                className={`text-xs font-bold ${item.color} tracking-widest uppercase mb-1`}
              >
                Step {item.step}
              </div>
              <h3 className="font-bold text-gray-900 mb-2">{item.title}</h3>
              <p className="text-gray-500 text-sm">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack */}
      <section
        className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8"
        aria-label="Technology stack"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <span aria-hidden="true">🛠️</span>
          Technology Stack
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[
            {
              icon: "🧠",
              name: "Google Gemini AI",
              desc: "Powers the nonpartisan CivicGuide AI advisor via the @google/generative-ai SDK",
              link: "https://ai.google.dev",
              color: "#4285f4",
            },
            {
              icon: "☁️",
              name: "Google Cloud Run",
              desc: "Serverless container deployment for auto-scaling without infrastructure management",
              link: "https://cloud.google.com/run",
              color: "#34a853",
            },
            {
              icon: "🗺️",
              name: "Google Maps",
              desc: "Embedded maps to help users visualize polling locations in their area",
              link: "https://maps.google.com",
              color: "#ea4335",
            },
            {
              icon: "📅",
              name: "Google Calendar",
              desc: "One-click Election Day reminders using the Calendar event TEMPLATE URL",
              link: "https://calendar.google.com",
              color: "#fbbc04",
            },
            {
              icon: "⚡",
              name: "Next.js 14",
              desc: "App Router with React Server Components and streaming API routes",
              link: "https://nextjs.org",
              color: "#000000",
            },
            {
              icon: "🎨",
              name: "Tailwind CSS",
              desc: "Utility-first styling with custom civic design tokens and animations",
              link: "https://tailwindcss.com",
              color: "#06b6d4",
            },
          ].map((tech) => (
            <a
              key={tech.name}
              href={tech.link}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-3 p-4 rounded-xl border border-gray-100 hover:border-gray-200 hover:shadow-sm transition-all group"
              aria-label={`${tech.name}: ${tech.desc} (opens in new tab)`}
            >
              <span className="text-2xl flex-shrink-0 group-hover:scale-110 transition-transform">
                {tech.icon}
              </span>
              <div>
                <p
                  className="font-semibold text-sm mb-0.5"
                  style={{ color: tech.color }}
                >
                  {tech.name}
                </p>
                <p className="text-gray-500 text-xs leading-relaxed">
                  {tech.desc}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Nonpartisan Pledge */}
      <section
        className="bg-gradient-to-br from-[#1a73e8] to-[#1557b0] rounded-2xl p-8 mb-8 text-white"
        aria-label="Nonpartisan pledge"
      >
        <h2 className="text-2xl font-bold mb-4 flex items-center gap-2">
          <span aria-hidden="true">🤝</span>
          Our Nonpartisan Pledge
        </h2>
        <div className="space-y-3 text-white/90">
          <p className="flex items-start gap-2">
            <span aria-hidden="true" className="mt-1 flex-shrink-0">✅</span>
            <span>
              CivicGuide AI <strong>never</strong> endorses, promotes, or
              criticizes any political candidate, party, or political position.
            </span>
          </p>
          <p className="flex items-start gap-2">
            <span aria-hidden="true" className="mt-1 flex-shrink-0">✅</span>
            <span>
              Our AI is explicitly instructed to remain neutral and cite only
              official government sources like <strong>vote.gov</strong> and{" "}
              <strong>usa.gov</strong>.
            </span>
          </p>
          <p className="flex items-start gap-2">
            <span aria-hidden="true" className="mt-1 flex-shrink-0">✅</span>
            <span>
              We redirect candidate-specific questions to{" "}
              <strong>ballotpedia.org</strong>, a trusted nonpartisan research
              organization.
            </span>
          </p>
          <p className="flex items-start gap-2">
            <span aria-hidden="true" className="mt-1 flex-shrink-0">✅</span>
            <span>
              CivicGuide AI is <strong>free, accessible, and open</strong> — no
              account required, no data sold.
            </span>
          </p>
        </div>
      </section>

      {/* Architecture */}
      <section
        className="bg-white rounded-2xl shadow-sm border border-gray-200 p-8 mb-8"
        aria-label="Architecture overview"
      >
        <h2 className="text-2xl font-bold text-gray-900 mb-4 flex items-center gap-2">
          <span aria-hidden="true">🏗️</span>
          Architecture Overview
        </h2>
        <p className="text-gray-600 leading-relaxed">
          CivicGuide AI is built as a Next.js 14 application deployed to Google
          Cloud Run via a multi-stage Docker container. The frontend uses React
          Server Components for fast page loads and client components only where
          interactivity is needed. The <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">/api/chat</code>{" "}
          route streams Gemini responses using the{" "}
          <code className="bg-gray-100 px-1.5 py-0.5 rounded text-sm">@google/generative-ai</code>{" "}
          SDK, keeping all API keys server-side. Google Maps and Google Calendar
          integrations are embedded via iframe and URL template patterns
          respectively, requiring no additional credentials. The entire
          deployment runs on Google infrastructure — Cloud Run handles
          auto-scaling from zero, making it cost-effective and production-ready.
        </p>
      </section>

      {/* CTA */}
      <div className="text-center">
        <Link
          href="/journey"
          className="btn-primary text-lg px-10 py-4 shadow-lg"
          aria-label="Start your 5-step election journey"
        >
          <span aria-hidden="true">🗳️</span>
          Start Your Election Journey
          <span aria-hidden="true">→</span>
        </Link>
        <p className="text-gray-400 text-sm mt-4">
          No account required. 100% free. 100% nonpartisan.
        </p>
      </div>
    </div>
  );
}
