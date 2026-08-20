import { useState } from "react";
import { Bell, FileText, Filter, PlayCircle, X, ChevronRight, TrendingUp, TrendingDown, Minus, ArrowLeft, RotateCcw } from "./icons.jsx";

const COLORS = {
  navy: "#0B2545",
  teal: "#028090",
  seafoam: "#00A896",
  mint: "#02C39A",
  offwhite: "#F7FAF9",
  muted: "#5B7A82",
  dark: "#13293D",
  red: "#D64550",
  orange: "#E8963B",
  green: "#1E9E6B",
};

const students = [
  {
    id: 1,
    name: "Aarav",
    urgency: "High",
    urgencyColor: COLORS.red,
    effort: "Disengaged",
    effortColor: COLORS.red,
    signals: ["Session abandonment", "Unfinished quiz"],
    trend: "down",
  },
  {
    id: 2,
    name: "Diya",
    urgency: "High",
    urgencyColor: COLORS.red,
    effort: "Improving",
    effortColor: COLORS.green,
    signals: ["3 rewatches", "Recap watched, score up"],
    trend: "up",
  },
  {
    id: 3,
    name: "Kabir",
    urgency: "Medium",
    urgencyColor: COLORS.orange,
    effort: "Trying",
    effortColor: COLORS.orange,
    signals: ["Quiz score down 20%", "Recap watched"],
    trend: "flat",
  },
  {
    id: 4,
    name: "Meera",
    urgency: "Low",
    urgencyColor: COLORS.green,
    effort: "Improving",
    effortColor: COLORS.green,
    signals: ["Login dip, since recovered"],
    trend: "up",
  },
  {
    id: 5,
    name: "Rohan",
    urgency: "Medium",
    urgencyColor: COLORS.orange,
    effort: "Trying",
    effortColor: COLORS.orange,
    signals: ["Repeated rewatching, Ch. 3"],
    trend: "flat",
  },
];

function TrendIcon({ trend }) {
  if (trend === "up") return <TrendingUp size={14} color={COLORS.green} />;
  if (trend === "down") return <TrendingDown size={14} color={COLORS.red} />;
  return <Minus size={14} color={COLORS.muted} />;
}

function reassuranceMessage(name) {
  return `Hey ${name}, got your note on Chapter 4, no worries at all. We'll go over it together in class, this won't affect your marks. You're doing fine, just keep at it.`;
}

function nudgeMessage(student) {
  const { name, effort, signals } = student;

  if (effort === "Disengaged") {
    return `Hey ${name}, I noticed you left Chapter 4 partway through and the quiz is still open. No judgment, just want to make sure you're not stuck. Come find me before or after class, even for five minutes.`;
  }
  if (effort === "Trying") {
    return `Hey ${name}, saw your last quiz score dipped a bit even after the recap. You're clearly putting in the effort, let's go over Chapter 4 together so it actually clicks.`;
  }
  // Improving
  if (signals.some((s) => s.toLowerCase().includes("rewatch"))) {
    return `Hey ${name}, noticed you rewatched Chapter 4 a few times and your score bounced back after. Nice work sticking with it, let me know if anything's still unclear.`;
  }
  return `Hey ${name}, good to see you're back on track after that dip. Keep it up, and don't hesitate to reach out if Chapter 4 gets tricky again.`;
}

function RecapCard({ onFlagDoubt, doubtFlagged, onDismiss, stage, setStage, progress, setProgress }) {
  const startWatching = () => {
    setStage("watching");
    setProgress(0);
    let p = 0;
    const interval = setInterval(() => {
      p += 8;
      setProgress(Math.min(p, 100));
      if (p >= 100) {
        clearInterval(interval);
        setTimeout(() => setStage("watched"), 300);
      }
    }, 180);
  };

  const BackButton = ({ to }) => (
    <button
      onClick={() => setStage(to)}
      className="flex items-center gap-1 text-xs mb-4 hover:opacity-70 transition self-start"
      style={{ color: COLORS.muted }}
    >
      <ArrowLeft size={13} /> Back
    </button>
  );

  if (stage === "idle") {
    return (
      <>
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-5"
          style={{ background: COLORS.mint }}
        >
          👋
        </div>
        <h2 className="text-lg font-bold mb-2" style={{ color: COLORS.dark, fontFamily: "Georgia, serif" }}>
          Chapter 4 might be tricky
        </h2>
        <p className="text-sm leading-relaxed mb-6" style={{ color: COLORS.muted }}>
          You rewatched this section a couple times. Here's a 2-minute recap made just for you.
        </p>

        <button
          onClick={startWatching}
          className="w-full rounded-xl py-3 font-semibold text-sm text-white flex items-center justify-center gap-2 mb-3 transition-transform active:scale-[0.98] hover:brightness-105"
          style={{ background: COLORS.seafoam }}
        >
          <PlayCircle size={18} />
          Watch 2-min Recap
        </button>
        <button
          onClick={onDismiss}
          className="w-full text-center text-sm py-1 hover:opacity-70 transition"
          style={{ color: COLORS.muted }}
        >
          I'm good, thanks
        </button>

        <div className="mt-auto pt-6">
          <p className="text-xs italic" style={{ color: COLORS.muted }}>
            No public flag. No grade shown. Just a private nudge from the platform to you.
          </p>
        </div>
      </>
    );
  }

  if (stage === "watching") {
    return (
      <div className="flex flex-col h-full">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-5"
          style={{ background: COLORS.mint }}
        >
          <PlayCircle size={26} color={COLORS.navy} />
        </div>
        <h2 className="text-lg font-bold mb-2" style={{ color: COLORS.dark, fontFamily: "Georgia, serif" }}>
          Watching recap…
        </h2>
        <p className="text-sm leading-relaxed mb-6" style={{ color: COLORS.muted }}>
          Sit tight, this covers just the part you got stuck on.
        </p>

        <div className="w-full h-2 rounded-full overflow-hidden mb-2" style={{ background: "#E5EBEA" }}>
          <div
            className="h-full rounded-full transition-all duration-150 ease-linear"
            style={{ width: `${progress}%`, background: COLORS.seafoam }}
          />
        </div>
        <p className="text-xs" style={{ color: COLORS.muted }}>
          {progress < 100 ? `${progress}%` : "Almost done…"}
        </p>
      </div>
    );
  }

  if (stage === "watched") {
    return (
      <div className="flex flex-col h-full">
        <BackButton to="idle" />
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-5"
          style={{ background: COLORS.mint }}
        >
          ✅
        </div>
        <h2 className="text-lg font-bold mb-2" style={{ color: COLORS.dark, fontFamily: "Georgia, serif" }}>
          Hope that cleared things up!
        </h2>
        <p className="text-sm leading-relaxed mb-6" style={{ color: COLORS.muted }}>
          Give the quiz another shot now, or if it's still not clicking, that's okay too.
        </p>

        <button
          onClick={() => setStage("quiz")}
          className="w-full rounded-xl py-3 font-semibold text-sm text-white flex items-center justify-center gap-2 mb-3 transition-transform active:scale-[0.98] hover:brightness-105"
          style={{ background: COLORS.seafoam }}
        >
          Attempt the Quiz
        </button>

        {!doubtFlagged ? (
          <button
            onClick={onFlagDoubt}
            className="w-full text-center text-sm py-2 rounded-xl hover:opacity-80 transition"
            style={{ color: COLORS.teal, border: `1px solid ${COLORS.teal}` }}
          >
            Still stuck? Quietly flag it, no need to ask out loud
          </button>
        ) : (
          <div
            className="w-full text-center text-xs py-2.5 rounded-xl"
            style={{ background: COLORS.offwhite, color: COLORS.muted }}
          >
            Noted privately. Your teacher will go over Chapter 4 again in class, you won't need to ask.
          </div>
        )}

        <div className="mt-auto pt-6">
          <p className="text-xs italic" style={{ color: COLORS.muted }}>
            No public flag. No grade shown. Just a private nudge from the platform to you.
          </p>
        </div>
      </div>
    );
  }

  // quiz stage
  return (
    <div className="flex flex-col h-full">
      <BackButton to="watched" />
      <div className="flex flex-col items-center justify-center flex-1 text-center py-6">
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-4"
          style={{ background: COLORS.offwhite }}
        >
          📝
        </div>
        <p className="text-sm font-semibold" style={{ color: COLORS.dark }}>
          Quiz started, good luck!
        </p>
        <p className="text-xs mt-2" style={{ color: COLORS.muted }}>
          Pulse will check in again only if it looks like you need it.
        </p>
      </div>
    </div>
  );
}

function StudentView({ onDismiss, dismissed, teacherNudge, onClearNudge, onFlagDoubt, doubtFlagged, recapStage, setRecapStage, recapProgress, setRecapProgress }) {
  return (
    <div className="flex justify-center items-start pt-10 pb-16 px-4 min-h-[600px]">
      <div className="w-full max-w-sm">
        {teacherNudge && (
          <div
            className="mb-3 rounded-2xl p-4 flex items-start gap-3 shadow-lg animate-[fadeIn_0.3s_ease]"
            style={{ background: COLORS.teal }}
          >
            <div
              className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0"
              style={{ background: "white" }}
            >
              <Bell size={15} color={COLORS.teal} />
            </div>
            <div className="flex-1">
              <p className="text-xs font-bold text-white mb-0.5">Message from your teacher</p>
              <p className="text-xs text-white/90 leading-snug">
                "{teacherNudge.message}"
              </p>
            </div>
            <button onClick={onClearNudge} className="text-white/70 hover:text-white flex-shrink-0">
              <X size={14} />
            </button>
          </div>
        )}

        <div
          className="w-full rounded-[28px] p-2 shadow-2xl"
          style={{ background: COLORS.navy }}
        >
          <div className="bg-white rounded-[22px] p-6 min-h-[420px] flex flex-col">
            {!dismissed ? (
              <RecapCard
                onFlagDoubt={onFlagDoubt}
                doubtFlagged={doubtFlagged}
                onDismiss={onDismiss}
                stage={recapStage}
                setStage={setRecapStage}
                progress={recapProgress}
                setProgress={setRecapProgress}
              />
            ) : (
              <div className="flex flex-col items-center justify-center h-full text-center py-10">
                <div
                  className="w-14 h-14 rounded-full flex items-center justify-center text-2xl mb-4"
                  style={{ background: COLORS.offwhite }}
                >
                  ✓
                </div>
                <p className="text-sm font-semibold" style={{ color: COLORS.dark }}>
                  No worries, we'll check back later.
                </p>
                <p className="text-xs mt-2" style={{ color: COLORS.muted }}>
                  Pulse only nudges when it might help.
                </p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function RowActionButton({ s, doubtFlaggedId, doubtResolved, nudgedIds, onNudge, onReassure, fullWidth }) {
  const widthClass = fullWidth ? "w-full justify-center" : "";
  if (doubtFlaggedId === s.id) {
    return (
      <button
        onClick={() => onReassure(s)}
        disabled={doubtResolved}
        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition inline-flex items-center gap-1 whitespace-nowrap ${widthClass}`}
        style={{
          background: doubtResolved ? "#EEF3F2" : "#E6F7F1",
          color: doubtResolved ? COLORS.muted : COLORS.green,
          border: `1px solid ${doubtResolved ? "#D8E2E4" : COLORS.green}`,
          cursor: doubtResolved ? "default" : "pointer",
        }}
        title="Let the student know you'll cover it in class"
      >
        {doubtResolved ? "Replied" : "✓ Will help"}
      </button>
    );
  }
  return (
    <button
      onClick={() => onNudge(s)}
      disabled={nudgedIds.includes(s.id)}
      className={`px-3 py-1.5 rounded-lg text-xs font-semibold text-white transition inline-flex items-center gap-1 whitespace-nowrap ${widthClass}`}
      style={{
        background: nudgedIds.includes(s.id) ? "#B7C4C6" : COLORS.teal,
        cursor: nudgedIds.includes(s.id) ? "default" : "pointer",
      }}
    >
      {nudgedIds.includes(s.id) ? "Sent" : "Nudge"}
      {!nudgedIds.includes(s.id) && <ChevronRight size={12} />}
    </button>
  );
}

function TeacherDashboard({ onNudge, nudgedIds, doubtFlaggedId, doubtResolved, onReassure }) {
  const [filter, setFilter] = useState("All");
  const filtered = filter === "All" ? students : students.filter((s) => s.urgency === filter);

  return (
    <div className="p-6 md:p-10 min-h-[600px]">
      <div className="max-w-5xl mx-auto">
        <div className="flex items-center justify-between mb-1 flex-wrap gap-3">
          <h2 className="text-xl font-bold" style={{ color: COLORS.dark, fontFamily: "Georgia, serif" }}>
            At-Risk Students — This Week
          </h2>
          <div className="flex items-center gap-2 text-xs">
            <Filter size={14} color={COLORS.muted} />
            {["All", "High", "Medium", "Low"].map((f) => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className="px-3 py-1 rounded-full font-medium transition"
                style={{
                  background: filter === f ? COLORS.navy : "white",
                  color: filter === f ? "white" : COLORS.muted,
                  border: `1px solid ${filter === f ? COLORS.navy : "#D8E2E4"}`,
                }}
              >
                {f}
              </button>
            ))}
          </div>
        </div>
        <p className="text-xs mb-6" style={{ color: COLORS.muted }}>
          Urgency = raw signal severity. Effort = how the student responds to the recap nudge over time.
        </p>

        {doubtFlaggedId && !doubtResolved && (
          <div
            className="mb-4 rounded-xl px-4 py-3 flex items-center gap-3 text-xs"
            style={{ background: "#FFF4E5", border: `1px solid ${COLORS.orange}` }}
          >
            <Bell size={14} color={COLORS.orange} />
            <span style={{ color: COLORS.dark }}>
              <strong>{students.find((s) => s.id === doubtFlaggedId)?.name}</strong> quietly flagged a doubt on Chapter 4 after the recap. No need for them to ask in class, plan to revisit it.
            </span>
          </div>
        )}

        {/* Desktop / tablet: full table, sm and up */}
        <div className="hidden lg:block rounded-2xl overflow-hidden shadow-sm" style={{ background: "white", border: "1px solid #E5EBEA" }}>
          <div
            className="grid grid-cols-12 gap-2 px-5 py-3 text-xs font-semibold"
            style={{ color: COLORS.muted, borderBottom: "1px solid #E5EBEA" }}
          >
            <div className="col-span-3">Student</div>
            <div className="col-span-2">Urgency</div>
            <div className="col-span-2">Effort</div>
            <div className="col-span-1 text-center">Trend</div>
            <div className="col-span-3">Signals</div>
            <div className="col-span-1 text-right">Action</div>
          </div>
          {filtered.map((s, i) => (
            <div
              key={s.id}
              className="grid grid-cols-12 gap-2 px-5 py-4 items-center text-sm"
              style={{ background: i % 2 === 1 ? COLORS.offwhite : "white", borderBottom: "1px solid #EEF3F2" }}
            >
              <div className="col-span-3 font-semibold flex items-center gap-1.5 flex-wrap" style={{ color: COLORS.dark }}>
                {s.name}
                {doubtFlaggedId === s.id && (
                  <span
                    className="text-[10px] font-bold px-1.5 py-0.5 rounded-full whitespace-nowrap"
                    style={{
                      background: doubtResolved ? "#E6F7F1" : "#FFF4E5",
                      color: doubtResolved ? COLORS.green : COLORS.orange,
                    }}
                  >
                    {doubtResolved ? "Doubt replied" : "Doubt flagged"}
                  </span>
                )}
              </div>
              <div className="col-span-2">
                <span
                  className="px-2.5 py-1 rounded-md text-xs font-bold text-white whitespace-nowrap"
                  style={{ background: s.urgencyColor }}
                >
                  {s.urgency}
                </span>
              </div>
              <div className="col-span-2 flex items-center gap-1.5 whitespace-nowrap">
                <span className="w-2.5 h-2.5 rounded-full inline-block flex-shrink-0" style={{ background: s.effortColor }} />
                <span style={{ color: COLORS.dark }}>{s.effort}</span>
              </div>
              <div className="col-span-1 flex justify-center">
                <TrendIcon trend={s.trend} />
              </div>
              <div className="col-span-3 text-xs" style={{ color: COLORS.muted }}>
                {s.signals.join(" • ")}
              </div>
              <div className="col-span-1 text-right">
                <RowActionButton s={s} doubtFlaggedId={doubtFlaggedId} doubtResolved={doubtResolved} nudgedIds={nudgedIds} onNudge={onNudge} onReassure={onReassure} />
              </div>
            </div>
          ))}
        </div>

        {/* Mobile: stacked cards, no horizontal scroll needed, below sm */}
        <div className="lg:hidden space-y-3">
          {filtered.map((s) => (
            <div
              key={s.id}
              className="rounded-2xl p-4 shadow-sm"
              style={{ background: "white", border: "1px solid #E5EBEA" }}
            >
              <div className="flex items-center justify-between mb-3 flex-wrap gap-1.5">
                <span className="font-semibold" style={{ color: COLORS.dark }}>{s.name}</span>
                <span
                  className="px-2.5 py-1 rounded-md text-xs font-bold text-white"
                  style={{ background: s.urgencyColor }}
                >
                  {s.urgency}
                </span>
              </div>

              {doubtFlaggedId === s.id && (
                <span
                  className="inline-block text-[10px] font-bold px-1.5 py-0.5 rounded-full mb-3"
                  style={{
                    background: doubtResolved ? "#E6F7F1" : "#FFF4E5",
                    color: doubtResolved ? COLORS.green : COLORS.orange,
                  }}
                >
                  {doubtResolved ? "Doubt replied" : "Doubt flagged"}
                </span>
              )}

              <div className="flex items-center justify-between text-xs mb-2">
                <span style={{ color: COLORS.muted }}>Effort</span>
                <span className="flex items-center gap-1.5" style={{ color: COLORS.dark }}>
                  <span className="w-2 h-2 rounded-full inline-block" style={{ background: s.effortColor }} />
                  {s.effort}
                  <TrendIcon trend={s.trend} />
                </span>
              </div>

              <div className="text-xs mb-4" style={{ color: COLORS.muted }}>
                {s.signals.join(" • ")}
              </div>

              <RowActionButton s={s} doubtFlaggedId={doubtFlaggedId} doubtResolved={doubtResolved} nudgedIds={nudgedIds} onNudge={onNudge} onReassure={onReassure} fullWidth />
            </div>
          ))}
        </div>

        <div
          className="mt-5 rounded-2xl p-5 flex items-start gap-4"
          style={{ background: COLORS.navy }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0"
            style={{ background: COLORS.mint }}
          >
            <FileText size={18} color={COLORS.navy} />
          </div>
          <div>
            <p className="text-sm font-bold text-white mb-1">Weekly Class Report</p>
            <p className="text-xs" style={{ color: "#CFE3E6" }}>
              Every Monday, teachers get a full-class summary, not just at-risk students: engagement trend, effort badges for everyone, and this week's top improvers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function PulseDemo() {
  const CURRENT_STUDENT_ID = 3; // "You" are Kabir in this demo, watching the recap

  const [view, setView] = useState("student");
  const [dismissed, setDismissed] = useState(false);
  const [nudgedIds, setNudgedIds] = useState([]);
  const [teacherNudge, setTeacherNudge] = useState(null);
  const [toast, setToast] = useState(null);
  const [doubtFlaggedId, setDoubtFlaggedId] = useState(null);
  const [doubtResolved, setDoubtResolved] = useState(false);
  const [resetKey, setResetKey] = useState(0);
  const [recapStage, setRecapStage] = useState("idle"); // idle | watching | watched | quiz
  const [recapProgress, setRecapProgress] = useState(0);

  const handleNudge = (student) => {
    setNudgedIds((prev) => [...prev, student.id]);
    setTeacherNudge({ name: student.name, message: nudgeMessage(student) });
    // Fresh student, fresh session, clear any leftover recap progress from
    // whoever's phone was being shown before.
    setDismissed(false);
    setRecapStage("idle");
    setRecapProgress(0);
    setToast(`Nudge sent to ${student.name}`);
    setTimeout(() => setToast(null), 2500);
  };

  const handleFlagDoubt = () => {
    setDoubtFlaggedId(CURRENT_STUDENT_ID);
    setDoubtResolved(false);
    setToast("Doubt flagged privately, your teacher will see it");
    setTimeout(() => setToast(null), 2500);
  };

  const handleReassure = (student) => {
    // Doesn't touch recap progress or dismissed state, the student already
    // watched the recap and is mid-flow, this just delivers a message.
    setDoubtResolved(true);
    setTeacherNudge({ name: student.name, message: reassuranceMessage(student.name) });
    setToast(`Reassurance sent to ${student.name}`);
    setTimeout(() => setToast(null), 2500);
  };

  const handleReset = () => {
    setDismissed(false);
    setNudgedIds([]);
    setTeacherNudge(null);
    setDoubtFlaggedId(null);
    setDoubtResolved(false);
    setView("student");
    setRecapStage("idle");
    setRecapProgress(0);
    setResetKey((k) => k + 1);
    setToast("Demo reset");
    setTimeout(() => setToast(null), 1500);
  };

  return (
    <div className="w-full min-h-screen relative overflow-hidden" style={{ fontFamily: "system-ui, -apple-system, sans-serif", background: COLORS.offwhite }}>
      <style>{`
        @keyframes floatA {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(30px, -20px) scale(1.08); }
        }
        @keyframes floatB {
          0%, 100% { transform: translate(0, 0) scale(1); }
          50% { transform: translate(-25px, 25px) scale(1.05); }
        }
        @keyframes pulseSoft {
          0%, 100% { opacity: 0.35; }
          50% { opacity: 0.55; }
        }
      `}</style>

      <div className="fixed inset-0 pointer-events-none" style={{ zIndex: 0 }}>
        <div
          style={{
            position: "absolute",
            top: "-10%",
            right: "-8%",
            width: 420,
            height: 420,
            borderRadius: "50%",
            background: COLORS.seafoam,
            filter: "blur(90px)",
            opacity: 0.25,
            animation: "floatA 14s ease-in-out infinite, pulseSoft 8s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-15%",
            left: "-10%",
            width: 380,
            height: 380,
            borderRadius: "50%",
            background: COLORS.teal,
            filter: "blur(100px)",
            opacity: 0.2,
            animation: "floatB 18s ease-in-out infinite, pulseSoft 10s ease-in-out infinite",
          }}
        />
        <div
          style={{
            position: "absolute",
            top: "35%",
            left: "45%",
            width: 260,
            height: 260,
            borderRadius: "50%",
            background: COLORS.mint,
            filter: "blur(80px)",
            opacity: 0.12,
            animation: "floatA 20s ease-in-out infinite reverse",
          }}
        />
      </div>

      <div className="relative" style={{ zIndex: 1 }}>
      {toast && (
        <div
          className="fixed top-4 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-full shadow-lg text-xs font-semibold text-white flex items-center gap-2"
          style={{ background: COLORS.navy }}
        >
          <span className="w-2 h-2 rounded-full" style={{ background: COLORS.mint }} />
          {toast}
        </div>
      )}

      <div className="px-6 py-4 flex items-center justify-between" style={{ background: COLORS.navy }}>
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
            style={{ background: COLORS.mint, color: COLORS.navy }}
          >
            <Bell size={16} />
          </div>
          <span className="text-white font-bold text-lg" style={{ fontFamily: "Georgia, serif" }}>
            Pulse
          </span>
          <span className="text-xs ml-2 hidden sm:inline" style={{ color: "#9FB8BE" }}>
            Turning silence into a signal.
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={handleReset}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold text-white/80 hover:text-white hover:bg-white/10 transition"
            title="Reset the demo"
          >
            <RotateCcw size={13} />
            <span className="hidden sm:inline">Reset Demo</span>
          </button>
          <div className="flex gap-1 bg-white/10 rounded-full p-1">
            <button
              onClick={() => setView("student")}
              className="px-4 py-1.5 rounded-full text-xs font-semibold transition"
              style={{
                background: view === "student" ? COLORS.mint : "transparent",
                color: view === "student" ? COLORS.navy : "white",
              }}
            >
              Student View
            </button>
            <button
              onClick={() => setView("teacher")}
              className="px-4 py-1.5 rounded-full text-xs font-semibold transition"
              style={{
                background: view === "teacher" ? COLORS.mint : "transparent",
                color: view === "teacher" ? COLORS.navy : "white",
              }}
            >
              Teacher Dashboard
            </button>
          </div>
        </div>
      </div>

      {view === "student" ? (
        <StudentView
          key={resetKey}
          onDismiss={() => setDismissed(true)}
          dismissed={dismissed}
          teacherNudge={teacherNudge}
          onClearNudge={() => setTeacherNudge(null)}
          onFlagDoubt={handleFlagDoubt}
          doubtFlagged={doubtFlaggedId === CURRENT_STUDENT_ID}
          recapStage={recapStage}
          setRecapStage={setRecapStage}
          recapProgress={recapProgress}
          setRecapProgress={setRecapProgress}
        />
      ) : (
        <TeacherDashboard key={resetKey} onNudge={handleNudge} nudgedIds={nudgedIds} doubtFlaggedId={doubtFlaggedId} doubtResolved={doubtResolved} onReassure={handleReassure} />
      )}

      <div className="text-center py-6 text-xs space-y-1" style={{ color: COLORS.muted }}>
        <p>Made with <span style={{ color: COLORS.red }}>♥</span> by Rishabh Gupta</p>
        <p>© 2026 Pulse. Built for EduHack Karnataka. All rights reserved.</p>
      </div>
      </div>
    </div>
  );
}
