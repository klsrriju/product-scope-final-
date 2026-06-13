// ProdScope AI — Mock intelligence dataset for the Command Center
export const PRODUCT_DNA = {
  name: "Lumina",
  tagline: "Async standups for distributed engineering teams.",
  industry: "Developer Tools · Productivity",
  audience: "Engineering managers at remote-first Series A→C startups",
  problem:
    "Synchronous standups burn 6–12 hours of dev productivity per week and break deep work.",
  solution:
    "AI-summarized async check-ins that surface blockers, sprint risk, and cross-team dependencies.",
  positioning:
    "The only async standup tool that ships with a built-in engineering intelligence layer.",
  stage: "Pre-launch · 4 weeks to GA",
  signals: [
    { label: "Market temperature", value: "Heating", tone: "violet" },
    { label: "Competitive density", value: "Moderate", tone: "cyan" },
    { label: "Differentiation score", value: "78 / 100", tone: "violet" },
  ],
};

export const COMPETITORS = [
  { id: "geekbot", name: "Geekbot", angle: 22, distance: 0.42, threat: 0.7, funding: "$1.2M", traction: "12k teams" },
  { id: "standuply", name: "Standuply", angle: 78, distance: 0.55, threat: 0.55, funding: "Bootstrapped", traction: "8k teams" },
  { id: "range", name: "Range", angle: 140, distance: 0.32, threat: 0.85, funding: "$28M Series B", traction: "Atlassian portfolio" },
  { id: "polly", name: "Polly", angle: 205, distance: 0.7, threat: 0.4, funding: "$8M", traction: "Slack-first" },
  { id: "status-hero", name: "Status Hero", angle: 265, distance: 0.6, threat: 0.5, funding: "Acquired", traction: "Steady" },
  { id: "jell", name: "Jell", angle: 312, distance: 0.78, threat: 0.3, funding: "Bootstrapped", traction: "Niche" },
];

export const FEATURE_GENOME = [
  { id: "f1", label: "Daily async check-ins", tier: "common", competitors: 6, hasOurProduct: true },
  { id: "f2", label: "Slack / Teams integration", tier: "common", competitors: 6, hasOurProduct: true },
  { id: "f3", label: "Mood + energy tracking", tier: "common", competitors: 4, hasOurProduct: false },
  { id: "f4", label: "AI blocker detection", tier: "new", competitors: 1, hasOurProduct: true },
  { id: "f5", label: "Sprint risk forecast", tier: "new", competitors: 0, hasOurProduct: true },
  { id: "f6", label: "Cross-team dependency map", tier: "hidden", competitors: 0, hasOurProduct: false },
  { id: "f7", label: "Engineering KPI auto-rollup", tier: "hidden", competitors: 0, hasOurProduct: false },
  { id: "f8", label: "Public retrospective digests", tier: "new", competitors: 1, hasOurProduct: true },
];

export const PERSONAS = [
  {
    id: "p1",
    codename: "The Scaling EM",
    role: "Engineering Manager",
    company: "Series B · 60 engineers",
    avatarHue: 268,
    goals: [
      "Cut meeting load by 40% without losing context",
      "Catch sprint risk before retro",
      "Onboard new hires faster",
    ],
    pains: [
      "Standups eat the morning, no one remembers blockers by sprint end",
      "Dashboards are noisy, no narrative",
      "Async tools feel like forms, not conversation",
    ],
    motivations: ["Career leverage", "Team velocity", "Less burnout"],
    frustrations: ["Tool sprawl", "JIRA-only signal", "Manual rollups"],
    quote:
      "I do not need another dashboard. I need a colleague that already read the standups.",
  },
  {
    id: "p2",
    codename: "The Remote Staff Eng",
    role: "Staff Engineer · Remote",
    company: "Series A · 25 engineers",
    avatarHue: 195,
    goals: [
      "Protect 4+ hours of daily deep work",
      "Stay in the loop without meetings",
      "Mentor without context-switching",
    ],
    pains: ["Async tools become noisy walls of text", "Calls overlap timezones", "Notifications break flow"],
    motivations: ["Craft", "Async respect", "Ownership"],
    frustrations: ["Synchronous defaults", "Status theatre"],
    quote: "If I have to type the same update in three places, I will not type it anywhere.",
  },
  {
    id: "p3",
    codename: "The Founding CTO",
    role: "CTO / Co-founder",
    company: "Seed · 8 engineers",
    avatarHue: 340,
    goals: ["Ship weekly", "See risk one sprint ahead", "Hire signal-first"],
    pains: ["No visibility without micromanaging", "Sprint slips surface too late"],
    motivations: ["Speed", "Investor narrative", "Team trust"],
    frustrations: ["Dashboards without opinions", "Tools that bill per seat too early"],
    quote: "Tell me what is wrong before standup, not after.",
  },
  {
    id: "p4",
    codename: "The Enterprise Buyer",
    role: "VP of Engineering",
    company: "Series C · 200+ engineers",
    avatarHue: 45,
    goals: ["Standardize processes across 20 pods", "Ensure SOC2 compliance", "Consolidate tooling"],
    pains: ["No holistic view of org health", "Teams use 5 different standup tools"],
    motivations: ["Risk mitigation", "Operational efficiency", "Cost control"],
    frustrations: ["Rogue credit card swipes for SaaS", "Lack of enterprise SLA"],
    quote: "I need to see the big picture across 20 teams without micromanaging.",
  },
  {
    id: "p5",
    codename: "The Junior Dev",
    role: "Software Engineer I",
    company: "Series A · 25 engineers",
    avatarHue: 120,
    goals: ["Learn the codebase fast", "Get unblocked without feeling annoying", "Prove competence"],
    pains: ["Intimidated to speak up in large standups", "Don't know who to ask for help"],
    motivations: ["Growth", "Mentorship", "Job security"],
    frustrations: ["Vague tickets", "Silent failures"],
    quote: "I just want to know who is the best person to unblock me right now.",
  },
];

export const THREATS = [
  { id: "t1", title: "Range raised $28M Series B", weight: 0.85, type: "threat", note: "Pushes upmarket into your EM segment." },
  { id: "t2", title: "Slack-native AI assistants emerging", weight: 0.7, type: "threat", note: "Bundle risk if Slack ships native standups." },
  { id: "t3", title: "Geekbot SMB lock-in", weight: 0.55, type: "threat", note: "Strong bottoms-up adoption you must out-design." },
];

export const OPPORTUNITIES = [
  { id: "o1", title: "Engineering analytics gap", weight: 0.9, type: "opportunity", note: "No async standup tool owns the sprint risk narrative." },
  { id: "o2", title: "GitHub Copilot Workspace integration", weight: 0.75, type: "opportunity", note: "Direct telemetry → autonomous standups." },
  { id: "o3", title: "EU data-residency tier", weight: 0.6, type: "opportunity", note: "Range and Geekbot lag here." },
  { id: "o4", title: "Founder-led design partner program", weight: 0.7, type: "opportunity", note: "10 Series A CTOs would close in 30 days." },
];

export const INTEL_FEED = [
  { id: "i1", time: "1 min", type: "signal", title: "Product DNA generated", body: "Lumina core architecture compiled successfully." },
  { id: "i2", time: "14 min", type: "funding", title: "Standuply raised undisclosed bridge", body: "Likely product reinvestment. Watch for AI repositioning in 6–8 weeks." },
  { id: "i3", time: "47 min", type: "market", title: "5,200 new dev-tool job posts this week", body: "ICP density is up 18% MoM. Outbound window widens." },
  { id: "i4", time: "1 hr", type: "signal", title: "New entrant detected: 'Daily.dev for Teams'", body: "YC W26 batch · async retro angle. Low threat for now." },
  { id: "i5", time: "3 hr", type: "opportunity", title: "Linear adds public 'sprint health' API", body: "First-mover surface for native integration." },
  { id: "i6", time: "5 hr", type: "competitor", title: "Geekbot launches free tier", body: "Pricing pressure on your seed segment." },
  { id: "i7", time: "8 hr", type: "market", title: "Gartner: async ops up 34% YoY", body: "Strategic narrative confirmed. Use in launch copy." },
];

export const SIMULATION_FRAMES = [
  { week: 0, you: 0, range: 100, geekbot: 80, polly: 60, narrative: "Pre-launch — competitive market, your share is 0." },
  { week: 2, you: 4, range: 102, geekbot: 81, polly: 60, narrative: "Beta with 12 design partners — first signal in market." },
  { week: 6, you: 14, range: 104, geekbot: 82, polly: 59, narrative: "GA launch — Linear integration carries you into 200 teams." },
  { week: 10, you: 28, range: 104, geekbot: 80, polly: 57, narrative: "AI sprint-risk forecast goes viral on EM Slack — viral coefficient 1.3." },
  { week: 16, you: 52, range: 102, geekbot: 78, polly: 55, narrative: "Range responds with 'Risk Lens' — but you own the narrative." },
  { week: 24, you: 88, range: 98, geekbot: 75, polly: 52, narrative: "You cross 1,000 paying teams. Range concedes EM mid-market." },
  { week: 36, you: 134, range: 92, geekbot: 70, polly: 49, narrative: "Series A inbound. Pricing power emerges. NPS 71." },
];

export const LAUNCH_PLAN = {
  pricing: [
    { tier: "Solo", price: "$0", perks: ["Up to 5 engineers", "Daily async standups", "Slack integration"] },
    { tier: "Team", price: "$9", suffix: "/seat/mo", recommended: true, perks: ["AI blocker detection", "Sprint risk forecast", "Linear + GitHub", "Retro digests"] },
    { tier: "Org", price: "Talk to us", perks: ["SAML SSO", "EU data-residency", "Custom KPIs", "Design partner access"] },
  ],
  gtm: [
    { phase: "Week 0–2", title: "Design Partner Sprint", body: "Close 10 Series A CTOs at $0 in exchange for weekly product feedback." },
    { phase: "Week 3–6", title: "Linear-native Launch", body: "Ship the Linear sprint-risk integration first. Co-marketing with Linear changelog." },
    { phase: "Week 6–10", title: "Engineering Manager Narrative", body: "Founder-led essays on async ops + livestreamed retros with design partners." },
    { phase: "Week 10–16", title: "Product Hunt + Hacker News", body: "Launch with sprint-risk forecast as the headline differentiator." },
  ],
  roadmap: [
    { quarter: "Q1", title: "AI sprint-risk forecast", status: "in-progress" },
    { quarter: "Q1", title: "Linear + GitHub Copilot Workspace", status: "in-progress" },
    { quarter: "Q2", title: "Cross-team dependency map", status: "planned" },
    { quarter: "Q2", title: "EU data-residency tier", status: "planned" },
    { quarter: "Q3", title: "Engineering KPI auto-rollup", status: "planned" },
    { quarter: "Q3", title: "Public retro digests", status: "planned" },
  ],
  recommendations: [
    "Lead with 'sprint risk forecast' — it is your only un-replicated differentiator.",
    "Avoid free-for-all SMB tier — Geekbot owns that motion and you cannot out-pricing them.",
    "Anchor pricing at $9/seat — Range is $14, gives you a defensible 35% wedge.",
    "Ship Linear integration before launch. It is the most strategic distribution channel you have.",
    "Found a private community for engineering managers — own the narrative before the category forms.",
  ],
};

export const MODULES = [
  { id: "dna", label: "Product DNA", short: "DNA" },
  { id: "radar", label: "Market Radar", short: "Radar" },
  { id: "genome", label: "Feature Genome", short: "Genome" },
  { id: "personas", label: "Persona Lab", short: "Personas" },
  { id: "simulation", label: "Simulation Chamber", short: "Simulation" },
  { id: "threats", label: "Threats & Opportunities", short: "Insights" },
  { id: "launch", label: "Launch Command", short: "Launch" },
];
