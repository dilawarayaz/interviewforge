// InterviewForge engine — question bank + on-device answer scoring.
// Everything runs locally in the browser: no API keys, no uploads.

export type RoleId = "frontend" | "fullstack" | "backend" | "qa" | "data" | "product";

export interface Question {
  q: string;
  category: string;
  keywords: string[];
  points: string[]; // what a strong answer covers
  sample: string; // a strong sample answer (for demo / learning)
}

export interface Role {
  id: RoleId;
  name: string;
  icon: string;
  blurb: string;
  questions: Question[];
}

const Q = (
  q: string,
  category: string,
  keywords: string[],
  points: string[],
  sample: string,
): Question => ({ q, category, keywords, points, sample });

export const ROLES: Role[] = [
  {
    id: "frontend",
    name: "Frontend Developer",
    icon: "🎨",
    blurb: "React, performance, accessibility and UI craft",
    questions: [
      Q("Tell me about a challenging UI problem you solved recently.", "Experience",
        ["problem", "component", "state", "performance", "result", "users"],
        ["Set the scene: what was broken and who it hurt", "Explain your approach step by step", "End with a measurable result"],
        "In my last project, a dashboard with large tables was freezing on low-end phones, and users were abandoning it. I profiled the renders, found unnecessary re-renders in the row components, and fixed it with memoization and virtualized lists. Load time dropped from about 4 seconds to under 1 second, and support tickets about slowness almost disappeared."),
      Q("How do you make a web app fast?", "Technical",
        ["bundle", "lazy", "cache", "images", "measure", "render"],
        ["Measure first (Lighthouse / Web Vitals)", "Shrink the bundle: code-splitting, lazy loading", "Optimize images and caching", "Reduce re-renders"],
        "I start by measuring with Lighthouse and real Web Vitals so I fix the actual bottleneck, not guesses. Then I split the bundle with lazy loading, compress and resize images, add caching headers, and reduce unnecessary re-renders. On one project that took our Largest Contentful Paint from 3.8 seconds to 1.6 seconds."),
      Q("Explain the difference between state, props and context in React.", "Technical",
        ["props", "state", "context", "parent", "re-render", "local"],
        ["Props flow down from parent, read-only", "State is local and mutable via setters", "Context shares values without prop drilling"],
        "Props are read-only values a parent passes down to a child. State is local data a component owns and updates, which triggers a re-render. Context is for sharing values like theme or the signed-in user across many components without passing props through every level. I keep state as local as possible and only lift it when siblings need it."),
      Q("How do you handle a design that is hard to build exactly as given?", "Collaboration",
        ["designer", "trade-off", "prototype", "responsive", "communicate"],
        ["Talk to the designer early", "Prototype the risky part", "Propose trade-offs with reasons"],
        "I first prototype the hardest part to see what is actually possible in the time we have. Then I talk to the designer with options and trade-offs instead of just saying no. For example, a complex animation was hurting performance on mobile, so we kept it on desktop and simplified it on small screens, which kept the design intent and fixed the speed."),
      Q("What is accessibility and how do you build for it?", "Technical",
        ["semantic", "keyboard", "aria", "contrast", "screen reader", "focus"],
        ["Semantic HTML first", "Keyboard navigation and visible focus", "Colour contrast and labels", "Test with a screen reader"],
        "Accessibility means everyone, including people using keyboards or screen readers, can use the product. I use semantic HTML, make sure everything works with a keyboard with a visible focus state, check colour contrast, and label form fields properly. I also test key flows with a screen reader before release."),
      Q("Describe how you debug a bug you cannot reproduce.", "Problem solving",
        ["logs", "reproduce", "environment", "steps", "monitor", "hypothesis"],
        ["Gather exact steps and environment", "Add logging / error tracking", "Form a hypothesis and test it"],
        "First I collect the exact steps, browser and device from the report, because most cannot-reproduce bugs are environment differences. Then I check error tracking and add logging around the suspected area. Once I had a hypothesis about a race condition with slow networks, I simulated a slow connection and reproduced it immediately, then fixed the loading state."),
      Q("Why do you want this role, and where do you want to grow?", "Motivation",
        ["team", "learn", "product", "grow", "skills", "contribute"],
        ["Connect your skills to their product", "Name a concrete growth area", "Show long-term interest"],
        "I want this role because your product is used by real businesses every day, and I enjoy building interfaces people rely on. My strength is React and TypeScript, and I want to grow in design systems and performance work. I am looking for a team where I can contribute quickly and keep learning from senior engineers."),
      Q("Tell me about a time you disagreed with a teammate.", "Behavioral",
        ["listen", "data", "compromise", "respect", "decision", "result"],
        ["Stay respectful, listen first", "Use data or a small experiment", "Commit to the final decision"],
        "A teammate wanted to rewrite a module and I thought refactoring was safer. Instead of arguing opinions, we listed risks and time for both options and ran a small spike. The data showed the rewrite would take three weeks, so we refactored in four days and shipped on time. We both committed to the decision and the result was good."),
    ],
  },
  {
    id: "fullstack",
    name: "Full Stack Developer",
    icon: "🧱",
    blurb: "APIs, databases, auth and shipping end to end",
    questions: [
      Q("Walk me through a full-stack feature you built end to end.", "Experience",
        ["frontend", "api", "database", "auth", "deploy", "users"],
        ["Start from the user problem", "Cover UI, API, database and auth", "End with launch and result"],
        "I built a chat feature where users send a request before chatting. On the frontend I built the request and chat screens in Next.js, the API handled requests, messages and permissions, and MongoDB stored conversations with indexes on user and time. I added push notifications and deployed it live. Real users now chat on it daily, and message loading is under a second."),
      Q("How do you design a REST API?", "Technical",
        ["resources", "methods", "status", "validation", "version", "errors"],
        ["Resource-based URLs, correct HTTP methods", "Consistent error format and status codes", "Validation and auth on every route"],
        "I design around resources with clear URLs and the right HTTP methods, return proper status codes, and keep one consistent error format. Every route validates input and checks auth on the server, never trusting the client. I also paginate list endpoints from day one so they do not break when data grows."),
      Q("SQL or NoSQL — how do you choose?", "Technical",
        ["relations", "schema", "scale", "transactions", "queries", "flexibility"],
        ["Relational data and transactions favour SQL", "Flexible documents favour NoSQL", "Decide from access patterns, not hype"],
        "I choose from the data shape and access patterns. If data is highly relational and needs transactions, like payments, SQL is safer. If documents are flexible and read as whole units, like chat messages or product catalogs, MongoDB works well. In my projects I check relations, schema flexibility and scale first; I have used both, and the wrong choice usually shows up as painful queries later."),
      Q("How do you secure user authentication?", "Technical",
        ["password", "hash", "token", "session", "https", "expiry"],
        ["Hash passwords, never store plain text", "Short-lived tokens or secure sessions", "HTTPS everywhere, rate-limit login"],
        "Passwords are hashed with a strong algorithm like bcrypt and never stored in plain text. Sessions use secure, http-only cookies or short-lived tokens with refresh rotation. Everything runs over HTTPS, login attempts are rate-limited, and sensitive actions require re-authentication. I also never trust role checks from the frontend."),
      Q("Your API suddenly becomes slow. What do you do?", "Problem solving",
        ["measure", "logs", "query", "index", "cache", "bottleneck"],
        ["Measure: logs, timings, slow queries", "Check indexes and N+1 queries", "Cache hot data, then re-measure"],
        "First I measure instead of guessing: check logs and timings to find which endpoint and which query is slow. Usually it is a missing index or an N+1 query pattern. I fix that, add caching for hot read data, and measure again. In one case adding one index took an endpoint from 2 seconds to 80 milliseconds."),
      Q("How do you handle a deadline you cannot meet?", "Behavioral",
        ["communicate", "early", "scope", "prioritize", "options", "plan"],
        ["Speak up early, not at the deadline", "Bring options: cut scope or extend", "Agree a new plan with priorities"],
        "I communicate as soon as I see the risk, not on the deadline day. I bring options: what can ship on time, what can move, and what each choice costs. Once, we shipped the core flow on time and moved reporting to the next week, and the client was happy because there were no surprises."),
      Q("Explain how you would deploy and monitor a web app.", "Technical",
        ["ci", "deploy", "environment", "logs", "errors", "rollback"],
        ["CI runs tests before deploy", "Separate environments and secrets", "Error tracking, logs and rollback plan"],
        "Code goes through CI where tests and the build must pass, then deploys to production with environment variables kept out of the repo. I add error tracking and structured logs from the first release, and keep the previous version ready for a fast rollback. That way a bad deploy is a five-minute fix, not a crisis."),
      Q("Why should we hire you over other developers?", "Motivation",
        ["ship", "learn", "portfolio", "reliable", "communicate", "results"],
        ["Proof: projects you shipped", "Reliability and communication", "Fast learner with real examples"],
        "I ship complete products, not just code snippets: I have built and deployed dozens of live tools with public code, covering frontend, APIs and databases. I communicate clearly, give honest timelines, and learn new tools fast, which my portfolio shows. You get a developer who can own a feature from idea to production."),
    ],
  },
  {
    id: "backend",
    name: "Backend Developer",
    icon: "⚙️",
    blurb: "APIs, data modelling, caching and reliability",
    questions: [
      Q("How do you design a database schema for a new product?", "Technical",
        ["entities", "relations", "indexes", "queries", "normalize", "growth"],
        ["Model entities and relations first", "Design around real queries", "Index for the hot paths"],
        "I start from the entities and how they relate, then list the real queries the product will run. The schema follows those access patterns, with indexes on the fields we filter and sort by. I keep it normalized enough to avoid update bugs, and denormalize only where reads clearly need it."),
      Q("Tell me about a production incident you handled.", "Experience",
        ["alert", "logs", "root cause", "fix", "monitor", "prevent"],
        ["Stay calm, find impact first", "Root cause from logs and metrics", "Fix, then prevent recurrence"],
        "An alert showed error rates climbing after a deploy. I checked logs, found a migration had locked a table, and rolled back the release to stop user impact. Then we fixed the migration to run in small batches and added a dashboard alert for lock waits, so the same failure cannot silently repeat."),
      Q("How does caching work and when can it hurt?", "Technical",
        ["cache", "ttl", "invalidate", "stale", "redis", "hit"],
        ["Cache hot, slow-changing data", "Set TTLs and invalidation rules", "Stale data is the main risk"],
        "Caching stores expensive results close to the app, often in Redis, so repeated reads are fast. It hurts when data goes stale and users see old values, so I set clear TTLs and invalidate on writes. I cache read-heavy, slow-changing data first and always measure the hit rate."),
      Q("How do you make an API safe against abuse?", "Technical",
        ["rate limit", "auth", "validation", "input", "tokens", "logs"],
        ["Auth and authorization on every route", "Validate and sanitize all input", "Rate limiting and audit logs"],
        "Every route checks authentication and authorization on the server, validates input strictly, and rate-limits by user and IP. Secrets live in environment variables, errors never leak internals, and I log security events. For public endpoints I add stricter rate limit rules, token checks, full validation of every input, and audit logs with bot checks."),
      Q("Explain transactions and when you need them.", "Technical",
        ["atomic", "consistency", "rollback", "payment", "partial", "isolation"],
        ["All-or-nothing updates", "Classic case: money movement", "Rollback on any failure"],
        "A transaction makes several writes atomic: either all succeed or none do. Moving money is the classic case — debit and credit must happen together or not at all. If any step fails, the database rolls back, so data never ends up in a partial, half-updated state. That consistency and isolation is exactly what payment systems depend on."),
      Q("How do you test backend code?", "Technical",
        ["unit", "integration", "mock", "coverage", "edge", "ci"],
        ["Unit tests for logic", "Integration tests for APIs and DB", "Edge cases and failure paths"],
        "I unit-test business logic, and write integration tests that hit real API routes against a test database. I focus on edge cases: empty input, duplicates, permissions and failure paths, not just the happy path. Tests run in CI on every push so regressions are caught before deploy."),
      Q("A query is slow on a table with millions of rows. Fix it.", "Problem solving",
        ["explain", "index", "scan", "select", "pagination", "measure"],
        ["Read the query plan (EXPLAIN)", "Add the right index", "Avoid SELECT *, paginate results"],
        "I run EXPLAIN to see if it is doing a full table scan, then add an index matching the filter and sort columns. I also select only needed columns and paginate instead of returning everything. That combination usually turns seconds into milliseconds, and I verify with timings before and after."),
      Q("Describe your ideal code review process.", "Collaboration",
        ["small", "feedback", "respect", "tests", "context", "learn"],
        ["Small, focused pull requests", "Kind, specific feedback", "Tests and context in the description"],
        "Small pull requests with a clear description and tests, so reviewers can actually read them. Feedback should be specific and kind, focused on the code not the person. I like reviews because they spread knowledge across the team and catch bugs while they are cheap to fix."),
    ],
  },
  {
    id: "qa",
    name: "QA / Automation Engineer",
    icon: "🧪",
    blurb: "Test strategy, automation and bug hunting",
    questions: [
      Q("How do you decide what to automate and what to test manually?", "Technical",
        ["regression", "stable", "manual", "exploratory", "risk", "repeat"],
        ["Automate stable, repeated regression paths", "Keep exploratory testing manual", "Prioritize by risk and user impact"],
        "I automate stable, high-value regression flows that run every release, like login and checkout. New features and edge cases start with manual exploratory testing because the UI still changes. The decision is based on risk, repetition and how painful a failure would be for users."),
      Q("Tell me about a serious bug you found before release.", "Experience",
        ["found", "steps", "impact", "reported", "fixed", "verified"],
        ["How you found it", "Clear reproduction steps and impact", "Verified the fix and added a regression test"],
        "While testing payments with slow network simulation, I found double charges when users tapped pay twice. I reported it with exact steps, a video and the business impact, so it was fixed before release. Then I added an automated test for double-submit so it can never come back."),
      Q("What makes a good bug report?", "Technical",
        ["steps", "expected", "actual", "environment", "severity", "evidence"],
        ["Exact reproduction steps", "Expected vs actual result", "Environment, severity, screenshots or video"],
        "A good bug report lets a developer reproduce the issue in minutes: clear steps, expected versus actual result, environment and version, severity, and evidence like screenshots or a short video. If I cannot reproduce it consistently, I say how often it happens and what I tried."),
      Q("How do you test an API?", "Technical",
        ["status", "schema", "auth", "negative", "boundary", "performance"],
        ["Status codes and response schema", "Auth and permission cases", "Negative and boundary tests"],
        "I check status codes, response schema and data correctness for the happy path, then negative cases: missing fields, wrong types, expired tokens and users accessing other people's data. I also test boundary values and basic performance under load, and automate the critical contracts in CI."),
      Q("A developer says your bug is not a bug. What do you do?", "Behavioral",
        ["evidence", "requirements", "user", "discuss", "product", "respect"],
        ["Show evidence and user impact", "Check requirements together", "Let product decide if unclear"],
        "I show the evidence: steps, video and how it affects users, and we check the requirements together. Sometimes the spec is unclear, and then product decides the intended behaviour. I stay respectful because we share the same goal, which is a product users can trust."),
      Q("Explain the test pyramid.", "Technical",
        ["unit", "integration", "end-to-end", "fast", "coverage", "cost"],
        ["Many fast unit tests at the base", "Fewer integration tests", "Few, valuable end-to-end tests on top"],
        "The pyramid says most tests should be fast unit tests, fewer integration tests in the middle, and only a small number of slow end-to-end tests for critical user journeys. That balance gives quick feedback in CI without a flaky, expensive suite nobody trusts."),
      Q("How do you handle flaky tests?", "Problem solving",
        ["isolate", "timing", "data", "retry", "root cause", "quarantine"],
        ["Find the root cause: timing, data, environment", "Fix waits and test isolation", "Quarantine only as a last resort"],
        "Flaky tests destroy trust in the suite, so I treat them as bugs. Usually the cause is timing waits, shared test data or environment differences. I make tests independent, wait for real conditions instead of fixed sleeps, and only quarantine a test temporarily while fixing it."),
      Q("Why do you want a QA role, and how do you keep learning?", "Motivation",
        ["quality", "users", "automation", "learn", "tools", "team"],
        ["Genuine interest in product quality", "Growing automation skills", "Concrete learning habits"],
        "I enjoy being the person who protects users from broken experiences, and I like the detective work of finding edge cases. I am growing my automation skills with modern tools and I practice by testing real projects, writing test cases and studying how good teams ship quality fast."),
    ],
  },
  {
    id: "data",
    name: "Data / AI Engineer",
    icon: "🤖",
    blurb: "ML basics, data pipelines and honest evaluation",
    questions: [
      Q("Explain overfitting to a non-technical manager.", "Technical",
        ["memorize", "generalize", "test", "new data", "simple"],
        ["Use a plain analogy", "Memorizing vs understanding", "How you detect and prevent it"],
        "Overfitting is like a student who memorizes last year's exam answers but fails when questions change. The model looks great on training data but performs badly on new data. We detect it by testing on data the model never saw, and prevent it with more data, simpler models and regularization."),
      Q("Tell me about a data project you built.", "Experience",
        ["data", "clean", "model", "evaluate", "result", "users"],
        ["The problem and the data", "Cleaning and modelling choices", "Honest evaluation and result"],
        "I built a tool that scores crypto signals with a machine-learning model. I collected historical data, engineered features like trend and volatility, and trained a logistic regression model. Honest testing showed about 54 percent accuracy versus 44 percent for the old rule-based score, and I published those real numbers instead of promising magic."),
      Q("How do you evaluate whether a model is actually good?", "Technical",
        ["test set", "baseline", "precision", "recall", "leakage", "metrics"],
        ["Held-out test data, no leakage", "Compare against a simple baseline", "Pick metrics that match the business cost"],
        "I evaluate on held-out data the model never trained on, and always compare against a simple baseline, because a model that cannot beat a dumb rule is useless. I choose metrics based on error costs, like precision versus recall, and watch for data leakage that makes results look better than reality."),
      Q("Your data is messy and incomplete. What do you do?", "Problem solving",
        ["explore", "missing", "outliers", "clean", "document", "validate"],
        ["Explore before modelling", "Handle missing values and outliers deliberately", "Document every cleaning decision"],
        "First I explore the data to understand what is missing and why, instead of blindly dropping rows. Then I handle missing values and outliers with a documented strategy, validate ranges and duplicates, and keep the cleaning in a repeatable pipeline so new data gets the same treatment."),
      Q("When should a team NOT use AI?", "Judgment",
        ["rules", "simple", "cost", "risk", "data", "explain"],
        ["Simple rules often win", "No data, no AI", "Cost, risk and explainability matter"],
        "When a few clear rules solve the problem, AI only adds cost and unpredictability. If there is no quality data, or decisions must be fully explainable, like some financial approvals, rules or statistics are safer. I like AI where patterns are complex and we can measure whether it actually helps."),
      Q("Explain precision and recall with an example.", "Technical",
        ["precision", "recall", "false positive", "missed", "trade-off"],
        ["Precision: of flagged items, how many were right", "Recall: of real cases, how many we caught", "Trade-off depends on cost"],
        "Imagine a spam filter. Precision asks: of the emails flagged as spam, how many really were spam? Recall asks: of all real spam, how many did we catch? Catching more spam raises recall but risks hiding good email, so the trade-off depends on which mistake costs more: a false positive hiding good email, or missed spam reaching the inbox."),
      Q("How would you put a model into production safely?", "Technical",
        ["api", "monitor", "drift", "version", "fallback", "logs"],
        ["Serve behind an API with versioning", "Monitor accuracy and data drift", "Fallback when the model fails"],
        "I serve the model behind an API with versioned releases, log inputs and predictions, and monitor accuracy and data drift over time. There is always a fallback, like rules or the previous model, if something breaks. A model is not done at training; production monitoring is where trust is earned."),
      Q("How do you explain a disappointing result to stakeholders?", "Behavioral",
        ["honest", "numbers", "options", "next steps", "learned"],
        ["Be honest with real numbers", "Explain what was learned", "Propose concrete next steps"],
        "I share the real numbers early, explain what we learned, and bring options instead of excuses. When a model reached only 54 percent accuracy, I showed the baseline comparison and the improvement plan. Stakeholders respect honesty far more than inflated promises that collapse later."),
    ],
  },
  {
    id: "product",
    name: "Product / General",
    icon: "💼",
    blurb: "Behavioral questions every interview asks",
    questions: [
      Q("Tell me about yourself.", "Behavioral",
        ["experience", "skills", "projects", "goal", "team"],
        ["Present: what you do now", "Past: proof with projects", "Future: why this role"],
        "I am a full stack developer who builds web products with Next.js, TypeScript and Node.js. Over the last two years I have shipped client projects and dozens of public tools, which taught me to own features end to end. Now I am looking for a team where I can grow, contribute quickly and build products users rely on."),
      Q("What is your greatest strength, with an example?", "Behavioral",
        ["strength", "example", "result", "learn", "ship"],
        ["Name one clear strength", "Prove it with a real story", "Tie it to this job"],
        "My strength is turning vague ideas into shipped products quickly. For example, I built and deployed a complete chat application with requests, group chat and calls, then fixed real user feedback on speed and notifications. That same ownership is what I would bring to your team."),
      Q("What is a weakness you are working on?", "Behavioral",
        ["weakness", "improve", "practice", "progress", "honest"],
        ["Pick a real, non-fatal weakness", "Show the improvement plan", "Show progress so far"],
        "Spoken English used to be harder for me than written English, so I practice by presenting my projects out loud and joining calls prepared with notes. It has improved a lot, and I now rate myself comfortable in daily standups and client calls, while still actively practising."),
      Q("Describe a time you failed and what you learned.", "Behavioral",
        ["failed", "learned", "changed", "result", "honest"],
        ["Own the failure honestly", "Extract a concrete lesson", "Show changed behaviour"],
        "I once deployed a feature without testing on a slow connection, and real users hit loading problems I never saw. I learned to test under realistic conditions, added slow-network checks to my routine, and since then I verify the exact experience users will have before calling something done."),
      Q("How do you prioritize when everything feels urgent?", "Behavioral",
        ["impact", "deadline", "communicate", "list", "focus"],
        ["Rank by impact and deadline", "Communicate trade-offs", "Protect focus on the top item"],
        "I list everything, rank by user impact and deadline, and confirm priorities with my manager instead of guessing. Then I focus on the top item and communicate early if something must move. That habit keeps urgent noise from crowding out important work."),
      Q("Tell me about a time you helped a teammate succeed.", "Behavioral",
        ["helped", "team", "shared", "result", "learned"],
        ["The situation and your help", "What changed for them", "What you learned"],
        "A teammate was stuck on a deployment issue blocking the whole release. I paired with them, we traced it to an environment variable mismatch, and I documented the fix for the team. The release shipped the same day, and the doc has saved us twice since."),
      Q("Where do you see yourself in three years?", "Motivation",
        ["grow", "skills", "responsibility", "team", "product"],
        ["Growth in skills and responsibility", "Aligned with this company", "Realistic and ambitious"],
        "In three years I see myself as a strong full stack developer who owns larger features, mentors juniors and understands the product deeply, not just the code. I want to grow with one team long term, because stable growth beats jumping between short gigs."),
      Q("Do you have any questions for us?", "Closing",
        ["team", "growth", "success", "roadmap", "challenges"],
        ["Ask about the team and success measures", "Ask about growth and roadmap", "Never say no questions"],
        "Yes. How is the team structured, and what does success look like in the first ninety days? What are the biggest technical challenges on the roadmap right now? And how do developers here grow, for example through code reviews or learning time?"),
    ],
  },
];

export const FILLERS = ["um", "uh", "erm", "like", "basically", "actually", "literally", "you know", "sort of", "kind of", "stuff", "things"];
export const HEDGES = ["maybe", "probably", "i think", "i guess", "not sure", "hopefully", "just", "sorry"];
export const ACTION_VERBS = ["built", "led", "designed", "fixed", "shipped", "improved", "created", "launched", "reduced", "increased", "automated", "delivered", "solved", "implemented", "optimized", "owned", "managed", "tested", "deployed", "learned"];
export const STAR_SIGNALS: Record<string, string[]> = {
  situation: ["when", "problem", "challenge", "situation", "project", "users", "team"],
  task: ["needed", "goal", "responsible", "task", "had to", "wanted"],
  action: ACTION_VERBS,
  result: ["result", "improved", "reduced", "increased", "shipped", "faster", "percent", "%", "users", "learned"],
};

export interface AnswerScore {
  overall: number;
  relevance: number;
  structure: number;
  clarity: number;
  confidence: number;
  impact: number;
  words: number;
  fillers: number;
  keywordHits: string[];
  keywordMissed: string[];
  starHit: string[];
  strengths: string[];
  improvements: string[];
  grade: string;
}

const clamp = (n: number) => Math.max(0, Math.min(100, Math.round(n)));
const countOccurrences = (text: string, phrase: string) =>
  (text.match(new RegExp(`\\b${phrase.replace(/[.*+?^${"{}"}()|[\]\\]/g, "\\$&")}\\b`, "g")) || []).length;

export function scoreAnswer(answer: string, question: Question): AnswerScore {
  const text = ` ${answer.toLowerCase()} `;
  const words = answer.trim() ? answer.trim().split(/\s+/).length : 0;
  const sentences = answer.split(/[.!?]+/).filter((s) => s.trim().length > 2);
  const avgSentence = sentences.length ? words / sentences.length : words;

  const keywordHits = question.keywords.filter((k) => text.includes(k.toLowerCase()));
  const keywordMissed = question.keywords.filter((k) => !text.includes(k.toLowerCase()));
  const relevance = clamp((keywordHits.length / Math.max(1, question.keywords.length)) * 100);

  const starHit = Object.entries(STAR_SIGNALS)
    .filter(([, signals]) => signals.some((s) => text.includes(s)))
    .map(([k]) => k);
  const lengthScore = words === 0 ? 0 : words < 25 ? 35 : words < 40 ? 70 : words <= 200 ? 100 : words <= 280 ? 80 : 60;
  const structure = clamp(starHit.length * 17 + lengthScore * 0.32);

  const fillers = FILLERS.reduce((sum, f) => sum + countOccurrences(text, f), 0);
  const fillerRate = words ? fillers / words : 0;
  const sentenceScore = avgSentence === 0 ? 0 : avgSentence <= 22 ? 100 : avgSentence <= 30 ? 75 : 45;
  const clarity = clamp(sentenceScore - fillerRate * 500);

  const hedges = HEDGES.reduce((sum, h) => sum + countOccurrences(text, h), 0);
  const strongVerbs = ACTION_VERBS.filter((v) => text.includes(v)).length;
  const confidence = clamp(70 + strongVerbs * 6 - hedges * 7 - (words < 25 ? 25 : 0));

  const hasNumber = /\d/.test(answer);
  const hasExample = /(for example|once|when i|in my|on one|last)/.test(text);
  const impact = clamp((hasNumber ? 40 : 18) + (hasExample ? 35 : 15) + strongVerbs * 5);

  const overall = words === 0 ? 0 : clamp(
    relevance * 0.3 + structure * 0.25 + clarity * 0.15 + confidence * 0.15 + impact * 0.15,
  );

  const strengths: string[] = [];
  const improvements: string[] = [];
  if (relevance >= 60) strengths.push("You covered the key topics this question is looking for.");
  else improvements.push(`Mention: ${keywordMissed.slice(0, 3).join(", ")} — interviewers listen for these.`);
  if (starHit.length >= 3) strengths.push("Good story structure (situation → action → result).");
  else improvements.push("Use STAR: Situation, Task, Action, Result — end with the outcome.");
  if (hasNumber) strengths.push("Numbers make your impact believable.");
  else improvements.push("Add a number: time saved, % improved, users helped.");
  if (fillers <= 2 && words >= 40) strengths.push("Clean delivery with almost no filler words.");
  if (fillers > 4) improvements.push(`You used ${fillers} filler words (like / basically / um). Pause instead.`);
  if (words > 0 && words < 40) improvements.push("Too short — aim for 60–180 words (about 45–90 seconds spoken).");
  if (words > 240) improvements.push("A bit long — trim to the strongest points, under ~200 words.");
  if (hedges > 3) improvements.push("Sound more certain: cut 'maybe / I think / probably'.");
  if (strongVerbs >= 3) strengths.push("Strong action verbs — you sound like the person who did the work.");

  const grade = overall >= 85 ? "Excellent — hire-ready" : overall >= 70 ? "Strong answer"
    : overall >= 55 ? "Decent — polish the gaps" : overall >= 35 ? "Needs work" : "Keep practising";

  return {
    overall, relevance, structure, clarity, confidence, impact,
    words, fillers, keywordHits, keywordMissed, starHit,
    strengths: strengths.slice(0, 4), improvements: improvements.slice(0, 4), grade,
  };
}

export function pickQuestions(role: Role, count: number, seed = Date.now()): Question[] {
  const arr = [...role.questions];
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647;
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr.slice(0, Math.min(count, arr.length));
}

export interface SessionResult {
  date: string;
  role: string;
  overall: number;
  questions: number;
}

export function reportText(roleName: string, items: { q: string; score: AnswerScore }[]): string {
  const overall = Math.round(items.reduce((a, b) => a + b.score.overall, 0) / Math.max(1, items.length));
  const lines = [
    `InterviewForge report — ${roleName}`,
    `Overall score: ${overall}/100`,
    "",
    ...items.flatMap((it, i) => [
      `Q${i + 1}. ${it.q}`,
      `   Score ${it.score.overall}/100 · relevance ${it.score.relevance} · structure ${it.score.structure} · clarity ${it.score.clarity} · confidence ${it.score.confidence} · impact ${it.score.impact}`,
      ...it.score.improvements.map((x) => `   → ${x}`),
      "",
    ]),
    "Practise free at InterviewForge — on-device AI scoring, nothing uploaded.",
  ];
  return lines.join("\n");
}
