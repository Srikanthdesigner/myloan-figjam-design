import { useState, useRef } from "react";

const SECTIONS = [
  {
    id: "header",
    x: 60, y: 30,
    content: (
      <div style={{ fontFamily: "'Caveat', cursive", textAlign: "center" }}>
        <div style={{ fontSize: 42, fontWeight: 700, color: "#1A3A6B", letterSpacing: -1 }}>MyLoan 🏠</div>
        <div style={{ fontSize: 18, color: "#444", marginTop: 4 }}>Freedom Mortgage — UX/UI Design Exercise</div>
        <div style={{ fontSize: 14, color: "#888", marginTop: 6, fontStyle: "italic" }}>
          "What if the mortgage process didn't feel like a black hole?"
        </div>
      </div>
    ),
    width: 500, bg: "transparent", border: "none", shadow: false
  },

  // PROBLEM
  {
    id: "problem-label",
    x: 60, y: 130,
    content: <SectionLabel color="#E53E3E" text="01 — PROBLEM SPACE" />,
    width: 260, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "p1", x: 60, y: 170, rotate: -2,
    content: <Sticky color="#FEB2B2" text="67% of borrowers feel LOST after they submit their app" sub="CFPB 2023 — this is wild" />,
    width: 190
  },
  {
    id: "p2", x: 265, y: 155, rotate: 1.5,
    content: <Sticky color="#FEB2B2" text="They check status 4x per day during underwriting 😰" sub="behavioral data" />,
    width: 190
  },
  {
    id: "p3", x: 468, y: 168, rotate: -1,
    content: <Sticky color="#FEB2B2" text="1 in 3 don't understand what they signed" sub="trust gap is massive" />,
    width: 190
  },
  {
    id: "p4", x: 672, y: 158, rotate: 2,
    content: <Sticky color="#FEB2B2" text="Underwriting = 18 days of SILENCE. Nothing. Nada." sub="peak anxiety moment" />,
    width: 200
  },
  {
    id: "p5", x: 885, y: 170, rotate: -1.5,
    content: <Sticky color="#FEB2B2" text="78% of FM borrowers are mobile-first under 45" sub="this is a mobile problem" />,
    width: 190
  },
  {
    id: "insight1", x: 60, y: 370,
    content: <InsightBox text="💡 Core insight: borrowers don't need more info — they need SIGNAL in the noise. One clear answer: am I on track?" />,
    width: 560
  },

  // HMW
  {
    id: "hmw-label",
    x: 60, y: 470,
    content: <SectionLabel color="#6B46C1" text="02 — HOW MIGHT WE" />,
    width: 260, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "hmw1", x: 60, y: 510, rotate: -1,
    content: <Sticky color="#D6BCFA" text="HMW reduce anxiety during the underwriting dead zone?" />,
    width: 180
  },
  {
    id: "hmw2", x: 255, y: 505, rotate: 1,
    content: <Sticky color="#D6BCFA" text="HMW surface the RIGHT action at exactly the right moment?" />,
    width: 180
  },
  {
    id: "hmw3", x: 450, y: 512, rotate: -0.5,
    content: <Sticky color="#D6BCFA" text="HMW make mortgage docs feel less like a legal nightmare?" />,
    width: 180
  },
  {
    id: "hmw4", x: 645, y: 506, rotate: 2,
    content: <Sticky color="#D6BCFA" text="HMW use AI to predict delays BEFORE they happen?" />,
    width: 180
  },
  {
    id: "hmw5", x: 840, y: 510, rotate: -1.5,
    content: <Sticky color="#D6BCFA" text="HMW make closing day feel like a celebration not a exam?" />,
    width: 190
  },

  // PERSONAS
  {
    id: "persona-label",
    x: 60, y: 660,
    content: <SectionLabel color="#2B6CB0" text="03 — PERSONAS" />,
    width: 200, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "persona1", x: 60, y: 700,
    content: (
      <PersonaCard
        emoji="😰"
        name="Alex Chen, 32"
        location="Chicago · First home"
        job="Software Engineer · $95K"
        color="#BEE3F8"
        behaviors={["Checks app 6× a day", "Googles every term at 11pm", "Screenshots everything", "Forwards emails to partner"]}
        fears={["Missing a doc deadline", "Loan falling through", "Not understanding what he signed"]}
        needs={["One source of truth", "Am I on track?", "Validation that things are normal"]}
      />
    ),
    width: 300
  },
  {
    id: "persona2", x: 390, y: 700,
    content: (
      <PersonaCard
        emoji="😤"
        name="Jordan Rivera, 44"
        location="Tampa · Refinancing"
        job="Business Owner · Time-poor"
        color="#C6F6D5"
        behaviors={["Wants data, no hand-holding", "Compares rates obsessively", "Delegates to spouse", "Never reads full docs"]}
        fears={["Rate lock expiring", "Wasting time on obvious stuff"]}
        needs={["Dashboard-level clarity", "Rate lock intelligence", "Batch upload", "Predictive timeline"]}
      />
    ),
    width: 300
  },
  {
    id: "persona-note", x: 720, y: 720, rotate: -2,
    content: <Sticky color="#FEFCBF" text="Alex is our primary user. Everything we design should make Alex feel less like he's drowning." sub="design principle #0" />,
    width: 200
  },

  // PILLARS
  {
    id: "pillar-label",
    x: 60, y: 990,
    content: <SectionLabel color="#276749" text="04 — DESIGN PILLARS" />,
    width: 250, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "pillar1", x: 60, y: 1030,
    content: <PillarCard icon="👁" title="Visibility" desc="Real-time loan stage. No surprises. No black holes." color="#C6F6D5" />,
    width: 200
  },
  {
    id: "pillar2", x: 278, y: 1030,
    content: <PillarCard icon="⚡" title="Actionability" desc="What do I do RIGHT NOW? Clear next step, always." color="#BEE3F8" />,
    width: 200
  },
  {
    id: "pillar3", x: 496, y: 1030,
    content: <PillarCard icon="💬" title="Clarity" desc="Plain language. Grade 8. Human tone. Zero legalese." color="#D6BCFA" />,
    width: 200
  },
  {
    id: "pillar4", x: 714, y: 1030,
    content: <PillarCard icon="🔒" title="Trust" desc="Secure, compliant, calm. Feels like a bank not a startup." color="#FEEBC8" />,
    width: 200
  },

  // JOURNEY MAP
  {
    id: "journey-label",
    x: 60, y: 1230,
    content: <SectionLabel color="#C05621" text="05 — EMOTIONAL JOURNEY MAP" />,
    width: 300, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "journey", x: 60, y: 1270,
    content: <JourneyMap />,
    width: 980
  },

  // IA
  {
    id: "ia-label",
    x: 60, y: 1700,
    content: <SectionLabel color="#1A365D" text="06 — INFORMATION ARCHITECTURE" />,
    width: 330, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "ia", x: 60, y: 1740,
    content: <IADiagram />,
    width: 700
  },

  // USER FLOW
  {
    id: "flow-label",
    x: 60, y: 2080,
    content: <SectionLabel color="#702459" text="07 — USER FLOW: DOC UPLOAD" />,
    width: 310, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "userflow", x: 60, y: 2120,
    content: <UserFlow />,
    width: 940
  },

  // SCREENS
  {
    id: "screens-label",
    x: 60, y: 2420,
    content: <SectionLabel color="#1A3A6B" text="08 — SCREENS + ANNOTATIONS" />,
    width: 310, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "screen1", x: 60, y: 2460,
    content: <ScreenSketch title="Splash / Sign In" notes={["Face ID first — no password on mobile", "Freedom Blue full bleed — calm not urgent", "Biometric baseline set on first login"]} color="#1A3A6B" textColor="white" />,
    width: 200
  },
  {
    id: "screen2", x: 278, y: 2460,
    content: <ScreenSketch title="Home Dashboard" notes={["Progress ring = instant status read", "Top 3 tasks only — no scroll needed", "AI insight card rotates contextually", "LO card always pinned bottom"]} color="#EBF8FF" textColor="#1A3A6B" />,
    width: 200
  },
  {
    id: "screen3", x: 496, y: 2460,
    content: <ScreenSketch title="Loan Stage Tracker" notes={["Active stage pulses — alive, not static", "Tap any node → detail modal", "AI predicted dates with confidence", "Never just shows 'Processing'..."]} color="#EBF8FF" textColor="#1A3A6B" />,
    width: 200
  },
  {
    id: "screen4", x: 714, y: 2460,
    content: <ScreenSketch title="Task Center" notes={["Swipe R = complete, swipe L = snooze", "Due Today at top always", "AI reorders queue based on LO schedule", "Overdue triggers LO alert"]} color="#FFFBEB" textColor="#7B341E" />,
    width: 200
  },
  {
    id: "screen5", x: 60, y: 2740,
    content: <ScreenSketch title="Document Upload" notes={["Full-screen camera, edge detection live", "AI auto-detects doc type", "Cloud import: IRS, bank, employer HR", "No manual file management"]} color="#F0FFF4" textColor="#276749" />,
    width: 200
  },
  {
    id: "screen6", x: 278, y: 2740,
    content: <ScreenSketch title="Doc Checklist" notes={["8 states — see state machine below", "AI feedback on every rejection", "Batch select mode", "Expiry dates tracked automatically"]} color="#F0FFF4" textColor="#276749" />,
    width: 200
  },
  {
    id: "screen7", x: 496, y: 2740,
    content: <ScreenSketch title="Glossary" notes={["Tap any term ANYWHERE in app", "Context from YOUR loan file", "Not generic definitions — specific to you", "Voice playback for accessibility"]} color="#FAF5FF" textColor="#553C9A" />,
    width: 200
  },
  {
    id: "screen8", x: 714, y: 2740,
    content: <ScreenSketch title="Closing Prep" notes={["Countdown timer to closing", "AI-generated closing brief", "Flags changes from Loan Estimate", "Post-close → transitions to MyHome"]} color="#FFF5F5" textColor="#742A2A" />,
    width: 200
  },

  // STATE MACHINES
  {
    id: "states-label",
    x: 60, y: 3040,
    content: <SectionLabel color="#2D3748" text="09 — STATE MACHINES" />,
    width: 260, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "docstates", x: 60, y: 3080,
    content: <DocStateMachine />,
    width: 500
  },
  {
    id: "taskstates", x: 580, y: 3080,
    content: <TaskStateMachine />,
    width: 420
  },

  // AI ENGINE
  {
    id: "ai-label",
    x: 60, y: 3420,
    content: <SectionLabel color="#0EA5E9" text="10 — AI INTELLIGENCE ENGINE 🤖" />,
    width: 340, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "ai-note", x: 420, y: 3428, rotate: -1,
    content: <Sticky color="#BAE6FD" text="AI is the assistant, not the hero. Every feature has a human escape hatch." sub="design rule" />,
    width: 220
  },
  {
    id: "ai1", x: 60, y: 3460,
    content: <AICard icon="🎯" title="Loan Outcome Predictor" desc="Real-time approval probability from anonymized similar loan profiles. Updates live as conditions clear. Shows confidence range — never a hard number." tag="Predictive" />,
    width: 250
  },
  {
    id: "ai2", x: 328, y: 3460,
    content: <AICard icon="⚠️" title="Delay Predictor Engine" desc="ML detects patterns that cause delays. 'Your file has 2 factors that usually add 7 days. Here's how to prevent them NOW.'" tag="Predictive" />,
    width: 250
  },
  {
    id: "ai3", x: 596, y: 3460,
    content: <AICard icon="😓" title="Stress Detection" desc="App open at 2am? Repeated same screen visits? Long dwell on confusing terms? Triggers proactive LO outreach or calming reassurance card." tag="Ambient" />,
    width: 250
  },
  {
    id: "ai4", x: 864, y: 3460,
    content: <AICard icon="📄" title="Computer Vision Doc Scanner" desc="Auto-detects doc type. Auto-fills loan system. Flags inconsistencies vs your application BEFORE the LO ever sees it. Reduces back-and-forth 60%." tag="Document" />,
    width: 250
  },
  {
    id: "ai5", x: 60, y: 3680,
    content: <AICard icon="🗣" title="Natural Language Query" desc="Ask: 'What does my DTI ratio mean for MY loan?' AI answers with context from YOUR specific file — not generic copy-paste definitions." tag="Conversational" />,
    width: 250
  },
  {
    id: "ai6", x: 328, y: 3680,
    content: <AICard icon="📋" title="Closing Disclosure Guardian" desc="Upload your CD. AI reads every line in 30 seconds. Flags every change from Loan Estimate. Generates 3-5 questions to ask your LO." tag="Conversational" />,
    width: 250
  },
  {
    id: "ai7", x: 596, y: 3680,
    content: <AICard icon="📈" title="Rate Lock Optimizer" desc="'Rates dropped 0.125% since your lock expired. Here's your breakeven calc for floating vs locking today.' Real math, real time." tag="Market" />,
    width: 250
  },
  {
    id: "ai8", x: 864, y: 3680,
    content: <AICard icon="🏠" title="Post-Close Homeowner OS" desc="MyLoan → MyHome after closing. Equity intelligence, PMI removal alerts, refi opportunity engine. Freedom Mortgage flywheel." tag="Lifecycle" />,
    width: 250
  },
  {
    id: "ai-futuristic-label", x: 60, y: 3900, 
    content: <SectionLabel color="#6B46C1" text="⚡ FUTURISTIC / MOONSHOT AI CONCEPTS" />,
    width: 360, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "fur1", x: 60, y: 3940, rotate: -1,
    content: <Sticky color="#E9D8FD" text="AR Closing Navigator — point camera at address, overlay shows parking, entrance, who to ask for" sub="📍 AR layer" />,
    width: 200
  },
  {
    id: "fur2", x: 278, y: 3938, rotate: 1,
    content: <Sticky color="#E9D8FD" text="Watch companion — distinct haptic pattern per event. Clear to close = celebration tap 🎉" sub="⌚ wearable" />,
    width: 200
  },
  {
    id: "fur3", x: 496, y: 3942, rotate: -0.5,
    content: <Sticky color="#E9D8FD" text="Underwriting transparency — show borrowers condition-by-condition progress. First lender ever to do this." sub="🔍 radical transparency" />,
    width: 200
  },
  {
    id: "fur4", x: 714, y: 3938, rotate: 1.5,
    content: <Sticky color="#E9D8FD" text="Co-borrower split mode — Alex owns income docs, Sam owns bank statements. Privacy preserved." sub="👥 shared journey" />,
    width: 200
  },
  {
    id: "fur5", x: 60, y: 4120, rotate: -0.5,
    content: <Sticky color="#E9D8FD" text="LO AI Assist — bottleneck detection, AI-drafted borrower messages. LO reviews and sends. 30% more capacity." sub="🤝 B2B layer" />,
    width: 200
  },
  {
    id: "fur6", x: 278, y: 4118, rotate: 1,
    content: <Sticky color="#E9D8FD" text="Voice briefing — 'Hey MyLoan, status?' → 30-second personalized audio update. No screen needed." sub="🎙 voice UX" />,
    width: 200
  },

  // AI PERSPECTIVE
  {
    id: "aipov-label",
    x: 60, y: 4300,
    content: <SectionLabel color="#276749" text="11 — MY AI TOOLING PERSPECTIVE" />,
    width: 320, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "aipov", x: 60, y: 4340,
    content: <AIPerspective />,
    width: 900
  },

  // DESIGN SYSTEM
  {
    id: "ds-label",
    x: 60, y: 4700,
    content: <SectionLabel color="#1A3A6B" text="12 — DESIGN SYSTEM + FIGMA MAKE" />,
    width: 340, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "ds", x: 60, y: 4740,
    content: <DesignSystem />,
    width: 960
  },

  // ACCESSIBILITY
  {
    id: "a11y-label",
    x: 60, y: 5120,
    content: <SectionLabel color="#2D3748" text="13 — ACCESSIBILITY AUDIT" />,
    width: 280, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "a11y", x: 60, y: 5160,
    content: <AccessibilityGrid />,
    width: 800
  },

  // METRICS
  {
    id: "metrics-label",
    x: 60, y: 5400,
    content: <SectionLabel color="#276749" text="14 — SUCCESS METRICS" />,
    width: 260, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "metrics", x: 60, y: 5440,
    content: <MetricsRow />,
    width: 900
  },

  // FIGMA MAKE
  {
    id: "fm-label",
    x: 60, y: 5650,
    content: <SectionLabel color="#6B46C1" text="15 — FIGMA MAKE / REQUIREMENTS.MD" />,
    width: 360, bg: "transparent", border: "none", shadow: false
  },
  {
    id: "fm", x: 60, y: 5690,
    content: <FigmaMake />,
    width: 900
  },
];

// ─── Sub-components ─────────────────────────────────────────────────────────

function Sticky({ color, text, sub }) {
  return (
    <div style={{
      background: color,
      padding: "14px 16px",
      borderRadius: 4,
      fontFamily: "'Caveat', cursive",
      fontSize: 16,
      lineHeight: 1.4,
      color: "#1A202C",
      boxShadow: "2px 3px 8px rgba(0,0,0,0.15)",
      minHeight: 90,
    }}>
      <div style={{ fontWeight: 600 }}>{text}</div>
      {sub && <div style={{ fontSize: 13, marginTop: 8, color: "#555", fontStyle: "italic" }}>— {sub}</div>}
    </div>
  );
}

function SectionLabel({ color, text }) {
  return (
    <div style={{
      fontFamily: "'Space Grotesk', sans-serif",
      fontSize: 12,
      fontWeight: 700,
      letterSpacing: 2,
      color,
      textTransform: "uppercase",
      borderLeft: `3px solid ${color}`,
      paddingLeft: 10,
    }}>{text}</div>
  );
}

function InsightBox({ text }) {
  return (
    <div style={{
      background: "#FFFBEB",
      border: "2px dashed #F6AD55",
      borderRadius: 8,
      padding: "14px 20px",
      fontFamily: "'Caveat', cursive",
      fontSize: 18,
      color: "#744210",
      fontWeight: 600,
    }}>
      {text}
    </div>
  );
}

function PersonaCard({ emoji, name, location, job, color, behaviors, fears, needs }) {
  return (
    <div style={{
      background: color,
      borderRadius: 12,
      padding: 18,
      fontFamily: "'Space Grotesk', sans-serif",
      boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
    }}>
      <div style={{ fontSize: 32, marginBottom: 6 }}>{emoji}</div>
      <div style={{ fontSize: 18, fontWeight: 700, color: "#1A202C" }}>{name}</div>
      <div style={{ fontSize: 12, color: "#555", marginBottom: 12 }}>{location} · {job}</div>
      <div style={{ marginBottom: 10 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "#2D3748", marginBottom: 4 }}>BEHAVIORS</div>
        {behaviors.map((b, i) => <div key={i} style={{ fontSize: 13, color: "#333", marginBottom: 2 }}>• {b}</div>)}
      </div>
      <div style={{ marginBottom: 10 }}>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "#E53E3E", marginBottom: 4 }}>FEARS</div>
        {fears.map((f, i) => <div key={i} style={{ fontSize: 13, color: "#333", marginBottom: 2 }}>⚡ {f}</div>)}
      </div>
      <div>
        <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 1, color: "#276749", marginBottom: 4 }}>NEEDS</div>
        {needs.map((n, i) => <div key={i} style={{ fontSize: 13, color: "#333", marginBottom: 2 }}>✓ {n}</div>)}
      </div>
    </div>
  );
}

function PillarCard({ icon, title, desc, color }) {
  return (
    <div style={{
      background: color,
      borderRadius: 12,
      padding: "20px 16px",
      fontFamily: "'Space Grotesk', sans-serif",
      textAlign: "center",
      boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      height: 160,
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      justifyContent: "center",
    }}>
      <div style={{ fontSize: 30, marginBottom: 8 }}>{icon}</div>
      <div style={{ fontSize: 16, fontWeight: 700, color: "#1A202C", marginBottom: 6 }}>{title}</div>
      <div style={{ fontSize: 12, color: "#555", lineHeight: 1.4 }}>{desc}</div>
    </div>
  );
}

function JourneyMap() {
  const stages = [
    { label: "Pre-Approval", emoji: "😊", stress: 40, color: "#C6F6D5", days: "7-14d", ai: "Eligibility explained" },
    { label: "Processing", emoji: "😐", stress: 55, color: "#BEE3F8", days: "7-10d", ai: "Predicted timeline" },
    { label: "Underwriting", emoji: "😰", stress: 92, color: "#FEB2B2", days: "15-30d", ai: "94% approve — reassurance" },
    { label: "Conditional", emoji: "😤", stress: 70, color: "#FEEBC8", days: "5-10d", ai: "Smart doc priority queue" },
    { label: "Clear to Close", emoji: "😄", stress: 25, color: "#C6F6D5", days: "3-7d", ai: "Auto closing planner" },
    { label: "Closing Day", emoji: "🎉", stress: 5, color: "#E9D8FD", days: "1d", ai: "Memory card generated" },
  ];
  return (
    <div style={{ background: "white", borderRadius: 12, padding: 24, boxShadow: "0 4px 16px rgba(0,0,0,0.08)" }}>
      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, fontWeight: 700, color: "#718096", letterSpacing: 1, marginBottom: 20 }}>ALEX'S EMOTIONAL ARC — STRESS LEVEL BY STAGE</div>
      <div style={{ display: "flex", gap: 8, alignItems: "flex-end", marginBottom: 16 }}>
        {stages.map((s, i) => (
          <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center" }}>
            <div style={{ fontFamily: "'Caveat', cursive", fontSize: 11, color: "#E53E3E", fontWeight: 700, marginBottom: 2 }}>{s.stress}%</div>
            <div style={{
              width: "100%", height: s.stress * 1.4,
              background: s.color,
              borderRadius: "4px 4px 0 0",
              border: s.stress > 85 ? "2px solid #FC8181" : "1px solid rgba(0,0,0,0.1)",
              display: "flex", alignItems: "flex-start", justifyContent: "center", paddingTop: 4,
              fontSize: 16,
            }}>{s.stress > 85 ? "😰" : ""}</div>
          </div>
        ))}
      </div>
      <div style={{ display: "flex", gap: 8 }}>
        {stages.map((s, i) => (
          <div key={i} style={{ flex: 1, background: s.color, borderRadius: 6, padding: "8px 6px" }}>
            <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 11, fontWeight: 700, color: "#1A202C", textAlign: "center", marginBottom: 3 }}>{s.label}</div>
            <div style={{ fontFamily: "'Caveat', cursive", fontSize: 12, color: "#555", textAlign: "center", marginBottom: 4 }}>{s.days}</div>
            <div style={{ fontFamily: "'Caveat', cursive", fontSize: 11, color: "#2B6CB0", textAlign: "center", borderTop: "1px dashed rgba(0,0,0,0.15)", paddingTop: 4 }}>AI: {s.ai}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function IADiagram() {
  const tabs = [
    { icon: "🏠", label: "HOME", items: ["Progress ring", "Top 3 tasks", "AI insight card", "LO contact"], color: "#BEE3F8" },
    { icon: "📋", label: "MY LOAN", items: ["Stage pipeline", "Milestone timeline", "Doc checklist", "Rate lock"], color: "#C6F6D5" },
    { icon: "✅", label: "TASKS", items: ["Due Today 🔴", "Due Soon 🟡", "Completed 🟢", "Blocked ⚫"], color: "#FEEBC8" },
    { icon: "👤", label: "PROFILE", items: ["Loan details", "Notifications", "Security/biometrics", "Glossary"], color: "#E9D8FD" },
  ];
  return (
    <div style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      <div style={{ background: "#1A3A6B", borderRadius: "12px 12px 0 0", padding: "10px 20px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <div style={{ color: "white", fontSize: 13, fontWeight: 600 }}>MyLoan App</div>
        <div style={{ color: "#90CDF4", fontSize: 11 }}>4 core sections</div>
      </div>
      <div style={{ display: "flex", gap: 0, border: "1px solid #E2E8F0", borderTop: "none" }}>
        {tabs.map((t, i) => (
          <div key={i} style={{ flex: 1, background: t.color, padding: 16, borderRight: i < 3 ? "1px solid rgba(0,0,0,0.08)" : "none" }}>
            <div style={{ fontSize: 20, marginBottom: 6 }}>{t.icon}</div>
            <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1, color: "#1A202C", marginBottom: 10 }}>{t.label}</div>
            {t.items.map((item, j) => (
              <div key={j} style={{ fontSize: 12, color: "#333", marginBottom: 4, paddingLeft: 8, borderLeft: "2px solid rgba(0,0,0,0.15)" }}>
                {item}
              </div>
            ))}
          </div>
        ))}
      </div>
      <div style={{ background: "#2D3748", borderRadius: "0 0 12px 12px", padding: "10px 20px", display: "flex", justifyContent: "space-around" }}>
        {tabs.map((t, i) => (
          <div key={i} style={{ color: "#A0AEC0", fontSize: 18 }}>{t.icon}</div>
        ))}
      </div>
    </div>
  );
}

function UserFlow() {
  const steps = [
    { label: "Push\nnotification\nreceived", color: "#FEB2B2", icon: "🔔" },
    { label: "Tap →\ndeep link\nto task", color: "#FEEBC8", icon: "👆" },
    { label: "AI explains\nwhat doc is\nand WHY", color: "#BEE3F8", icon: "💬" },
    { label: "Choose:\nCamera / Files\n/ Cloud", color: "#BEE3F8", icon: "📁" },
    { label: "AI Scanner\nruns quality\ncheck", color: "#E9D8FD", icon: "🤖" },
  ];
  return (
    <div style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 0, flexWrap: "nowrap", overflowX: "auto" }}>
        {steps.map((s, i) => (
          <div key={i} style={{ display: "flex", alignItems: "center" }}>
            <div style={{ background: s.color, borderRadius: 10, padding: "14px 16px", textAlign: "center", minWidth: 110 }}>
              <div style={{ fontSize: 22, marginBottom: 4 }}>{s.icon}</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#1A202C", whiteSpace: "pre-line", lineHeight: 1.4 }}>{s.label}</div>
            </div>
            {i < steps.length - 1 && <div style={{ fontSize: 20, color: "#A0AEC0", padding: "0 4px" }}>→</div>}
          </div>
        ))}
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ fontSize: 20, color: "#A0AEC0", padding: "0 4px" }}>→</div>
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ background: "#C6F6D5", borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
              <div style={{ fontSize: 16 }}>✅</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#276749" }}>Passes check<br />→ Under Review</div>
            </div>
            <div style={{ background: "#FEB2B2", borderRadius: 10, padding: "10px 14px", textAlign: "center" }}>
              <div style={{ fontSize: 16 }}>🔄</div>
              <div style={{ fontSize: 11, fontWeight: 600, color: "#742A2A" }}>Issue found<br />→ Friendly fix prompt</div>
            </div>
          </div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          <div style={{ fontSize: 20, color: "#A0AEC0", padding: "0 4px" }}>→</div>
          <div style={{ background: "#C6F6D5", borderRadius: 10, padding: "14px 16px", textAlign: "center", minWidth: 110 }}>
            <div style={{ fontSize: 22, marginBottom: 4 }}>🎉</div>
            <div style={{ fontSize: 11, fontWeight: 600, color: "#276749" }}>Doc Approved<br />Task → Done<br />Progress updates</div>
          </div>
        </div>
      </div>
      <div style={{ marginTop: 16, background: "#FFFBEB", border: "1px dashed #F6AD55", borderRadius: 8, padding: "10px 14px" }}>
        <div style={{ fontFamily: "'Caveat', cursive", fontSize: 14, color: "#744210" }}>
          💡 Key design decision: We intercept BEFORE submission — AI catches issues that would cause a rejection from the LO. This single flow reduces doc resubmission by ~50%.
        </div>
      </div>
    </div>
  );
}

function ScreenSketch({ title, notes, color, textColor }) {
  return (
    <div style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      <div style={{
        background: color,
        borderRadius: 12,
        padding: 16,
        border: "1px solid rgba(0,0,0,0.08)",
        boxShadow: "0 2px 8px rgba(0,0,0,0.08)",
      }}>
        <div style={{ background: "rgba(0,0,0,0.06)", borderRadius: 8, height: 160, marginBottom: 12, display: "flex", alignItems: "center", justifyContent: "center", border: "1px dashed rgba(0,0,0,0.15)" }}>
          <div style={{ fontFamily: "'Caveat', cursive", fontSize: 13, color: "rgba(0,0,0,0.3)", textAlign: "center" }}>[ wireframe ]<br />{title}</div>
        </div>
        <div style={{ fontSize: 13, fontWeight: 700, color: textColor, marginBottom: 8 }}>{title}</div>
        {notes.map((n, i) => (
          <div key={i} style={{ display: "flex", alignItems: "flex-start", gap: 6, marginBottom: 5 }}>
            <div style={{ color: "#F6AD55", fontSize: 10, marginTop: 2, flexShrink: 0 }}>▸</div>
            <div style={{ fontFamily: "'Caveat', cursive", fontSize: 13, color: "#555", lineHeight: 1.3 }}>{n}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DocStateMachine() {
  const states = [
    { label: "Missing", color: "#FED7D7", icon: "○" },
    { label: "Uploading", color: "#BEE3F8", icon: "↑" },
    { label: "AI Checking", color: "#E9D8FD", icon: "🤖" },
    { label: "Uploaded", color: "#BEE3F8", icon: "✓" },
    { label: "Under Review", color: "#FEEBC8", icon: "⏳" },
    { label: "Approved", color: "#C6F6D5", icon: "✅" },
    { label: "Rejected", color: "#FEB2B2", icon: "✕" },
    { label: "Expired", color: "#E2E8F0", icon: "⚠" },
  ];
  return (
    <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>
      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: 1, color: "#718096", marginBottom: 16 }}>DOCUMENT — 8 STATES</div>
      <div style={{ display: "flex", flexWrap: "wrap", gap: 8 }}>
        {states.map((s, i) => (
          <div key={i} style={{ background: s.color, borderRadius: 20, padding: "6px 12px", display: "flex", alignItems: "center", gap: 6 }}>
            <span style={{ fontSize: 13 }}>{s.icon}</span>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, fontWeight: 600, color: "#1A202C" }}>{s.label}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 14, fontFamily: "'Caveat', cursive", fontSize: 13, color: "#555", lineHeight: 1.5 }}>
        Missing → Upload → AI Check → pass? → Uploaded → Review → Approved<br />
        AI fails? → back to Missing with specific error<br />
        Rejected → back to Uploading with reason shown<br />
        Approved + 30 days → Expired → back to Uploading
      </div>
    </div>
  );
}

function TaskStateMachine() {
  const states = [
    { label: "Blocked", color: "#E2E8F0", icon: "🔒", note: "Dependency shown" },
    { label: "Due Soon", color: "#FEEBC8", icon: "🟡", note: "48hr window" },
    { label: "Due Today", color: "#FEB2B2", icon: "🔴", note: "Top of queue" },
    { label: "Overdue", color: "#FC8181", icon: "🚨", note: "LO alerted" },
    { label: "Completed", color: "#C6F6D5", icon: "✅", note: "Archived" },
  ];
  return (
    <div style={{ background: "white", borderRadius: 12, padding: 20, boxShadow: "0 4px 12px rgba(0,0,0,0.08)" }}>
      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: 1, color: "#718096", marginBottom: 16 }}>TASKS — 5 STATES</div>
      {states.map((s, i) => (
        <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 10 }}>
          <div style={{ background: s.color, borderRadius: 8, padding: "8px 12px", display: "flex", alignItems: "center", gap: 8, minWidth: 140 }}>
            <span>{s.icon}</span>
            <span style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, fontWeight: 600 }}>{s.label}</span>
          </div>
          <div style={{ fontFamily: "'Caveat', cursive", fontSize: 13, color: "#718096" }}>{s.note}</div>
        </div>
      ))}
      <div style={{ marginTop: 8, fontFamily: "'Caveat', cursive", fontSize: 13, color: "#555" }}>
        Swipe R → complete / Swipe L → snooze 24hr<br />
        AI reorders queue based on LO schedule & stage
      </div>
    </div>
  );
}

function AICard({ icon, title, desc, tag }) {
  const tagColors = {
    "Predictive": "#BEE3F8",
    "Ambient": "#C6F6D5",
    "Document": "#FEEBC8",
    "Conversational": "#E9D8FD",
    "Market": "#FED7D7",
    "Lifecycle": "#D6F5D6",
  };
  return (
    <div style={{
      background: "white",
      borderRadius: 10,
      padding: 16,
      border: "1px solid #E2E8F0",
      boxShadow: "0 2px 8px rgba(0,0,0,0.06)",
      height: "100%",
    }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 10 }}>
        <div style={{ fontSize: 24 }}>{icon}</div>
        <div style={{
          background: tagColors[tag] || "#E2E8F0",
          borderRadius: 12,
          padding: "2px 8px",
          fontSize: 10,
          fontWeight: 700,
          fontFamily: "'Space Grotesk', sans-serif",
          letterSpacing: 0.5,
          color: "#1A202C",
        }}>{tag}</div>
      </div>
      <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, fontWeight: 700, color: "#1A202C", marginBottom: 6 }}>{title}</div>
      <div style={{ fontFamily: "'Caveat', cursive", fontSize: 14, color: "#555", lineHeight: 1.5 }}>{desc}</div>
    </div>
  );
}

function AIPerspective() {
  return (
    <div style={{ display: "flex", gap: 16, fontFamily: "'Space Grotesk', sans-serif" }}>
      {[
        {
          title: "How I use AI now",
          color: "#C6F6D5",
          icon: "🛠",
          items: ["Claude → UX copy and plain-language rewrites", "Figma AI → component variant generation at scale", "Cursor AI → prototype interaction logic", "Midjourney → early mood board concepts", "GitHub Copilot → design token to CSS export"],
        },
        {
          title: "AI in design ↔ eng handoff",
          color: "#BEE3F8",
          icon: "🤝",
          items: ["Auto-generated Storybook from Figma specs", "Design token sync to CSS variables", "Machine-readable component specs", "Prototype as source of truth", "Reduces handoff back-and-forth ~40%"],
        },
        {
          title: "My honest take on AI + UX",
          color: "#FEEBC8",
          icon: "💭",
          items: ["AI removes the repetitive. Good.", "Designers own the judgment:", "→ What SHOULD we build?", "→ Who is it REALLY for?", "→ What could go wrong?", "→ Is this ethical?", "AI can't answer those. We can."],
        },
        {
          title: "Working with engineers",
          color: "#E9D8FD",
          icon: "⚡",
          items: ["Shared requirements.md in repo", "Invite AI pair programming to design reviews early", "Components are contracts — not suggestions", "Document decisions as you make them", "Engineers trust you more when you speak their language"],
        },
      ].map((section, i) => (
        <div key={i} style={{ flex: 1, background: section.color, borderRadius: 10, padding: 16 }}>
          <div style={{ fontSize: 22, marginBottom: 8 }}>{section.icon}</div>
          <div style={{ fontSize: 13, fontWeight: 700, marginBottom: 10, color: "#1A202C" }}>{section.title}</div>
          {section.items.map((item, j) => (
            <div key={j} style={{ fontFamily: "'Caveat', cursive", fontSize: 14, color: "#333", marginBottom: 4, lineHeight: 1.3 }}>{item}</div>
          ))}
        </div>
      ))}
    </div>
  );
}

function DesignSystem() {
  return (
    <div style={{ fontFamily: "'Space Grotesk', sans-serif" }}>
      <div style={{ display: "flex", gap: 16, marginBottom: 16 }}>
        <div style={{ flex: 1, background: "white", borderRadius: 10, padding: 16, border: "1px solid #E2E8F0" }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1, color: "#718096", marginBottom: 12 }}>COLOR TOKENS</div>
          {[
            ["Freedom Blue", "#1A3A6B", "white"],
            ["Trust White", "#F8F9FC", "#333"],
            ["Success Green", "#1B7A48", "white"],
            ["Alert Amber", "#F59E0B", "white"],
            ["Danger Red", "#DC2626", "white"],
            ["AI Sky", "#0EA5E9", "white"],
          ].map(([name, hex, text]) => (
            <div key={name} style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
              <div style={{ width: 28, height: 28, background: hex, borderRadius: 6, border: "1px solid rgba(0,0,0,0.08)", flexShrink: 0 }} />
              <div>
                <div style={{ fontSize: 12, fontWeight: 600, color: "#1A202C" }}>{name}</div>
                <div style={{ fontSize: 10, color: "#718096", fontFamily: "monospace" }}>{hex}</div>
              </div>
            </div>
          ))}
        </div>
        <div style={{ flex: 1, background: "white", borderRadius: 10, padding: 16, border: "1px solid #E2E8F0" }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1, color: "#718096", marginBottom: 12 }}>SPACING + RADIUS</div>
          <div style={{ fontFamily: "'Caveat', cursive", fontSize: 14, color: "#333", lineHeight: 2 }}>
            Base: 4px<br />
            Scale: 4 / 8 / 12 / 16 / 24 / 32 / 48 / 64<br />
            Card radius: 12px<br />
            Modal radius: 20px<br />
            Touch target min: 44px ← law<br />
            Component padding: 16px
          </div>
        </div>
        <div style={{ flex: 1, background: "white", borderRadius: 10, padding: 16, border: "1px solid #E2E8F0" }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1, color: "#718096", marginBottom: 12 }}>TYPOGRAPHY</div>
          <div style={{ marginBottom: 8 }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: "#1A202C" }}>Display / 28</div>
            <div style={{ fontSize: 18, fontWeight: 600, color: "#1A202C" }}>Heading 1 / 22</div>
            <div style={{ fontSize: 16, color: "#1A202C" }}>Body / 16 Regular</div>
            <div style={{ fontSize: 13, color: "#718096" }}>Caption / 13</div>
          </div>
          <div style={{ fontFamily: "'Caveat', cursive", fontSize: 13, color: "#555" }}>
            Grade 8 reading level target.<br />
            Human tone. Always.
          </div>
        </div>
        <div style={{ flex: 1.5, background: "white", borderRadius: 10, padding: 16, border: "1px solid #E2E8F0" }}>
          <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1, color: "#718096", marginBottom: 12 }}>COMPONENT VARIANTS BUILT</div>
          {[
            ["Task Card", "5 states", "#FEEBC8"],
            ["Document Row", "8 states", "#BEE3F8"],
            ["Stage Node", "4 states animated", "#C6F6D5"],
            ["AI Insight Card", "4 types dismissable", "#E9D8FD"],
            ["Progress Ring", "animated fill", "#BEE3F8"],
            ["LO Contact Card", "3 availability states", "#FEEBC8"],
          ].map(([name, variants, color]) => (
            <div key={name} style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "6px 8px", background: color, borderRadius: 6, marginBottom: 4 }}>
              <div style={{ fontSize: 12, fontWeight: 600, color: "#1A202C" }}>{name}</div>
              <div style={{ fontSize: 11, color: "#555" }}>{variants}</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function AccessibilityGrid() {
  const checks = [
    { category: "Visual", icon: "👁", items: ["WCAG AA contrast — all screens", "Icon always paired with label", "Dark mode full support", "Text resize to 200% tested"] },
    { category: "Motor", icon: "✋", items: ["44px min touch targets", "Swipe alternatives exist", "One-handed use optimized", "No time-limited interactions"] },
    { category: "Cognitive", icon: "🧠", items: ["Grade 8 reading level", "No dead ends ever", "Error messages explain the fix", "Consistent patterns throughout"] },
    { category: "Hearing", icon: "👂", items: ["All alerts have visual equiv.", "No audio-only information", "Haptics supplement, not replace", "Captions on any video"] },
  ];
  return (
    <div style={{ display: "flex", gap: 12 }}>
      {checks.map((c, i) => (
        <div key={i} style={{ flex: 1, background: "white", borderRadius: 10, padding: 16, border: "1px solid #E2E8F0" }}>
          <div style={{ fontSize: 24, marginBottom: 6 }}>{c.icon}</div>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 13, fontWeight: 700, color: "#1A202C", marginBottom: 10 }}>{c.category}</div>
          {c.items.map((item, j) => (
            <div key={j} style={{ display: "flex", gap: 6, alignItems: "flex-start", marginBottom: 5 }}>
              <div style={{ color: "#48BB78", fontSize: 12, marginTop: 1, flexShrink: 0 }}>✓</div>
              <div style={{ fontFamily: "'Caveat', cursive", fontSize: 13, color: "#333", lineHeight: 1.3 }}>{item}</div>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

function MetricsRow() {
  return (
    <div style={{ display: "flex", gap: 16 }}>
      {[
        { label: "Borrower Experience", color: "#C6F6D5", items: ["App Store target: 4.7+", "Task completion: 90%+", "Doc approved 1st try: 80%+", "Borrower NPS: 70+"] },
        { label: "Operational Impact", color: "#BEE3F8", items: ["Loan cycle time: −8 days", "Inbound LO calls: −35%", "Doc resubmission: −50%", "Compliance incidents: 0"] },
        { label: "Business Outcomes", color: "#FEEBC8", items: ["Mobile app completion: +25%", "Refi retention: +40%", "Referral rate from happy borrowers ↑", "Freedom brand trust score ↑"] },
      ].map((m, i) => (
        <div key={i} style={{ flex: 1, background: m.color, borderRadius: 10, padding: 18 }}>
          <div style={{ fontFamily: "'Space Grotesk', sans-serif", fontSize: 12, fontWeight: 700, letterSpacing: 1, color: "#1A202C", marginBottom: 12 }}>{m.label}</div>
          {m.items.map((item, j) => (
            <div key={j} style={{ fontFamily: "'Caveat', cursive", fontSize: 15, color: "#333", marginBottom: 6, fontWeight: item.includes("+") || item.includes("−") ? 700 : 400 }}>{item}</div>
          ))}
        </div>
      ))}
    </div>
  );
}

function FigmaMake() {
  return (
    <div style={{ display: "flex", gap: 16, fontFamily: "'Space Grotesk', sans-serif" }}>
      <div style={{ flex: 1.2, background: "#1A202C", borderRadius: 10, padding: 20 }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1, color: "#90CDF4", marginBottom: 12 }}>requirements.md — AI GUARDRAILS</div>
        {[
          ["ALWAYS", "use 8pt spacing grid"],
          ["NEVER", "use raw hex — tokens only"],
          ["ALWAYS", "include all error states"],
          ["NEVER", "build without 44px touch targets"],
          ["ALWAYS", "WCAG AA contrast minimum"],
          ["NEVER", "use color as the only indicator"],
          ["ALWAYS", "include empty states — no dead ends"],
          ["NEVER", "overpromise loan outcomes in copy"],
        ].map(([keyword, rule], i) => (
          <div key={i} style={{ display: "flex", gap: 8, marginBottom: 6, alignItems: "flex-start" }}>
            <div style={{
              background: keyword === "ALWAYS" ? "#276749" : "#742A2A",
              color: "white", fontSize: 9, fontWeight: 700, borderRadius: 3,
              padding: "2px 5px", flexShrink: 0, marginTop: 1, letterSpacing: 0.5,
            }}>{keyword}</div>
            <div style={{ fontFamily: "'Caveat', cursive", fontSize: 14, color: "#E2E8F0" }}>{rule}</div>
          </div>
        ))}
      </div>
      <div style={{ flex: 1, background: "white", borderRadius: 10, padding: 20, border: "1px solid #E2E8F0" }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1, color: "#718096", marginBottom: 12 }}>FIGMA MAKE EXPLORATIONS</div>
        {[
          "Task card — all 5 variants generated",
          "Document state machine — visual flow",
          "Progress ring — 4 animated states",
          "AI insight card — 4 type variants",
          "Notification badge system",
          "Closing day celebration screen",
        ].map((item, i) => (
          <div key={i} style={{ display: "flex", gap: 8, alignItems: "center", marginBottom: 8 }}>
            <div style={{ width: 6, height: 6, background: "#6B46C1", borderRadius: "50%", flexShrink: 0 }} />
            <div style={{ fontFamily: "'Caveat', cursive", fontSize: 14, color: "#333" }}>{item}</div>
          </div>
        ))}
        <div style={{ marginTop: 12, padding: "10px 12px", background: "#FAF5FF", borderRadius: 8, fontFamily: "'Caveat', cursive", fontSize: 13, color: "#553C9A" }}>
          Note: All AI-generated components manually reviewed, adjusted, and approved before moving to main branch.
        </div>
      </div>
      <div style={{ flex: 0.8, background: "#F0FFF4", borderRadius: 10, padding: 20, border: "1px solid #C6F6D5" }}>
        <div style={{ fontSize: 12, fontWeight: 700, letterSpacing: 1, color: "#276749", marginBottom: 12 }}>FILE STRUCTURE</div>
        {[
          ["main/", "production-ready only"],
          ["dev/", "in-progress components"],
          ["explore/", "AI experiments"],
          ["archive/", "rejected concepts"],
        ].map(([branch, desc], i) => (
          <div key={i} style={{ marginBottom: 10 }}>
            <div style={{ fontFamily: "monospace", fontSize: 13, fontWeight: 700, color: "#1A202C" }}>{branch}</div>
            <div style={{ fontFamily: "'Caveat', cursive", fontSize: 13, color: "#555" }}>{desc}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ─── Main Board ──────────────────────────────────────────────────────────────

export default function FigJamBoard() {
  const boardRef = useRef(null);
  const [zoom, setZoom] = useState(0.72);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [dragging, setDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [panStart, setPanStart] = useState({ x: 0, y: 0 });

  const onMouseDown = (e) => {
    if (e.target === boardRef.current || e.target.classList.contains("board-canvas")) {
      setDragging(true);
      setDragStart({ x: e.clientX, y: e.clientY });
      setPanStart({ ...pan });
    }
  };

  const onMouseMove = (e) => {
    if (!dragging) return;
    setPan({
      x: panStart.x + (e.clientX - dragStart.x),
      y: panStart.y + (e.clientY - dragStart.y),
    });
  };

  const onMouseUp = () => setDragging(false);

  return (
    <div style={{
      width: "100vw", height: "100vh", overflow: "hidden",
      background: "#F0F4F8",
      backgroundImage: "radial-gradient(circle, #CBD5E0 1px, transparent 1px)",
      backgroundSize: "24px 24px",
      cursor: dragging ? "grabbing" : "grab",
      fontFamily: "'Space Grotesk', sans-serif",
      userSelect: "none",
      position: "relative",
    }}
      ref={boardRef}
      onMouseDown={onMouseDown}
      onMouseMove={onMouseMove}
      onMouseUp={onMouseUp}
      onMouseLeave={onMouseUp}
    >
      {/* Google Fonts */}
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Caveat:wght@400;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap');`}</style>

      {/* Toolbar */}
      <div style={{
        position: "fixed", top: 16, left: "50%", transform: "translateX(-50%)",
        background: "white", borderRadius: 12, padding: "8px 16px",
        boxShadow: "0 4px 20px rgba(0,0,0,0.12)",
        display: "flex", alignItems: "center", gap: 16, zIndex: 100,
        fontFamily: "'Space Grotesk', sans-serif",
      }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#1A3A6B" }}>MyLoan — FigJam Board</div>
        <div style={{ width: 1, height: 20, background: "#E2E8F0" }} />
        <div style={{ fontSize: 12, color: "#718096" }}>Freedom Mortgage · UX/UI Exercise</div>
        <div style={{ width: 1, height: 20, background: "#E2E8F0" }} />
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          <button onClick={() => setZoom(z => Math.min(z + 0.1, 2))} style={{ background: "#F7FAFC", border: "1px solid #E2E8F0", borderRadius: 6, width: 28, height: 28, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>+</button>
          <span style={{ fontSize: 12, color: "#718096", minWidth: 40, textAlign: "center" }}>{Math.round(zoom * 100)}%</span>
          <button onClick={() => setZoom(z => Math.max(z - 0.1, 0.2))} style={{ background: "#F7FAFC", border: "1px solid #E2E8F0", borderRadius: 6, width: 28, height: 28, cursor: "pointer", fontSize: 16, display: "flex", alignItems: "center", justifyContent: "center" }}>−</button>
          <button onClick={() => { setZoom(0.72); setPan({ x: 0, y: 0 }); }} style={{ background: "#F7FAFC", border: "1px solid #E2E8F0", borderRadius: 6, padding: "0 10px", height: 28, cursor: "pointer", fontSize: 11, color: "#555" }}>Reset</button>
        </div>
        <div style={{ width: 1, height: 20, background: "#E2E8F0" }} />
        <div style={{ fontSize: 11, color: "#A0AEC0" }}>Drag to pan · Zoom with buttons</div>
      </div>

      {/* Section nav pills */}
      <div style={{
        position: "fixed", left: 16, top: "50%", transform: "translateY(-50%)",
        display: "flex", flexDirection: "column", gap: 6, zIndex: 100,
      }}>
        {[
          ["Problem", 130], ["Personas", 660], ["Journey", 1230],
          ["Screens", 2420], ["AI Engine", 3420], ["Design Sys", 4700], ["Metrics", 5400],
        ].map(([label, targetY]) => (
          <button key={label} onClick={() => setPan({ x: 0, y: -(targetY * zoom) + 200 })}
            style={{
              background: "white", border: "1px solid #E2E8F0", borderRadius: 20,
              padding: "4px 10px", fontSize: 10, fontWeight: 600, color: "#555",
              cursor: "pointer", boxShadow: "0 1px 4px rgba(0,0,0,0.08)", whiteSpace: "nowrap",
            }}>
            {label}
          </button>
        ))}
      </div>

      {/* Canvas */}
      <div
        className="board-canvas"
        style={{
          transform: `translate(${pan.x}px, ${pan.y}px) scale(${zoom})`,
          transformOrigin: "0 0",
          position: "absolute",
          top: 60,
          left: 60,
          width: 1200,
        }}
      >
        {SECTIONS.map(section => (
          <div
            key={section.id}
            style={{
              position: "absolute",
              left: section.x,
              top: section.y,
              width: section.width,
              transform: section.rotate ? `rotate(${section.rotate}deg)` : undefined,
            }}
          >
            {section.bg === "transparent" ? (
              section.content
            ) : (
              <div style={{
                background: section.bg || "white",
                border: section.border !== "none" ? "1px solid rgba(0,0,0,0.06)" : "none",
                borderRadius: section.bg ? 0 : 8,
                boxShadow: section.shadow === false ? "none" : "0 2px 6px rgba(0,0,0,0.07)",
              }}>
                {section.content}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
