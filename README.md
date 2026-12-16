# InterviewForge — AI Mock Interview Coach in Your Browser

Practise a real job interview in your browser. Pick a role, **speak or type** your answers against a timer, and on-device AI scores every answer instantly — STAR structure, keyword coverage, clarity, confidence and impact — with exact feedback on what to fix.

**Live demo:** https://interviewforge-dilawars-projects-825d5766.vercel.app/

## Features

- **6 roles, 48 questions** — Frontend, Full Stack, Backend, QA/Automation, Data/AI and Product/General, each with technical, experience and behavioral questions
- **Voice answers** — speak naturally with the Web Speech API (Chrome/Edge); your words are transcribed live. Typing always works
- **Interviewer voice** — questions can be read aloud with speech synthesis
- **On-device AI scoring** — every answer is graded 0–100 across five dimensions:
  - *Relevance* — did you cover the topics interviewers listen for?
  - *Structure* — STAR shape (Situation → Task → Action → Result) and answer length
  - *Clarity* — sentence length and filler words (um, like, basically…)
  - *Confidence* — strong action verbs vs hedging (maybe, I think…)
  - *Impact* — concrete examples and numbers
- **Instant coaching** — what worked, what to fix, keyword chips (hit vs missed), what a strong answer covers, and a sample strong answer for every question
- **Retry any question**, timed answers (1–3 min), 3/5/8-question sessions
- **Final report** — overall score, dimension averages, per-question breakdown, copy/download as text
- **Session history** saved in localStorage so you can watch your score climb
- **Private by design** — no sign-up, no API keys, nothing you say is uploaded; scoring runs entirely in your browser

## Tech stack

- Next.js 14 (App Router) + React 18
- TypeScript
- Tailwind CSS
- Web Speech API (recognition + synthesis)
- Hand-written NLP scoring engine (`lib/interview.ts`) with unit tests (`test-lib.mts`, 61 tests)

## Run locally

```bash
npm install
npm run dev
```

Then open http://localhost:3000

## How the scoring works

Each question ships with the keywords and talking points a strong answer covers. The engine tokenizes your answer and measures keyword coverage, STAR signal words, filler/hedge frequency, sentence length, action verbs, and the presence of examples and metrics, then combines them into five dimension scores and one overall grade. It is honest, deterministic, and runs offline — no black box, no server.

---

Built by [Dilawar Ayaz](https://github.com/dilawarayaz) as part of a daily build-in-public portfolio series.
