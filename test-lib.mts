import { ROLES, scoreAnswer, pickQuestions, reportText } from "./lib/interview.ts";
let pass = 0, fail = 0;
const ok = (name: string, cond: boolean) => { cond ? pass++ : (fail++, console.log("FAIL", name)); };

ok("6 roles", ROLES.length === 6);
ok("48 questions", ROLES.reduce((a, r) => a + r.questions.length, 0) === 48);
ok("every question has keywords+points+sample", ROLES.every(r => r.questions.every(q => q.keywords.length >= 5 && q.points.length >= 3 && q.sample.split(" ").length >= 40)));

const role = ROLES[1];
const picked = pickQuestions(role, 5, 12345);
ok("pick 5 unique", picked.length === 5 && new Set(picked.map(q => q.q)).size === 5);
ok("pick deterministic", pickQuestions(role, 5, 12345)[0].q === picked[0].q);
ok("pick caps at bank size", pickQuestions(role, 99, 7).length === 8);

// sample answers should score well
for (const r of ROLES) {
  for (const q of r.questions) {
    const s = scoreAnswer(q.sample, q);
    if (s.overall < 55) console.log("LOW SAMPLE", r.id, q.q.slice(0, 40), s.overall, s);
    ok(`sample scores >=55: ${r.id}/${q.q.slice(0, 25)}`, s.overall >= 55);
  }
}
const q0 = role.questions[0];
const empty = scoreAnswer("", q0);
ok("empty = 0", empty.overall === 0 && empty.words === 0);
const weak = scoreAnswer("um like basically I think maybe stuff things you know", q0);
ok("weak answer low + fillers counted", weak.overall < 40 && weak.fillers >= 4);
ok("weak gets improvements", weak.improvements.length >= 2);
const strong = scoreAnswer(q0.sample, q0);
ok("strong > weak by 30+", strong.overall - weak.overall >= 30);
ok("keyword hits+missed = all", strong.keywordHits.length + strong.keywordMissed.length === q0.keywords.length);
ok("dimensions in range", [strong.relevance, strong.structure, strong.clarity, strong.confidence, strong.impact].every(v => v >= 0 && v <= 100));
const rep = reportText(role.name, [{ q: q0.q, score: strong }]);
ok("report contains overall + question", rep.includes("Overall score") && rep.includes(q0.q));
console.log(`\n${pass} passed, ${fail} failed`);
if (fail) process.exit(1);
