import type { Metadata } from "next";
import "./globals.css";
import LanguageSelector from "@/components/LanguageSelector";

export const metadata: Metadata = {
  title: "CivicGuide AI — Your Election Journey Starts Here",
  description:
    "An AI-powered election education platform. Learn about voter registration, polling places, ballots, and your civic rights — guided by Google Gemini.",
  keywords: [
    "voting",
    "election",
    "civic education",
    "voter registration",
    "polling place",
    "AI",
    "Gemini",
  ],
  authors: [{ name: "CivicGuide AI" }],
  openGraph: {
    title: "CivicGuide AI — Your Election Journey Starts Here",
    description:
      "An AI-powered nonpartisan election education platform powered by Google Gemini.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col bg-[#f8f9fa]">
        {/* Skip to main content for accessibility */}
        <a href="#main-content" className="skip-to-content">
          Skip to main content
        </a>

        {/* ─── Header ─────────────────────────────────────── */}
        <header
          role="banner"
          className="hero-gradient text-white sticky top-0 z-50 shadow-lg"
          aria-label="CivicGuide AI main navigation"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              {/* Logo */}
              <a
                href="/"
                className="flex items-center gap-2 font-bold text-xl tracking-tight hover:opacity-90 transition-opacity"
                aria-label="CivicGuide AI — Home"
              >
                <span className="text-2xl" aria-hidden="true">
                  🗳️
                </span>
                <span>CivicGuide AI</span>
              </a>

              {/* Nav */}
              <nav
                role="navigation"
                aria-label="Primary navigation"
                className="hidden md:flex items-center gap-6"
              >
                <a
                  href="/"
                  className="text-white/80 hover:text-white font-medium transition-colors text-sm"
                  aria-label="Home page"
                >
                  Home
                </a>
                <a
                  href="/journey"
                  className="text-white/80 hover:text-white font-medium transition-colors text-sm"
                  aria-label="Your election journey"
                >
                  Journey
                </a>
                <a
                  href="/about"
                  className="text-white/80 hover:text-white font-medium transition-colors text-sm"
                  aria-label="About CivicGuide AI"
                >
                  About
                </a>
              </nav>

              {/* Right side: CTA + Language */}
              <div className="flex items-center gap-3">
                <LanguageSelector />

                <a
                  href="/journey"
                  className="bg-white text-primary-500 font-semibold text-sm px-4 py-2 rounded-lg hover:bg-white/90 transition-all"
                  aria-label="Start your election journey"
                >
                  Start Journey →
                </a>
              </div>
            </div>
          </div>
        </header>

        {/* ─── Main Content ────────────────────────────────── */}
        <main id="main-content" role="main" className="flex-1">
          {children}
        </main>

        {/* ─── Footer ─────────────────────────────────────── */}
        <footer
          role="contentinfo"
          className="bg-gray-900 text-gray-300 py-10 mt-16"
          aria-label="CivicGuide AI footer"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Brand */}
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-2xl" aria-hidden="true">
                    🗳️
                  </span>
                  <span className="font-bold text-white text-lg">
                    CivicGuide AI
                  </span>
                </div>
                <p className="text-sm text-gray-400">
                  Empowering every citizen with nonpartisan election education,
                  powered by AI.
                </p>
                <p className="mt-3 text-xs text-gray-500">
                  Powered by{" "}
                  <span className="text-[#4285f4] font-medium">
                    Google Gemini
                  </span>{" "}
                  +{" "}
                  <span className="text-[#34a853] font-medium">
                    Cloud Run
                  </span>
                </p>
              </div>

              {/* Quick Links */}
              <div>
                <h3 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">
                  Quick Links
                </h3>
                <ul className="space-y-2 text-sm">
                  <li>
                    <a
                      href="/journey"
                      className="hover:text-white transition-colors"
                      aria-label="Start your election journey"
                    >
                      Start Your Journey
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://vote.gov"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                      aria-label="Official voter registration site (opens in new tab)"
                    >
                      vote.gov ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="https://ballotpedia.org"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-white transition-colors"
                      aria-label="Ballotpedia — nonpartisan ballot research (opens in new tab)"
                    >
                      ballotpedia.org ↗
                    </a>
                  </li>
                  <li>
                    <a
                      href="/about"
                      className="hover:text-white transition-colors"
                      aria-label="About CivicGuide AI"
                    >
                      About Us
                    </a>
                  </li>
                </ul>
              </div>

              {/* Pledge */}
              <div>
                <h3 className="font-semibold text-white mb-3 text-sm uppercase tracking-wider">
                  Our Pledge
                </h3>
                <p className="text-sm text-gray-400">
                  CivicGuide AI is 100% nonpartisan. We never endorse any
                  candidate, party, or political viewpoint. Our mission is civic
                  empowerment for all.
                </p>
                <div className="mt-3 flex gap-2">
                  <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-full">
                    🔒 No data sold
                  </span>
                  <span className="text-xs bg-gray-800 text-gray-300 px-2 py-1 rounded-full">
                    ✅ Free forever
                  </span>
                </div>
              </div>
            </div>

            <div className="border-t border-gray-800 mt-8 pt-6 text-center text-xs text-gray-500">
              © 2024 CivicGuide AI — Built for democracy, powered by Google
              Gemini. Not affiliated with any government agency.
            </div>
          </div>
        </footer>
      </body>
    </html>
  );
}
