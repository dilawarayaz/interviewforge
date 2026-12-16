import type { Metadata } from "next";
import "./globals.css";
export const metadata: Metadata = {
  title: "InterviewForge — AI Mock Interview Coach in Your Browser",
  description: "Practise job interviews with voice or text answers. On-device AI scores your STAR structure, keyword coverage, clarity, confidence and impact — with instant feedback. No sign-up, no API keys, nothing uploaded.",
  keywords: ["AI mock interview", "interview practice", "mock interview coach", "STAR method", "interview questions developer"],
  openGraph: { title: "InterviewForge — AI Mock Interview Coach", description: "Speak your answer. Get scored like a real interviewer — instantly, in your browser.", type: "website" },
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (<html lang="en"><body className="bg-[#070b14] text-slate-100 antialiased">{children}</body></html>);
}
