# 🗳️ CivicGuide AI

**An AI-powered, nonpartisan election education platform** — built to guide every citizen through the complete voting process, from registration to ballot tracking, with a personal Google Gemini-powered AI advisor at every step.

> Built for hackathon submission | Powered by Google Gemini + Cloud Run

---

## 🎯 Project Overview

CivicGuide AI is a **structured journey engine**, not just a chatbot. Users follow a 5-step election guide, and at each step they can:
- Ask their personal AI advisor for plain-language explanations
- Take action with links to official government sources (vote.gov, ballotpedia.org)
- Mark progress and track their "Civic Readiness Score"
- Add Election Day to Google Calendar with one click

### The 5-Step Journey
1. 📋 **Voter Registration** — Check status, learn deadlines
2. 🗳️ **Understanding the Ballot** — Research candidates and measures
3. 📍 **Find Your Polling Place** — Locate + embedded map
4. ✅ **Voting Day Checklist** — Be fully prepared
5. 🎉 **After You Vote** — Track your ballot

---

## 🛠️ Google Services Used

| Service | Usage |
|---|---|
| **Google Gemini (gemini-1.5-flash)** | AI advisor via `@google/generative-ai` SDK |
| **Google Cloud Run** | Serverless container deployment |
| **Google Maps** | Embedded iframe polling location maps |
| **Google Calendar** | One-click Election Day event creation |

---

## ⚡ Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/YOUR_USERNAME/civicguide-ai.git
cd civicguide-ai
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
```bash
cp .env.local.example .env.local
```

Edit `.env.local` and add your Gemini API key:
```env
GEMINI_API_KEY=your_key_from_aistudio.google.com
```

Get a free API key at [aistudio.google.com](https://aistudio.google.com)

### 4. Run Development Server
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the app is live!

---

## 🏗️ Architecture Overview

CivicGuide AI is a Next.js 14 application using the App Router with React Server Components. The `/api/chat` route streams responses from Google Gemini's `gemini-1.5-flash` model using the official `@google/generative-ai` SDK — keeping all API keys server-side. The frontend is entirely Tailwind CSS with no external UI libraries. Google Maps is embedded via iframe (no API key required for basic embeds), and Google Calendar integration uses the `TEMPLATE` URL pattern. The app is packaged in a multi-stage Docker container optimized for Google Cloud Run's serverless environment with `next.config.ts` set to `output: 'standalone'`.

---

## 🐳 Deploy to Google Cloud Run

### Prerequisites
- [Google Cloud CLI](https://cloud.google.com/sdk/docs/install) installed and authenticated
- Docker installed locally (for local builds) — or use Cloud Build

### Step 1: Build and Push Container via Cloud Build
```bash
gcloud builds submit \
  --tag gcr.io/YOUR_PROJECT_ID/civicguide-ai \
  --project YOUR_PROJECT_ID
```

### Step 2: Deploy to Cloud Run
```bash
gcloud run deploy civicguide-ai \
  --image gcr.io/YOUR_PROJECT_ID/civicguide-ai \
  --platform managed \
  --region YOUR_REGION \
  --allow-unauthenticated \
  --port 3080 \
  --memory 512Mi \
  --cpu 1 \
  --min-instances 0 \
  --max-instances 10 \
  --project YOUR_PROJECT_ID
```

### Step 3: Set the Gemini API Key as a Secret
```bash
# Create the secret (first time only)
echo -n "your_actual_gemini_api_key" | \
  gcloud secrets create GEMINI_API_KEY \
  --data-file=- \
  --project YOUR_PROJECT_ID

# Set the secret on Cloud Run
gcloud run services update civicguide-ai \
  --update-secrets=GEMINI_API_KEY=GEMINI_API_KEY:latest \
  --region YOUR_REGION \
  --project YOUR_PROJECT_ID
```

### Step 4: Get Your Service URL
```bash
gcloud run services describe civicguide-ai \
  --region YOUR_REGION \
  --project YOUR_PROJECT_ID \
  --format="value(status.url)"
```

---

## 🧰 Tech Stack

- **Framework**: Next.js 14 (App Router, React Server Components)
- **AI**: Google Gemini 1.5 Flash via `@google/generative-ai`
- **Styling**: Tailwind CSS 3 (no external UI libraries)
- **Language**: TypeScript 5
- **Deployment**: Google Cloud Run (containerized via Docker)
- **Maps**: Google Maps (iframe embed)
- **Calendar**: Google Calendar (TEMPLATE URL pattern)

---

## ♿ Accessibility

- Full ARIA labels on all interactive elements
- Skip-to-content link for keyboard navigation
- `role="progressbar"` with proper `aria-valuenow` attributes
- `aria-live="polite"` on the AI chat log for screen readers
- `aria-expanded` on all toggles
- Focus ring styles on all focusable elements

---

## 🔒 Security

- All API keys are server-side only (never exposed to the client)
- Input sanitization: HTML stripping, 500-char limit, profanity filtering
- Rate limiting: 20 requests/minute per IP
- Non-root Docker user for container security
- No external analytics or tracking

---

## 📸 Screenshots

> _Add screenshots of the home page, journey steps, and AI panel here_

| Home Page | Journey Page | AI Panel |
|---|---|---|
| ![Home](./screenshots/home.png) | ![Journey](./screenshots/journey.png) | ![AI](./screenshots/ai-panel.png) |

---

## 📄 License

MIT — Free for civic good. Built with ❤️ for democracy.
