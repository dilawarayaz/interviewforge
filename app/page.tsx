"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  ROLES, Role, Question, AnswerScore, SessionResult,
  scoreAnswer, pickQuestions, reportText,
} from "../lib/interview";

type Phase = "setup" | "interview" | "feedback" | "report";
interface Done { q: Question; answer: string; score: AnswerScore }

const BAR_COLOR = (v: number) => (v >= 75 ? "bg-emerald-400" : v >= 55 ? "bg-amber-400" : "bg-rose-400");
const TEXT_COLOR = (v: number) => (v >= 75 ? "text-emerald-300" : v >= 55 ? "text-amber-300" : "text-rose-300");

function ScoreRing({ value, size = 120 }: { value: number; size?: number }) {
  const r = (size - 14) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <circle cx={size / 2} cy={size / 2} r={r} stroke="#1e293b" strokeWidth="10" fill="none" />
        <circle cx={size / 2} cy={size / 2} r={r} stroke={value >= 75 ? "#34d399" : value >= 55 ? "#fbbf24" : "#fb7185"}
          strokeWidth="10" fill="none" strokeLinecap="round"
          strokeDasharray={c} strokeDashoffset={c - (value / 100) * c}
          style={{ transition: "stroke-dashoffset .8s ease" }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center">
        <div className="text-center">
          <div className="text-3xl font-extrabold">{value}</div>
          <div className="text-[10px] uppercase tracking-widest text-slate-400">/ 100</div>
        </div>
      </div>
    </div>
  );
}

function DimBar({ label, value, hint }: { label: string; value: number; hint: string }) {
  return (
    <div>
      <div className="flex justify-between text-sm">
        <span className="font-medium">{label} <span className="text-slate-500 font-normal">· {hint}</span></span>
        <span className={`font-bold ${TEXT_COLOR(value)}`}>{value}</span>
      </div>
      <div className="mt-1 h-2 rounded-full bg-slate-800 overflow-hidden">
        <div className={`h-full rounded-full ${BAR_COLOR(value)}`} style={{ width: `${value}%`, transition: "width .8s ease" }} />
      </div>
    </div>
  );
}

export default function Home() {
  const [phase, setPhase] = useState<Phase>("setup");
  const [role, setRole] = useState<Role>(ROLES[1]);
  const [count, setCount] = useState(5);
  const [secondsPerQ, setSecondsPerQ] = useState(120);
  const [voiceQuestions, setVoiceQuestions] = useState(false);
  const [questions, setQuestions] = useState<Question[]>([]);
  const [idx, setIdx] = useState(0);
  const [answer, setAnswer] = useState("");
  const [done, setDone] = useState<Done[]>([]);
  const [timeLeft, setTimeLeft] = useState(120);
  const [listening, setListening] = useState(false);
  const [speechSupported, setSpeechSupported] = useState(false);
  const [history, setHistory] = useState<SessionResult[]>([]);
  const [copied, setCopied] = useState("");
  const recognitionRef = useRef<any>(null);
  const timerRef = useRef<any>(null);

  useEffect(() => {
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    setSpeechSupported(!!SR);
    try {
      const h = JSON.parse(localStorage.getItem("interviewforge-history") || "[]");
      if (Array.isArray(h)) setHistory(h.slice(0, 8));
    } catch {}
  }, []);

  const current = questions[idx];
  const last = done[done.length - 1];
  const liveWords = answer.trim() ? answer.trim().split(/\s+/).length : 0;
  const overall = useMemo(
    () => (done.length ? Math.round(done.reduce((a, d) => a + d.score.overall, 0) / done.length) : 0),
    [done],
  );
  const avgDim = (k: keyof AnswerScore) =>
    done.length ? Math.round(done.reduce((a, d) => a + (d.score[k] as number), 0) / done.length) : 0;

  function speak(text: string) {
    try {
      const u = new SpeechSynthesisUtterance(text);
      u.rate = 0.98;
      window.speechSynthesis.cancel();
      window.speechSynthesis.speak(u);
    } catch {}
  }

  function startTimer() {
    clearInterval(timerRef.current);
    setTimeLeft(secondsPerQ);
    timerRef.current = setInterval(() => {
      setTimeLeft((t) => {
        if (t <= 1) { clearInterval(timerRef.current); return 0; }
        return t - 1;
      });
    }, 1000);
  }

  function start() {
    const qs = pickQuestions(role, count);
    setQuestions(qs);
    setIdx(0);
    setDone([]);
    setAnswer("");
    setPhase("interview");
    setTimeout(() => { startTimer(); if (voiceQuestions) speak(qs[0].q); }, 50);
  }

  function stopListening() {
    try { recognitionRef.current?.stop(); } catch {}
    setListening(false);
  }

  function toggleMic() {
    if (listening) { stopListening(); return; }
    const SR = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SR) return;
    const rec = new SR();
    rec.lang = "en-US";
    rec.continuous = true;
    rec.interimResults = true;
    let finalText = answer ? answer.replace(/\s+$/, "") + " " : "";
    rec.onresult = (e: any) => {
      let interim = "";
      for (let i = e.resultIndex; i < e.results.length; i++) {
        if (e.results[i].isFinal) finalText += e.results[i][0].transcript + " ";
        else interim += e.results[i][0].transcript;
      }
      setAnswer(finalText + interim);
    };
    rec.onend = () => setListening(false);
    rec.onerror = () => setListening(false);
    recognitionRef.current = rec;
    rec.start();
    setListening(true);
  }

  function submit() {
    if (!current) return;
    stopListening();
    clearInterval(timerRef.current);
    try { window.speechSynthesis.cancel(); } catch {}
    const score = scoreAnswer(answer, current);
    setDone((d) => [...d, { q: current, answer, score }]);
    setPhase("feedback");
  }

  function next() {
    if (idx + 1 >= questions.length) {
      const entry: SessionResult = {
        date: new Date().toISOString().slice(0, 10),
        role: role.name, overall, questions: done.length,
      };
      const h = [entry, ...history].slice(0, 8);
      setHistory(h);
      try { localStorage.setItem("interviewforge-history", JSON.stringify(h)); } catch {}
      setPhase("report");
    } else {
      const n = idx + 1;
      setIdx(n);
      setAnswer("");
      setPhase("interview");
      setTimeout(() => { startTimer(); if (voiceQuestions) speak(questions[n].q); }, 50);
    }
  }

  function retryQuestion() {
    setDone((d) => d.slice(0, -1));
    setPhase("interview");
    setTimeout(startTimer, 50);
  }

  async function copyReport() {
    const text = reportText(role.name, done.map((d) => ({ q: d.q.q, score: d.score })));
    try { await navigator.clipboard.writeText(text); setCopied("Report copied ✓"); }
    catch { setCopied("Copy failed — select the text manually."); }
    setTimeout(() => setCopied(""), 2500);
  }

  function downloadReport() {
    const text = reportText(role.name, done.map((d) => ({ q: d.q.q, score: d.score })));
    const url = URL.createObjectURL(new Blob([text], { type: "text/plain" }));
    const a = document.createElement("a");
    a.href = url; a.download = "interviewforge-report.txt"; a.click();
    URL.revokeObjectURL(url);
  }

  const mm = String(Math.floor(timeLeft / 60));
  const ss = String(timeLeft % 60).padStart(2, "0");

  return (
    <main className="mx-auto max-w-5xl px-4 py-10">
      <header className="text-center">
        <div className="text-5xl">🎙️</div>
        <h1 className="mt-2 text-4xl sm:text-5xl font-extrabold tracking-tight">
          Interview<span className="text-sky-400">Forge</span>
        </h1>
        <p className="mt-3 text-slate-300 max-w-2xl mx-auto">
          Practise a real job interview in your browser. <b>Speak or type</b> your answers and
          on-device AI scores your structure, keywords, clarity, confidence and impact — instantly.
        </p>
        <p className="mt-2 text-xs text-slate-500">No sign-up · No API keys · Nothing you say is uploaded</p>
      </header>

      {phase === "setup" && (
        <section className="fadeup mt-10">
          <h2 className="text-lg font-bold">1 · Choose your role</h2>
          <div className="mt-3 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {ROLES.map((r) => (
              <button key={r.id} onClick={() => setRole(r)}
                className={`text-left rounded-2xl border p-4 transition ${role.id === r.id
                  ? "border-sky-400 bg-sky-400/10 ring-1 ring-sky-400"
                  : "border-slate-800 bg-slate-900/60 hover:border-slate-600"}`}>
                <div className="text-2xl">{r.icon}</div>
                <div className="mt-1 font-bold">{r.name}</div>
                <div className="text-sm text-slate-400">{r.blurb}</div>
                <div className="mt-2 text-xs text-slate-500">{r.questions.length} questions in bank</div>
              </button>
            ))}
          </div>

          <h2 className="mt-8 text-lg font-bold">2 · Interview settings</h2>
          <div className="mt-3 grid sm:grid-cols-3 gap-3">
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="text-sm font-semibold text-slate-300">Questions</div>
              <div className="mt-2 flex gap-2">
                {[3, 5, 8].map((n) => (
                  <button key={n} onClick={() => setCount(n)}
                    className={`px-4 py-2 rounded-lg font-bold ${count === n ? "bg-sky-500 text-white" : "bg-slate-800 text-slate-300"}`}>{n}</button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="text-sm font-semibold text-slate-300">Time per answer</div>
              <div className="mt-2 flex gap-2">
                {[60, 120, 180].map((n) => (
                  <button key={n} onClick={() => setSecondsPerQ(n)}
                    className={`px-3 py-2 rounded-lg font-bold ${secondsPerQ === n ? "bg-sky-500 text-white" : "bg-slate-800 text-slate-300"}`}>{n / 60} min</button>
                ))}
              </div>
            </div>
            <div className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <div className="text-sm font-semibold text-slate-300">Interviewer voice</div>
              <button onClick={() => setVoiceQuestions((v) => !v)}
                className={`mt-2 px-4 py-2 rounded-lg font-bold ${voiceQuestions ? "bg-sky-500 text-white" : "bg-slate-800 text-slate-300"}`}>
                {voiceQuestions ? "🔊 Questions read aloud" : "🔇 Silent"}
              </button>
              <div className="mt-2 text-xs text-slate-500">
                {speechSupported ? "🎤 Voice answers supported in this browser" : "Voice answers need Chrome/Edge — typing always works"}
              </div>
            </div>
          </div>

          <button onClick={start}
            className="mt-8 w-full rounded-2xl bg-sky-500 hover:bg-sky-400 text-white text-lg font-extrabold py-4 transition">
            ▶ Start mock interview — {role.name}
          </button>

          {history.length > 0 && (
            <div className="mt-8 rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
              <h3 className="font-bold">Your past sessions</h3>
              <ul className="mt-2 space-y-1 text-sm text-slate-300">
                {history.map((h, i) => (
                  <li key={i} className="flex justify-between">
                    <span>{h.date} · {h.role} · {h.questions} questions</span>
                    <span className={`font-bold ${TEXT_COLOR(h.overall)}`}>{h.overall}/100</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="mt-8 grid sm:grid-cols-3 gap-3 text-sm">
            {[
              ["🧠", "On-device AI scoring", "STAR structure, keyword coverage, filler words, hedging and impact — analysed locally, never uploaded."],
              ["🎤", "Speak your answers", "Real voice practice with the Web Speech API, plus a timer so you learn to be concise."],
              ["📈", "Feedback that improves you", "Per-question strengths, exact gaps to fix, strong-answer points and a final report you can export."],
            ].map(([icon, title, body]) => (
              <div key={title} className="rounded-2xl border border-slate-800 bg-slate-900/60 p-4">
                <div className="text-xl">{icon}</div>
                <div className="mt-1 font-bold">{title}</div>
                <p className="mt-1 text-slate-400">{body}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {phase === "interview" && current && (
        <section className="fadeup mt-10">
          <div className="flex items-center justify-between text-sm text-slate-400">
            <span>{role.icon} {role.name} · Question {idx + 1} of {questions.length}</span>
            <span className={`font-mono font-bold text-base ${timeLeft <= 15 ? "text-rose-400" : "text-slate-200"}`}>⏱ {mm}:{ss}</span>
          </div>
          <div className="mt-2 h-2 rounded-full bg-slate-800 overflow-hidden">
            <div className="h-full bg-sky-400" style={{ width: `${(idx / questions.length) * 100}%` }} />
          </div>

          <div className="mt-5 rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <span className="text-xs font-bold uppercase tracking-widest text-sky-300">{current.category}</span>
            <h2 className="mt-2 text-2xl sm:text-3xl font-extrabold leading-snug">{current.q}</h2>
            <button onClick={() => speak(current.q)} className="mt-3 text-sm text-sky-300 hover:text-sky-200">🔊 Hear the question</button>

            <textarea value={answer} onChange={(e) => setAnswer(e.target.value)} rows={7}
              placeholder={speechSupported ? "Tap the microphone and speak, or type your answer here…" : "Type your answer here… (aim for 60–180 words)"}
              className="mt-4 w-full rounded-2xl bg-slate-950 border border-slate-800 focus:border-sky-500 outline-none p-4 text-base leading-relaxed" />

            <div className="mt-3 flex flex-wrap items-center gap-3">
              {speechSupported && (
                <button onClick={toggleMic}
                  className={`rounded-full px-5 py-3 font-extrabold ${listening ? "bg-rose-500 text-white recording" : "bg-slate-800 hover:bg-slate-700"}`}>
                  {listening ? "⏹ Stop recording" : "🎤 Speak answer"}
                </button>
              )}
              <span className={`text-sm ${liveWords >= 60 && liveWords <= 200 ? "text-emerald-300" : "text-slate-400"}`}>
                {liveWords} words {liveWords > 0 && liveWords < 60 ? "· a little short" : liveWords > 200 ? "· getting long" : liveWords >= 60 ? "· good length ✓" : ""}
              </span>
              <span className="flex-1" />
              <button onClick={() => setAnswer(current.sample)} className="text-sm text-slate-400 hover:text-slate-200 underline">
                See a strong sample answer
              </button>
              <button onClick={submit} disabled={liveWords === 0}
                className="rounded-full bg-sky-500 hover:bg-sky-400 disabled:opacity-40 text-white px-6 py-3 font-extrabold">
                Submit answer →
              </button>
            </div>
            {listening && <p className="mt-2 text-sm text-rose-300">● Listening… speak naturally, your words appear above.</p>}
          </div>
        </section>
      )}

      {phase === "feedback" && last && (
        <section className="fadeup mt-10">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="flex flex-wrap gap-6 items-center">
              <ScoreRing value={last.score.overall} />
              <div className="flex-1 min-w-[240px]">
                <h2 className="text-2xl font-extrabold">{last.score.grade}</h2>
                <p className="text-slate-400 text-sm mt-1">{last.q.q}</p>
                <p className="text-slate-500 text-xs mt-2">
                  {last.score.words} words · {last.score.fillers} filler words · STAR parts hit: {last.score.starHit.join(", ") || "none yet"}
                </p>
              </div>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-4">
              <DimBar label="Relevance" value={last.score.relevance} hint="key topics covered" />
              <DimBar label="Structure" value={last.score.structure} hint="STAR story shape" />
              <DimBar label="Clarity" value={last.score.clarity} hint="sentences + fillers" />
              <DimBar label="Confidence" value={last.score.confidence} hint="strong, certain language" />
              <DimBar label="Impact" value={last.score.impact} hint="examples + numbers" />
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-4">
              <div className="rounded-2xl bg-emerald-400/10 border border-emerald-400/30 p-4">
                <h3 className="font-bold text-emerald-300">✅ What worked</h3>
                <ul className="mt-2 space-y-1 text-sm text-slate-200">
                  {last.score.strengths.length ? last.score.strengths.map((s) => <li key={s}>• {s}</li>) : <li>• You showed up and answered — that is step one.</li>}
                </ul>
              </div>
              <div className="rounded-2xl bg-amber-400/10 border border-amber-400/30 p-4">
                <h3 className="font-bold text-amber-300">🎯 Fix next time</h3>
                <ul className="mt-2 space-y-1 text-sm text-slate-200">
                  {last.score.improvements.length ? last.score.improvements.map((s) => <li key={s}>• {s}</li>) : <li>• Nothing major — keep this standard.</li>}
                </ul>
              </div>
            </div>

            <div className="mt-4 flex flex-wrap gap-2 text-xs">
              {last.score.keywordHits.map((k) => (
                <span key={k} className="rounded-full bg-emerald-400/15 text-emerald-300 px-3 py-1">✓ {k}</span>
              ))}
              {last.score.keywordMissed.map((k) => (
                <span key={k} className="rounded-full bg-slate-800 text-slate-400 px-3 py-1">missed: {k}</span>
              ))}
            </div>

            <details className="mt-5 rounded-2xl bg-slate-950 border border-slate-800 p-4">
              <summary className="cursor-pointer font-bold text-sky-300">What a strong answer covers</summary>
              <ul className="mt-2 space-y-1 text-sm text-slate-300">
                {last.q.points.map((p) => <li key={p}>• {p}</li>)}
              </ul>
              <p className="mt-3 text-sm text-slate-400 italic">“{last.q.sample}”</p>
            </details>

            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={retryQuestion} className="rounded-full bg-slate-800 hover:bg-slate-700 px-5 py-3 font-bold">↩ Retry this question</button>
              <span className="flex-1" />
              <button onClick={next} className="rounded-full bg-sky-500 hover:bg-sky-400 text-white px-6 py-3 font-extrabold">
                {idx + 1 >= questions.length ? "See final report →" : "Next question →"}
              </button>
            </div>
          </div>
        </section>
      )}

      {phase === "report" && (
        <section className="fadeup mt-10">
          <div className="rounded-3xl border border-slate-800 bg-slate-900/70 p-6">
            <div className="flex flex-wrap gap-6 items-center">
              <ScoreRing value={overall} size={140} />
              <div>
                <h2 className="text-3xl font-extrabold">
                  {overall >= 85 ? "🏆 Interview-ready!" : overall >= 70 ? "💪 Strong performance" : overall >= 55 ? "🌱 Good base — keep polishing" : "🔥 Every pro started here"}
                </h2>
                <p className="text-slate-400 mt-1">{role.name} · {done.length} questions · average across all answers</p>
              </div>
            </div>

            <div className="mt-6 grid sm:grid-cols-2 gap-x-8 gap-y-4">
              <DimBar label="Relevance" value={avgDim("relevance")} hint="key topics" />
              <DimBar label="Structure" value={avgDim("structure")} hint="STAR shape" />
              <DimBar label="Clarity" value={avgDim("clarity")} hint="clean delivery" />
              <DimBar label="Confidence" value={avgDim("confidence")} hint="certain language" />
              <DimBar label="Impact" value={avgDim("impact")} hint="examples + numbers" />
            </div>

            <div className="mt-6 space-y-2">
              {done.map((d, i) => (
                <div key={i} className="flex items-center gap-3 rounded-xl bg-slate-950 border border-slate-800 px-4 py-3">
                  <span className={`font-extrabold w-12 ${TEXT_COLOR(d.score.overall)}`}>{d.score.overall}</span>
                  <span className="text-sm text-slate-300 flex-1">{d.q.q}</span>
                  <span className="text-xs text-slate-500 hidden sm:block">{d.score.grade}</span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button onClick={copyReport} className="rounded-full bg-slate-800 hover:bg-slate-700 px-5 py-3 font-bold">📋 Copy report</button>
              <button onClick={downloadReport} className="rounded-full bg-slate-800 hover:bg-slate-700 px-5 py-3 font-bold">⬇ Download report</button>
              <span className="flex-1" />
              <button onClick={() => setPhase("setup")} className="rounded-full bg-sky-500 hover:bg-sky-400 text-white px-6 py-3 font-extrabold">Practise again →</button>
            </div>
            {copied && <p className="mt-3 text-sm text-emerald-300">{copied}</p>}
          </div>
        </section>
      )}

      <footer className="mt-12 text-center text-sm text-slate-500">
        <p>Built with Next.js + TypeScript · Web Speech API · on-device NLP scoring</p>
        <p className="mt-1">Tip: answer out loud even when typing — interviews are a speaking skill. 🎯</p>
      </footer>
    </main>
  );
}
