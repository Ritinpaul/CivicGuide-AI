import Link from "next/link";
import GoogleCalendarButton from "@/components/GoogleCalendarButton";

export default function HomePage() {
  return (
    <>
      {/* ─── Hero Section ─────────────────────────────────────── */}
      <section
        aria-label="Hero section"
        className="hero-gradient text-white py-24 px-4 relative overflow-hidden"
      >
        {/* Background decorative elements */}
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 80%, white 1px, transparent 1px), radial-gradient(circle at 80% 20%, white 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        <div
          aria-hidden="true"
          className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2"
        />
        <div
          aria-hidden="true"
          className="absolute bottom-0 left-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 -translate-x-1/2"
        />

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <div className="inline-flex items-center gap-2 bg-white/15 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm font-medium mb-6 animate-fade-in">
            <span aria-hidden="true">🇺🇸</span>
            <span>Nonpartisan Civic Education Platform</span>
            <span aria-hidden="true">✨</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black mb-6 leading-tight animate-slide-up">
            Your Election Journey
            <br />
            <span className="text-yellow-300">Starts Here</span>
          </h1>

          <p className="text-xl text-white/85 mb-10 max-w-2xl mx-auto animate-slide-up">
            Understand every step of the voting process — from registration to
            ballot tracking — guided by your personal AI advisor powered by
            Google Gemini.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center animate-slide-up">
            <Link
              href="/journey"
              className="btn-primary text-lg px-8 py-4 shadow-xl"
              aria-label="Begin your 5-step election journey"
            >
              <span aria-hidden="true">🗳️</span>
              Begin Your Journey
              <span aria-hidden="true">→</span>
            </Link>

            <GoogleCalendarButton
              eventTitle="Election Day - Don't Forget to Vote!"
              date="20241105/20241106"
              description="Time to exercise your right to vote! Visit vote.gov for your polling place and check your registration status."
            />
          </div>

          {/* Stats bar */}
          <div
            className="stats-bar rounded-2xl p-4 mt-14 inline-flex flex-wrap gap-6 justify-center animate-fade-in"
            aria-label="Platform statistics"
          >
            {[
              { icon: "📋", stat: "5 Steps", desc: "Complete Journey" },
              { icon: "🤖", stat: "AI-Powered", desc: "Google Gemini" },
              { icon: "🌐", stat: "10+ Languages", desc: "Coming Soon" },
              { icon: "💚", stat: "100% Free", desc: "Always" },
            ].map((item) => (
              <div
                key={item.stat}
                className="flex items-center gap-2 text-sm"
                aria-label={`${item.stat} — ${item.desc}`}
              >
                <span className="text-xl" aria-hidden="true">
                  {item.icon}
                </span>
                <div className="text-left">
                  <div className="font-bold">{item.stat}</div>
                  <div className="text-white/60 text-xs">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Feature Cards ────────────────────────────────────── */}
      <section
        aria-label="Platform features"
        className="py-20 px-4 max-w-7xl mx-auto"
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-3">
            Everything You Need to Vote with Confidence
          </h2>
          <p className="text-gray-500 text-lg">
            Three powerful tools to guide your civic participation
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Feature 1: AI Advisor */}
          <article
            className="feature-card group"
            aria-label="AI Advisor feature"
          >
            <div className="w-14 h-14 rounded-2xl bg-primary-50 flex items-center justify-center text-3xl mb-5 group-hover:scale-110 transition-transform">
              <span aria-hidden="true">🤖</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              AI Advisor
            </h3>
            <p className="text-gray-500 mb-4">
              Ask your personal CivicGuide AI anything about voting,
              registration, ballots, and your rights. Get instant, nonpartisan
              answers powered by Google Gemini.
            </p>
            <Link
              href="/journey"
              className="text-primary-500 font-semibold text-sm hover:underline inline-flex items-center gap-1"
              aria-label="Start using AI Advisor in the Journey section"
            >
              Try it now
              <span aria-hidden="true">→</span>
            </Link>
          </article>

          {/* Feature 2: Polling Finder */}
          <article
            className="feature-card group"
            aria-label="Polling Place Finder feature"
          >
            <div className="w-14 h-14 rounded-2xl bg-accent-50 flex items-center justify-center text-3xl mb-5 group-hover:scale-110 transition-transform">
              <span aria-hidden="true">📍</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Polling Finder
            </h3>
            <p className="text-gray-500 mb-4">
              Locate your nearest polling station with hours, accessibility
              information, and directions — all in one place. No more guessing.
            </p>
            <a
              href="https://vote.gov/polling-place-locator"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-500 font-semibold text-sm hover:underline inline-flex items-center gap-1"
              aria-label="Find your polling place on vote.gov (opens in new tab)"
            >
              Find my polling place
              <span aria-hidden="true">↗</span>
            </a>
          </article>

          {/* Feature 3: Election Calendar */}
          <article
            className="feature-card group"
            aria-label="Election Calendar feature"
          >
            <div className="w-14 h-14 rounded-2xl bg-yellow-50 flex items-center justify-center text-3xl mb-5 group-hover:scale-110 transition-transform">
              <span aria-hidden="true">📅</span>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              Election Calendar
            </h3>
            <p className="text-gray-500 mb-4">
              Never miss a registration deadline or election date. Add important
              civic events directly to your Google Calendar with one click.
            </p>
            <GoogleCalendarButton
              eventTitle="Election Day - Don't Forget to Vote!"
              date="20241105/20241106"
              description="Time to exercise your right to vote! Visit vote.gov for your polling place."
            />
          </article>
        </div>
      </section>

      {/* ─── How It Works ─────────────────────────────────────── */}
      <section
        aria-label="How CivicGuide AI works"
        className="bg-white py-20 px-4"
      >
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-3">
              Your Journey in 3 Simple Steps
            </h2>
            <p className="text-gray-500">
              From confused citizen to confident voter in minutes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                step: "01",
                icon: "🎯",
                title: "Choose Your Step",
                desc: "Navigate our 5-step election journey. Start anywhere — no account required.",
                color: "text-primary-500",
                bg: "bg-primary-50",
              },
              {
                step: "02",
                icon: "💬",
                title: "Ask AI",
                desc: "Each step has a dedicated AI advisor. Ask anything — the AI explains it in plain language.",
                color: "text-accent-500",
                bg: "bg-accent-50",
              },
              {
                step: "03",
                icon: "✅",
                title: "Take Action",
                desc: "Use official links to register, find your polling place, and track your ballot.",
                color: "text-yellow-600",
                bg: "bg-yellow-50",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="text-center p-6"
                aria-label={`Step ${item.step}: ${item.title}`}
              >
                <div
                  className={`w-16 h-16 ${item.bg} rounded-2xl flex items-center justify-center text-3xl mx-auto mb-4`}
                  aria-hidden="true"
                >
                  {item.icon}
                </div>
                <div
                  className={`text-sm font-bold ${item.color} mb-1 tracking-widest uppercase`}
                  aria-hidden="true"
                >
                  Step {item.step}
                </div>
                <h3 className="text-lg font-bold text-gray-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-gray-500 text-sm">{item.desc}</p>
              </div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Link
              href="/journey"
              className="btn-primary px-10 py-4 text-lg shadow-lg"
              aria-label="Start your 5-step election journey"
            >
              <span aria-hidden="true">🗳️</span>
              Start Your Journey
            </Link>
          </div>
        </div>
      </section>

      {/* ─── Google Maps Embed ─────────────────────────────────── */}
      <section
        aria-label="Sample polling location map"
        className="py-16 px-4 max-w-7xl mx-auto"
      >
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Find Your Polling Place
          </h2>
          <p className="text-gray-500">
            Use the map below as a starting point — then visit{" "}
            <a
              href="https://vote.gov/polling-place-locator"
              target="_blank"
              rel="noopener noreferrer"
              className="text-primary-500 hover:underline font-medium"
              aria-label="Official polling place locator on vote.gov (opens in new tab)"
            >
              vote.gov/polling-place-locator
            </a>{" "}
            for your exact location.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden shadow-lg border border-gray-200 max-w-4xl mx-auto">
          <iframe
            title="Sample civic center polling station location"
            src="https://maps.google.com/maps?q=Washington+DC+Civic+Center&t=&z=13&ie=UTF8&iwloc=&output=embed"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen={false}
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            aria-label="Google Map showing a sample civic center polling station location"
          />
        </div>

        <p className="text-center text-xs text-gray-400 mt-3" role="note">
          📍 Sample location shown. Use vote.gov to find YOUR actual polling
          place.
        </p>
      </section>

      {/* ─── Trusted Sources Banner ────────────────────────────── */}
      <section
        aria-label="Trusted official sources"
        className="bg-gray-900 text-white py-12 px-4"
      >
        <div className="max-w-5xl mx-auto text-center">
          <p className="text-gray-400 text-sm uppercase tracking-widest font-medium mb-6">
            Linking to official sources you can trust
          </p>
          <div className="flex flex-wrap justify-center gap-8 items-center">
            {[
              { name: "vote.gov", url: "https://vote.gov" },
              { name: "usa.gov", url: "https://usa.gov" },
              {
                name: "ballotpedia.org",
                url: "https://ballotpedia.org",
              },
              {
                name: "usa.gov/absentee-voting",
                url: "https://usa.gov/absentee-voting",
              },
            ].map((source) => (
              <a
                key={source.name}
                href={source.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-300 hover:text-white font-semibold text-base transition-colors border-b border-gray-600 hover:border-white pb-1"
                aria-label={`Official source: ${source.name} (opens in new tab)`}
              >
                {source.name}
              </a>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
