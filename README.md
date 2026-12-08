# 🚀 NIYUKTI AI — AI-Powered Career & Placement Platform

**NIYUKTI** is a modern, AI-powered career acceleration platform built for engineering students and job seekers in India. Powered by **Google Gemini AI**, it combines an intelligent career chatbot, an instant AI ATS Resume Analyzer, interactive career roadmaps, curated DSA sheets, company-specific interview prep, job tracking, and a personalized student dashboard.

🌐 **Live Demo:** [https://spontaneous-torte-e4f2be.netlify.app](https://spontaneous-torte-e4f2be.netlify.app)

---

## ✨ AI-Powered Features

### 🤖 1. NIYUKTI AI Career Assistant (Chatbot)
- **24/7 Personal Career Mentor:** Floating AI assistant available across every page of the platform.
- **Multi-Turn Context Memory:** Remembers your conversation history to give personalized, follow-up advice on resumes, interviews, DSA, company prep, and skill building.
- **Direct Gemini REST API + Multi-Model Fallback:** Uses a resilient fallback chain (`gemini-1.5-flash` → `gemini-1.5-flash-latest` → `gemini-1.5-pro` → `gemini-pro`) for high reliability and zero downtime.
- **Instant Retry & Quick Suggestions:** Smooth animated UI with one-click retry on network hiccups.

### 📄 2. AI Resume Analyzer (ATS Scanner)
- **Client-Side PDF Parsing:** Extracts full text directly from uploaded PDF resumes using `pdfjs-dist`.
- **Powered by Gemini 2.5 Flash (with Gemini 1.5 Flash Fallback):** Acts as an expert ATS (Applicant Tracking System) & Technical Recruiter.
- **Instant Structured Report:**
  - 📊 **ATS Compatibility Score** (0–100)
  - 📝 **Executive Resume Summary**
  - 🔑 **Missing Industry Keywords** to boost shortlisting chances
  - ✍️ **Grammar & Formatting Issue Detection**
  - 💡 **Project Quality Evaluation** & quantifiable impact feedback
  - 🎯 **Actionable Improvement Suggestions**

---

## 🧩 Core Platform Features

- **📊 Personal Bento Dashboard (`/dashboard`):** Tabbed interface (`Overview`, `Profile`, `Jobs`) with persistent `localStorage` data, analytics charts (`Recharts`), application tracker, and a complete editable student profile (College, Degree, Semester, Skills tags, GitHub/LinkedIn links, Resume & Photo upload UI).
- **💼 Job & Internship Explorer (`/jobs`):** Browse and filter curated tech jobs and internships with instant tracking.
- **🏢 Company-Specific Prep (`/companies` & `/company/:name`):** Deep dives into top tech companies, hiring patterns, and interview rounds.
- **💻 Curated DSA Sheets (`/dsa`):** Topic-wise Data Structures & Algorithms practice tracker for coding interviews.
- **🗺️ Interactive Career Roadmaps (`/roadmap`):** Step-by-step learning paths for engineering roles.
- **🎯 Interview Preparation Hub (`/prep`):** Structured resources for technical, HR, and core CS interviews.
- **👥 Student Community (`/community`):** Peer discussions, tips, and placement experiences.
- **🎨 Smooth Animations & Modern Glassmorphism UI:** Built with Framer Motion page transitions and responsive dark-mode aesthetics.

---

## 🛠️ Tech Stack

| Category | Technologies |
| --- | --- |
| **Frontend** | React 19, Vite, React Router v7 |
| **AI & Document Processing** | Google Gemini API (REST & `@google/generative-ai`), PDF.js (`pdfjs-dist`) |
| **UI & Animations** | Framer Motion, Lucide React, Custom Glassmorphism CSS |
| **Data Visualization** | Recharts |
| **Deployment** | Netlify |

---

## 🚀 Getting Started Locally

```bash
# 1. Clone the repository
git clone https://github.com/namratatiwari2285/niyukti-AI.git
cd niyukti-AI

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev

# 4. Build for production
npm run build
```

---

## 📌 Roadmap

- [ ] Cloud backend integration (Firebase / Supabase) for cross-device profile & progress sync
- [ ] User authentication (Google / GitHub Sign-In)
- [ ] Serverless proxy for secure Gemini API key handling
- [ ] AI Mock Interviewer with voice & real-time feedback

---

Made with ❤️ for India's future engineers.
