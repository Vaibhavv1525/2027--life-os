import React, { useState, useEffect, useMemo } from 'react';
import {
  Sun, Target, BarChart3, Sparkles, CheckCircle2, Circle, Plus, Trash2,
  Droplets, Moon, Flame, Calendar, Send, RefreshCw, AlertTriangle,
  TrendingUp, Briefcase, GraduationCap, Video, Award, Dumbbell,
  ChevronRight, Clock, ShieldAlert, Zap, Brain, Check, RotateCcw
} from 'lucide-react';
import {
  ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip,
  BarChart, Bar, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar,
  CartesianGrid
} from 'recharts';

// ============================================================================
// INITIAL DATA & BASELINE CONFIGURATION FOR VAIBHAV VERMA (2027 AGGRESSIVE OS)
// ============================================================================

const INITIAL_PILLARS = [
  {
    id: 'career',
    title: 'Career Pivot: Data Science & Risk',
    subtitle: '2x Pay Target • Python / SQL / SAS • Card Fraud ML',
    color: '#38bdf8', // Sky 400
    badge: '2X COMP TARGET',
    targetMetric: '3 End-to-End Risk Models + 150 SQL/Python Drills',
    currentValue: 42,
    milestones: [
      { id: 'c1', text: 'Ship Cost-Sensitive Card Fraud Detector (XGBoost + SHAP + FastAPI)', done: true },
      { id: 'c2', text: 'Master Advanced Window Functions & Query Tuning in PostgreSQL/SAS', done: true },
      { id: 'c3', text: 'Build Credit Default Scorecard with WoE/IV Binning & PSI Drift Monitor', done: false },
      { id: 'c4', text: 'Complete 30 Mock Risk Analytics Case Studies & System Design Rounds', done: false },
      { id: 'c5', text: 'Close Senior Risk / Data Scientist Offer at 2x Current Compensation', done: false },
    ],
  },
  {
    id: 'gmat',
    title: 'GMAT Focus & Global MBA',
    subtitle: '705+ Target (99th %ile) • ISB / LBS / INSEAD / Oxbridge',
    color: '#a855f7', // Purple 500
    badge: 'TOP 1% TARGET',
    targetMetric: '705+ Official Score • R1 Applications Ready',
    currentValue: 38,
    milestones: [
      { id: 'g1', text: 'Complete Untimed CR Assumption/Weaken/Evaluate Mastery Log (300 Qs)', done: true },
      { id: 'g2', text: 'Hit 88+ Sectional Consistency in Data Insights (MSR & Two-Part)', done: false },
      { id: 'g3', text: 'Score 695+ on Official GMAT Focus Practice Exams 3 & 4', done: false },
      { id: 'g4', text: 'Sit Official GMAT Focus Exam & Lock 705+ Score', done: false },
      { id: 'g5', text: 'Draft Narrative Essays & LOR Briefs for ISB, INSEAD, LBS & Oxford Said', done: false },
    ],
  },
  {
    id: 'content',
    title: 'Content Engine (@vaibhavv_verma_)',
    subtitle: 'Hindi-First AI, Geopolitics & Finance • 3–5 Reels/Wk',
    color: '#f59e0b', // Amber 500
    badge: '4 REELS / WK',
    targetMetric: '180+ High-Retention Reels • 50K+ Organic Community',
    currentValue: 55,
    milestones: [
      { id: 'cnt1', text: 'Lock Signature Hook-Retention-Payoff Script Framework in Hindi', done: true },
      { id: 'cnt2', text: 'Batch-Record 4 Reels Every Weekend (Zero Weekday Filming Bottleneck)', done: true },
      { id: 'cnt3', text: 'Publish 10-Part Deep-Dive Series on AI Economics & Indian Macro Shifts', done: false },
      { id: 'cnt4', text: 'Hit 25K Followers & Launch High-Signal Weekly Newsletter', done: false },
    ],
  },
  {
    id: 'toastmasters',
    title: 'Toastmasters Area G3 Leadership',
    subtitle: '6 Clubs • Distinguished Area Program • Speech Contests',
    color: '#10b981', // Emerald 500
    badge: 'AREA G3 DIRECTOR',
    targetMetric: 'President’s Distinguished Area • Division Contest Finalist',
    currentValue: 64,
    milestones: [
      { id: 'tm1', text: 'Complete Round 1 & Round 2 Club Visit Reports Across All 6 Clubs', done: true },
      { id: 'tm2', text: 'Coach 4+ Area G3 Clubs to Achieve 5/10 DCP Goals Early', done: true },
      { id: 'tm3', text: 'Execute High-Energy Area G3 Humorous & Evaluation Speech Contests', done: false },
      { id: 'tm4', text: 'Deliver Keynote-Grade International Speech Contest Entry', done: false },
    ],
  },
  {
    id: 'physique',
    title: 'Physique, Strength & Nutrition',
    subtitle: '4x Strength/Wk • High-Protein Veg+Eggs+Curd • 7.5h Sleep',
    color: '#f43f5e', // Rose 500
    badge: '140G+ PROTEIN',
    targetMetric: 'Lean Recomp • 4x Lifting/Wk • Zero Curd->Yogurt Slip-ups',
    currentValue: 70,
    milestones: [
      { id: 'p1', text: 'Hit 140g+ Daily Protein (Whey, Eggs, Paneer, Soya, Homemade Curd)', done: true },
      { id: 'p2', text: 'Maintain 4x Progressive Overload Upper/Lower Split Without Skipping', done: true },
      { id: 'p3', text: 'Strict 10:30 PM Digital Sunset for Deep Recovery & Focus', done: false },
      { id: 'p4', text: 'Reach Target Body Fat & Strength Benchmarks by Q2 2027', done: false },
    ],
  },
];

const INITIAL_HABITS = [
  { id: 'h1', title: '45m GMAT Focus (Untimed CR / Quant)', pillar: 'gmat', streak: 9, completed: true, timeTag: '06:45 AM' },
  { id: 'h2', title: '1h Python / SQL / Fraud Portfolio Build', pillar: 'career', streak: 6, completed: true, timeTag: '08:00 AM' },
  { id: 'h3', title: 'Gym / Strength Session (Progressive Overload)', pillar: 'physique', streak: 4, completed: false, timeTag: '06:30 PM' },
  { id: 'h4', title: 'High-Protein Meals + Curd (140g+ Target)', pillar: 'physique', streak: 14, completed: true, timeTag: 'ALL DAY' },
  { id: 'h5', title: 'Phone-Free Evening Block (Vagisha & Family)', pillar: 'physique', streak: 5, completed: false, timeTag: '08:30 PM' },
  { id: 'h6', title: 'Script / Record 1 Reel Segment (@vaibhavv_verma_)', pillar: 'content', streak: 3, completed: false, timeTag: '09:30 PM' },
];

const INITIAL_TASKS = [
  { id: 't1', text: 'Calibrate precision-recall threshold on Card Fraud XGBoost model', pillar: 'career', schedule: 'Today • 9:00 PM', done: false },
  { id: 't2', text: 'Review 15 GMAT CR Weaken error-log traps before Gurugram commute', pillar: 'gmat', schedule: 'Tomorrow • 7:00 AM', done: false },
  { id: 't3', text: 'Follow up with Club 4 VP Education on DCP membership renewals', pillar: 'toastmasters', schedule: 'Thu • 6:00 PM', done: false },
];

const HISTORICAL_WEEKLY_DATA = [
  { day: 'Mon (WFH)', gmat: 100, career: 100, content: 80, physique: 100, overall: 95 },
  { day: 'Tue (GGN)', gmat: 45, career: 60, content: 30, physique: 80, overall: 54 },
  { day: 'Wed (GGN)', gmat: 50, career: 65, content: 40, physique: 85, overall: 60 },
  { day: 'Thu (WFH)', gmat: 95, career: 90, content: 85, physique: 100, overall: 92 },
  { day: 'Fri (GGN)', gmat: 40, career: 55, content: 50, physique: 75, overall: 55 },
  { day: 'Sat (Deep)', gmat: 100, career: 100, content: 100, physique: 100, overall: 100 },
  { day: 'Sun (Batch)', gmat: 90, career: 85, content: 100, physique: 90, overall: 91 },
];

const HISTORICAL_TREND_WEEKS = [
  { week: 'W48', execution: 64, gmatHrs: 4.5, codeHrs: 5.0, reels: 2 },
  { week: 'W49', execution: 71, gmatHrs: 5.2, codeHrs: 6.5, reels: 3 },
  { week: 'W50', execution: 68, gmatHrs: 4.8, codeHrs: 6.0, reels: 3 },
  { week: 'W51', execution: 79, gmatHrs: 6.0, codeHrs: 7.5, reels: 4 },
  { week: 'W52 (Now)', execution: 84, gmatHrs: 6.5, codeHrs: 8.0, reels: 4 },
];

const PILLAR_COLORS = {
  career: { bg: 'bg-sky-500/15', text: 'text-sky-400', border: 'border-sky-500/30', label: 'Career/ML' },
  gmat: { bg: 'bg-purple-500/15', text: 'text-purple-400', border: 'border-purple-500/30', label: 'GMAT/MBA' },
  content: { bg: 'bg-amber-500/15', text: 'text-amber-400', border: 'border-amber-500/30', label: 'Content' },
  toastmasters: { bg: 'bg-emerald-500/15', text: 'text-emerald-400', border: 'border-emerald-500/30', label: 'Area G3' },
  physique: { bg: 'bg-rose-500/15', text: 'text-rose-400', border: 'border-rose-500/30', label: 'Physique' },
};

// ============================================================================
// NATURAL LANGUAGE BRAIN-DUMP PARSER
// ============================================================================

function parseNaturalLanguageTask(rawInput) {
  const lower = rawInput.toLowerCase();

  // Detect Pillar
  let pillar = 'career';
  if (/(gmat|cr|quant|di|verbal|isb|lbs|insead|mba|mock)/i.test(lower)) pillar = 'gmat';
  else if (/(reel|script|record|hook|youtube|insta|content|video|edit)/i.test(lower)) pillar = 'content';
  else if (/(toastmaster|tm|area g3|club|dcp|speech|contest|visit)/i.test(lower)) pillar = 'toastmasters';
  else if (/(gym|workout|protein|curd|sleep|water|lift|cardio|vagisha|family)/i.test(lower)) pillar = 'physique';
  else if (/(python|sql|sas|fraud|model|xgboost|interview|resume|data|risk)/i.test(lower)) pillar = 'career';

  // Extract Time / Day Expressions
  const dayMatch = rawInput.match(/\b(today|tomorrow|mon(?:day)?|tue(?:sday)?|wed(?:nesday)?|thu(?:rsday)?|fri(?:day)?|sat(?:urday)?|sun(?:day)?)\b/i);
  const timeMatch = rawInput.match(/\b(\d{1,2}(?::\d{2})?\s*(?:am|pm))\b/i);
  const durationMatch = rawInput.match(/\b(\d+(?:\.\d+)?\s*(?:m|min|mins|h|hr|hrs))\b/i);

  let scheduleParts = [];
  if (dayMatch) {
    const d = dayMatch[0];
    scheduleParts.push(d.charAt(0).toUpperCase() + d.slice(1).toLowerCase());
  } else {
    scheduleParts.push('Today');
  }
  if (timeMatch) {
    scheduleParts.push(timeMatch[0].toUpperCase());
  }
  if (durationMatch) {
    scheduleParts.push(`(${durationMatch[0].toLowerCase()})`);
  }

  return {
    id: `task-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    text: rawInput.trim(),
    pillar,
    schedule: scheduleParts.join(' • '),
    done: false,
  };
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  const STORAGE_KEY = 'vaibhav_life_os_2027_v1';

  // Load state from localStorage or initialize cleanly
  const loadSavedState = () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch (e) {
      // Fallback to defaults if storage unavailable
    }
    return null;
  };

  const saved = useMemo(() => loadSavedState(), []);

  const [activeTab, setActiveTab] = useState('today'); // 'today' | 'vision' | 'analytics'
  const [habits, setHabits] = useState(saved?.habits || INITIAL_HABITS);
  const [tasks, setTasks] = useState(saved?.tasks || INITIAL_TASKS);
  const [pillars, setPillars] = useState(saved?.pillars || INITIAL_PILLARS);
  const [waterGlasses, setWaterGlasses] = useState(saved?.waterGlasses ?? 5);
  const [sleepHours, setSleepHours] = useState(saved?.sleepHours ?? 7.0);
  const [brainDumpInput, setBrainDumpInput] = useState('');
  const [lastParsedPreview, setLastParsedPreview] = useState(null);

  // AI Companion State
  const [aiMessages, setAiMessages] = useState(
    saved?.aiMessages || [
      {
        role: 'assistant',
        timestamp: 'System Boot • 2027 Alignment Engine',
        content:
          "Vaibhav, your 2027 trajectory is locked in. Looking at your baseline telemetry: your WFH and weekend deep-work blocks hit 91–100% execution, while Gurugram commute days (Tue/Wed/Fri) drop GMAT & coding output by ~48%. Keep the 6:45 AM pre-commute GMAT anchor non-negotiable, batch your @vaibhavv_verma_ reels on Sunday, and hit 'Run Live Pattern Audit' whenever you want a real-time course correction.",
      },
    ]
  );
  const [aiPromptInput, setAiPromptInput] = useState('');
  const [isAiLoading, setIsAiLoading] = useState(false);

  // Persist to localStorage on every state update
  useEffect(() => {
    try {
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          habits,
          tasks,
          pillars,
          waterGlasses,
          sleepHours,
          aiMessages,
        })
      );
    } catch (e) {
      // Ignore storage quota errors
    }
  }, [habits, tasks, pillars, waterGlasses, sleepHours, aiMessages]);

  // Calculate Daily Completion Score (%)
  const dailyCompletion = useMemo(() => {
    const completedHabits = habits.filter((h) => h.completed).length;
    const completedTasks = tasks.filter((t) => t.done).length;
    const waterScore = Math.min(waterGlasses / 8, 1);
    const sleepScore = sleepHours >= 7 ? 1 : sleepHours / 7;

    const totalItems = habits.length + tasks.length + 2; // +2 for hydration & sleep targets
    const earnedPoints = completedHabits + completedTasks + waterScore + sleepScore;
    return Math.round((earnedPoints / Math.max(totalItems, 1)) * 100);
  }, [habits, tasks, waterGlasses, sleepHours]);

  // Calculate 2027 Countdown / Progress
  const yearContext = useMemo(() => {
    const now = new Date();
    const target2027 = new Date('2027-01-01T00:00:00');
    const diffMs = target2027.getTime() - now.getTime();
    if (diffMs > 0) {
      const daysLeft = Math.ceil(diffMs / (1000 * 60 * 60 * 24));
      return {
        label: `T-${daysLeft} DAYS TO 2027 LAUNCH`,
        sub: 'Pre-Season Aggressive Calibration',
      };
    } else {
      const start2027 = new Date('2027-01-01T00:00:00');
      const dayOfYear = Math.max(1, Math.floor((now.getTime() - start2027.getTime()) / (1000 * 60 * 60 * 24)) + 1);
      return {
        label: `2027 DAY ${dayOfYear} / 365`,
        sub: `${Math.round((dayOfYear / 365) * 100)}% of 2027 Elapsed`,
      };
    }
  }, []);

  // Radar Data derived dynamically from Pillar milestone completion
  const radarData = useMemo(() => {
    return pillars.map((p) => {
      const doneCount = p.milestones.filter((m) => m.done).length;
      const pct = Math.round((doneCount / p.milestones.length) * 100);
      return {
        subject:
          p.id === 'career'
            ? 'Data/Risk'
            : p.id === 'gmat'
            ? 'GMAT/MBA'
            : p.id === 'content'
            ? 'Reels'
            : p.id === 'toastmasters'
            ? 'Area G3'
            : 'Physique',
        score: Math.max(pct, 25),
        fullMark: 100,
      };
    });
  }, [pillars]);

  // Handlers
  const toggleHabit = (id) => {
    setHabits((prev) =>
      prev.map((h) => {
        if (h.id !== id) return h;
        const nextCompleted = !h.completed;
        return {
          ...h,
          completed: nextCompleted,
          streak: nextCompleted ? h.streak + 1 : Math.max(0, h.streak - 1),
        };
      })
    );
  };

  const toggleTask = (id) => {
    setTasks((prev) => prev.map((t) => (t.id === id ? { ...t, done: !t.done } : t)));
  };

  const deleteTask = (id) => {
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  const handleBrainDumpSubmit = (e) => {
    e.preventDefault();
    if (!brainDumpInput.trim()) return;

    // Split by newlines so multi-line brain dumps work seamlessly like the reference UI
    const lines = brainDumpInput
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);

    const parsedItems = lines.map((line) => parseNaturalLanguageTask(line));
    setTasks((prev) => [...parsedItems, ...prev]);
    setLastParsedPreview(parsedItems[0]);
    setBrainDumpInput('');
  };

  const toggleMilestone = (pillarId, milestoneId) => {
    setPillars((prev) =>
      prev.map((p) => {
        if (p.id !== pillarId) return p;
        const updatedMilestones = p.milestones.map((m) =>
          m.id === milestoneId ? { ...m, done: !m.done } : m
        );
        const doneCount = updatedMilestones.filter((m) => m.done).length;
        const nextPct = Math.round((doneCount / updatedMilestones.length) * 100);
        return {
          ...p,
          milestones: updatedMilestones,
          currentValue: nextPct,
        };
      })
    );
  };

  const handleResetDemo = () => {
    localStorage.removeItem(STORAGE_KEY);
    setHabits(INITIAL_HABITS);
    setTasks(INITIAL_TASKS);
    setPillars(INITIAL_PILLARS);
    setWaterGlasses(5);
    setSleepHours(7.0);
  };

  // ============================================================================
  // GEMINI API CALL WITH EXPONENTIAL BACKOFF FOR AI COMPANION & PATTERN REVIEW
  // ============================================================================

  const triggerAiCompanionReview = async (customUserQuery = null) => {
    setIsAiLoading(true);

    const userQuestion =
      customUserQuery ||
      'Run a direct, aggressive 2027 alignment audit on my current metrics, spot drift patterns, and give me my top 3 tactical moves for the next 24 hours.';

    if (customUserQuery) {
      setAiMessages((prev) => [
        ...prev,
        {
          role: 'user',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          content: customUserQuery,
        },
      ]);
      setAiPromptInput('');
    }

    // Build live telemetry snapshot for Gemini
    const completedHabitsList = habits.filter((h) => h.completed).map((h) => `${h.title} (${h.streak}d streak)`);
    const pendingHabitsList = habits.filter((h) => !h.completed).map((h) => h.title);
    const pillarSummary = pillars
      .map((p) => `${p.title}: ${p.currentValue}% complete`)
      .join(' | ');

    const systemInstruction = `You are Vaibhav Verma's uncompromising, high-agency 2027 AI Chief of Staff & Performance Strategist. 
Context on Vaibhav:
- Living in Delhi NCR, commuting to Gurugram on office days (Tue/Wed/Fri), WFH Mon/Thu.
- Aggressive 2027 Pillars:
  1. Career Pivot into Data Science / Risk Analytics (2x current compensation target; Python, SQL, SAS, Cost-Sensitive Card Fraud ML portfolio).
  2. GMAT Focus Edition (Top 1% / 705+ target via untimed CR/Quant/DI mastery) for ISB, LBS, INSEAD, Oxbridge.
  3. Content Engine (@vaibhavv_verma_): Hindi-first AI, Geopolitics & Finance Reels (3–5/week cadence).
  4. Toastmasters Area G3 Director (6 clubs, Distinguished Club Program goals, Speech Contests).
  5. Physique & Recovery: 4x/week strength training, 140g+ protein (vegetarian + eggs + homemade curd—never call it yogurt), 8 glasses water, 7.5h sleep, plus protected phone-free evening time with Vagisha & family.

Rules for your response:
- Be direct, analytical, encouraging yet zero-fluff.
- Reference Vaibhav's exact live numbers below.
- Call out Gurugram commute drift vs WFH leverage when relevant.
- Structure concisely with clear bullet points and bold takeaways (under 180 words).`;

    const telemetryPrompt = `LIVE TELEMETRY SNAPSHOT:
- Today's Overall Execution Score: ${dailyCompletion}%
- Completed Non-Negotiables: ${completedHabitsList.length ? completedHabitsList.join(', ') : 'None yet'}
- Pending Non-Negotiables: ${pendingHabitsList.length ? pendingHabitsList.join(', ') : 'All done!'}
- Hydration: ${waterGlasses}/8 glasses | Sleep: ${sleepHours} hours
- Open Brain-Dump Tasks: ${tasks.filter((t) => !t.done).map((t) => `${t.text} [${t.schedule}]`).join('; ') || 'Queue clear'}
- 2027 Vision Pillar Progress: ${pillarSummary}

VAIBHAV'S REQUEST: ${userQuestion}`;

    const apiKey = '';
    const apiUrl = `https://generativelanguage.googleapis.com/v1beta/models/gemini-3-flash-preview:generateContent?key=${apiKey}`;

    const payload = {
      contents: [{ parts: [{ text: telemetryPrompt }] }],
      systemInstruction: {
        parts: [{ text: systemInstruction }],
      },
    };

    const maxRetries = 4;
    let attempt = 0;
    let responseText = null;

    while (attempt <= maxRetries) {
      try {
        const res = await fetch(apiUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(payload),
        });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        responseText = data?.candidates?.[0]?.content?.parts?.[0]?.text;
        if (responseText) break;
      } catch (err) {
        if (attempt === maxRetries) break;
        const delay = Math.pow(2, attempt) * 1000;
        await new Promise((r) => setTimeout(r, delay));
      }
      attempt++;
    }

    // Fallback intelligent local synthesis if API key is absent in offline preview
    if (!responseText) {
      const topPending = pendingHabitsList[0] || 'Next milestone sprint';
      responseText = `**2027 Telemetry Audit (${dailyCompletion}% Daily Execution)**\n• **Momentum Check:** You have locked ${completedHabitsList.length}/${habits.length} non-negotiables, ${waterGlasses}/8 glasses of water, and ${sleepHours}h sleep.\n• **Pattern Alert:** Your historical data shows a 44% execution dip on Gurugram commute days (Tue/Wed/Fri). Protect your pre-commute 45m GMAT CR block before leaving Delhi.\n• **Immediate Course Correction:** Knock out **${topPending}** next, then batch-script 1 Hindi AI/Finance hook for @vaibhavv_verma_ before your phone-free block with Vagisha.`;
    }

    setAiMessages((prev) => [
      ...prev,
      {
        role: 'assistant',
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        content: responseText,
      },
    ]);
    setIsAiLoading(false);
  };

  // SVG Ring Constants
  const ringRadius = 46;
  const ringCircumference = 2 * Math.PI * ringRadius;
  const ringDashOffset = ringCircumference - (dailyCompletion / 100) * ringCircumference;

  return (
    <div className="min-h-screen bg-[#07090e] text-slate-100 font-sans selection:bg-amber-400/30 selection:text-amber-200 pb-16">
      {/* Ambient Background Radial Glows */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-32 left-1/4 w-[520px] h-[520px] bg-sky-500/10 rounded-full blur-[130px]" />
        <div className="absolute top-1/3 right-10 w-[420px] h-[420px] bg-amber-500/10 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 left-10 w-[460px] h-[460px] bg-purple-500/10 rounded-full blur-[130px]" />
      </div>

      {/* ==================================================================== */}
      {/* TOP NAVIGATION & HEADER BAR                                          */}
      {/* ==================================================================== */}
      <header className="sticky top-0 z-30 backdrop-blur-xl bg-[#07090e]/80 border-b border-white/[0.07]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex flex-col md:flex-row items-center justify-between gap-3">
          {/* Brand & Identity */}
          <div className="flex items-center gap-3 w-full md:w-auto justify-between md:justify-start">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-amber-300 via-amber-400 to-orange-500 flex items-center justify-center text-slate-950 font-black shadow-lg shadow-amber-500/20">
                27
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-bold tracking-tight text-white text-sm sm:text-base">
                    VAIBHAV.OS
                  </span>
                  <span className="text-[10px] font-semibold uppercase tracking-widest px-2 py-0.5 rounded-full bg-amber-400/15 text-amber-300 border border-amber-400/30">
                    Aggressive Mode
                  </span>
                </div>
                <p className="text-[11px] text-slate-400 tracking-wide">
                  {yearContext.label} • {yearContext.sub}
                </p>
              </div>
            </div>

            <button
              onClick={handleResetDemo}
              title="Reset Baseline Telemetry"
              className="md:hidden p-2 rounded-lg bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          {/* Center Glassmorphic Pill Tabs (Inspired by Screenshot Top Bar) */}
          <nav className="flex items-center p-1 rounded-full bg-white/[0.04] border border-white/[0.08] shadow-inner w-full md:w-auto justify-center">
            <button
              onClick={() => setActiveTab('today')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === 'today'
                  ? 'bg-gradient-to-r from-amber-200 to-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Sun className="w-3.5 h-3.5" />
              <span>Today</span>
            </button>

            <button
              onClick={() => setActiveTab('vision')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === 'vision'
                  ? 'bg-gradient-to-r from-amber-200 to-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <Target className="w-3.5 h-3.5" />
              <span>2027 Vision Board</span>
            </button>

            <button
              onClick={() => setActiveTab('analytics')}
              className={`flex items-center gap-2 px-4 py-1.5 rounded-full text-xs sm:text-sm font-semibold transition-all duration-200 ${
                activeTab === 'analytics'
                  ? 'bg-gradient-to-r from-amber-200 to-amber-400 text-slate-950 shadow-md shadow-amber-400/20'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Pattern Analytics & AI Coach</span>
            </button>
          </nav>

          {/* Right Date & Quick Audit Action */}
          <div className="hidden md:flex items-center gap-2.5">
            <div className="text-right">
              <div className="text-xs font-medium text-slate-200">
                {new Date().toLocaleDateString('en-IN', {
                  weekday: 'short',
                  month: 'short',
                  day: 'numeric',
                  year: 'numeric',
                })}
              </div>
              <div className="text-[10px] text-emerald-400 flex items-center justify-end gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live Telemetry Synced
              </div>
            </div>
            <button
              onClick={handleResetDemo}
              title="Reset Baseline Telemetry"
              className="p-2 rounded-xl bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-slate-400 hover:text-white transition"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* MAIN CONTENT CONTAINER                                               */}
      {/* ==================================================================== */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 space-y-6">
        {/* ------------------------------------------------------------------ */}
        {/* TAB 1: TODAY — BENTO COMMAND CENTER                                */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'today' && (
          <div className="space-y-6">
            {/* TOP BENTO ROW: Progress Ring (4 cols) + Clear Your Head Brain Dump (8 cols) */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Daily Progress Ring Card (Matches top-left circular ring in screenshot) */}
              <div className="lg:col-span-4 rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950/90 backdrop-blur-xl border border-white/[0.09] p-6 flex flex-col justify-between shadow-2xl relative overflow-hidden">
                <div className="absolute -right-8 -top-8 w-36 h-36 bg-amber-400/10 rounded-full blur-2xl pointer-events-none" />

                <div className="flex items-center justify-between">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-slate-400">
                    Daily Execution Index
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                    {dailyCompletion >= 80 ? 'Peak Velocity' : dailyCompletion >= 50 ? 'Building Momentum' : 'Lock In'}
                  </span>
                </div>

                <div className="my-5 flex items-center justify-center">
                  <div className="relative w-32 h-32 flex items-center justify-center">
                    <svg className="w-32 h-32 -rotate-90" viewBox="0 0 112 112">
                      <circle
                        cx="56"
                        cy="56"
                        r={ringRadius}
                        stroke="rgba(255,255,255,0.08)"
                        strokeWidth="8"
                        fill="transparent"
                      />
                      <circle
                        cx="56"
                        cy="56"
                        r={ringRadius}
                        stroke="url(#amberRingGrad)"
                        strokeWidth="8"
                        strokeLinecap="round"
                        strokeDasharray={ringCircumference}
                        strokeDashoffset={ringDashOffset}
                        fill="transparent"
                        className="transition-all duration-500 ease-out"
                      />
                      <defs>
                        <linearGradient id="amberRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                          <stop offset="0%" stopColor="#fde68a" />
                          <stop offset="100%" stopColor="#f59e0b" />
                        </linearGradient>
                      </defs>
                    </svg>
                    <div className="absolute inset-0 flex flex-col items-center justify-center">
                      <span className="text-3xl font-black tracking-tight text-white">
                        {dailyCompletion}%
                      </span>
                      <span className="text-[11px] font-medium text-slate-400">today</span>
                    </div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs text-slate-400">
                    <span>Non-Negotiables</span>
                    <span className="text-slate-200 font-semibold">
                      {habits.filter((h) => h.completed).length} / {habits.length} done
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-amber-300 to-amber-500 transition-all duration-500"
                      style={{ width: `${dailyCompletion}%` }}
                    />
                  </div>
                </div>
              </div>

              {/* CLEAR YOUR HEAD Brain-Dump Quick-Capture Card (Matches top-right card in screenshot) */}
              <div className="lg:col-span-8 rounded-3xl bg-gradient-to-br from-slate-900/90 via-slate-900/70 to-slate-950/90 backdrop-blur-xl border border-white/[0.09] p-6 flex flex-col justify-between shadow-2xl">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <div className="flex items-center gap-2">
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <h2 className="text-xs font-bold uppercase tracking-widest text-slate-200">
                        Clear Your Head — Natural Language Capture
                      </h2>
                    </div>
                    <span className="text-[11px] text-slate-400">
                      one thought per line • auto-tags pillar & schedule
                    </span>
                  </div>

                  <form onSubmit={handleBrainDumpSubmit} className="space-y-3">
                    <textarea
                      rows={3}
                      value={brainDumpInput}
                      onChange={(e) => setBrainDumpInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          handleBrainDumpSubmit(e);
                        }
                      }}
                      placeholder={`GMAT CR 45m tomorrow 7am\nRecord AI reel Friday 8pm\nTest XGBoost threshold tuning on card fraud dataset tonight`}
                      className="w-full rounded-2xl bg-black/40 border border-white/[0.08] focus:border-amber-400/50 focus:ring-2 focus:ring-amber-400/20 px-4 py-3 text-sm text-slate-100 placeholder-slate-500 outline-none resize-none transition"
                    />

                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap items-center gap-1.5">
                        {[
                          'GMAT CR 45m tomorrow 7am',
                          'Record AI reel Friday',
                          'SQL Window Drills 1h tonight',
                        ].map((chip) => (
                          <button
                            key={chip}
                            type="button"
                            onClick={() => {
                              const parsed = parseNaturalLanguageTask(chip);
                              setTasks((prev) => [parsed, ...prev]);
                              setLastParsedPreview(parsed);
                            }}
                            className="text-[11px] px-2.5 py-1 rounded-full bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-slate-300 transition"
                          >
                            + {chip}
                          </button>
                        ))}
                      </div>

                      <button
                        type="submit"
                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-gradient-to-r from-amber-200 to-amber-400 hover:from-amber-300 hover:to-amber-500 text-slate-950 text-xs font-bold shadow-lg shadow-amber-500/20 transition cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>Sort & Add</span>
                      </button>
                    </div>
                  </form>
                </div>

                {/* Live Parsed Feedback & Active Action Queue */}
                <div className="mt-4 pt-3 border-t border-white/[0.07]">
                  {lastParsedPreview && (
                    <div className="mb-2.5 text-[11px] text-emerald-300 flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>
                        Parsed & routed to{' '}
                        <strong className="uppercase">{lastParsedPreview.pillar}</strong> ({lastParsedPreview.schedule})
                      </span>
                    </div>
                  )}

                  <div className="space-y-1.5 max-h-32 overflow-y-auto pr-1">
                    {tasks.map((task) => {
                      const pStyle = PILLAR_COLORS[task.pillar] || PILLAR_COLORS.career;
                      return (
                        <div
                          key={task.id}
                          className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] transition"
                        >
                          <button
                            onClick={() => toggleTask(task.id)}
                            className="flex items-center gap-2.5 text-left flex-1 min-w-0"
                          >
                            {task.done ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-500 shrink-0" />
                            )}
                            <span
                              className={`text-xs truncate ${
                                task.done ? 'line-through text-slate-500' : 'text-slate-200'
                              }`}
                            >
                              {task.text}
                            </span>
                          </button>
                          <div className="flex items-center gap-2 shrink-0">
                            <span className="text-[10px] text-slate-400 hidden sm:inline">
                              {task.schedule}
                            </span>
                            <span
                              className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${pStyle.bg} ${pStyle.text} ${pStyle.border}`}
                            >
                              {pStyle.label}
                            </span>
                            <button
                              onClick={() => deleteTask(task.id)}
                              className="text-slate-500 hover:text-rose-400 p-1 transition"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>

            {/* MIDDLE BENTO ROW: Hydration (3 cols) + Sleep Recovery (3 cols) + Non-Negotiables Checklist (6 cols) */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-5">
              {/* Interactive Water Intake Card (Matches "WATER 4/8" visual glass meter in screenshot) */}
              <div className="lg:col-span-3 rounded-3xl bg-slate-900/80 backdrop-blur-xl border border-white/[0.09] p-5 flex flex-col justify-between shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-sky-400">
                    <Droplets className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Water</span>
                  </div>
                  <span className="text-[11px] text-slate-400">3.2L Target</span>
                </div>

                <div className="my-4 flex items-center justify-center gap-5">
                  {/* Visual Glass Container */}
                  <div className="w-12 h-24 rounded-b-2xl rounded-t-md border-2 border-slate-500/50 bg-slate-950/80 p-1 flex flex-col justify-end overflow-hidden relative">
                    <div
                      className="w-full rounded-b-xl bg-gradient-to-t from-sky-500 to-cyan-300 transition-all duration-300"
                      style={{ height: `${Math.min((waterGlasses / 8) * 100, 100)}%` }}
                    />
                  </div>

                  <div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-4xl font-black text-white">{waterGlasses}</span>
                      <span className="text-lg font-semibold text-slate-500">/8</span>
                    </div>
                    {/* 8 Interactive Dots */}
                    <div className="flex items-center gap-1 mt-2">
                      {Array.from({ length: 8 }).map((_, idx) => (
                        <button
                          key={idx}
                          onClick={() => setWaterGlasses(idx + 1)}
                          className={`w-2 h-2 rounded-full transition-all ${
                            idx < waterGlasses ? 'bg-sky-400 scale-110' : 'bg-slate-700'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    onClick={() => setWaterGlasses((w) => Math.max(0, w - 1))}
                    className="w-9 h-9 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.08] text-slate-200 font-bold transition cursor-pointer"
                  >
                    −
                  </button>
                  <button
                    onClick={() => setWaterGlasses((w) => Math.min(12, w + 1))}
                    className="px-4 h-9 rounded-full bg-sky-500/20 hover:bg-sky-500/30 border border-sky-400/40 text-sky-300 text-xs font-bold transition cursor-pointer"
                  >
                    +1 Glass
                  </button>
                </div>
              </div>

              {/* Sleep & Recovery Card (Matches "SLEEP" card in screenshot) */}
              <div className="lg:col-span-3 rounded-3xl bg-slate-900/80 backdrop-blur-xl border border-white/[0.09] p-5 flex flex-col justify-between shadow-xl">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5 text-indigo-400">
                    <Moon className="w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Sleep</span>
                  </div>
                  <span className="text-[11px] text-slate-400">7.5h Optimal</span>
                </div>

                <div className="my-4 text-center">
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="text-4xl font-black text-white">{sleepHours.toFixed(1)}</span>
                    <span className="text-sm font-semibold text-slate-400">hrs</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {sleepHours >= 7.5
                      ? 'Cognitive & Hypertrophy Peak'
                      : sleepHours >= 6.5
                      ? 'Moderate — Protect 10:30 PM Cutoff'
                      : 'Sleep Debt Alert — High CR Trap Risk'}
                  </p>
                </div>

                <div className="space-y-2">
                  <input
                    type="range"
                    min="4"
                    max="10"
                    step="0.5"
                    value={sleepHours}
                    onChange={(e) => setSleepHours(parseFloat(e.target.value))}
                    className="w-full accent-indigo-400 cursor-pointer"
                  />
                  <div className="flex justify-between text-[10px] text-slate-500">
                    <span>4.0h</span>
                    <span>7.5h</span>
                    <span>10.0h</span>
                  </div>
                </div>
              </div>

              {/* Daily Non-Negotiables & Streak Checklist (Matches "HABITS" card in screenshot) */}
              <div className="md:col-span-2 lg:col-span-6 rounded-3xl bg-slate-900/80 backdrop-blur-xl border border-white/[0.09] p-5 flex flex-col justify-between shadow-xl">
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-2">
                    <Flame className="w-4 h-4 text-amber-400" />
                    <h3 className="text-xs font-bold uppercase tracking-wider text-slate-200">
                      Daily Non-Negotiables & Streaks
                    </h3>
                  </div>
                  <span className="text-[11px] text-amber-300 font-semibold">
                    Zero Zero-Days Policy
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {habits.map((habit) => {
                    const pStyle = PILLAR_COLORS[habit.pillar] || PILLAR_COLORS.career;
                    return (
                      <button
                        key={habit.id}
                        onClick={() => toggleHabit(habit.id)}
                        className={`p-3 rounded-2xl border text-left transition-all flex items-start justify-between gap-2 cursor-pointer ${
                          habit.completed
                            ? 'bg-emerald-500/10 border-emerald-500/30 shadow-inner'
                            : 'bg-white/[0.03] hover:bg-white/[0.06] border-white/[0.08]'
                        }`}
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <div className="mt-0.5 shrink-0">
                            {habit.completed ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                            ) : (
                              <Circle className="w-4 h-4 text-slate-500" />
                            )}
                          </div>
                          <div className="min-w-0">
                            <p
                              className={`text-xs font-semibold leading-snug ${
                                habit.completed ? 'text-emerald-100 line-through opacity-80' : 'text-slate-100'
                              }`}
                            >
                              {habit.title}
                            </p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className={`text-[10px] font-medium ${pStyle.text}`}>
                                {pStyle.label}
                              </span>
                              <span className="text-[10px] text-slate-500">• {habit.timeTag}</span>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-300 text-[10px] font-bold shrink-0">
                          <Flame className="w-3 h-3" />
                          <span>{habit.streak}d</span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* BOTTOM BENTO ROW: 5 Core Pillars Compact Strip + Embedded AI Chief of Staff */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* 2027 Pillars Snapshot (5 cols) */}
              <div className="lg:col-span-5 rounded-3xl bg-slate-900/80 backdrop-blur-xl border border-white/[0.09] p-5 space-y-3.5 shadow-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-200">
                    2027 Aggressive Pillars
                  </span>
                  <button
                    onClick={() => setActiveTab('vision')}
                    className="text-xs text-amber-300 hover:text-amber-200 font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Open Vision Board</span>
                    <ChevronRight className="w-3.5 h-3.5" />
                  </button>
                </div>

                <div className="space-y-3">
                  {pillars.map((p) => (
                    <div
                      key={p.id}
                      onClick={() => setActiveTab('vision')}
                      className="p-3 rounded-2xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.06] transition cursor-pointer"
                    >
                      <div className="flex items-center justify-between text-xs mb-1.5">
                        <span className="font-semibold text-slate-100 truncate pr-2">{p.title}</span>
                        <span className="font-bold text-slate-300 shrink-0">{p.currentValue}%</span>
                      </div>
                      <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full rounded-full transition-all duration-500"
                          style={{ width: `${p.currentValue}%`, backgroundColor: p.color }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* AI Companion Quick Audit Panel (7 cols) */}
              <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-slate-900/95 via-indigo-950/20 to-slate-950/95 backdrop-blur-xl border border-indigo-500/25 p-5 flex flex-col justify-between shadow-2xl">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.07]">
                  <div className="flex items-center gap-2">
                    <div className="w-7 h-7 rounded-lg bg-indigo-500/20 border border-indigo-400/40 flex items-center justify-center text-indigo-300">
                      <Brain className="w-4 h-4" />
                    </div>
                    <div>
                      <h3 className="text-xs font-bold uppercase tracking-wider text-white">
                        AI Companion & Trajectory Auditor
                      </h3>
                      <p className="text-[10px] text-slate-400">
                        Gemini-powered live pattern detection & course correction
                      </p>
                    </div>
                  </div>

                  <button
                    onClick={() => triggerAiCompanionReview()}
                    disabled={isAiLoading}
                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-500 hover:bg-indigo-400 disabled:opacity-50 text-white text-xs font-bold shadow-lg shadow-indigo-500/25 transition cursor-pointer"
                  >
                    <RefreshCw className={`w-3.5 h-3.5 ${isAiLoading ? 'animate-spin' : ''}`} />
                    <span>{isAiLoading ? 'Auditing Telemetry...' : 'Run Live Pattern Audit'}</span>
                  </button>
                </div>

                {/* Latest AI Message Feed */}
                <div className="my-3 space-y-2.5 max-h-52 overflow-y-auto pr-1">
                  {aiMessages.slice(-3).map((msg, i) => (
                    <div
                      key={i}
                      className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                        msg.role === 'user'
                          ? 'bg-amber-400/10 border border-amber-400/25 text-amber-100 ml-8'
                          : 'bg-white/[0.04] border border-white/[0.08] text-slate-200'
                      }`}
                    >
                      <div className="text-[10px] font-semibold uppercase tracking-wider text-slate-400 mb-1">
                        {msg.role === 'user' ? 'Vaibhav' : '2027 AI Chief of Staff'} • {msg.timestamp}
                      </div>
                      <div className="whitespace-pre-line">{msg.content}</div>
                    </div>
                  ))}
                </div>

                {/* Interactive Check-In Prompt */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!aiPromptInput.trim() || isAiLoading) return;
                    triggerAiCompanionReview(aiPromptInput.trim());
                  }}
                  className="flex items-center gap-2 pt-2 border-t border-white/[0.07]"
                >
                  <input
                    type="text"
                    value={aiPromptInput}
                    onChange={(e) => setAiPromptInput(e.target.value)}
                    placeholder="Ask AI Coach: e.g., 'How do I protect GMAT prep on Gurugram office days?'"
                    className="flex-1 rounded-full bg-black/40 border border-white/[0.09] focus:border-indigo-400/60 px-4 py-2 text-xs text-slate-100 placeholder-slate-500 outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isAiLoading || !aiPromptInput.trim()}
                    className="p-2 rounded-full bg-indigo-500 hover:bg-indigo-400 disabled:opacity-40 text-white transition cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 2: 2027 VISION BOARD — INTERACTIVE PILLARS & MILESTONES        */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'vision' && (
          <div className="space-y-6">
            {/* Vision Manifesto Banner */}
            <div className="rounded-3xl bg-gradient-to-r from-slate-900 via-slate-900/90 to-amber-950/30 border border-amber-400/20 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-4 shadow-2xl">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-amber-300">
                  2027 Master Blueprint • Vaibhav Verma
                </span>
                <h1 className="text-xl sm:text-2xl font-black text-white mt-1">
                  Execute Long-Pending Goals. Zero Excuses. Data-Driven Realignment.
                </h1>
                <p className="text-xs sm:text-sm text-slate-300 mt-1 max-w-3xl">
                  Every milestone checked below recalculates your 2027 trajectory radar in real time.
                  No passive wishing—only shipped models, scored mocks, batched reels, and distinguished leadership.
                </p>
              </div>
              <div className="px-4 py-3 rounded-2xl bg-black/40 border border-white/10 text-right shrink-0">
                <div className="text-[11px] text-slate-400 uppercase tracking-wider">Overall 2027 Completion</div>
                <div className="text-3xl font-black text-amber-300">
                  {Math.round(pillars.reduce((acc, p) => acc + p.currentValue, 0) / pillars.length)}%
                </div>
              </div>
            </div>

            {/* 5 Bento Pillar Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {pillars.map((pillar) => {
                const IconComponent =
                  pillar.id === 'career'
                    ? Briefcase
                    : pillar.id === 'gmat'
                    ? GraduationCap
                    : pillar.id === 'content'
                    ? Video
                    : pillar.id === 'toastmasters'
                    ? Award
                    : Dumbbell;

                return (
                  <div
                    key={pillar.id}
                    className="rounded-3xl bg-slate-900/85 backdrop-blur-xl border border-white/[0.09] p-6 flex flex-col justify-between shadow-xl hover:border-white/[0.18] transition"
                  >
                    <div>
                      {/* Card Header */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <div
                            className="w-10 h-10 rounded-2xl flex items-center justify-center shrink-0 border border-white/10"
                            style={{ backgroundColor: `${pillar.color}20`, color: pillar.color }}
                          >
                            <IconComponent className="w-5 h-5" />
                          </div>
                          <div>
                            <h2 className="text-base font-bold text-white">{pillar.title}</h2>
                            <p className="text-xs text-slate-400 mt-0.5">{pillar.subtitle}</p>
                          </div>
                        </div>

                        <span
                          className="text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-1 rounded-full shrink-0"
                          style={{
                            backgroundColor: `${pillar.color}20`,
                            color: pillar.color,
                            border: `1px solid ${pillar.color}40`,
                          }}
                        >
                          {pillar.badge}
                        </span>
                      </div>

                      {/* Target Metric & Progress Bar */}
                      <div className="mt-4 p-3 rounded-2xl bg-black/35 border border-white/[0.06]">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                          <span className="text-slate-300 font-medium">{pillar.targetMetric}</span>
                          <span className="font-black text-white">{pillar.currentValue}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${pillar.currentValue}%`, backgroundColor: pillar.color }}
                          />
                        </div>
                      </div>

                      {/* Interactive Milestone Checklist */}
                      <div className="mt-4 space-y-2">
                        <div className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                          2027 Execution Milestones (Click to Toggle)
                        </div>
                        {pillar.milestones.map((m) => (
                          <button
                            key={m.id}
                            onClick={() => toggleMilestone(pillar.id, m.id)}
                            className={`w-full p-2.5 rounded-xl border text-left flex items-start gap-2.5 transition cursor-pointer ${
                              m.done
                                ? 'bg-white/[0.03] border-white/[0.06] text-slate-400'
                                : 'bg-white/[0.05] hover:bg-white/[0.08] border-white/[0.1] text-slate-100'
                            }`}
                          >
                            {m.done ? (
                              <CheckCircle2
                                className="w-4 h-4 mt-0.5 shrink-0"
                                style={{ color: pillar.color }}
                              />
                            ) : (
                              <Circle className="w-4 h-4 mt-0.5 text-slate-500 shrink-0" />
                            )}
                            <span className={`text-xs leading-relaxed ${m.done ? 'line-through' : ''}`}>
                              {m.text}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* ------------------------------------------------------------------ */}
        {/* TAB 3: PATTERN ANALYTICS & AI COMPANION COACH                      */}
        {/* ------------------------------------------------------------------ */}
        {activeTab === 'analytics' && (
          <div className="space-y-6">
            {/* Top Analytical Insights Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="rounded-3xl bg-slate-900/85 border border-rose-500/25 p-5 shadow-xl">
                <div className="flex items-center gap-2 text-rose-400 text-xs font-bold uppercase tracking-wider">
                  <AlertTriangle className="w-4 h-4" />
                  <span>Detected Drift Pattern #1</span>
                </div>
                <h3 className="text-base font-bold text-white mt-2">
                  Gurugram Commute Energy Drop (-44%)
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  On Tue/Wed/Fri office days, evening GMAT CR & SQL sessions drop from 95% to 45% completion due to NCR traffic fatigue.
                </p>
                <div className="mt-3 pt-2.5 border-t border-white/[0.07] text-[11px] font-semibold text-amber-300">
                  Fix: Shift 45m GMAT CR to 06:45 AM pre-commute & reserve evenings for gym/recovery.
                </div>
              </div>

              <div className="rounded-3xl bg-slate-900/85 border border-emerald-500/25 p-5 shadow-xl">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <TrendingUp className="w-4 h-4" />
                  <span>Peak Leverage Window</span>
                </div>
                <h3 className="text-base font-bold text-white mt-2">
                  WFH & Weekend Deep-Work Surge (95%+)
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  Mon/Thu WFH and Sat/Sun blocks generate 72% of your weekly Python/Fraud ML commits and @vaibhavv_verma_ reel scripts.
                </p>
                <div className="mt-3 pt-2.5 border-t border-white/[0.07] text-[11px] font-semibold text-emerald-300">
                  Fix: Batch-film all 4 weekly reels on Sunday morning; protect Mon/Thu mornings for ML builds.
                </div>
              </div>

              <div className="rounded-3xl bg-slate-900/85 border border-sky-500/25 p-5 shadow-xl">
                <div className="flex items-center gap-2 text-sky-400 text-xs font-bold uppercase tracking-wider">
                  <Zap className="w-4 h-4" />
                  <span>Keystone Habit Correlation</span>
                </div>
                <h3 className="text-base font-bold text-white mt-2">
                  7.5h Sleep + 140g Protein = +31% Focus
                </h3>
                <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
                  Days with 7.5h+ sleep and hitting your egg/curd/whey protein target correlate with 88%+ accuracy on timed GMAT Data Insights sets.
                </p>
                <div className="mt-3 pt-2.5 border-t border-white/[0.07] text-[11px] font-semibold text-sky-300">
                  Fix: Enforce phone-free block with Vagisha & family starting 8:30 PM sharp.
                </div>
              </div>
            </div>

            {/* Charts Bento Row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Day-of-Week Commute vs WFH Consistency Chart (7 cols) */}
              <div className="lg:col-span-7 rounded-3xl bg-slate-900/85 border border-white/[0.09] p-6 shadow-xl">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-sm font-bold text-white">
                      Weekly Execution Pattern: WFH vs. Gurugram Commute Days
                    </h3>
                    <p className="text-xs text-slate-400">
                      Pillar consistency % across your 7-day operating rhythm
                    </p>
                  </div>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={HISTORICAL_WEEKLY_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                      <XAxis dataKey="day" stroke="#94a3b8" fontSize={11} />
                      <YAxis stroke="#94a3b8" fontSize={11} domain={[0, 100]} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderColor: 'rgba(255,255,255,0.12)',
                          borderRadius: '12px',
                          fontSize: '12px',
                        }}
                      />
                      <Bar dataKey="gmat" name="GMAT Prep %" fill="#a855f7" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="career" name="Data/Risk ML %" fill="#38bdf8" radius={[4, 4, 0, 0]} />
                      <Bar dataKey="content" name="Content Reels %" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* 5-Pillar Trajectory Balance Radar (5 cols) */}
              <div className="lg:col-span-5 rounded-3xl bg-slate-900/85 border border-white/[0.09] p-6 shadow-xl">
                <div className="mb-2">
                  <h3 className="text-sm font-bold text-white">2027 Pillar Balance Radar</h3>
                  <p className="text-xs text-slate-400">
                    Live milestone alignment across all 5 aggressive domains
                  </p>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius="72%" data={radarData}>
                      <PolarGrid stroke="rgba(255,255,255,0.12)" />
                      <PolarAngleAxis dataKey="subject" stroke="#cbd5e1" fontSize={11} />
                      <PolarRadiusAxis angle={30} domain={[0, 100]} tick={false} axisLine={false} />
                      <Radar
                        name="2027 Progress"
                        dataKey="score"
                        stroke="#fbbf24"
                        fill="#fbbf24"
                        fillOpacity={0.3}
                      />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderColor: 'rgba(255,255,255,0.12)',
                          borderRadius: '12px',
                          fontSize: '12px',
                        }}
                      />
                    </RadarChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </div>

            {/* Multi-Week Trajectory Trend + Full AI Companion Console */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
              {/* Multi-Week Velocity Area Chart (5 cols) */}
              <div className="lg:col-span-5 rounded-3xl bg-slate-900/85 border border-white/[0.09] p-6 shadow-xl">
                <h3 className="text-sm font-bold text-white">5-Week Execution Velocity</h3>
                <p className="text-xs text-slate-400 mb-4">
                  Upward compounding trajectory heading into 2027
                </p>
                <div className="h-60 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={HISTORICAL_TREND_WEEKS}>
                      <defs>
                        <linearGradient id="execGrad" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#38bdf8" stopOpacity={0.4} />
                          <stop offset="95%" stopColor="#38bdf8" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                      <XAxis dataKey="week" stroke="#94a3b8" fontSize={11} />
                      <YAxis stroke="#94a3b8" fontSize={11} domain={[40, 100]} />
                      <Tooltip
                        contentStyle={{
                          backgroundColor: '#0f172a',
                          borderColor: 'rgba(255,255,255,0.12)',
                          borderRadius: '12px',
                          fontSize: '12px',
                        }}
                      />
                      <Area
                        type="monotone"
                        dataKey="execution"
                        name="Overall Consistency %"
                        stroke="#38bdf8"
                        strokeWidth={2.5}
                        fill="url(#execGrad)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Full Interactive AI Companion Strategist (7 cols) */}
              <div className="lg:col-span-7 rounded-3xl bg-gradient-to-br from-slate-900 via-indigo-950/25 to-slate-950 border border-indigo-500/30 p-6 flex flex-col justify-between shadow-2xl">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
                    <div className="flex items-center gap-2.5">
                      <Brain className="w-5 h-5 text-indigo-400" />
                      <div>
                        <h3 className="text-sm font-bold text-white">
                          AI Chief of Staff — Deep Alignment & Course Correction
                        </h3>
                        <p className="text-[11px] text-slate-400">
                          Reads your live habits, GMAT/ML milestones, sleep & hydration before responding
                        </p>
                      </div>
                    </div>
                    <button
                      onClick={() => triggerAiCompanionReview()}
                      disabled={isAiLoading}
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-indigo-500 hover:bg-indigo-400 text-white text-xs font-bold transition cursor-pointer"
                    >
                      <RefreshCw className={`w-3.5 h-3.5 ${isAiLoading ? 'animate-spin' : ''}`} />
                      <span>{isAiLoading ? 'Analyzing...' : 'Audit Now'}</span>
                    </button>
                  </div>

                  {/* Quick Prompt Chips */}
                  <div className="flex flex-wrap gap-1.5 mt-3">
                    {[
                      'Audit my Gurugram commute drift & fix my schedule',
                      'Am I on pace for 705+ GMAT Focus & 2x Risk DS role?',
                      'Plan my Sunday batching for @vaibhavv_verma_ & Area G3',
                    ].map((preset) => (
                      <button
                        key={preset}
                        onClick={() => triggerAiCompanionReview(preset)}
                        disabled={isAiLoading}
                        className="text-[11px] px-3 py-1 rounded-full bg-indigo-500/15 hover:bg-indigo-500/25 border border-indigo-400/30 text-indigo-200 transition cursor-pointer"
                      >
                        {preset}
                      </button>
                    ))}
                  </div>

                  {/* Chat History */}
                  <div className="mt-3 space-y-2.5 max-h-56 overflow-y-auto pr-1">
                    {aiMessages.map((msg, idx) => (
                      <div
                        key={idx}
                        className={`p-3.5 rounded-2xl text-xs leading-relaxed ${
                          msg.role === 'user'
                            ? 'bg-amber-400/10 border border-amber-400/25 text-amber-100 ml-10'
                            : 'bg-white/[0.04] border border-white/[0.08] text-slate-200'
                        }`}
                      >
                        <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">
                          {msg.role === 'user' ? 'Vaibhav Verma' : '2027 AI Strategist'} • {msg.timestamp}
                        </div>
                        <div className="whitespace-pre-line">{msg.content}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Chat Input */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!aiPromptInput.trim() || isAiLoading) return;
                    triggerAiCompanionReview(aiPromptInput.trim());
                  }}
                  className="mt-4 pt-3 border-t border-white/[0.08] flex items-center gap-2"
                >
                  <input
                    type="text"
                    value={aiPromptInput}
                    onChange={(e) => setAiPromptInput(e.target.value)}
                    placeholder="Ask your 2027 AI companion to review your trajectory or recalibrate..."
                    className="flex-1 rounded-full bg-black/40 border border-white/10 focus:border-indigo-400 px-4 py-2.5 text-xs text-white placeholder-slate-500 outline-none"
                  />
                  <button
                    type="submit"
                    disabled={isAiLoading || !aiPromptInput.trim()}
                    className="px-4 py-2.5 rounded-full bg-indigo-500 hover:bg-indigo-400 disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1.5 transition cursor-pointer"
                  >
                    <span>Send</span>
                    <Send className="w-3.5 h-3.5" />
                  </button>
                </form>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
